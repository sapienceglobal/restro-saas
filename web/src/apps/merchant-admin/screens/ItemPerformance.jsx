/* Merchant Admin · Item performance
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function ItemPerformance() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Item performance</h1>
          <div className="sub">Menu engineering — popularity vs. margin</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel">
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>Menu engineering matrix</h3></div></div>
          <div className="card-b">
            <div style={{ position: "relative", height: "380px", borderLeft: "2px solid var(--line-2)", borderBottom: "2px solid var(--line-2)", margin: "8px 0 24px 24px" }}>
              <div style={{ position: "absolute", left: "50%", top: "0", bottom: "0", borderLeft: "1px dashed var(--line-2)" }} />
              <div style={{ position: "absolute", top: "50%", left: "0", right: "0", borderTop: "1px dashed var(--line-2)" }} />
              <div className="xs b uppercase tracking-[.06em] m text-ink-3" style={{ position: "absolute", left: "4%", top: "4%" }}>
                Puzzles
              </div>
              <div className="xs b uppercase tracking-[.06em] m text-ink-3" style={{ position: "absolute", left: "54%", top: "4%" }}>
                Stars ⭐
              </div>
              <div className="xs b uppercase tracking-[.06em] m text-ink-3" style={{ position: "absolute", left: "4%", top: "54%" }}>
                Dogs
              </div>
              <div className="xs b uppercase tracking-[.06em] m text-ink-3" style={{ position: "absolute", left: "54%", top: "54%" }}>
                Plowhorses
              </div>
              <div title="Truffle Mushroom Risotto" style={{ position: "absolute", left: "38.660869565217396%", top: "34.5%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍄</span>
                <span className="xs text-xs2 font-semibold hide-m">Truffle</span>
              </div>
              <div title="Smash Burger Deluxe" style={{ position: "absolute", left: "78.7304347826087%", top: "42.400000000000006%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍔</span>
                <span className="xs text-xs2 font-semibold hide-m">Smash</span>
              </div>
              <div title="Wood-fired Margherita" style={{ position: "absolute", left: "62.8695652173913%", top: "38.699999999999996%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍕</span>
                <span className="xs text-xs2 font-semibold hide-m">Wood-fired</span>
              </div>
              <div title="Butter Chicken Bowl" style={{ position: "absolute", left: "68.78260869565217%", top: "22.799999999999997%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍛</span>
                <span className="xs text-xs2 font-semibold hide-m">Butter</span>
              </div>
              <div title="Salmon Poke Bowl" style={{ position: "absolute", left: "47.14782608695652%", top: "38.25000000000001%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍣</span>
                <span className="xs text-xs2 font-semibold hide-m">Salmon</span>
              </div>
              <div title="Spicy Miso Ramen" style={{ position: "absolute", left: "53.2%", top: "39%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍜</span>
                <span className="xs text-xs2 font-semibold hide-m">Spicy</span>
              </div>
              <div title="Tacos al Pastor" style={{ position: "absolute", left: "43.947826086956525%", top: "44.4%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🌮</span>
                <span className="xs text-xs2 font-semibold hide-m">Tacos</span>
              </div>
              <div title="Crispy Falafel Wrap" style={{ position: "absolute", left: "31.008695652173913%", top: "43.8%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🥙</span>
                <span className="xs text-xs2 font-semibold hide-m">Crispy</span>
              </div>
              <div title="Loaded Truffle Fries" style={{ position: "absolute", left: "86.8%", top: "69%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍟</span>
                <span className="xs text-xs2 font-semibold hide-m">Loaded</span>
              </div>
              <div title="Classic Tiramisu" style={{ position: "absolute", left: "36.22608695652174%", top: "61.1%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍰</span>
                <span className="xs text-xs2 font-semibold hide-m">Classic</span>
              </div>
              <div title="Iced Matcha Latte" style={{ position: "absolute", left: "58%", top: "69.1%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍵</span>
                <span className="xs text-xs2 font-semibold hide-m">Iced</span>
              </div>
              <div title="Fresh Mint Lemonade" style={{ position: "absolute", left: "47.56521739130435%", top: "71.1%", transform: "translate(-50%,-50%)" }} className="flex items-center gap-1">
                <span style={{ fontSize: "22px" }}>🍋</span>
                <span className="xs text-xs2 font-semibold hide-m">Fresh</span>
              </div>
              <div className="xs text-xs2 m text-ink-3" style={{ position: "absolute", bottom: "-22px", left: "40%" }}>
                Popularity →
              </div>
              <div className="xs text-xs2 m text-ink-3" style={{ position: "absolute", left: "-22px", top: "40%", transform: "rotate(-90deg)" }}>
                Margin →
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Insights</h3></div></div>
          <div className="card-b">
            <div className="alert ok">
              <Icon name="checkc" size={18} />
              <div className="f1 flex-1 min-w-0">
                <b>Promote Smash Burger</b>
                {"Star item — high margin & volume. Feature on homepage."}
              </div>
            </div>
            <div className="mt-2" />
            <div className="alert warn">
              <Icon name="alert" size={18} />
              <div className="f1 flex-1 min-w-0">
                <b>Re-price Truffle Fries</b>
                Plowhorse — popular, low margin. +$1 est. +$1.1k/mo.
              </div>
            </div>
            <div className="mt-2" />
            <div className="alert bad">
              <Icon name="alert" size={18} />
              <div className="f1 flex-1 min-w-0">
                <b>Review Falafel Wrap</b>
                {"Dog — low sales & margin. Consider removing."}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>All items</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th className="num">Qty sold</th>
                    <th className="num">Revenue</th>
                    <th className="num">Food cost</th>
                    <th className="num">Margin</th>
                    <th>Trend</th>
                    <th>Class</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Truffle Mushroom Risotto</div>
                          <div className="s">Mains · Veg</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">412</td>
                    <td className="num">$7,622</td>
                    <td className="num">24%</td>
                    <td className="num">$13.32</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,14.8 8.9,11.2 17.8,3.0 26.7,7.7 35.6,8.9 44.4,17.1 53.3,23.0 62.2,19.5 71.1,21.8 80.0,19.5" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Puzzle</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Smash Burger Deluxe</div>
                          <div className="s">Mains</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">988</td>
                    <td className="num">$13,832</td>
                    <td className="num">31%</td>
                    <td className="num">$10.08</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,15.9 17.8,8.9 26.7,3.0 35.6,13.6 44.4,11.2 53.3,17.1 62.2,15.9 71.1,14.8 80.0,6.5" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Star</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Wood-fired Margherita</div>
                          <div className="s">Pizza · Veg</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">760</td>
                    <td className="num">$10,260</td>
                    <td className="num">19%</td>
                    <td className="num">$9.72</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,11.6 17.8,10.1 26.7,5.9 35.6,3.0 44.4,4.4 53.3,14.4 62.2,18.7 71.1,18.7 80.0,4.4" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Star</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Butter Chicken Bowl</div>
                          <div className="s">Bowls</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">845</td>
                    <td className="num">$13,520</td>
                    <td className="num">22%</td>
                    <td className="num">$11.52</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,15.5 8.9,6.8 17.8,11.8 26.7,3.0 35.6,14.3 44.4,9.3 53.3,23.0 62.2,20.5 71.1,23.0 80.0,23.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Star</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Salmon Poke Bowl</div>
                          <div className="s">Bowls</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">534</td>
                    <td className="num">$9,212</td>
                    <td className="num">34%</td>
                    <td className="num">$12.42</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,8.7 17.8,3.0 26.7,7.3 35.6,3.0 44.4,13.0 53.3,14.4 62.2,13.0 71.1,13.0 80.0,5.9" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Puzzle</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Spicy Miso Ramen</div>
                          <div className="s">Mains</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">621</td>
                    <td className="num">$9,315</td>
                    <td className="num">27%</td>
                    <td className="num">$10.80</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,7.0 17.8,7.0 26.7,3.0 35.6,9.7 44.4,11.0 53.3,13.7 62.2,17.7 71.1,17.7 80.0,8.3" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Star</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/mexican/d1.jpg" alt="Tacos al Pastor" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Tacos al Pastor</div>
                          <div className="s">Starters</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">488</td>
                    <td className="num">$5,856</td>
                    <td className="num">25%</td>
                    <td className="num">$8.64</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,14.6 8.9,3.0 17.8,8.3 26.7,10.4 35.6,7.2 44.4,13.5 53.3,19.8 62.2,18.8 71.1,19.8 80.0,23.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Plowhorse</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/healthy/d8.jpg" alt="Crispy Falafel Wrap" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Crispy Falafel Wrap</div>
                          <div className="s">Starters · Veg</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">302</td>
                    <td className="num">$3,322</td>
                    <td className="num">29%</td>
                    <td className="num">$7.92</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,17.7 17.8,13.7 26.7,3.0 35.6,9.7 44.4,4.3 53.3,12.3 62.2,13.7 71.1,13.7 80.0,9.7" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Dog</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Loaded Truffle Fries</div>
                          <div className="s">Starters · Veg</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">1,104</td>
                    <td className="num">$7,728</td>
                    <td className="num">18%</td>
                    <td className="num">$5.04</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,15.5 17.8,4.3 26.7,11.8 35.6,4.3 44.4,3.0 53.3,13.0 62.2,18.0 71.1,18.0 80.0,11.8" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Plowhorse</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Classic Tiramisu</div>
                          <div className="s">Desserts · Veg</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">377</td>
                    <td className="num">$3,205</td>
                    <td className="num">21%</td>
                    <td className="num">$6.12</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,11.9 8.9,6.3 17.8,3.0 26.7,3.0 35.6,8.6 44.4,14.1 53.3,15.2 62.2,15.2 71.1,17.4 80.0,23.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Puzzle</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Iced Matcha Latte</div>
                          <div className="s">Drinks · Veg</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">690</td>
                    <td className="num">$3,795</td>
                    <td className="num">14%</td>
                    <td className="num">$3.96</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,13.0 17.8,10.5 26.7,13.0 35.6,3.0 44.4,10.5 53.3,11.8 62.2,13.0 71.1,13.0 80.0,13.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Plowhorse</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                          <img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" />
                        </div>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Fresh Mint Lemonade</div>
                          <div className="s">Drinks · Veg</div>
                        </div>
                      </div>
                    </td>
                    <td className="num">540</td>
                    <td className="num">$2,430</td>
                    <td className="num">12%</td>
                    <td className="num">$3.24</td>
                    <td>
                      <svg width="80" height="26" viewBox="0 0 80 26">
                        <polyline points="0.0,23.0 8.9,7.6 17.8,12.2 26.7,3.0 35.6,6.1 44.4,4.5 53.3,7.6 62.2,16.8 71.1,15.3 80.0,12.2" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </td>
                    <td><span className="tag">Dog</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}
