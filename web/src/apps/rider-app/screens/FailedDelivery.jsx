/* Rider app · Failed delivery
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function FailedDelivery() {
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
          <h2>Delivery problem</h2>
        </div>
        <div className="ps-b">
          <div className="alert bad">
            <Icon name="alert" size={18} />
            <div>
              <b>Can’t complete #SR-10492?</b>
              Tell us what happened — the store will decide next steps.
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Reason</h3>
          </div>
          <Choice as="div" item=":scope>.opt" className="opts">
            <div className="opt on"><span className="sm text-sm2 b font-b">Customer not answering</span></div>
            <div className="opt"><span className="sm text-sm2 b font-b">Wrong / incomplete address</span></div>
            <div className="opt"><span className="sm text-sm2 b font-b">Unsafe location</span></div>
            <div className="opt"><span className="sm text-sm2 b font-b">Order damaged</span></div>
            <div className="opt"><span className="sm text-sm2 b font-b">Customer refused</span></div>
          </Choice>
          <div className="mt-4 card tint">
            <div className="card-b">
              <div className="flex items-center justify-between sm text-sm2">
                <span>Waited at door</span>
                <b className="font-[family-name:var(--mono)] text-sm2">05:12</b>
              </div>
              <div className="flex items-center justify-between sm text-sm2 mt-1">
                <span>Call attempts</span>
                <b>2</b>
              </div>
              <div className="flex items-center justify-between sm text-sm2 mt-1">
                <span>Photo</span>
                <span className="ok-t b font-b">Attached</span>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Next step</h3>
          </div>
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button className="on" role="tab">Return to store</button>
            <button role="tab">Wait 5 min more</button>
          </Choice>
        </div>
        <div className="ps-f">
          <Act as="button" toast="Store notified" className="btn danger solid lg btn-block">
            <Icon name="send" size={17} />
            <span>{"Report & notify store"}</span>
          </Act>
        </div>
      </div>
    </>
  );
}
