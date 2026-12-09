/* Merchant app · Order details
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function OrderDetails() {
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
          <Act as="button" go="/merchant-app/incoming-orders" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>#SR-10492</h2>
          <button className="hb"><Icon name="printer" size={18} /></button>
        </div>
        <div className="ps-b">
          <div className="flex items-center justify-between">
            <div>
              <div className="xs text-xs2 m text-ink-3">Website · Delivery · 12:41 PM</div>
              <div className="b font-b">Aisha Khan</div>
            </div>
            <span className="badge info">New</span>
          </div>
          <div className="alert warn mt-3 sm text-sm2">
            <Icon name="msg" size={16} />
            <span>“Ring the side door — baby sleeping”</span>
          </div>
          <div className="mt-3">
            <div className="mrow">
              <span className="sq n" style={{ width: "30px", height: "30px" }}>2</span>
              <div className="f1 flex-1 min-w-0">
                <div className="sm text-sm2 b font-b">Smash Burger Deluxe</div>
                <div className="xs warn-t b">Double · + Cheese, + Bacon · NO ONION</div>
              </div>
              <b className="sm text-sm2">$28.00</b>
            </div>
            <div className="mrow">
              <span className="sq n" style={{ width: "30px", height: "30px" }}>1</span>
              <div className="f1 flex-1 min-w-0"><div className="sm text-sm2 b font-b">Loaded Truffle Fries</div></div>
              <b className="sm text-sm2">$7.00</b>
            </div>
            <div className="mrow">
              <span className="sq n" style={{ width: "30px", height: "30px" }}>2</span>
              <div className="f1 flex-1 min-w-0">
                <div className="sm text-sm2 b font-b">Fresh Mint Lemonade</div>
                <div className="xs warn-t b">Less sugar</div>
              </div>
              <b className="sm text-sm2">$9.00</b>
            </div>
          </div>
          <div className="mt-3">
            <div className="sumrow sm text-sm2">
              <span className="text-ink-2">Subtotal</span>
              <span>$48.00</span>
            </div>
            <div className="sumrow sm text-sm2">
              <span className="text-ink-2">Delivery</span>
              <span>$3.99</span>
            </div>
            <div className="sumrow sm text-sm2">
              <span className="text-ink-2">Tax</span>
              <span>$4.14</span>
            </div>
            <div className="sumrow sm text-sm2">
              <span className="text-ink-2">Tip</span>
              <span>$6.00</span>
            </div>
            <div className="sumrow tot">
              <span>Paid · Visa</span>
              <span>$58.83</span>
            </div>
          </div>
        </div>
        <div className="ps-f">
          <div className="flex items-center gap-2">
            <Act as="button" go="/merchant-app/accept-reject" className="btn lg danger f1 flex-1 min-w-0">
              <span>Reject</span>
            </Act>
            <Act as="button" go="/merchant-app/preparation-status" className="btn lg primary f1 flex-1 min-w-0">
              <Icon name="check" size={17} />
              <span>Accept</span>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}
