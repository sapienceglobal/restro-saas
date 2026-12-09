/* Rider app · Rider earnings
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function RiderEarnings() {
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
        <div className="ps-h big">
          <h2>Earnings</h2>
          <button className="btn sm primary"><span>Cash out</span></button>
        </div>
        <div className="ps-b">
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button role="tab">Today</button>
            <button className="on" role="tab">Week</button>
            <button role="tab">Month</button>
          </Choice>
          <div className="card mt-3">
            <div className="card-b">
              <div className="xs text-xs2 m text-ink-3">This week</div>
              <div style={{ fontSize: "38px", fontWeight: "750" }} className="tnum">$412.30</div>
              <div className="xs up b">+18% vs last week</div>
              <div className="mt-2">
                <svg className="chart" viewBox="0 0 340 120" role="img" aria-label="Bar chart">
                  <line x1="36" x2="334" y1="94" y2="94" style={{ stroke: "var(--line)" }} strokeDasharray="" />
                  <text x="28" y="98" textAnchor="end">$0</text>
                  <line x1="36" x2="334" y1="73" y2="73" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="77" textAnchor="end">$50</text>
                  <line x1="36" x2="334" y1="52" y2="52" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="56" textAnchor="end">$100</text>
                  <line x1="36" x2="334" y1="31" y2="31" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="35" textAnchor="end">$150</text>
                  <line x1="36" x2="334" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="28" y="14" textAnchor="end">$200</text>
                  <rect x="44.08857142857143" y="73.84" width="26.39428571428571" height="20.159999999999997" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="57.285714285714285" y="114" textAnchor="middle">M</text>
                  <rect x="86.66000000000001" y="67.96" width="26.39428571428571" height="26.040000000000006" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="99.85714285714286" y="114" textAnchor="middle">T</text>
                  <rect x="129.23142857142858" y="70.9" width="26.39428571428571" height="23.099999999999994" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="142.42857142857144" y="114" textAnchor="middle">W</text>
                  <rect x="171.80285714285714" y="60.4" width="26.39428571428571" height="33.6" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="185" y="114" textAnchor="middle">T</text>
                  <rect x="214.37428571428572" y="53.68" width="26.39428571428571" height="40.32" rx="6" style={{ fill: "var(--pri)" }} />
                  <text x="227.57142857142858" y="114" textAnchor="middle">F</text>
                  <rect x="256.94571428571425" y="64.18" width="26.39428571428571" height="29.819999999999993" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="270.1428571428571" y="114" textAnchor="middle">S</text>
                  <rect x="299.51714285714286" y="94" width="26.39428571428571" height="0" rx="6" style={{ fill: "var(--pri-100)" }} />
                  <text x="312.7142857142857" y="114" textAnchor="middle">S</text>
                </svg>
              </div>
            </div>
          </div>
          <div className="grid gap-4 grid-cols-3 mt-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
            <div className="card text-center p-3">
              <div className="b font-b">$238.00</div>
              <div className="xs text-xs2 m text-ink-3">Base</div>
            </div>
            <div className="card text-center p-3">
              <div className="b font-b">$96.30</div>
              <div className="xs text-xs2 m text-ink-3">Distance</div>
            </div>
            <div className="card text-center p-3">
              <div className="b font-b">$78.00</div>
              <div className="xs text-xs2 m text-ink-3">Tips</div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Recent trips</h3>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="bike" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">#SR-10486</div>
              <div className="xs text-xs2 m text-ink-3">1:24 PM · tip $3.00</div>
            </div>
            <b>$10.80</b>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="bike" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">#SR-10479</div>
              <div className="xs text-xs2 m text-ink-3">12:58 PM · tip $2.00</div>
            </div>
            <b>$8.20</b>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="bike" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">#SR-10471</div>
              <div className="xs text-xs2 m text-ink-3">12:20 PM · tip $5.00</div>
            </div>
            <b>$14.10</b>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/rider-app/rider-availability">
            <Icon name="home" size={23} />
            Home
          </Act>
          <Act as="a" go="/rider-app/assigned-deliveries">
            <Icon name="bike" size={23} />
            Deliveries
            <span className="pill-count">2</span>
          </Act>
          <Act as="a" go="/rider-app/rider-earnings" className="on">
            <Icon name="wallet" size={23} />
            Earnings
          </Act>
          <Act as="a" go="/rider-app/rider-notifications">
            <Icon name="bell" size={23} />
            Inbox
          </Act>
          <Act as="a" go="/rider-app/rider-support">
            <Icon name="life" size={23} />
            Help
          </Act>
        </nav>
      </div>
    </>
  );
}
