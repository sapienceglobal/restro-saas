/* Merchant Admin · Customers
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function Customers() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Customers</h1>
          <div className="sub">18,402 customers · 2,140 active last 30 days</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="upload" size={17} />
            <span>Import</span>
          </button>
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search name, phone, email…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">VIP</button>
            <button className="chip">Regular</button>
            <button className="chip">New</button>
            <button className="chip">At risk</button>
          </Choice>
          <div className="ml-auto flex items-center gap-2 flex-wrap">
            <button className="btn sm">
              <Icon name="filter" size={15} />
              <span>Filters</span>
            </button>
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
          </div>
        </div>
        <TableX>
          <div className="bulk">
            <b data-count>0</b>
            {" selected"}
            <span className="f1 flex-1 min-w-0" />
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
            <button className="btn sm">
              <Icon name="trash" size={15} />
              <span>Delete</span>
            </button>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th className="ck"><input type="checkbox" data-check-all aria-label="Select all" /></th>
                  <th>Customer</th>
                  <th>Segment</th>
                  <th className="num">Orders</th>
                  <th className="num">Lifetime value</th>
                  <th>Last order</th>
                  <th>Loyalty</th>
                  <th>Marketing</th>
                </tr>
              </thead>
              <tbody>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>AK</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Aisha Khan</div>
                        <div className="s trunc">aisha.khan@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">VIP</span></td>
                  <td className="num">4</td>
                  <td className="num">$80.00</td>
                  <td>1 days ago</td>
                  <td><span className="badge warn">Gold</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#6B4FD3" }}>MR</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Marco Rossi</div>
                        <div className="s trunc">marco.rossi@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Regular</span></td>
                  <td className="num">11</td>
                  <td className="num">$217.00</td>
                  <td>3 days ago</td>
                  <td><span className="badge n">Silver</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#5A6470" }}>PN</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Priya Nair</div>
                        <div className="s trunc">priya.nair@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">New</span></td>
                  <td className="num">18</td>
                  <td className="num">$354.00</td>
                  <td>5 days ago</td>
                  <td><span className="badge info">Bronze</span></td>
                  <td><span className="m text-ink-3 sm text-sm2">Opted out</span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>LC</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Liam Carter</div>
                        <div className="s trunc">liam.carter@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">At risk</span></td>
                  <td className="num">25</td>
                  <td className="num">$491.00</td>
                  <td>7 days ago</td>
                  <td><span className="badge warn">Gold</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2E8B57" }}>SM</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Sofia Mendes</div>
                        <div className="s trunc">sofia.mendes@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Regular</span></td>
                  <td className="num">32</td>
                  <td className="num">$628.00</td>
                  <td>9 days ago</td>
                  <td><span className="badge n">Silver</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2E8B57" }}>DK</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Daniel Kim</div>
                        <div className="s trunc">daniel.kim@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">VIP</span></td>
                  <td className="num">39</td>
                  <td className="num">$765.00</td>
                  <td>11 days ago</td>
                  <td><span className="badge info">Bronze</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>EW</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Emma Wilson</div>
                        <div className="s trunc">emma.wilson@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Regular</span></td>
                  <td className="num">6</td>
                  <td className="num">$902.00</td>
                  <td>13 days ago</td>
                  <td><span className="badge warn">Gold</span></td>
                  <td><span className="m text-ink-3 sm text-sm2">Opted out</span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>OH</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Omar Haddad</div>
                        <div className="s trunc">omar.haddad@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">New</span></td>
                  <td className="num">13</td>
                  <td className="num">$139.00</td>
                  <td>15 days ago</td>
                  <td><span className="badge n">Silver</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#6B4FD3" }}>YT</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Yuki Tanaka</div>
                        <div className="s trunc">yuki.tanaka@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">At risk</span></td>
                  <td className="num">20</td>
                  <td className="num">$276.00</td>
                  <td>17 days ago</td>
                  <td><span className="badge info">Bronze</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Customer", body: (
  <>
    <div className="flex items-center gap-3">
      <span className="av xl" style={{ background: "#0E8F8A" }}>AK</span>
      <div>
        <div className="lg text-[18px] b font-b">Aisha Khan</div>
        <div className="sm text-sm2 m text-ink-3">Customer since Feb 2025 · Gold</div>
      </div>
    </div>
    <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Orders</div>
        <div className="b font-b lg text-[18px]">34</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">LTV</div>
        <div className="b font-b lg text-[18px]">$912</div>
      </div>
      <div className="card tint p-3">
        <div className="xs text-xs2 m text-ink-3">Points</div>
        <div className="b font-b lg text-[18px]">6,420</div>
      </div>
    </div>
    <div className="mt-4">
      <dl className="kv">
        <dt>Phone</dt>
        <dd>+1 415 555 0142</dd>
        <dt>Email</dt>
        <dd>aisha.k@example.com</dd>
        <dt>Favorite</dt>
        <dd>Butter Chicken Bowl</dd>
        <dt>Allergies</dt>
        <dd>Peanuts</dd>
        <dt>Consent</dt>
        <dd>Email ✓ · SMS ✗ · Push ✓</dd>
      </dl>
    </div>
    <div className="dvd" />
    <div className="b font-b mb-2">Recent orders</div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10492</div>
        <div className="s">Just now · Delivery</div>
      </div>
      <div className="r">$42.50</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10491</div>
        <div className="s">6 min ago · Pickup</div>
      </div>
      <div className="r">$18.75</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10490</div>
        <div className="s">12 min ago · Dine-in</div>
      </div>
      <div className="r">$63.20</div>
    </div>
    <div className="li">
      <span className="sq n"><Icon name="receipt" size={18} /></span>
      <div className="f1 flex-1 min-w-0">
        <div className="t trunc">#SR-10489</div>
        <div className="s">18 min ago · Dine-in</div>
      </div>
      <div className="r">$27.00</div>
    </div>
  </>
), foot: (
  <>
    <button className="btn">
      <Icon name="download" size={17} />
      <span>Export data</span>
    </button>
    <button className="btn primary">
      <Icon name="plus" size={17} />
      <span>Add points</span>
    </button>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2E8B57" }}>CM</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Chloe Martin</div>
                        <div className="s trunc">chloe.martin@example.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Regular</span></td>
                  <td className="num">27</td>
                  <td className="num">$413.00</td>
                  <td>19 days ago</td>
                  <td><span className="badge warn">Gold</span></td>
                  <td><span className="ok-t"><Icon name="check" size={16} /></span></td>
                </Act>
              </tbody>
            </table>
          </div>
          <div className="pager">
            <span>Showing 1–10 of 18,402</span>
            <div className="flex items-center gap-1.5">
              <button className="btn sm icon" aria-label="Previous"><Icon name="chevL" size={15} /></button>
              <button className="btn sm icon" aria-label="Next"><Icon name="chevR" size={15} /></button>
            </div>
          </div>
        </TableX>
      </div>
    </>
  );
}
