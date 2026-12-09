/* Super Admin · Email templates
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice } from "@/components/admin/runtime";

export default function EmailTemplates() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Email templates</h1>
          <div className="sub">Transactional emails · localized</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New template</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[260px_minmax(0,1fr)] mob:grid-cols-1">
        <div className="card !p-0">
          <div className="card-b">
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Welcome / verify email</span>
            </div>
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Trial ending</span>
            </div>
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Invoice paid</span>
            </div>
            <div className="sdr-i on">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Payment failed</span>
            </div>
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Account suspended</span>
            </div>
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Order receipt (tenant)</span>
            </div>
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Password reset</span>
            </div>
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Staff invitation</span>
            </div>
            <div className="sdr-i">
              <Icon name="mail" size={16} />
              <span className="f1 flex-1 min-w-0">Data export ready</span>
            </div>
          </div>
        </div>
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <div className="card">
            <div className="card-h">
              <div><h3>Payment failed · EN</h3></div>
              <div className="flex items-center gap-2">
                <button className="btn sm">
                  <Icon name="send" size={15} />
                  <span>Send test</span>
                </button>
              </div>
            </div>
            <div className="card-b">
              <div className="form">
                <div className="field">
                  <label>Subject</label>
                  <input className="inp" type="text" placeholder="" defaultValue={"Action needed: your {{plan_name}} payment failed"} />
                </div>
                <div className="field">
                  <label>Body (MJML / Handlebars)</label>
                  <textarea className="ta" rows="9" placeholder="" defaultValue={"Hi {{owner_first_name}},\n\nWe couldn’t process {{amount}} for {{tenant_name}}. We’ll retry on {{next_retry_date}}.\n\n{{#button url=billing_url}}Update payment method{{/button}}"} />
                </div>
                <div className="field">
                  <label>Locale</label>
                  <Choice as="div" item=":scope>.chip" className="chips">
                    <button className="chip on">EN</button>
                    <button className="chip">ES</button>
                    <button className="chip">FR</button>
                    <button className="chip">DE</button>
                    <button className="chip">HI</button>
                    <button className="chip">JA</button>
                  </Choice>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Preview</h3></div></div>
            <div className="card-b">
              <div className="mock">
                <div className="p-5">
                  <span className="logo">S</span>
                  <h3 className="mt-4">Action needed: your Professional payment failed</h3>
                  <p className="sm text-sm2 text-ink-2 mt-3">
                    Hi Jake,
                    <br />
                    <br />
                    {"We couldn’t process "}
                    <b>$499.00</b>
                    {" for "}
                    <b>Burger Republic</b>
                    {". We’ll retry on "}
                    <b>Nov 21</b>
                    .
                  </p>
                  <div className="mt-4"><span className="btn primary sm">Update payment method</span></div>
                  <hr />
                  <div className="xs text-xs2 m text-ink-3">Sapience RestaurantCloud · Manage email preferences</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
