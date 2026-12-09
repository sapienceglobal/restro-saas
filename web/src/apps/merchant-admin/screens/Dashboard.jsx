/* Merchant Admin · Dashboard
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function Dashboard() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Good morning, Maya</h1>
          <div className="sub">{"Here’s how Saffron & Sage is performing today across 3 open locations."}</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="sliders" size={17} />
            <span>Customize</span>
          </button>
          <Act as="button" go="/merchant-admin/manual-order-entry" className="btn primary">
            <Icon name="plus" size={17} />
            <span>New order</span>
          </Act>
        </div>
      </div>
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>2 items are out of stock at Airport T2</b>
          {"Truffle Mushroom Risotto and Salmon Poke Bowl are hidden from online menus. "}
          <Act as="a" go="/merchant-admin/availability-stock-out" style={{ cursor: "pointer" }}>
            <b style={{ display: "inline" }}>Review availability →</b>
          </Act>
        </div>
      </div>
      <div className="mt-4">
        <div className="kpis">
          <div className="card kpi">
            <div className="l">
              Net sales
              <span className="sq"><Icon name="wallet" size={17} /></span>
            </div>
            <div className="v">$19,875.00</div>
            <div className="d up">
              <Icon name="chevU" size={14} />
              {"+12.4% "}
              <span className="m text-ink-3">vs last period</span>
            </div>
          </div>
          <div className="card kpi">
            <div className="l">
              Orders
              <span className="sq"><Icon name="bag" size={17} /></span>
            </div>
            <div className="v">1,284</div>
            <div className="d up">
              <Icon name="chevU" size={14} />
              {"+8.1% "}
              <span className="m text-ink-3">vs last period</span>
            </div>
          </div>
          <div className="card kpi">
            <div className="l">
              Avg. order value
              <span className="sq"><Icon name="receipt" size={17} /></span>
            </div>
            <div className="v">$15.48</div>
            <div className="d up">
              <Icon name="chevU" size={14} />
              {"+3.9% "}
              <span className="m text-ink-3">vs last period</span>
            </div>
          </div>
          <div className="card kpi">
            <div className="l">
              Online share
              <span className="sq"><Icon name="globe" size={17} /></span>
            </div>
            <div className="v">64%</div>
            <div className="d up">
              <Icon name="chevU" size={14} />
              {"+5.2 pt "}
              <span className="m text-ink-3">vs last period</span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h">
            <div><h3>Sales overview</h3></div>
            <div className="flex items-center gap-2">
              <Choice as="div" item=":scope>button" className="seg" role="tablist">
                <button role="tab">7D</button>
                <button className="on" role="tab">30D</button>
                <button role="tab">90D</button>
                <button role="tab">12M</button>
              </Choice>
            </div>
          </div>
          <div className="card-b">
            <div className="legend">
              <span>
                <i style={{ background: "var(--pri)" }} />
                This period
              </span>
              <span>
                <i style={{ background: "#9AA4AE" }} />
                Previous period
              </span>
            </div>
            <div className="mt-3">
              <svg className="chart" viewBox="0 0 640 230" role="img" aria-label="Line chart">
                <defs>
                  <linearGradient id="guszt9" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                    <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                  </linearGradient>
                </defs>
                <line x1="38" x2="632" y1="204" y2="204" style={{ stroke: "var(--line)" }} strokeDasharray="" />
                <text x="30" y="208" textAnchor="end">$0</text>
                <line x1="38" x2="632" y1="156" y2="156" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="160" textAnchor="end">$500</text>
                <line x1="38" x2="632" y1="108" y2="108" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="112" textAnchor="end">$1.0k</text>
                <line x1="38" x2="632" y1="60" y2="60" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="64" textAnchor="end">$1.5k</text>
                <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="16" textAnchor="end">$2.0k</text>
                <text x="38" y="224" textAnchor="middle">Oct 21</text>
                <text x="140.41379310344826" y="224" textAnchor="middle">Oct 26</text>
                <text x="242.82758620689654" y="224" textAnchor="middle">Oct 31</text>
                <text x="345.2413793103448" y="224" textAnchor="middle">Nov 5</text>
                <text x="447.6551724137931" y="224" textAnchor="middle">Nov 10</text>
                <text x="550.0689655172414" y="224" textAnchor="middle">Nov 15</text>
                <text x="632" y="224" textAnchor="middle">Nov 19</text>
                <path d="M38.0,154.1 L38.0,154.1 L58.5,136.7 L79.0,134.8 L99.4,130.8 L119.9,128.0 L140.4,132.3 L160.9,151.8 L181.4,159.5 L201.9,161.0 L222.3,139.3 L242.8,149.5 L263.3,131.5 L283.8,126.1 L304.3,131.8 L324.8,130.5 L345.2,123.6 L365.7,144.4 L386.2,150.5 L406.7,151.4 L427.2,150.4 L447.7,145.2 L468.1,143.1 L488.6,117.7 L509.1,110.9 L529.6,114.3 L550.1,114.6 L570.6,127.2 L591.0,116.6 L611.5,140.4 L632.0,147.0 L632,204 L38,204 Z" fill="url(#guszt9)" />
                <polyline points="38.0,154.1 58.5,136.7 79.0,134.8 99.4,130.8 119.9,128.0 140.4,132.3 160.9,151.8 181.4,159.5 201.9,161.0 222.3,139.3 242.8,149.5 263.3,131.5 283.8,126.1 304.3,131.8 324.8,130.5 345.2,123.6 365.7,144.4 386.2,150.5 406.7,151.4 427.2,150.4 447.7,145.2 468.1,143.1 488.6,117.7 509.1,110.9 529.6,114.3 550.1,114.6 570.6,127.2 591.0,116.6 611.5,140.4 632.0,147.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <polyline points="38.0,158.9 58.5,148.9 79.0,131.6 99.4,145.0 119.9,133.4 140.4,134.9 160.9,152.2 181.4,163.3 201.9,164.7 222.3,156.4 242.8,150.6 263.3,139.5 283.8,138.0 304.3,138.2 324.8,134.9 345.2,132.4 365.7,153.3 386.2,158.3 406.7,153.9 427.2,151.1 447.7,144.7 468.1,151.2 488.6,142.4 509.1,135.6 529.6,128.4 550.1,127.1 570.6,129.7 591.0,134.2 611.5,142.4 632.0,154.3" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="5 5" />
                <circle cx="632" cy="146.976" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Sales by channel</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-5 flex-wrap" style={{ alignItems: "center" }}>
              <svg width="160" height="160" viewBox="0 0 42 42" role="img" aria-label="Donut chart">
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--sunken)" }} strokeWidth="5.2" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5.2" strokeDasharray="37.2 62.8" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="5.2" strokeDasharray="25.2 74.8" strokeDashoffset="-13" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#E9A21B" }} strokeWidth="5.2" strokeDasharray="21.2 78.8" strokeDashoffset="-39" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#6B4FD3" }} strokeWidth="5.2" strokeDasharray="8.2 91.8" strokeDashoffset="-61" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#D9573B" }} strokeWidth="5.2" strokeDasharray="4.2 95.8" strokeDashoffset="-70" />
                <text x="21" y="21.5" textAnchor="middle" style={{ fontSize: "6px", fontWeight: "700", fill: "var(--ink)" }}>
                  $19.9k
                </text>
                <text x="21" y="26.5" textAnchor="middle" style={{ fontSize: "2.8px", fill: "var(--ink-3)" }}>net sales</text>
              </svg>
              <div className="flex flex-col gap-2 f1 flex-1 min-w-0" style={{ minWidth: "140px" }}>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "var(--pri)", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Website</span>
                  <b className="tnum">38%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#9AA4AE", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Mobile app</span>
                  <b className="tnum">26%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#E9A21B", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">POS / in-store</span>
                  <b className="tnum">22%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#6B4FD3", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">QR table</span>
                  <b className="tnum">9%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#D9573B", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Aggregators</span>
                  <b className="tnum">5%</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h">
            <div><h3>Live orders</h3></div>
            <div className="flex items-center gap-2">
              <Act as="button" go="/merchant-admin/order-inbox" className="btn sm ghost">
                <Icon name="arrowR" size={15} />
                <span>Open inbox</span>
              </Act>
            </div>
          </div>
          <div className="card-b">
            <Act as="div" go="/merchant-admin/order-detail" className="li clickable">
              <span className="sq n"><Icon name="truck" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#SR-10492 · Aisha Khan</div>
                <div className="s">Delivery · Downtown · Just now</div>
              </div>
              <div className="r">
                <div className="b font-b tnum">$42.50</div>
                <span className="badge info">New</span>
              </div>
            </Act>
            <Act as="div" go="/merchant-admin/order-detail" className="li clickable">
              <span className="sq n"><Icon name="bag" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#SR-10491 · Marco Rossi</div>
                <div className="s">Pickup · Riverside · 6 min ago</div>
              </div>
              <div className="r">
                <div className="b font-b tnum">$18.75</div>
                <span className="badge info">New</span>
              </div>
            </Act>
            <Act as="div" go="/merchant-admin/order-detail" className="li clickable">
              <span className="sq n"><Icon name="utensils" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#SR-10490 · Priya Nair</div>
                <div className="s">Dine-in · Airport T2 · 12 min ago</div>
              </div>
              <div className="r">
                <div className="b font-b tnum">$63.20</div>
                <span className="badge info">Accepted</span>
              </div>
            </Act>
            <Act as="div" go="/merchant-admin/order-detail" className="li clickable">
              <span className="sq n"><Icon name="utensils" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#SR-10489 · Liam Carter</div>
                <div className="s">Dine-in · Downtown · 18 min ago</div>
              </div>
              <div className="r">
                <div className="b font-b tnum">$27.00</div>
                <span className="badge warn">Preparing</span>
              </div>
            </Act>
            <Act as="div" go="/merchant-admin/order-detail" className="li clickable">
              <span className="sq n"><Icon name="truck" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#SR-10488 · Sofia Mendes</div>
                <div className="s">Delivery · Riverside · 24 min ago</div>
              </div>
              <div className="r">
                <div className="b font-b tnum">$88.40</div>
                <span className="badge warn">Preparing</span>
              </div>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Top items today</h3></div></div>
          <div className="card-b">
            <div className="hbar">
              <span className="trunc text-ink-2">Loaded Truffle Fries</span>
              <div className="prog sm"><i style={{ width: "100%" }} /></div>
              <b className="tnum sm text-sm2">1104</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Smash Burger Deluxe</span>
              <div className="prog sm"><i style={{ width: "89.4927536231884%" }} /></div>
              <b className="tnum sm text-sm2">988</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Butter Chicken Bowl</span>
              <div className="prog sm"><i style={{ width: "76.53985507246377%" }} /></div>
              <b className="tnum sm text-sm2">845</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Wood-fired Margherita</span>
              <div className="prog sm"><i style={{ width: "68.84057971014492%" }} /></div>
              <b className="tnum sm text-sm2">760</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Iced Matcha Latte</span>
              <div className="prog sm"><i style={{ width: "62.5%" }} /></div>
              <b className="tnum sm text-sm2">690</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Spicy Miso Ramen</span>
              <div className="prog sm"><i style={{ width: "56.25%" }} /></div>
              <b className="tnum sm text-sm2">621</b>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Needs attention</h3></div></div>
          <div className="card-b">
            <div className="li">
              <span className="sq warn"><Icon name="undo" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">3 refund requests</div>
                <div className="s">Awaiting manager approval</div>
              </div>
              <div className="r">
                <Act as="button" go="/merchant-admin/cancellation-refund" className="btn sm"><span>Review</span></Act>
              </div>
            </div>
            <div className="li">
              <span className="sq bad"><Icon name="box" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">5 ingredients below par</div>
                <div className="s">Mozzarella, Salmon, Avocado…</div>
              </div>
              <div className="r">
                <Act as="button" go="/merchant-admin/purchase-orders" className="btn sm"><span>Reorder</span></Act>
              </div>
            </div>
            <div className="li">
              <span className="sq info"><Icon name="star" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">12 new reviews</div>
                <div className="s">Avg. rating 4.7 this week</div>
              </div>
              <div className="r"><button className="btn sm"><span>View</span></button></div>
            </div>
            <div className="li">
              <span className="sq n"><Icon name="cash" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Riverside shift open 9h</div>
                <div className="s">Register 2 · Ana Torres</div>
              </div>
              <div className="r">
                <Act as="button" go="/merchant-admin/register-shift" className="btn sm"><span>Check</span></Act>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Location performance</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Location</th>
                    <th>Status</th>
                    <th className="num">Orders</th>
                    <th className="num">Net sales</th>
                    <th className="num">Avg. prep</th>
                    <th className="num">Rating</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  <Act as="tr" go="/merchant-admin/location-overview" className="clickable">
                    <td>
                      <div className="cell">
                        <span className="sq n"><Icon name="store" size={18} /></span>
                        <div>
                          <div className="t">Downtown</div>
                          <div className="s">214 Market Street</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge ok">Open</span></td>
                    <td className="num">42</td>
                    <td className="num">$6,840.00</td>
                    <td className="num">14m</td>
                    <td className="num">4.8</td>
                    <td>
                      <svg width="110" height="34" viewBox="0 0 110 34">
                        <polyline points="0.0,31.0 10.0,20.2 20.0,12.0 30.0,3.0 40.0,20.2 50.0,16.5 60.0,27.4 70.0,25.6 80.0,26.5 90.0,14.7 100.0,12.0 110.0,18.4" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                  </Act>
                  <Act as="tr" go="/merchant-admin/location-overview" className="clickable">
                    <td>
                      <div className="cell">
                        <span className="sq n"><Icon name="store" size={18} /></span>
                        <div>
                          <div className="t">Riverside</div>
                          <div className="s">88 Harbour Walk</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge ok">Open</span></td>
                    <td className="num">31</td>
                    <td className="num">$4,920.00</td>
                    <td className="num">12m</td>
                    <td className="num">4.6</td>
                    <td>
                      <svg width="110" height="34" viewBox="0 0 110 34">
                        <polyline points="0.0,29.9 10.0,14.2 20.0,10.8 30.0,7.5 40.0,4.1 50.0,7.5 60.0,24.3 70.0,31.0 80.0,31.0 90.0,10.8 100.0,19.8 110.0,3.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                  </Act>
                  <Act as="tr" go="/merchant-admin/location-overview" className="clickable">
                    <td>
                      <div className="cell">
                        <span className="sq n"><Icon name="store" size={18} /></span>
                        <div>
                          <div className="t">Airport T2</div>
                          <div className="s">Terminal 2, Gate C</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge warn">Busy</span></td>
                    <td className="num">57</td>
                    <td className="num">$8,115.00</td>
                    <td className="num">18m</td>
                    <td className="num">4.4</td>
                    <td>
                      <svg width="110" height="34" viewBox="0 0 110 34">
                        <polyline points="0.0,31.0 10.0,15.1 20.0,19.8 30.0,3.0 40.0,17.9 50.0,7.7 60.0,25.4 70.0,18.9 80.0,19.8 90.0,17.0 100.0,15.1 110.0,17.9" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                  </Act>
                  <Act as="tr" go="/merchant-admin/location-overview" className="clickable">
                    <td>
                      <div className="cell">
                        <span className="sq n"><Icon name="store" size={18} /></span>
                        <div>
                          <div className="t">Uptown Kitchen</div>
                          <div className="s">1200 Park Avenue</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge bad">Closed</span></td>
                    <td className="num">0</td>
                    <td className="num">$0.00</td>
                    <td className="num">—</td>
                    <td className="num">—</td>
                    <td>
                      <svg width="110" height="34" viewBox="0 0 110 34">
                        <polyline points="0.0,18.1 10.0,5.9 20.0,3.0 30.0,10.9 40.0,9.5 50.0,22.4 60.0,26.0 70.0,28.1 80.0,31.0 90.0,27.4 100.0,22.4 110.0,23.8" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                  </Act>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}
