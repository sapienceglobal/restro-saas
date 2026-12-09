/* Support & Partner · Partner dashboard
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function PartnerDashboard() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Partner dashboard</h1>
          <div className="sub">Forkwise Digital Agency · Gold partner</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" go="/support-partner/partner-onboarding" className="btn primary">
            <Icon name="plus" size={17} />
            <span>Refer a restaurant</span>
          </Act>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Referred tenants
            <span className="sq"><Icon name="store" size={17} /></span>
          </div>
          <div className="v">48</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+6 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Active MRR referred
            <span className="sq"><Icon name="trend" size={17} /></span>
          </div>
          <div className="v">$9,840</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+12% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Commission (Nov)
            <span className="sq"><Icon name="wallet" size={17} /></span>
          </div>
          <div className="v">$1,968.00</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+9% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Conversion
            <span className="sq"><Icon name="target" size={17} /></span>
          </div>
          <div className="v">34%</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+3 pt "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Commission earned</h3></div></div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 220" role="img" aria-label="Bar chart">
              <line x1="36" x2="634" y1="194" y2="194" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="28" y="198" textAnchor="end">$0</text>
              <line x1="36" x2="634" y1="148" y2="148" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="152" textAnchor="end">$625</text>
              <line x1="36" x2="634" y1="102" y2="102" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="106" textAnchor="end">$1.3k</text>
              <line x1="36" x2="634" y1="56" y2="56" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="60" textAnchor="end">$1.9k</text>
              <line x1="36" x2="634" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="14" textAnchor="end">$2.5k</text>
              <rect x="45.468333333333334" y="90.96" width="30.89666666666667" height="103.04" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="60.91666666666667" y="214" textAnchor="middle">Dec</text>
              <rect x="95.30166666666666" y="57.6928" width="30.89666666666667" height="136.3072" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="110.75" y="214" textAnchor="middle">Jan</text>
              <rect x="145.135" y="65.78880000000001" width="30.89666666666667" height="128.2112" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="160.58333333333331" y="214" textAnchor="middle">Feb</text>
              <rect x="194.96833333333333" y="31.123200000000004" width="30.89666666666667" height="162.8768" rx="6" style={{ fill: "var(--pri)" }} />
              <text x="210.41666666666666" y="214" textAnchor="middle">Mar</text>
              <rect x="244.80166666666668" y="58.3552" width="30.89666666666667" height="135.6448" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="260.25" y="214" textAnchor="middle">Apr</text>
              <rect x="294.635" y="36.64320000000001" width="30.89666666666667" height="157.3568" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="310.0833333333333" y="214" textAnchor="middle">May</text>
              <rect x="344.46833333333336" y="68.88" width="30.89666666666667" height="125.12" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="359.9166666666667" y="214" textAnchor="middle">Jun</text>
              <rect x="394.3016666666667" y="54.086400000000005" width="30.89666666666667" height="139.9136" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="409.75" y="214" textAnchor="middle">Jul</text>
              <rect x="444.135" y="53.49760000000001" width="30.89666666666667" height="140.5024" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="459.5833333333333" y="214" textAnchor="middle">Aug</text>
              <rect x="493.96833333333336" y="45.9904" width="30.89666666666667" height="148.0096" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="509.4166666666667" y="214" textAnchor="middle">Sep</text>
              <rect x="543.8016666666666" y="41.721599999999995" width="30.89666666666667" height="152.2784" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="559.25" y="214" textAnchor="middle">Oct</text>
              <rect x="593.635" y="44.22400000000001" width="30.89666666666667" height="149.77599999999998" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="609.0833333333334" y="214" textAnchor="middle">Nov</text>
            </svg>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Tier progress</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq warn lg"><Icon name="award" size={22} /></span>
              <div>
                <div className="b font-b text-md2">Gold → Platinum</div>
                <div className="sm text-sm2 m text-ink-3">52 of 60 active tenants</div>
              </div>
            </div>
            <div className="mt-3"><div className="prog warn"><i style={{ width: "87%" }} /></div></div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Commission</dt>
              <dd>20% → 25%</dd>
              <dt>Co-marketing</dt>
              <dd>Quarterly</dd>
              <dt>Support</dt>
              <dd>Priority queue</dd>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
}
