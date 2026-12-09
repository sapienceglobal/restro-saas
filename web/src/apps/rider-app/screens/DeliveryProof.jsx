/* Rider app · Delivery proof
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function DeliveryProof() {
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
          <Act as="button" go="/rider-app/route-handoff" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Proof of delivery</h2>
        </div>
        <div className="ps-b">
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button className="on" role="tab">Photo</button>
            <button role="tab">PIN</button>
            <button role="tab">Signature</button>
          </Choice>
          <div className="mt-4" style={{ height: "260px", borderRadius: "18px", background: "linear-gradient(160deg,#5B4B3A,#2E2721)", position: "relative", display: "grid", placeItems: "center", color: "#fff" }}>
            <div className="text-center">
              <div style={{ fontSize: "64px" }}>🛍️</div>
              <div className="xs text-xs2" style={{ opacity: ".8" }}>Bag at door · 55 Valencia St</div>
            </div>
            <span className="badge nd" style={{ position: "absolute", left: "12px", bottom: "12px", background: "rgba(0,0,0,.5)", color: "#fff" }}>
              1:18 PM · 37.7649, −122.4219
            </span>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <button className="btn f1 flex-1 min-w-0">
              <Icon name="camera" size={17} />
              <span>Retake</span>
            </button>
            <button className="btn f1 flex-1 min-w-0">
              <Icon name="edit" size={17} />
              <span>Add note</span>
            </button>
          </div>
          <div className="card tint mt-4">
            <div className="card-b">
              <div className="b font-b sm text-sm2">Customer PIN (optional)</div>
              <div className="flex items-center gap-2 mt-2">
                <input className="inp text-center" style={{ height: "48px", fontSize: "20px", fontWeight: "700" }} defaultValue="4" />
                <input className="inp text-center" style={{ height: "48px", fontSize: "20px", fontWeight: "700" }} defaultValue="8" />
                <input className="inp text-center" style={{ height: "48px", fontSize: "20px", fontWeight: "700" }} defaultValue="2" />
                <input className="inp text-center" style={{ height: "48px", fontSize: "20px", fontWeight: "700" }} defaultValue="1" />
                <span className="ok-t"><Icon name="checkc" size={22} /></span>
              </div>
            </div>
          </div>
        </div>
        <div className="ps-f">
          <Act as="button" go="/rider-app/assigned-deliveries" toast="Delivered! +$7.80" className="btn primary lg btn-block">
            <Icon name="check" size={17} />
            <span>Complete delivery</span>
          </Act>
        </div>
      </div>
    </>
  );
}
