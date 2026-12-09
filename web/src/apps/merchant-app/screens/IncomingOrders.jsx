/* Merchant app · Incoming orders
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function IncomingOrders() {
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
          <h2>Orders</h2>
          <Act as="button" go="/merchant-app/branch-selector" className="ctx-btn" style={{ height: "34px", fontSize: "12px" }}>
            <Icon name="store" size={14} />
            Downtown
            <Icon name="chevD" size={13} />
          </Act>
        </div>
        <div className="ps-b">
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button className="on" role="tab">New 2</button>
            <button role="tab">Active 5</button>
            <button role="tab">Ready 2</button>
            <button role="tab">Done</button>
          </Choice>
          <div className="mt-3">
            <Act as="div" go="/merchant-app/order-details" className="card mb10" style={{ cursor: "pointer", marginBottom: "10px" }}>
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>#SR-10492</b>
                  <span className="badge info">New</span>
                </div>
                <div className="flex items-center justify-between mt-1 xs text-xs2 m text-ink-3">
                  <span>Aisha Khan · Delivery</span>
                  <span>Just now</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="xs text-xs2">1 items · Web</span>
                  <b className="sm text-sm2">$42.50</b>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <Act as="button" go="/merchant-app/accept-reject" className="btn sm danger f1 flex-1 min-w-0">
                    <span>Reject</span>
                  </Act>
                  <Act as="button" go="/merchant-app/accept-reject" className="btn sm primary f1 flex-1 min-w-0">
                    <Icon name="check" size={15} />
                    <span>Accept</span>
                  </Act>
                </div>
              </div>
            </Act>
            <Act as="div" go="/merchant-app/order-details" className="card mb10" style={{ cursor: "pointer", marginBottom: "10px" }}>
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>#SR-10491</b>
                  <span className="badge info">New</span>
                </div>
                <div className="flex items-center justify-between mt-1 xs text-xs2 m text-ink-3">
                  <span>Marco Rossi · Pickup</span>
                  <span>6 min ago</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="xs text-xs2">4 items · App</span>
                  <b className="sm text-sm2">$18.75</b>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <Act as="button" go="/merchant-app/accept-reject" className="btn sm danger f1 flex-1 min-w-0">
                    <span>Reject</span>
                  </Act>
                  <Act as="button" go="/merchant-app/accept-reject" className="btn sm primary f1 flex-1 min-w-0">
                    <Icon name="check" size={15} />
                    <span>Accept</span>
                  </Act>
                </div>
              </div>
            </Act>
            <div className="flex items-center justify-between mt-5 mb-3">
              <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Preparing</h3>
            </div>
            <Act as="div" go="/merchant-app/order-details" className="card mb10" style={{ cursor: "pointer", marginBottom: "10px" }}>
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>#SR-10489</b>
                  <span className="badge warn">Preparing</span>
                </div>
                <div className="flex items-center justify-between mt-1 xs text-xs2 m text-ink-3">
                  <span>Liam Carter · Dine-in</span>
                  <span>18 min ago</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="xs text-xs2">5 items · QR table</span>
                  <b className="sm text-sm2">$27.00</b>
                </div>
              </div>
            </Act>
            <Act as="div" go="/merchant-app/order-details" className="card mb10" style={{ cursor: "pointer", marginBottom: "10px" }}>
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>#SR-10488</b>
                  <span className="badge warn">Preparing</span>
                </div>
                <div className="flex items-center justify-between mt-1 xs text-xs2 m text-ink-3">
                  <span>Sofia Mendes · Delivery</span>
                  <span>24 min ago</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="xs text-xs2">3 items · Uber Eats</span>
                  <b className="sm text-sm2">$88.40</b>
                </div>
              </div>
            </Act>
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
