/* Merchant Admin · Table map
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function TableMap() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Table map</h1>
          <div className="sub">Downtown · Main floor · 13 tables</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Choice as="div" item=":scope>button" className="seg" role="tablist">
            <button className="on" role="tab">Main floor</button>
            <button role="tab">Patio</button>
            <button role="tab">Private room</button>
          </Choice>
          <button className="btn">
            <Icon name="edit" size={17} />
            <span>Edit layout</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,3fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div style={{ position: "relative", height: "480px", background: "var(--surface-2)", borderRadius: "12px", backgroundImage: "radial-gradient(var(--line-2) 1px,transparent 1px)", backgroundSize: "20px 20px" }}>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "6%", top: "10%", width: "8%", height: "14%", borderRadius: "50%", background: "var(--surface)", border: "2px solid var(--ok)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T1</div>
                  <div className="xs text-xs2 m text-ink-3">2 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "22%", top: "10%", width: "8%", height: "14%", borderRadius: "50%", background: "var(--surface)", border: "2px solid var(--pri)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T2</div>
                  <div className="xs text-xs2 m text-ink-3">2 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "38%", top: "10%", width: "12%", height: "14%", borderRadius: "14px", background: "var(--surface)", border: "2px solid var(--pri)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T3</div>
                  <div className="xs text-xs2 m text-ink-3">4 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "56%", top: "10%", width: "12%", height: "14%", borderRadius: "14px", background: "var(--surface)", border: "2px solid #E9A21B", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T4</div>
                  <div className="xs text-xs2 m text-ink-3">4 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "76%", top: "10%", width: "12%", height: "14%", borderRadius: "14px", background: "var(--surface)", border: "2px solid var(--ok)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T5</div>
                  <div className="xs text-xs2 m text-ink-3">6 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "6%", top: "42%", width: "12%", height: "14%", borderRadius: "14px", background: "var(--surface)", border: "2px solid var(--pri)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T6</div>
                  <div className="xs text-xs2 m text-ink-3">4 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "26%", top: "42%", width: "12%", height: "14%", borderRadius: "14px", background: "var(--surface)", border: "2px solid #D9573B", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T7</div>
                  <div className="xs text-xs2 m text-ink-3">4 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "46%", top: "42%", width: "18%", height: "18%", borderRadius: "14px", background: "var(--surface)", border: "2px solid var(--pri)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T8</div>
                  <div className="xs text-xs2 m text-ink-3">8 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "76%", top: "42%", width: "8%", height: "14%", borderRadius: "50%", background: "var(--surface)", border: "2px solid var(--ok)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">T9</div>
                  <div className="xs text-xs2 m text-ink-3">2 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "6%", top: "74%", width: "8%", height: "14%", borderRadius: "50%", background: "var(--surface)", border: "2px solid var(--pri)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">B1</div>
                  <div className="xs text-xs2 m text-ink-3">1 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "16%", top: "74%", width: "8%", height: "14%", borderRadius: "50%", background: "var(--surface)", border: "2px solid var(--ok)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">B2</div>
                  <div className="xs text-xs2 m text-ink-3">1 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "26%", top: "74%", width: "8%", height: "14%", borderRadius: "50%", background: "var(--surface)", border: "2px solid var(--pri)", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">B3</div>
                  <div className="xs text-xs2 m text-ink-3">1 seats</div>
                </div>
              </Act>
              <Act as="div" overlay={{ kind: "drawer", title: "Table 3 · 4 seats", body: (
  <>
    <dl className="kv">
      <dt>Status</dt>
      <dd><span className="badge warn">Occupied</span></dd>
      <dt>Server</dt>
      <dd>Leo Park</dd>
      <dt>Seated</dt>
      <dd>7:12 PM · 48 min</dd>
      <dt>Guests</dt>
      <dd>4</dd>
      <dt>Open check</dt>
      <dd>$86.50</dd>
    </dl>
    <div className="dvd" />
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">2 × Butter Chicken Bowl</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$32.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">1 × Spicy Miso Ramen</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$15.00</div>
    </div>
    <div className="li">
      <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
      </div>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">3 × Iced Matcha Latte</div>
        <div className="s">Served</div>
      </div>
      <div className="r">$16.50</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="swap" size={17} />
      <span>Transfer</span>
    </button>
    <button className="btn primary">
      <Icon name="printer" size={17} />
      <span>Print bill</span>
    </button>
  </>
) }} style={{ position: "absolute", left: "56%", top: "72%", width: "18%", height: "18%", borderRadius: "14px", background: "var(--surface)", border: "2px solid #E9A21B", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "var(--sh-1)" }}>
                <div className="text-center">
                  <div className="b font-b">P1</div>
                  <div className="xs text-xs2 m text-ink-3">10 seats</div>
                </div>
              </Act>
              <div style={{ position: "absolute", right: "3%", bottom: "6%", width: "22%", height: "12%", borderRadius: "12px", background: "var(--sunken)", display: "grid", placeItems: "center" }} className="sm text-sm2 m text-ink-3">
                Bar / Kitchen pass
              </div>
            </div>
            <div className="mt-3">
              <div className="legend">
                <span>
                  <i style={{ background: "var(--ok)" }} />
                  Available
                </span>
                <span>
                  <i style={{ background: "var(--pri)" }} />
                  Occupied
                </span>
                <span>
                  <i style={{ background: "#E9A21B" }} />
                  Reserved
                </span>
                <span>
                  <i style={{ background: "#D9573B" }} />
                  Bill requested
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="kpis">
            <div className="card kpi">
              <div className="l">Seated</div>
              <div className="v">38 guests</div>
            </div>
            <div className="card kpi">
              <div className="l">Avg. turn</div>
              <div className="v">52 min</div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Waitlist</h3></div></div>
            <div className="card-b">
              <div className="li">
                <span className="sq n"><Icon name="users" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Chen</div>
                  <div className="s">4 · 10 min</div>
                </div>
                <div className="r"><button className="btn sm"><span>Seat</span></button></div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="users" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Okafor</div>
                  <div className="s">2 · 15 min</div>
                </div>
                <div className="r"><button className="btn sm"><span>Seat</span></button></div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="users" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Lopez</div>
                  <div className="s">6 · 25 min</div>
                </div>
                <div className="r"><button className="btn sm"><span>Seat</span></button></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
