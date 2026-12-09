/* Waiter app · Table payment
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function TablePayment() {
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
          <Act as="button" go="/waiter-app/split-bill" className="hb" aria-label="Back"><Icon name="chevL" size={20} /></Act>
          <h2>Payment</h2>
        </div>
        <div className="ps-b">
          <div className="text-center" style={{ paddingTop: "8px" }}>
            <div className="xs text-xs2 m text-ink-3">Seat 2 · Table 6</div>
            <div style={{ fontSize: "44px", fontWeight: "750" }} className="tnum">$17.38</div>
          </div>
          <div className="card mt-4">
            <div className="card-b">
              <div className="b font-b sm text-sm2 mb-2">Guest adds tip</div>
              <div className="grid gap-4 grid-cols-4" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "8px" }}>
                <button className="btn">None</button>
                <button className="btn">15%</button>
                <button className="btn soft">18%</button>
                <button className="btn">20%</button>
              </div>
              <div className="sumrow tot">
                <span>Total with tip</span>
                <span>$20.51</span>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <div className="sq" style={{ width: "120px", height: "120px", borderRadius: "60px", margin: "auto", background: "var(--pri-50)" }}>
              <Icon name="wifi" size={52} />
            </div>
            <div className="b font-b mt-3">Hold card near phone</div>
            <div className="xs text-xs2 m text-ink-3">Tap to Pay · contactless</div>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <button className="btn f1 flex-1 min-w-0">
              <Icon name="qr" size={17} />
              <span>Show QR</span>
            </button>
            <button className="btn f1 flex-1 min-w-0">
              <Icon name="cash" size={17} />
              <span>Cash</span>
            </button>
            <Act as="button" go="/waiter-app/split-bill" className="btn f1 flex-1 min-w-0">
              <Icon name="split" size={17} />
              <span>Split</span>
            </Act>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/waiter-app/table-map">
            <Icon name="table" size={23} />
            Tables
          </Act>
          <Act as="a" go="/waiter-app/table-order">
            <Icon name="bag" size={23} />
            Order
          </Act>
          <Act as="a" go="/waiter-app/table-payment" className="on">
            <Icon name="card" size={23} />
            Pay
          </Act>
          <Act as="a" go="/waiter-app/waiter-login">
            <Icon name="user" size={23} />
            Shift
          </Act>
        </nav>
      </div>
    </>
  );
}
