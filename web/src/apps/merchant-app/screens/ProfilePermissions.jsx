/* Merchant app · Profile / permissions
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function ProfilePermissions() {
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
        <div className="ps-h big"><h2>Me</h2></div>
        <div className="ps-b">
          <div className="flex items-center gap-3 mb-4">
            <span className="av lg" style={{ background: "#2E8B57" }}>MP</span>
            <div>
              <div className="b font-b">Maya Patel</div>
              <div className="xs text-xs2 m text-ink-3">Owner · all locations</div>
            </div>
          </div>
          <div className="card">
            <div className="card-b">
              <div className="flex items-center justify-between sm text-sm2" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <span className="text-ink-2">Orders</span>
                <b>Full access</b>
              </div>
              <div className="flex items-center justify-between sm text-sm2" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <span className="text-ink-2">Refunds</span>
                <b>Unlimited</b>
              </div>
              <div className="flex items-center justify-between sm text-sm2" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <span className="text-ink-2">Menu</span>
                <b>{"Edit & publish"}</b>
              </div>
              <div className="flex items-center justify-between sm text-sm2" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <span className="text-ink-2">Reports</span>
                <b>All locations</b>
              </div>
              <div className="flex items-center justify-between sm text-sm2" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <span className="text-ink-2">Staff</span>
                <b>{"Invite & edit"}</b>
              </div>
              <div className="flex items-center justify-between sm text-sm2" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                <span className="text-ink-2">Billing</span>
                <b>Owner only</b>
              </div>
            </div>
          </div>
          <Act as="div" go="/merchant-app/notifications" className="li">
            <span className="sq n"><Icon name="bell" size={18} /></span>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">Notifications</div>
            <Icon name="chevR" size={16} />
          </Act>
          <Act as="div" go="/merchant-app/offline-sync-status" className="li">
            <span className="sq n"><Icon name="refresh" size={18} /></span>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">{"Offline & sync"}</div>
            <Icon name="chevR" size={16} />
          </Act>
          <div className="li">
            <span className="sq n"><Icon name="fingerprint" size={18} /></span>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">Face ID unlock</div>
            <Icon name="chevR" size={16} />
          </div>
          <Act as="div" go="/merchant-app/sign-in-mfa" className="li">
            <span className="sq n"><Icon name="logout" size={18} /></span>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">Sign out</div>
            <Icon name="chevR" size={16} />
          </Act>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/merchant-app/dashboard">
            <Icon name="home" size={23} />
            Today
          </Act>
          <Act as="a" go="/merchant-app/incoming-orders">
            <Icon name="bag" size={23} />
            Orders
            <span className="pill-count">3</span>
          </Act>
          <Act as="a" go="/merchant-app/menu-availability">
            <Icon name="book" size={23} />
            Menu
          </Act>
          <Act as="a" go="/merchant-app/daily-sales">
            <Icon name="chart" size={23} />
            Reports
          </Act>
          <Act as="a" go="/merchant-app/profile-permissions" className="on">
            <Icon name="user" size={23} />
            Me
          </Act>
        </nav>
      </div>
    </>
  );
}
