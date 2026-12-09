/* Customer app · Payment
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function Payment() {
  return (
    <>
      <div className="tw tw-cx b-pill nav-dark ap-root" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#FDBA74", "--t-bg": "#FFF8F1", "--t-surface": "#FFFFFF", "--t-soft": "#FFEEDD", "--t-ink": "#2B1A10", "--t-ink2": "#5C4033", "--t-muted": "#8D7462", "--t-line": "#F2E0CC", "--t-pri": "#EA580C", "--t-pri-ink": "#FFFFFF", "--t-acc": "#7C3F1D", "--t-acc-ink": "#FFFFFF", "--t-dark": "#3B2314", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
        <div className="ap">
          <div className="ps-sb">
            <span>9:41</span>
            <span className="r">
              <Icon name="signal" size={16} />
              <Icon name="wifi" size={16} />
              <Icon name="battery" size={22} />
            </span>
          </div>
          <div className="cx-h">
            <Act as="button" go="/customer-app/checkout" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">Payment</div>
          </div>
          <div className="ps-b">
            <div className="cx-grp" style={{ marginTop: "4px" }}>Wallets</div>
            <Choice as="div" item=":scope>.opt" className="opts">
              <div className="opt on">
                <div className="flex items-center gap-3">
                  <span className="cx-t t-yellow"><Icon name="phone" size={20} /></span>
                  <div>
                    <b className="sm text-sm2">Apple Pay</b>
                    <div className="xs text-xs2 mut">Pay with Face ID</div>
                  </div>
                </div>
              </div>
              <div className="opt">
                <div className="flex items-center gap-3">
                  <span className="cx-t t-blue"><Icon name="globe" size={20} /></span>
                  <div>
                    <b className="sm text-sm2">Google Pay</b>
                    <div className="xs text-xs2 mut">Linked to aisha@gmail</div>
                  </div>
                </div>
              </div>
            </Choice>
            <div className="cx-grp">{"Cards & balance"}</div>
            <Choice as="div" item=":scope>.opt" className="opts">
              <div className="opt">
                <div className="flex items-center gap-3">
                  <span className="cx-t t-teal"><Icon name="card" size={20} /></span>
                  <div>
                    <b className="sm text-sm2">Visa •• 4242</b>
                    <div className="xs text-xs2 mut">Expires 08/28</div>
                  </div>
                </div>
              </div>
              <div className="opt">
                <div className="flex items-center gap-3">
                  <span className="cx-t t-green"><Icon name="wallet" size={20} /></span>
                  <div>
                    <b className="sm text-sm2">Restaurant wallet</b>
                    <div className="xs text-xs2 mut">$18.40 balance</div>
                  </div>
                </div>
              </div>
              <div className="opt">
                <div className="flex items-center gap-3">
                  <span className="cx-t t-orange"><Icon name="plus" size={20} /></span>
                  <div>
                    <b className="sm text-sm2">Add new card</b>
                    <div className="xs text-xs2 mut">Visa, Mastercard, Amex</div>
                  </div>
                </div>
              </div>
            </Choice>
          </div>
          <div className="ps-scrim" />
          <div className="sheet" style={{ background: "#F2F2F4", color: "#111" }}>
            <div className="flex items-center justify-between">
              <b className="lg text-[18px]">{" Pay"}</b>
              <span className="xs text-xs2" style={{ color: "#666" }}>Cancel</span>
            </div>
            <div className="card mt-3 p-3" style={{ background: "#fff" }}>
              <div className="flex items-center gap-2.5">
                <Icon name="card" size={20} />
                <div className="f1 flex-1 min-w-0">
                  <div className="sm text-sm2 b font-b">Apple Card</div>
                  <div className="xs text-xs2" style={{ color: "#666" }}>•••• 1881</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span style={{ color: "#666" }}>Pay Masala House</span>
              <b>$43.22</b>
            </div>
            <Act as="div" go="/customer-app/order-success" className="text-center mt-4" style={{ cursor: "pointer" }}>
              <Icon name="fingerprint" size={44} />
              <div className="xs text-xs2 mt-1" style={{ color: "#666" }}>Confirm with Face ID</div>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}
