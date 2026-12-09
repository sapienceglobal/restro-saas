/* Merchant Admin · Order timeline
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function OrderTimeline() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Orders
            <Icon name="chevR" size={12} />
            #SR-10492
            <Icon name="chevR" size={12} />
            Timeline
          </div>
          <h1>Order #SR-10492 · Timeline</h1>
          <div className="sub">Immutable audit of status, payment and system events</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export log</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>Events</h3></div></div>
          <div className="card-b">
            <div className="tl">
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Delivered — proof captured</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">1:24 PM</div>
                </div>
                <div className="td">Photo + PIN 4821 · Rider Zara Ali</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Rider picked up order</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">1:02 PM</div>
                </div>
                <div className="td">Pickup code verified at counter</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Marked ready by Expo</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:58 PM</div>
                </div>
                <div className="td">KDS Expo station · Kai Nakamura</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Kitchen ticket bumped (Grill)</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:56 PM</div>
                </div>
                <div className="td">2 × Smash Burger · 11m 40s</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Order accepted</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:42 PM</div>
                </div>
                <div className="td">Jordan Blake · quoted 35–45 min</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">payment.succeeded webhook verified</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:41 PM</div>
                </div>
                <div className="td">Signature valid · pi_3Q8x…7Kd · $58.83</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Order created</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:41 PM</div>
                </div>
                <div className="td">Website · cart quote q_77a1 re-validated (prices unchanged)</div>
              </div>
              <div className="tl-i">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Checkout started</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:38 PM</div>
                </div>
                <div className="td">Guest session → signed in via OTP</div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Event detail</h3></div></div>
          <div className="card-b">
            <div className="font-[family-name:var(--mono)] text-sm2 sm" style={{ background: "var(--sunken)", borderRadius: "12px", padding: "14px", whiteSpace: "pre-wrap", lineHeight: "1.6" }}>
              {"{ \"event\": \"order.status_changed\", \"order_id\": \"ord_SR-10492\", \"tenant_id\": \"tn_saffron\", \"location_id\": \"loc_dt\", \"from\": \"ready\", \"to\": \"picked_up\", \"actor\": { \"type\": \"rider\", \"id\": \"rd_118\" }, \"at\": \"2026-11-19T13:02:11Z\" }"}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
