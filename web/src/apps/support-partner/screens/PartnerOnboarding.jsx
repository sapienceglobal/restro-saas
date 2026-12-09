/* Support & Partner · Partner onboarding
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice } from "@/components/admin/runtime";

export default function PartnerOnboarding() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Onboard a restaurant</h1>
          <div className="sub">Create a tenant on behalf of your client</div>
        </div>
      </div>
      <div className="mb-4">
        <div className="steps">
          <span className="step done">
            <i><Icon name="check" size={13} /></i>
            <span className="hide-m">Restaurant</span>
          </span>
          <span className="step-sep done" />
          <span className="step now">
            <i>2</i>
            <span className="hide-m">Plan</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>3</i>
            <span className="hide-m">Access</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>4</i>
            <span className="hide-m">Invite owner</span>
          </span>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>Choose plan</h3></div></div>
          <div className="card-b">
            <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
              <div className="opt">
                <div className="b font-b">Starter</div>
                <div className="lg text-[18px] b font-b mt-1">
                  $49
                  <span className="sm text-sm2 m text-ink-3">/mo</span>
                </div>
                <div className="xs text-xs2 m text-ink-3 mt-1">Launch your branded ordering site</div>
              </div>
              <div className="opt on">
                <div className="b font-b">Growth</div>
                <div className="lg text-[18px] b font-b mt-1">
                  $199
                  <span className="sm text-sm2 m text-ink-3">/mo</span>
                </div>
                <div className="xs text-xs2 m text-ink-3 mt-1">{"Run front & back of house"}</div>
              </div>
              <div className="opt">
                <div className="b font-b">Professional</div>
                <div className="lg text-[18px] b font-b mt-1">
                  $499
                  <span className="sm text-sm2 m text-ink-3">/mo</span>
                </div>
                <div className="xs text-xs2 m text-ink-3 mt-1">Scale across locations</div>
              </div>
            </Choice>
            <div className="mt-4">
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Apply partner coupon PARTNER20</div>
                  <div className="d">20% off forever</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Bill partner instead of restaurant</div>
                  <div className="d">Consolidated invoice to agency</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Summary</h3></div></div>
          <div className="card-b">
            <dl className="kv">
              <dt>Restaurant</dt>
              <dd>Little Lisbon</dd>
              <dt>Owner</dt>
              <dd>ines@littlelisbon.pt</dd>
              <dt>Plan</dt>
              <dd>Growth · monthly</dd>
              <dt>Price</dt>
              <dd>$159.20/mo after coupon</dd>
            </dl>
            <div className="mt-4">
              <button className="btn primary btn-block">
                <Icon name="arrowR" size={17} />
                <span>Continue</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
