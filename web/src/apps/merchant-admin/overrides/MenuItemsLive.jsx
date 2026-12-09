"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, menuAPI, platformAPI } from "@/lib/api";
import { validateMoney, validateRequiredText } from "@/lib/validation";

const IMG_KEYS = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];

function normalizeMenuCategories(rawData) {
  if (Array.isArray(rawData)) {
    return rawData;
  }
  if (rawData && Array.isArray(rawData.categories)) {
    const items = Array.isArray(rawData.items) ? rawData.items : [];
    return rawData.categories.map((c) => ({
      ...c,
      items: items.filter((it) => String(it.categoryId) === String(c._id)),
    }));
  }
  return [];
}

function parsePairsStrict(raw = "", label = "Option") {
  const parts = String(raw || "")
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  const parsed = [];
  for (const part of parts) {
    const idx = part.lastIndexOf(":");
    if (idx <= 0) {
      return { error: `${label} format must be Name:Price (e.g. Regular:12.99)` };
    }
    const n = part.slice(0, idx).trim();
    const p = Number(part.slice(idx + 1).trim());
    if (!n || !Number.isFinite(p) || p < 0 || p > 9999) {
      return { error: `${label} "${part}" has an invalid price.` };
    }
    parsed.push({ name: n, price: Number(p.toFixed(2)) });
  }
  return { data: parsed };
}

