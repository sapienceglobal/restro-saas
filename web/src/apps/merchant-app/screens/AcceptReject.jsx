/* Merchant app · Accept / reject
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function AcceptReject() {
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
          <Act as="button" go="/merchant-app/order-details" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>#SR-10492</h2>
        </div>
        <div className="ps-b">
          <div style={{ opacity: ".35" }}>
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
              </div>
            </Act>
          </div>
        </div>
        <div className="ps-scrim" />
        <div className="sheet">
          <h3>Accept order</h3>
          <p className="xs text-xs2 m text-ink-3 mt-1">How long until it’s ready?</p>
          <div className="grid gap-4 grid-cols-4 mt-3" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "8px" }}>
            <button className="btn">10m</button>
            <button className="btn soft">15m</button>
            <button className="btn">20m</button>
            <button className="btn">30m</button>
          </div>
          <Act as="button" go="/merchant-app/preparation-status" toast="Accepted · ticket sent to kitchen" className="btn primary lg btn-block mt-4">
            <Icon name="check" size={17} />
            <span>Accept · ready in 15 min</span>
          </Act>
          <div className="dvd" />
          <div className="b font-b sm text-sm2 mb-2">Or reject with reason</div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip">Too busy</button>
            <button className="chip">Item unavailable</button>
            <button className="chip">Closing soon</button>
            <button className="chip">Other</button>
          </Choice>
          <button className="btn danger lg btn-block mt-3"><span>{"Reject & refund"}</span></button>
        </div>
      </div>
    </>
  );
}
