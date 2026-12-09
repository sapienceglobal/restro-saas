/* Super Admin · Security dashboard
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function SecurityDashboard() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Security</h1>
          <div className="sub">Threats, auth and compliance posture</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="refresh" size={17} />
            <span>Run scan</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Blocked requests (WAF)
            <span className="sq"><Icon name="shield" size={17} /></span>
          </div>
          <div className="v">48,210</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+12% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Failed logins
            <span className="sq"><Icon name="lock" size={17} /></span>
          </div>
          <div className="v">1,284</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-8% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            MFA adoption (owners)
            <span className="sq"><Icon name="key" size={17} /></span>
          </div>
          <div className="v">91%</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+3 pt "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Open vulns (high)
            <span className="sq"><Icon name="alert" size={17} /></span>
          </div>
          <div className="v">0</div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Security events</h3></div></div>
          <div className="card-b">
            <div className="tl">
              <div className="tl-i bad">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Credential stuffing blocked</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">09:22</div>
                </div>
                <div className="td">2,140 attempts from 38 IPs · rate limited</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">New admin login from new country</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">08:10</div>
                </div>
                <div className="td">Lena F. · Berlin · MFA passed</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">API key rotated</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Yesterday</div>
                </div>
                <div className="td">Billing service</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Tenant isolation test suite</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Yesterday</div>
                </div>
                <div className="td">1,204 checks passed</div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Compliance</h3></div></div>
          <div className="card-b">
            <div className="li">
              <span className="sq n"><Icon name="shield" size={18} /></span>
              <div className="f1 flex-1 min-w-0"><div className="t trunc">SOC 2 Type II</div></div>
              <div className="r"><span className="badge">In audit</span></div>
            </div>
            <div className="li">
              <span className="sq n"><Icon name="shield" size={18} /></span>
              <div className="f1 flex-1 min-w-0"><div className="t trunc">PCI DSS (SAQ A)</div></div>
              <div className="r"><span className="badge warn">Pending</span></div>
            </div>
            <div className="li">
              <span className="sq n"><Icon name="shield" size={18} /></span>
              <div className="f1 flex-1 min-w-0"><div className="t trunc">GDPR DPA</div></div>
              <div className="r"><span className="badge ok">Active</span></div>
            </div>
            <div className="li">
              <span className="sq n"><Icon name="shield" size={18} /></span>
              <div className="f1 flex-1 min-w-0"><div className="t trunc">Pen test (annual)</div></div>
              <div className="r"><span className="badge ok">Passed</span></div>
            </div>
            <div className="alert info">
              <Icon name="info" size={18} />
              <div className="f1 flex-1 min-w-0">Do not claim compliance until independently assessed.</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