export default function MenuItemsLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newCatName, setNewCatName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [itemForm, setItemForm] = useState({
    name: "",
    price: "",
    categoryId: "",
    description: "",
    sizesText: "",
    addOnsText: "",
    isVeg: true,
    isSpicy: false,
    isBestseller: false,
    image: "d1",
  });

  const loadData = async (s) => {
    try {
      const storeRes = await platformAPI.getMyStore();
      const restId = storeRes.data?.restaurant?._id || s.restaurantId;
      setRestaurantId(restId);
      const menuRes = await menuAPI.getRestaurantMenu(restId, s.tenantId);
      const cats = normalizeMenuCategories(menuRes.data);
      setCategories(cats);
      if (cats.length > 0 && !itemForm.categoryId) {
        setItemForm((f) => ({ ...f, categoryId: cats[0]._id }));
      }
    } catch (err) {
      toast?.(err.message || "Failed to load menu");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      return;
    }
    loadData(s);
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    const catErr = validateRequiredText(newCatName, "Category Name", 2, 50);
    if (catErr) {
      toast?.(catErr);
      return;
    }
    try {
      await menuAPI.createCategory({ restaurantId, name: newCatName.trim() });
      setNewCatName("");
      toast?.("Category created");
      loadData(session);
    } catch (err) {
      toast?.(err.message || "Error creating category");
    }
  };

  const handleDeleteCategory = async (cat) => {
    if ((cat.items || []).length > 0) {
      toast?.("Remove or reassign all dishes in this category before deleting it.");
      return;
    }
    if (typeof window !== "undefined" && !window.confirm(`Delete empty category "${cat.name}"?`)) {
      return;
    }
    try {
      await menuAPI.deleteCategory(cat._id);
      toast?.("Category deleted");
      loadData(session);
    } catch (err) {
      toast?.(err.message || "Could not delete category");
    }
  };

  const startEditItem = (item, catId) => {
    setEditingId(item._id);
    setItemForm({
      name: item.name || "",
      price: String(item.price ?? ""),
      categoryId: String(item.categoryId || catId || categories[0]?._id || ""),
      description: item.description || "",
      sizesText: (item.sizeVariations || []).map((s) => `${s.name}:${s.price}`).join(", "),
      addOnsText: (item.addOns || []).map((a) => `${a.name}:${a.price}`).join(", "),
      isVeg: Boolean(item.isVeg),
      isSpicy: Boolean(item.isSpicy),
      isBestseller: Boolean(item.isBestseller),
      image: item.image || "d1",
    });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetItemForm = () => {
    setEditingId(null);
    setItemForm({
      name: "",
      price: "",
      categoryId: categories[0]?._id || "",
      description: "",
      sizesText: "",
      addOnsText: "",
      isVeg: true,
      isSpicy: false,
      isBestseller: false,
      image: "d1",
    });
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    const nameErr = validateRequiredText(itemForm.name, "Dish Name", 2, 80);
    const priceErr = validateMoney(itemForm.price, "Price", { min: 0.5, max: 9999 });
    if (nameErr || priceErr || !itemForm.categoryId) {
      toast?.(nameErr || priceErr || "Select a category for this dish.");
      return;
    }

    const sizesRes = parsePairsStrict(itemForm.sizesText, "Sizes");
    if (sizesRes.error) {
      toast?.(sizesRes.error);
      return;
    }
    const addOnsRes = parsePairsStrict(itemForm.addOnsText, "Add-ons");
    if (addOnsRes.error) {
      toast?.(addOnsRes.error);
      return;
    }

    const imgVal = String(itemForm.image || "d1").trim();
    if (
      !IMG_KEYS.includes(imgVal) &&
      !imgVal.startsWith("http://") &&
      !imgVal.startsWith("https://") &&
      !imgVal.startsWith("/")
    ) {
      toast?.("Choose a gallery photo key (d1–d8) or enter a valid https:// image URL.");
      return;
    }

    try {
      const payload = {
        restaurantId,
        categoryId: itemForm.categoryId,
        name: itemForm.name.trim(),
        price: Number(Number(itemForm.price).toFixed(2)),
        description: itemForm.description.trim(),
        sizeVariations: sizesRes.data,
        addOns: addOnsRes.data,
        isVeg: itemForm.isVeg,
        isSpicy: itemForm.isSpicy,
        isBestseller: itemForm.isBestseller,
        image: imgVal,
      };
      if (editingId) {
        await menuAPI.updateItem(editingId, payload);
        toast?.("Dish updated on live menu!");
      } else {
        await menuAPI.createItem(payload);
        toast?.("Dish added to live menu!");
      }
      resetItemForm();
      loadData(session);
    } catch (err) {
      toast?.(err.message || "Error saving dish");
    }
  };

  const handleToggle = async (id) => {
    try {
      await menuAPI.toggleItem(id);
      toast?.("Availability updated");
      loadData(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleDelete = async (id, dishName) => {
    if (typeof window !== "undefined" && !window.confirm(`Remove "${dishName}" from live menu?`)) {
      return;
    }
    try {
      await menuAPI.deleteItem(id);
      toast?.("Dish removed");
      loadData(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b text-center p-8">
          <h3>Sign in required</h3>
          <p className="text-ink-3 mt-1">Sign in as a Merchant to manage your live restaurant menu.</p>
          <Link href="/merchant-login" className="btn primary mt-4">Merchant Login</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Live Menu Management</h1>
          <div className="sub">Changes sync directly to <code>/site/{session.tenantId}/homepage</code> &amp; POS</div>
        </div>
        <Link href={`/site/${session.tenantId}/menu-landing`} target="_blank" className="btn">
          <Icon name="eye" size={16} /> View Live Menu
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 tab:grid-cols-1 mb-6">
        <form onSubmit={handleAddCategory} className="card">
          <div className="card-h"><h3>Add Category</h3></div>
          <div className="card-b flex gap-2">
            <input className="inp flex-1" required minLength={2} maxLength={50} value={newCatName} onChange={(e) => setNewCatName(e.target.value)} placeholder="e.g. Signature Drinks" />
            <button type="submit" className="btn primary">Add Category</button>
          </div>
        </form>

        <form onSubmit={handleSaveItem} className="card">
          <div className="card-h">
            <h3>{editingId ? "Edit Dish" : "Add New Dish"}</h3>
            {editingId && (
              <button type="button" className="btn sm" onClick={resetItemForm}>Cancel Edit</button>
            )}
          </div>
          <div className="card-b form">
            <div className="grid grid-cols-3 gap-2 mob:grid-cols-1">
              <input className="inp" required value={itemForm.name} onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })} placeholder="Dish name *" />
              <input className="inp" required type="number" min="0.5" max="9999" step="0.01" value={itemForm.price} onChange={(e) => setItemForm({ ...itemForm, price: e.target.value })} placeholder="Price ($) *" />
              <select className="sel" required value={itemForm.categoryId} onChange={(e) => setItemForm({ ...itemForm, categoryId: e.target.value })}>
                <option value="">Select category…</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2 mob:grid-cols-1">
              <input className="inp" value={itemForm.sizesText} onChange={(e) => setItemForm({ ...itemForm, sizesText: e.target.value })} placeholder="Sizes (opt): Regular:14.99, Large:18.99" />
              <input className="inp" value={itemForm.addOnsText} onChange={(e) => setItemForm({ ...itemForm, addOnsText: e.target.value })} placeholder="Add-ons (opt): Extra Cheese:2, Dip:1.5" />
            </div>
            <div className="grid grid-cols-2 gap-2 mob:grid-cols-1">
              <input className="inp" value={itemForm.description} onChange={(e) => setItemForm({ ...itemForm, description: e.target.value })} placeholder="Short description" />
              <div className="flex gap-2">
                <select
                  className="sel"
                  value={IMG_KEYS.includes(itemForm.image) ? itemForm.image : ""}
                  onChange={(e) => e.target.value && setItemForm({ ...itemForm, image: e.target.value })}
                >
                  <option value="">Custom URL</option>
                  {IMG_KEYS.map((k) => <option key={k} value={k}>Photo {k.toUpperCase()}</option>)}
                </select>
                <input
                  className="inp flex-1"
                  value={itemForm.image}
                  onChange={(e) => setItemForm({ ...itemForm, image: e.target.value })}
                  placeholder="d1 or https://..."
                />
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <label className="flex items-center gap-1 text-sm2"><input type="checkbox" checked={itemForm.isVeg} onChange={(e) => setItemForm({ ...itemForm, isVeg: e.target.checked })} /> Veg</label>
              <label className="flex items-center gap-1 text-sm2"><input type="checkbox" checked={itemForm.isSpicy} onChange={(e) => setItemForm({ ...itemForm, isSpicy: e.target.checked })} /> Spicy</label>
              <label className="flex items-center gap-1 text-sm2"><input type="checkbox" checked={itemForm.isBestseller} onChange={(e) => setItemForm({ ...itemForm, isBestseller: e.target.checked })} /> Bestseller</label>
              <button type="submit" className="btn primary ml-auto">{editingId ? "Save Changes" : "Add Dish"}</button>
            </div>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="card"><div className="card-b">Loading menu…</div></div>
      ) : (
        <div className="flex flex-col gap-4">
          {categories.map((cat) => (
            <div key={cat._id} className="card">
              <div className="card-h">
                <h3>{cat.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="badge">{cat.items?.length || 0} items</span>
                  {(cat.items?.length || 0) === 0 && (
                    <button type="button" className="btn sm" onClick={() => handleDeleteCategory(cat)}>
                      Delete Category
                    </button>
                  )}
                </div>
              </div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Dish</th>
                      <th>Price</th>
                      <th>Tags</th>
                      <th>Status</th>
                      <th className="num">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(cat.items || []).map((item) => (
                      <tr key={item._id}>
                        <td>
                          <b>{item.name}</b>
                          <div className="text-xs2 text-ink-3">{item.description}</div>
                        </td>
                        <td><b>${Number(item.price).toFixed(2)}</b></td>
                        <td>
                          {item.isVeg ? "Veg" : "Non-Veg"}
                          {item.isSpicy ? " · Spicy" : ""}
                          {item.isBestseller ? " · Bestseller" : ""}
                        </td>
                        <td><span className={`badge ${item.isAvailable ? "ok" : "warn"}`}>{item.isAvailable ? "Available" : "Hidden"}</span></td>
                        <td className="num">
                          <div className="flex items-center justify-end gap-2">
                            <button type="button" className="btn sm" onClick={() => startEditItem(item, cat._id)}>
                              Edit
                            </button>
                            <button type="button" className="btn sm" onClick={() => handleToggle(item._id)}>
                              {item.isAvailable ? "Hide" : "Show"}
                            </button>
                            <button type="button" className="btn sm" onClick={() => handleDelete(item._id, item.name)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
