/* Support & Partner · Case detail
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function CaseDetail() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Cases
            <Icon name="chevR" size={12} />
            #48812
          </div>
          <h1>#48812 · Menu sync to Uber Eats failing</h1>
          <div className="sub">{"Saffron & Sage · opened 2h ago via in-app chat"}</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" go="/support-partner/access-request" className="btn">
            <Icon name="key" size={17} />
            <span>Request access</span>
          </Act>
          <Act as="button" go="/support-partner/escalation-queue" className="btn">
            <Icon name="arrowUR" size={17} />
            <span>Escalate</span>
          </Act>
          <Act as="button" toast="Case resolved · CSAT survey sent" className="btn primary">
            <Icon name="check" size={17} />
            <span>Resolve</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-b flex flex-col gap-4">
            <div className="flex items-center gap-3 top items-start">
              <span className="av" style={{ background: "#2E8B57" }}>MP</span>
              <div className="f1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <b className="sm text-sm2">Maya Patel</b>
                  <span className="xs text-xs2 m text-ink-3">10:12 AM</span>
                </div>
                <div className="mt-1 sm text-sm2" style={{ background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "12px", padding: "10px 12px" }}>
                  Hi! Since this morning our menu changes aren’t showing on Uber Eats. Prices are still the old ones and customers are complaining.
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 top items-start">
              <span className="av" style={{ background: "#C2501A" }}>PS</span>
              <div className="f1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <b className="sm text-sm2">Priya Shah</b>
                  <span className="xs text-xs2 m text-ink-3">10:26 AM</span>
                </div>
                <div className="mt-1 sm text-sm2" style={{ background: "var(--pri-50)", border: "1px solid var(--line)", borderRadius: "12px", padding: "10px 12px" }}>
                  Thanks Maya — I can see the last successful sync was yesterday 11:40 PM. Could you approve read-only access so I can check the integration logs?
                </div>
              </div>
            </div>
            <div className="text-center xs text-xs2 m text-ink-3">
              <Icon name="shield" size={13} />
              {" Maya Patel granted read-only access for 30 minutes. · 10:31 AM"}
            </div>
            <div className="flex items-center gap-3 top items-start">
              <span className="av" style={{ background: "#C2501A" }}>PS</span>
              <div className="f1 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <b className="sm text-sm2">Priya Shah</b>
                  <span className="badge warn nd">Internal note</span>
                  <span className="xs text-xs2 m text-ink-3">10:44 AM</span>
                </div>
                <div className="mt-1 sm text-sm2" style={{ background: "var(--warn-50)", border: "1px solid var(--line)", borderRadius: "12px", padding: "10px 12px" }}>
                  Internal: Uber Eats returned 401 — OAuth token expired after their password reset. Need tenant to reconnect.
                </div>
              </div>
            </div>
            <div className="card tint" style={{ padding: "10px" }}>
              <Choice as="div" item=":scope>button" className="seg" role="tablist">
                <button className="on" role="tab">Reply</button>
                <button role="tab">Internal note</button>
              </Choice>
              <textarea className="ta mt-2" rows="3" placeholder="Write a reply… use / for macros" />
              <div className="flex items-center justify-between mt-2">
                <button className="btn sm ghost">
                  <Icon name="zap" size={15} />
                  <span>Macros</span>
                </button>
                <div className="flex items-center gap-2">
                  <button className="btn sm ghost icon"><Icon name="image" size={15} /></button>
                  <Act as="button" toast="Reply sent" className="btn sm primary">
                    <Icon name="send" size={15} />
                    <span>Send</span>
                  </Act>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Details</h3></div></div>
            <div className="card-b">
              <dl className="kv">
                <dt>Status</dt>
                <dd><span className="badge warn">In progress</span></dd>
                <dt>Priority</dt>
                <dd><span className="badge bad">High</span></dd>
                <dt>Category</dt>
                <dd>Integrations</dd>
                <dt>Assignee</dt>
                <dd>
                  <div className="cell">
                    <span className="av" style={{ background: "#C2501A" }}>PS</span>
                    <div className="f1 flex-1 min-w-0"><div className="t trunc">Priya Shah</div></div>
                  </div>
                </dd>
                <dt>SLA</dt>
                <dd><span className="warn-t b font-b">Resolve in 1h 12m</span></dd>
                <dt>Channel</dt>
                <dd>In-app chat</dd>
              </dl>
            </div>
          </div>
          <div className="card">
            <div className="card-h">
              <div><h3>Tenant</h3></div>
              <div className="flex items-center gap-2">
                <button className="btn sm ghost icon"><Icon name="arrowUR" size={15} /></button>
              </div>
            </div>
            <div className="card-b">
              <div className="cell">
                <span className="av" style={{ background: "#BE3D6B" }}>{"S&"}</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">{"Saffron & Sage"}</div>
                  <div className="s trunc">Professional · 4 locations · health 86</div>
                </div>
              </div>
              <div className="dvd" />
              <dl className="kv">
                <dt>Owner</dt>
                <dd>Maya Patel</dd>
                <dt>Open cases</dt>
                <dd>1</dd>
                <dt>Last 90d</dt>
                <dd>3 cases · CSAT 5.0</dd>
              </dl>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Suggested articles</h3></div></div>
            <div className="card-b">
              <div className="li">
                <span className="sq n"><Icon name="book" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Reconnecting Uber Eats after password change</div>
                  <div className="s">Knowledge base</div>
                </div>
                <div className="r"><button className="btn sm"><span>Send</span></button></div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="book" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Menu sync troubleshooting</div>
                  <div className="s">Knowledge base</div>
                </div>
                <div className="r"><button className="btn sm"><span>Send</span></button></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
