/* Merchant app · Daily sales
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function DailySales() {
  return (
    <>
      <div className="ps">
        <div className="ps-sb">
          <span>9:41</span>
          <span className="r">
            <Icon name="signal" size={16} />
            <Icon name="wifi" size={16} />
            <Icon name="battery" size={22} />
          </span>
        </div>
        <div className="ps-h">
          <h2>Daily sales</h2>
          <Act as="button" go="/merchant-app/branch-selector" className="ctx-btn" style={{ height: "34px", fontSize: "12px" }}>
            <Icon name="store" size={14} />
            Downtown
            <Icon name="chevD" size={13} />
          </Act>
        </div>
        <div className="ps-b">
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button className="on" role="tab">Today</button>
            <button role="tab">Yesterday</button>
            <button role="tab">Custom</button>
          </Choice>
          <div className="card mt-3">
            <div className="card-b">
              <div className="xs text-xs2 m text-ink-3">Net sales</div>
              <div className="text-[30px] b font-b">$6,840.00</div>
              <div className="xs up b">+12.4% vs last Thu</div>
              <div className="mt-3">
                <svg className="chart" viewBox="0 0 340 140" role="img" aria-label="Bar chart">
                  <line x1="36" x2="334" y1="114" y2="114" style={{ stroke: "var(--line)" }} strokeDasharray="" />
                  <text x="28" y="118" textAnchor="end">0</text>
                  <line x1="36" x2="334" y1="88" y2="88" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="92" textAnchor="end">500</text>
                  <line x1="36" x2="334" y1="62" y2="62" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="66" textAnchor="end">1.0k</text>
                  <line x1="36" x2="334" y1="36" y2="36" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="40" textAnchor="end">1.5k</text>
                  <line x1="36" x2="334" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="14" textAnchor="end">2.0k</text>
                  <rect x="41.662" y="107.75999999999999" width="18.476" height="6.240000000000009" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="50.9" y="134" textAnchor="middle">9</text>
                  <rect x="71.462" y="96.32" width="18.476" height="17.680000000000007" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="80.7" y="134" textAnchor="middle">10</text>
                  <rect x="101.262" y="76.56" width="18.476" height="37.44" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="110.5" y="134" textAnchor="middle">11</text>
                  <rect x="131.062" y="49.52" width="18.476" height="64.47999999999999" rx="6" style={{ fill: "var(--pri)" }} />
                  <text x="140.3" y="134" textAnchor="middle">12</text>
                  <rect x="160.862" y="63.04" width="18.476" height="50.96" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="170.1" y="134" textAnchor="middle">1</text>
                  <rect x="190.662" y="92.68" width="18.476" height="21.319999999999993" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="199.9" y="134" textAnchor="middle">2</text>
                  <rect x="220.462" y="99.44" width="18.476" height="14.560000000000002" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="229.7" y="134" textAnchor="middle">3</text>
                  <rect x="250.262" y="86.96" width="18.476" height="27.040000000000006" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="259.5" y="134" textAnchor="middle">4</text>
                  <rect x="280.062" y="52.64" width="18.476" height="61.36" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="289.3" y="134" textAnchor="middle">5</text>
                  <rect x="309.862" y="59.4" width="18.476" height="54.6" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="319.1" y="134" textAnchor="middle">6</text>
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>By channel</h3>
          </div>
          <div className="hbar">
            <span className="trunc text-ink-2">Website</span>
            <div className="prog sm"><i style={{ width: "100%" }} /></div>
            <b className="tnum sm text-sm2">$2,610</b>
          </div>
          <div className="hbar">
            <span className="trunc text-ink-2">App</span>
            <div className="prog sm"><i style={{ width: "70.49808429118774%" }} /></div>
            <b className="tnum sm text-sm2">$1,840</b>
          </div>
          <div className="hbar">
            <span className="trunc text-ink-2">POS</span>
            <div className="prog sm"><i style={{ width: "58.23754789272031%" }} /></div>
            <b className="tnum sm text-sm2">$1,520</b>
          </div>
          <div className="hbar">
            <span className="trunc text-ink-2">Aggregators</span>
            <div className="prog sm"><i style={{ width: "33.33333333333333%" }} /></div>
            <b className="tnum sm text-sm2">$870</b>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Tenders</h3>
          </div>
          <div className="flex items-center gap-5 flex-wrap" style={{ alignItems: "center" }}>
            <svg width="110" height="110" viewBox="0 0 42 42" role="img" aria-label="Donut chart">
              <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--sunken)" }} strokeWidth="5.2" />
              <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5.2" strokeDasharray="60.2 39.8" strokeDashoffset="25" />
              <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="5.2" strokeDasharray="21.2 78.8" strokeDashoffset="-36" />
              <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#E9A21B" }} strokeWidth="5.2" strokeDasharray="16.2 83.8" strokeDashoffset="-58" />
              <text x="21" y="21.5" textAnchor="middle" style={{ fontSize: "6px", fontWeight: "700", fill: "var(--ink)" }}>
                42
              </text>
              <text x="21" y="26.5" textAnchor="middle" style={{ fontSize: "2.8px", fill: "var(--ink-3)" }}>orders</text>
            </svg>
            <div className="flex flex-col gap-2 f1 flex-1 min-w-0" style={{ minWidth: "140px" }}>
              <div className="flex items-center gap-2 sm text-sm2">
                <i className="dot" style={{ background: "var(--pri)", width: "10px", height: "10px", borderRadius: "3px" }} />
                <span className="f1 flex-1 min-w-0 text-ink-2">Card</span>
                <b className="tnum">61%</b>
              </div>
              <div className="flex items-center gap-2 sm text-sm2">
                <i className="dot" style={{ background: "#9AA4AE", width: "10px", height: "10px", borderRadius: "3px" }} />
                <span className="f1 flex-1 min-w-0 text-ink-2">Cash</span>
                <b className="tnum">22%</b>
              </div>
              <div className="flex items-center gap-2 sm text-sm2">
                <i className="dot" style={{ background: "#E9A21B", width: "10px", height: "10px", borderRadius: "3px" }} />
                <span className="f1 flex-1 min-w-0 text-ink-2">Wallet</span>
                <b className="tnum">17%</b>
              </div>
            </div>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/merchant-app/dashboard">
            <Icon name="home" size={23} />
            Today
          </Act>
          <Act as="a" go="/merchant-app/incoming-orders">
            <Icon name="bag" size={23} />
            Orders
            <span className="pill-count">3</span>
          </Act>
          <Act as="a" go="/merchant-app/menu-availability">
            <Icon name="book" size={23} />
            Menu
          </Act>
          <Act as="a" go="/merchant-app/daily-sales" className="on">
            <Icon name="chart" size={23} />
            Reports
          </Act>
          <Act as="a" go="/merchant-app/profile-permissions">
            <Icon name="user" size={23} />
            Me
          </Act>
        </nav>
      </div>
    </>
  );
}
