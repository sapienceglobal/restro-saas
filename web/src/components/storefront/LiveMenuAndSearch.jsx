"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { MenuBlock, Page, Td } from "./kit";
import Go from "./Go";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

function LiveMenuInner({ t, page }) {
  const sp = useSearchParams();
  const cart = useOptionalStorefrontCart();
  const tableParam = sp.get("table") || "";
  const catParam = sp.get("cat") || "";
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [bestsellerOnly, setBestsellerOnly] = useState(false);
  const [sortBy, setSortBy] = useState("recommended");

  useEffect(() => {
    if (catParam && (t.cats || []).some(([c]) => c === catParam)) {
      setSelectedCategory(catParam);
    }
  }, [catParam, t.cats]);

  useEffect(() => {
    if (tableParam && cart) {
      cart.setTableNumber?.(tableParam);
      cart.setOrderType?.("dine_in");
    }
  }, [tableParam]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = (t.menu || []).filter((item) => {
      if (selectedCategory !== "ALL" && String(item.cat || "") !== selectedCategory) return false;
      if (vegOnly && !item.veg) return false;
      if (spicyOnly && !(item.spice >= 2)) return false;
      if (bestsellerOnly && !String(item.tag || "").toLowerCase().includes("best")) return false;
      if (q) {
        const hay = `${item.n || ""} ${item.d || ""} ${item.cat || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") list = [...list].sort((a, b) => Number(a.p) - Number(b.p));
    if (sortBy === "price-desc") list = [...list].sort((a, b) => Number(b.p) - Number(a.p));
    return list;
  }, [t.menu, selectedCategory, vegOnly, spicyOnly, bestsellerOnly, search, sortBy]);

  const titleMap = {
    "menu": tableParam ? `Dine-In · Table ${tableParam}` : "Full Live Menu",
    "menu-landing": "Order Online",
    "category-listing": "Full Live Menu",
    "search-results": "Search Menu",
    "dine-in-qr-session": tableParam ? `Dine-In · Table ${tableParam}` : "Dine-In Table Menu",
  };

  return (
    <Page
      t={t}
      title={titleMap[page] || "Menu"}
      sub={`Fresh ${t.cuisine || "cuisine"} · ${t.menu?.length || 0} dishes available live`}
      k="d1"
    >
      {tableParam && (
        <div className="card mb-5" style={{ borderColor: "var(--t-pri)", background: "color-mix(in srgb,var(--t-pri) 8%,transparent)" }}>
          <div className="card-b flex items-center justify-between gap-3 flex-wrap">
            <div>
              <b>Dine-In QR Session Active — Table {tableParam}</b>
              <div className="text-sm2 mut">Orders added now can be checked out directly for Table {tableParam}.</div>
            </div>
            <Go to="cart" className="btn sm primary">View Cart</Go>
          </div>
        </div>
      )}

      {/* Search & Filters */}
      <div className="flex items-center gap-3 flex-wrap mb-5">
        <div className="inp-ic flex-1" style={{ minWidth: "220px" }}>
          <Icon name="search" size={17} />
          <input
            className="inp"
            placeholder={`Search dishes at ${t.name}…`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button type="button" className={`chip ${vegOnly ? "on" : ""}`} onClick={() => setVegOnly((v) => !v)}>
          Veg Only
        </button>
        <button type="button" className={`chip ${spicyOnly ? "on" : ""}`} onClick={() => setSpicyOnly((v) => !v)}>
          Spicy
        </button>
        <button type="button" className={`chip ${bestsellerOnly ? "on" : ""}`} onClick={() => setBestsellerOnly((v) => !v)}>
          Bestsellers
        </button>

        <select className="sel sm" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="recommended">Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Category Chips */}
      <div className="flex items-center gap-2 flex-wrap mb-6">
        <button
          type="button"
          className={`chip ${selectedCategory === "ALL" ? "on" : ""}`}
          onClick={() => setSelectedCategory("ALL")}
        >
          All Categories ({t.menu?.length || 0})
        </button>
        {(t.cats || []).map(([catName]) => (
          <button
            key={catName}
            type="button"
            className={`chip ${selectedCategory === catName ? "on" : ""}`}
            onClick={() => setSelectedCategory(catName)}
          >
            {catName}
          </button>
        ))}
      </div>

      <Td size={24} className="mb-4">
        {selectedCategory === "ALL" ? "All Dishes" : selectedCategory} ({filteredItems.length})
      </Td>

      {filteredItems.length === 0 ? (
        <div className="card">
          <div className="card-b text-center py-10">
            <b>No dishes matched your filters</b>
            <div className="mt-3">
              <button
                type="button"
                className="btn sm primary"
                onClick={() => {
                  setSelectedCategory("ALL");
                  setSearch("");
                  setVegOnly(false);
                  setSpicyOnly(false);
                  setBestsellerOnly(false);
                }}
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>
      ) : (
        <MenuBlock t={t} items={filteredItems} />
      )}
    </Page>
  );
}

export default function LiveMenuAndSearch({ t, page }) {
  return (
    <Suspense fallback={<div className="sf-in py-10">Loading live menu…</div>}>
      <LiveMenuInner t={t} page={page} />
    </Suspense>
  );
}
