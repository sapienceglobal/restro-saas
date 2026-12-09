/* Super Admin · Payment provider configuration
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function PaymentProviderConfiguration() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Payment providers</h1>
          <div className="sub">{"Platform billing & tenant settlement gateways"}</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add provider</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="card" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Stripe</div>
                <div className="sm text-sm2 m text-ink-3">Platform billing + Connect</div>
              </div>
              <span className="badge ok">Connected</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Regions</dt>
              <dd>US, EU, UK, CA, AU, SG</dd>
              <dt>Mode</dt>
              <dd>Live</dd>
              <dt>Webhook</dt>
              <dd>
                {"Verified "}
                <Icon name="check" size={14} />
              </dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="card" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Adyen</div>
                <div className="sm text-sm2 m text-ink-3">Enterprise tenants</div>
              </div>
              <span className="badge ok">Connected</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Regions</dt>
              <dd>Global</dd>
              <dt>Mode</dt>
              <dd>Live</dd>
              <dt>Webhook</dt>
              <dd>
                {"Verified "}
                <Icon name="check" size={14} />
              </dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="card" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Razorpay</div>
                <div className="sm text-sm2 m text-ink-3">Tenant settlement</div>
              </div>
              <span className="badge ok">Connected</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Regions</dt>
              <dd>India</dd>
              <dt>Mode</dt>
              <dd>Live</dd>
              <dt>Webhook</dt>
              <dd>
                {"Verified "}
                <Icon name="check" size={14} />
              </dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="card" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Mercado Pago</div>
                <div className="sm text-sm2 m text-ink-3">Tenant settlement</div>
              </div>
              <span className="badge warn">Pending</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Regions</dt>
              <dd>MX, BR, AR</dd>
              <dt>Mode</dt>
              <dd>Test</dd>
              <dt>Webhook</dt>
              <dd>—</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="card" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Checkout.com</div>
                <div className="sm text-sm2 m text-ink-3">Tenant settlement</div>
              </div>
              <span className="badge">Disabled</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Regions</dt>
              <dd>Middle East</dd>
              <dt>Mode</dt>
              <dd>Test</dd>
              <dt>Webhook</dt>
              <dd>—</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="card" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">PayPal</div>
                <div className="sm text-sm2 m text-ink-3">Wallet option</div>
              </div>
              <span className="badge ok">Connected</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Regions</dt>
              <dd>Global</dd>
              <dt>Mode</dt>
              <dd>Live</dd>
              <dt>Webhook</dt>
              <dd>
                {"Verified "}
                <Icon name="check" size={14} />
              </dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
      </div>
      <div className="alert mt-4 info">
        <Icon name="shield" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>PCI scope</b>
          Only hosted fields / redirects are used. Card data never touches Sapience servers; tokens only.
        </div>
      </div>
    </>
  );
}
