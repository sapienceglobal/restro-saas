/* Merchant Admin · Sales analytics
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice } from "@/components/admin/runtime";

export default function SalesAnalytics() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Sales analytics</h1>
          <div className="sub">Nov 1 – Nov 19, 2026 · all locations</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel">
            <option>Last 30 days</option>
            <option>This month</option>
            <option>Last quarter</option>
            <option>Custom…</option>
          </select>
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
          <button className="btn">
            <Icon name="mail" size={17} />
            <span>Schedule report</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Gross sales
            <span className="sq"><Icon name="wallet" size={17} /></span>
          </div>
          <div className="v">$64,210</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+11.2% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Net sales
            <span className="sq"><Icon name="cash" size={17} /></span>
          </div>
          <div className="v">$58,872</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+10.4% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Orders
            <span className="sq"><Icon name="bag" size={17} /></span>
          </div>
          <div className="v">4,120</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+7.8% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Refund rate
            <span className="sq"><Icon name="undo" size={17} /></span>
          </div>
          <div className="v">0.9%</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-0.3 pt "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h">
            <div><h3>Net sales by channel</h3></div>
            <div className="flex items-center gap-2">
              <Choice as="div" item=":scope>button" className="seg" role="tablist">
                <button className="on" role="tab">Day</button>
                <button role="tab">Week</button>
                <button role="tab">Month</button>
              </Choice>
            </div>
          </div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 220">
              <line x1="36" x2="634" y1="194" y2="194" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="28" y="198" textAnchor="end">$0</text>
              <line x1="36" x2="634" y1="148" y2="148" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="152" textAnchor="end">$1.3k</text>
              <line x1="36" x2="634" y1="102" y2="102" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="106" textAnchor="end">$2.5k</text>
              <line x1="36" x2="634" y1="56" y2="56" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="60" textAnchor="end">$3.8k</text>
              <line x1="36" x2="634" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="14" textAnchor="end">$5.0k</text>
              <rect x="45.96666666666667" y="149.84" width="29.9" height="42.66" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="45.96666666666667" y="116.72" width="29.9" height="31.619999999999997" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="45.96666666666667" y="90.96" width="29.9" height="24.26" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="45.96666666666667" y="79.91999999999999" width="29.9" height="9.54" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="60.91666666666667" y="214" textAnchor="middle">Nov 8</text>
              <rect x="95.8" y="141.8912" width="29.9" height="50.6088" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="95.8" y="98.43039999999999" width="29.9" height="41.9608" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="95.8" y="70.24159999999999" width="29.9" height="26.6888" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="95.8" y="55.99999999999999" width="29.9" height="12.7416" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="110.75" y="214" textAnchor="middle">Nov 9</text>
              <rect x="145.63333333333333" y="135.5248" width="29.9" height="56.9752" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="145.63333333333333" y="88.7152" width="29.9" height="45.3096" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="145.63333333333333" y="59.2384" width="29.9" height="27.9768" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="145.63333333333333" y="44.775999999999996" width="29.9" height="12.9624" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="160.58333333333331" y="214" textAnchor="middle">Nov 10</text>
              <rect x="195.46666666666667" y="129.1216" width="29.9" height="63.3784" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="195.46666666666667" y="87.3536" width="29.9" height="40.268" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="195.46666666666667" y="53.056" width="29.9" height="32.7976" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="195.46666666666667" y="39.660799999999995" width="29.9" height="11.8952" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="210.41666666666666" y="214" textAnchor="middle">Nov 11</text>
              <rect x="245.3" y="143.6576" width="29.9" height="48.8424" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="245.3" y="99.27680000000001" width="29.9" height="42.8808" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="245.3" y="68.99040000000001" width="29.9" height="28.7864" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="245.3" y="52.577600000000004" width="29.9" height="14.9128" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="260.25" y="214" textAnchor="middle">Nov 12</text>
              <rect x="295.1333333333333" y="141.928" width="29.9" height="50.572" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="295.1333333333333" y="106.6736" width="29.9" height="33.7544" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="295.1333333333333" y="74.6576" width="29.9" height="30.516" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="295.1333333333333" y="61.3728" width="29.9" height="11.7848" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="310.0833333333333" y="214" textAnchor="middle">Nov 13</text>
              <rect x="344.9666666666667" y="151.2384" width="29.9" height="41.2616" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="344.9666666666667" y="117.60320000000002" width="29.9" height="32.1352" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="344.9666666666667" y="90.48160000000001" width="29.9" height="25.6216" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="344.9666666666667" y="78.00640000000001" width="29.9" height="10.9752" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="359.9166666666667" y="214" textAnchor="middle">Nov 14</text>
              <rect x="394.8" y="150.6864" width="29.9" height="41.8136" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="394.8" y="117.78719999999998" width="29.9" height="31.3992" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="394.8" y="91.91679999999998" width="29.9" height="24.3704" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="394.8" y="80.65599999999998" width="29.9" height="9.7608" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="409.75" y="214" textAnchor="middle">Nov 15</text>
              <rect x="444.6333333333333" y="151.9376" width="29.9" height="40.5624" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="444.6333333333333" y="119.95840000000001" width="29.9" height="30.4792" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="444.6333333333333" y="94.67680000000001" width="29.9" height="23.7816" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="444.6333333333333" y="83.74720000000002" width="29.9" height="9.4296" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="459.5833333333333" y="214" textAnchor="middle">Nov 16</text>
              <rect x="494.4666666666667" y="143.1792" width="29.9" height="49.3208" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="494.4666666666667" y="107.22560000000001" width="29.9" height="34.4536" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="494.4666666666667" y="81.02400000000002" width="29.9" height="24.7016" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="494.4666666666667" y="70.57280000000002" width="29.9" height="8.9512" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="509.4166666666667" y="214" textAnchor="middle">Nov 17</text>
              <rect x="544.3" y="141.4128" width="29.9" height="51.0872" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="544.3" y="100.3072" width="29.9" height="39.6056" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="544.3" y="75.46719999999999" width="29.9" height="23.34" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="544.3" y="64.31679999999999" width="29.9" height="9.6504" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="559.25" y="214" textAnchor="middle">Nov 18</text>
              <rect x="594.1333333333333" y="147.8896" width="29.9" height="44.6104" rx="3" style={{ fill: "var(--pri)" }} />
              <rect x="594.1333333333333" y="107.152" width="29.9" height="39.2376" rx="3" style={{ fill: "#9AA4AE" }} />
              <rect x="594.1333333333333" y="79.55199999999999" width="29.9" height="26.1" rx="3" style={{ fill: "#E9A21B" }} />
              <rect x="594.1333333333333" y="64.94239999999999" width="29.9" height="13.1096" rx="3" style={{ fill: "#6B4FD3" }} />
              <text x="609.0833333333334" y="214" textAnchor="middle">Nov 19</text>
            </svg>
            <div className="mt-2">
              <div className="legend">
                <span>
                  <i style={{ background: "var(--pri)" }} />
                  Website
                </span>
                <span>
                  <i style={{ background: "#9AA4AE" }} />
                  App
                </span>
                <span>
                  <i style={{ background: "#E9A21B" }} />
                  POS
                </span>
                <span>
                  <i style={{ background: "#6B4FD3" }} />
                  Aggregators
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Service mode</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-5 flex-wrap" style={{ alignItems: "center" }}>
              <svg width="150" height="150" viewBox="0 0 42 42" role="img" aria-label="Donut chart">
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--sunken)" }} strokeWidth="5.2" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5.2" strokeDasharray="40.2 59.8" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="5.2" strokeDasharray="26.2 73.8" strokeDashoffset="-16" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#E9A21B" }} strokeWidth="5.2" strokeDasharray="23.2 76.8" strokeDashoffset="-43" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#6B4FD3" }} strokeWidth="5.2" strokeDasharray="7.2 92.8" strokeDashoffset="-67" />
                <text x="21" y="21.5" textAnchor="middle" style={{ fontSize: "6px", fontWeight: "700", fill: "var(--ink)" }}>
                  4,120
                </text>
                <text x="21" y="26.5" textAnchor="middle" style={{ fontSize: "2.8px", fill: "var(--ink-3)" }}>orders</text>
              </svg>
              <div className="flex flex-col gap-2 f1 flex-1 min-w-0" style={{ minWidth: "140px" }}>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "var(--pri)", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Delivery</span>
                  <b className="tnum">41%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#9AA4AE", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Pickup</span>
                  <b className="tnum">27%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#E9A21B", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Dine-in</span>
                  <b className="tnum">24%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#6B4FD3", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Takeaway</span>
                  <b className="tnum">8%</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Busiest hours</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-2 top items-start">
              <div className="flex flex-col xs text-xs2 m text-ink-3" style={{ gap: "3px", paddingTop: "18px" }}>
                <div style={{ height: "calc((100% - 0px))", minHeight: "18px", display: "flex", alignItems: "center" }}>Mon</div>
                <div style={{ height: "calc((100% - 0px))", minHeight: "18px", display: "flex", alignItems: "center" }}>Tue</div>
                <div style={{ height: "calc((100% - 0px))", minHeight: "18px", display: "flex", alignItems: "center" }}>Wed</div>
                <div style={{ height: "calc((100% - 0px))", minHeight: "18px", display: "flex", alignItems: "center" }}>Thu</div>
                <div style={{ height: "calc((100% - 0px))", minHeight: "18px", display: "flex", alignItems: "center" }}>Fri</div>
                <div style={{ height: "calc((100% - 0px))", minHeight: "18px", display: "flex", alignItems: "center" }}>Sat</div>
                <div style={{ height: "calc((100% - 0px))", minHeight: "18px", display: "flex", alignItems: "center" }}>Sun</div>
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="heat xs text-xs2 m text-ink-3" style={{ gridTemplateColumns: "repeat(12,1fr)" }}>
                  <span className="text-center">10</span>
                  <span className="text-center">11</span>
                  <span className="text-center">12</span>
                  <span className="text-center">1</span>
                  <span className="text-center">2</span>
                  <span className="text-center">3</span>
                  <span className="text-center">4</span>
                  <span className="text-center">5</span>
                  <span className="text-center">6</span>
                  <span className="text-center">7</span>
                  <span className="text-center">8</span>
                  <span className="text-center">9</span>
                </div>
                <div className="heat mt-1" style={{ gridTemplateColumns: "repeat(12,1fr)" }}>
                  <i style={{ opacity: "0.08", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.14", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.35", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.55", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.41", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.16", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.12", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.24", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.52", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "1.00", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.56", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.31", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.09", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.13", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.33", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.62", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.30", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.13", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.12", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.26", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.60", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.71", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.78", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.34", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.09", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.15", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.35", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.73", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.34", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.14", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.13", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.28", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.79", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.75", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.58", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.37", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.09", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.14", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.48", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.47", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.43", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.17", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.12", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.27", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.85", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.79", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.83", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.32", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.09", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.15", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.41", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.67", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.50", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.18", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.12", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.35", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.79", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "1.00", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.91", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.30", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.09", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.16", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.46", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.86", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.55", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.17", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.15", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.31", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.96", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.93", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.81", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.29", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.09", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.17", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.47", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.65", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.52", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.15", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.13", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.32", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.80", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "1.00", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.62", aspectRatio: "auto", height: "18px" }} />
                  <i style={{ opacity: "0.28", aspectRatio: "auto", height: "18px" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Location comparison</h3></div></div>
          <div className="card-b">
            <div className="hbar">
              <span className="trunc text-ink-2">Airport T2</span>
              <div className="prog sm"><i style={{ width: "100%" }} /></div>
              <b className="tnum sm text-sm2">$24,310</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Downtown</span>
              <div className="prog sm"><i style={{ width: "84.24516659810777%" }} /></div>
              <b className="tnum sm text-sm2">$20,480</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Riverside</span>
              <div className="prog sm"><i style={{ width: "57.92677910324969%" }} /></div>
              <b className="tnum sm text-sm2">$14,082</b>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Best day</dt>
              <dd>Sat, Nov 14 · $3,812</dd>
              <dt>Avg. ticket</dt>
              <dd>$14.29</dd>
              <dt>Repeat customers</dt>
              <dd>58%</dd>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
}
