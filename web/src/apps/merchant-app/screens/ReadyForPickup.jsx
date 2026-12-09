/* Merchant app · Ready for pickup
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function ReadyForPickup() {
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
        <div className="ps-h">
          <h2>Ready</h2>
          <Act as="button" go="/merchant-app/branch-selector" className="ctx-btn" style={{ height: "34px", fontSize: "12px" }}>
            <Icon name="store" size={14} />
            Downtown
            <Icon name="chevD" size={13} />
          </Act>
        </div>
        <div className="ps-b">
          <div className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10487</b>
                <span className="xs text-xs2 m text-ink-3">waiting 2 min</span>
              </div>
              <div className="xs text-xs2 m text-ink-3">Daniel Kim · Pickup</div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-[family-name:var(--mono)] text-sm2 b font-b lg text-[18px]">4821</span>
                <Act as="button" toast="Order completed" className="btn sm primary"><span>Hand over</span></Act>
              </div>
            </div>
          </div>
          <div className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10491</b>
                <span className="xs warn-t b">waiting 6 min</span>
              </div>
              <div className="xs text-xs2 m text-ink-3">Marco Rossi · Curbside · Blue Tesla bay 2</div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-[family-name:var(--mono)] text-sm2 b font-b lg text-[18px]">1177</span>
                <Act as="button" toast="Order completed" className="btn sm primary"><span>Hand over</span></Act>
              </div>
            </div>
          </div>
          <div className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10488</b>
                <span className="xs text-xs2 m text-ink-3">waiting 1 min</span>
              </div>
              <div className="xs text-xs2 m text-ink-3">Uber Eats · Courier pickup</div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-[family-name:var(--mono)] text-sm2 b font-b lg text-[18px]">UE-88K</span>
                <Act as="button" toast="Order completed" className="btn sm primary"><span>Hand over</span></Act>
              </div>
            </div>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/merchant-app/dashboard">
            <Icon name="home" size={23} />
            Today
          </Act>
          <Act as="a" go="/merchant-app/incoming-orders" className="on">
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
          <Act as="a" go="/merchant-app/profile-permissions">
            <Icon name="user" size={23} />
            Me
          </Act>
        </nav>
      </div>
    </>
  );
}
