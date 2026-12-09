"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { money as $, timg } from "@/lib/themes";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";
import Go from "./Go";

const SPICES = ["Mild", "Medium", "Hot", "Extra hot"];

export default function LiveModifierPage({ t }) {
  const cart = useOptionalStorefrontCart();
  const router = useRouter();
  const menuList = t?.menu || [];
  const [dishIdx, setDishIdx] = useState(0);
  const dish = cart?.selectedDish || menuList[dishIdx] || menuList[0];

  const sizes = dish?.sizeVariations?.length
    ? dish.sizeVariations
    : [
        { name: "Regular", price: Number(dish?.p || 12.99) },
        { name: "Large", price: Number((Number(dish?.p || 12.99) + 4).toFixed(2)) },
      ];
  const addOnsList = dish?.addOns?.length
    ? dish.addOns
    : [
        { name: "Extra Sauce", price: 1.5 },
        { name: "Chef Special Topping", price: 2.5 },
      ];

  const [sizeIdx, setSizeIdx] = useState(0);
  const [spice, setSpice] = useState("Medium");
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");

  if (!cart || !dish) return null;

  const chosenSize = sizes[sizeIdx] || sizes[0];
  const addOnTotal = selectedAddOns.reduce((s, a) => s + Number(a.price || 0), 0);
  const unitPrice = Number((Number(chosenSize?.price ?? dish.p) + addOnTotal).toFixed(2));
  const total = Number((unitPrice * qty).toFixed(2));
  const src = dish.img && (dish.img.startsWith("http") || dish.img.startsWith("/")) ? dish.img : timg(t, dish.img || "d1");

  const toggleAddOn = (a) => {
    const exists = selectedAddOns.some((x) => x.name === a.name);
    setSelectedAddOns(exists ? selectedAddOns.filter((x) => x.name !== a.name) : [...selectedAddOns, a]);
  };

  const handleAdd = () => {
    cart.addItem(dish, {
      qty,
      selectedSize: chosenSize,
      selectedSpiceLevel: spice,
      addOns: selectedAddOns,
      specialInstructions: notes,
    });
    router.push(`/site/${cart.tenantId}/cart`);
  };

  return (
    <section className="sf-page">
      <div className="sf-in">
        <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
          <Go to="menu-landing" className="btn sm"><Icon name="arrowL" size={15} /> Back to Menu</Go>
          <div className="chips">
            {menuList.slice(0, 6).map((m, idx) => (
              <button
                key={m._id || m.n}
                type="button"
                className={`chip ${dish.n === m.n ? "on" : ""}`}
                onClick={() => {
                  cart.setSelectedDish(m);
                  setDishIdx(idx);
                  setSizeIdx(0);
                  setSelectedAddOns([]);
                }}
              >
                {m.n}
              </button>
            ))}
          </div>
        </div>

        <div className="sf-2col even" style={{ gap: 40 }}>
          <div>
            <div className="pimg" style={{ height: 400, borderRadius: "var(--t-r)" }}>
              <img src={src} alt={dish.n} />
            </div>
            <h1 className="td text-[34px] mt-4">{dish.n}</h1>
            <p className="mut mt-2">{dish.d}</p>
            <div className="td text-[26px] mt-3" style={{ color: "var(--t-pri)" }}>{$(unitPrice)}</div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="card">
              <div className="card-h"><h3>Portion Size</h3><span className="badge ok">Required</span></div>
              <div className="card-b flex flex-col gap-2">
                {sizes.map((s, idx) => (
                  <label key={s.name} className="srow cursor-pointer">
                    <input type="radio" name="size" checked={sizeIdx === idx} onChange={() => setSizeIdx(idx)} />
                    <span className="flex-1 font-b text-sm2">{s.name}</span>
                    <span>{$(s.price)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-h"><h3>Spice Level</h3></div>
              <div className="card-b flex gap-2 flex-wrap">
                {SPICES.map((sp) => (
                  <button key={sp} type="button" className={`chip ${spice === sp ? "on" : ""}`} onClick={() => setSpice(sp)}>
                    {sp}
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-h"><h3>Add Extras</h3></div>
              <div className="card-b flex flex-col gap-2">
                {addOnsList.map((a) => {
                  const checked = selectedAddOns.some((x) => x.name === a.name);
                  return (
                    <label key={a.name} className="srow cursor-pointer">
                      <input type="checkbox" checked={checked} onChange={() => toggleAddOn(a)} />
                      <span className="flex-1 text-sm2 font-b">{a.name}</span>
                      <span className="mut">+{$(a.price)}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="card">
              <div className="card-b form">
                <div className="field">
                  <label>Kitchen Note</label>
                  <textarea className="inp" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="e.g. sauce on the side, extra crispy" />
                </div>
                <div className="flex items-center gap-3">
                  <span className="stp">
                    <button type="button" onClick={() => setQty(Math.max(1, qty - 1))}><Icon name="minus" size={14} /></button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => setQty(qty + 1)}><Icon name="plus" size={14} /></button>
                  </span>
                  <button type="button" className="btn primary lg flex-1 justify-center" onClick={handleAdd}>
                    Add to Cart · {$(total)}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
