/* Super Admin · API keys & webhooks
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function ApiKeysWebhooks() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>{"API keys & webhooks"}</h1>
          <div className="sub">Platform-level credentials and event subscriptions</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="key" size={17} />
            <span>Create key</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>API keys</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Key</th>
                    <th>Scope</th>
                    <th>Last used</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Billing service</b></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">sk_live_••••4f2a</span></td>
                    <td><span className="tag">billing:*</span></td>
                    <td>2 min ago</td>
                    <td>
                      <button className="btn sm">
                        <Icon name="refresh" size={15} />
                        <span>Rotate</span>
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td><b>Analytics export</b></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">sk_live_••••91bc</span></td>
                    <td><span className="tag">reports:read</span></td>
                    <td>1 h ago</td>
                    <td>
                      <button className="btn sm">
                        <Icon name="refresh" size={15} />
                        <span>Rotate</span>
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td><b>Partner portal</b></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">sk_live_••••0d7e</span></td>
                    <td><span className="tag">tenants:read</span></td>
                    <td>Yesterday</td>
                    <td>
                      <button className="btn sm">
                        <Icon name="refresh" size={15} />
                        <span>Rotate</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Webhook endpoints</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Endpoint</th>
                    <th>Events</th>
                    <th>Success</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="font-[family-name:var(--mono)] text-sm2 sm">https://hooks.erp.example.com/sapience</span>
                    </td>
                    <td><span className="sm text-sm2">tenant.*, subscription.*</span></td>
                    <td>99.8%</td>
                    <td><span className="badge ok">Healthy</span></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">https://bi.internal/ingest</span></td>
                    <td><span className="sm text-sm2">order.created</span></td>
                    <td>97.1%</td>
                    <td><span className="badge warn">Degraded</span></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">https://crm.example.com/wh</span></td>
                    <td><span className="sm text-sm2">subscription.updated</span></td>
                    <td>100%</td>
                    <td><span className="badge ok">Healthy</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Signed payload example</h3></div></div>
          <div className="card-b">
            <div className="font-[family-name:var(--mono)] text-sm2 sm" style={{ background: "#15191C", color: "#D7DEE3", borderRadius: "12px", padding: "14px 16px", whiteSpace: "pre-wrap", lineHeight: "1.65", overflow: "auto" }}>
              {"POST /sapience  HTTP/1.1 Sapience-Signature: t=1795071690,v1=5257a8… Idempotency-Key: evt_1Q8xKd2 { \"type\": \"subscription.updated\", \"data\": { \"tenant_id\": \"tn_6fx1\", \"plan\": \"professional\" } }"}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Dead-letter queue</h3></div></div>
          <div className="card-b">
            <div className="li">
              <span className="sq bad"><Icon name="alert" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">
                  <span className="font-[family-name:var(--mono)] text-sm2 sm">evt_9K1… order.created</span>
                </div>
                <div className="s">5 attempts · 410 Gone</div>
              </div>
              <div className="r">
                <button className="btn sm">
                  <Icon name="refresh" size={15} />
                  <span>Replay</span>
                </button>
              </div>
            </div>
            <div className="li">
              <span className="sq bad"><Icon name="alert" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">
                  <span className="font-[family-name:var(--mono)] text-sm2 sm">evt_9J7… payment.succeeded</span>
                </div>
                <div className="s">5 attempts · timeout</div>
              </div>
              <div className="r">
                <button className="btn sm">
                  <Icon name="refresh" size={15} />
                  <span>Replay</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
