/* Support & Partner · Partner analytics
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function PartnerAnalytics() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Partner analytics</h1>
          <div className="sub">Performance of your referred portfolio</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel sm"><option>Last 12 months</option></select>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Portfolio GMV
            <span className="sq"><Icon name="wallet" size={17} /></span>
          </div>
          <div className="v">$1,420,000</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+18% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Avg. tenant health
            <span className="sq"><Icon name="activity" size={17} /></span>
          </div>
          <div className="v">81</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+3 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Churned (12m)
            <span className="sq"><Icon name="logout" size={17} /></span>
          </div>
          <div className="v">4</div>
        </div>
        <div className="card kpi">
          <div className="l">
            Upsells
            <span className="sq"><Icon name="trend" size={17} /></span>
          </div>
          <div className="v">11</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+5 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Referral funnel</h3></div></div>
          <div className="card-b">
            <div className="hbar">
              <span className="trunc text-ink-2">Leads</span>
              <div className="prog sm"><i style={{ width: "100%" }} /></div>
              <b className="tnum sm text-sm2">140</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Demos</span>
              <div className="prog sm"><i style={{ width: "65.71428571428571%" }} /></div>
              <b className="tnum sm text-sm2">92</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Trials</span>
              <div className="prog sm"><i style={{ width: "47.14285714285714%" }} /></div>
              <b className="tnum sm text-sm2">66</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Paid</span>
              <div className="prog sm"><i style={{ width: "34.285714285714285%" }} /></div>
              <b className="tnum sm text-sm2">48</b>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Portfolio GMV</h3></div></div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 200" role="img" aria-label="Line chart">
              <defs>
                <linearGradient id="gi9bmm" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                  <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                </linearGradient>
              </defs>
              <line x1="38" x2="632" y1="174" y2="174" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="30" y="178" textAnchor="end">$0</text>
              <line x1="38" x2="632" y1="133.5" y2="133.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="137.5" textAnchor="end">$50k</text>
              <line x1="38" x2="632" y1="93" y2="93" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="97" textAnchor="end">$100k</text>
              <line x1="38" x2="632" y1="52.5" y2="52.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="56.5" textAnchor="end">$150k</text>
              <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="16" textAnchor="end">$200k</text>
              <text x="38" y="194" textAnchor="middle">Dec</text>
              <text x="146" y="194" textAnchor="middle">Feb</text>
              <text x="254" y="194" textAnchor="middle">Apr</text>
              <text x="362" y="194" textAnchor="middle">Jun</text>
              <text x="470" y="194" textAnchor="middle">Aug</text>
              <text x="578" y="194" textAnchor="middle">Oct</text>
              <text x="632" y="194" textAnchor="middle">Nov</text>
              <path d="M38.0,101.1 L38.0,101.1 L92.0,78.9 L146.0,69.5 L200.0,75.5 L254.0,67.5 L308.0,81.0 L362.0,80.7 L416.0,78.8 L470.0,77.3 L524.0,66.8 L578.0,54.1 L632.0,51.5 L632,174 L38,174 Z" fill="url(#gi9bmm)" />
              <polyline points="38.0,101.1 92.0,78.9 146.0,69.5 200.0,75.5 254.0,67.5 308.0,81.0 362.0,80.7 416.0,78.8 470.0,77.3 524.0,66.8 578.0,54.1 632.0,51.5" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx="632" cy="51.48264000000001" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
