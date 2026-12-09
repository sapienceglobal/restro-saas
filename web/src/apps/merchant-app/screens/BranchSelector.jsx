/* Merchant app · Branch selector
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function BranchSelector() {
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
          <Act as="button" go="/merchant-app/sign-in-mfa" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Choose location</h2>
        </div>
        <div className="ps-b">
          <div className="inp-ic">
            <Icon name="search" size={17} />
            <input className="inp" placeholder="Search locations" defaultValue="" />
          </div>
          <div className="mt-3">
            <Act as="label" go="/merchant-app/dashboard" className="srow">
              <label className="ck">
                <input type="radio" name="br" />
                <span />
              </label>
              <span className="sq"><Icon name="layers" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t sm text-sm2">All locations</div>
                <div className="d">Owner view · consolidated</div>
              </div>
              <div className="text-right">
                <span className="badge ok">Open</span>
                <div className="xs text-xs2 m text-ink-3 mt-1">130 orders</div>
              </div>
            </Act>
            <Act as="label" go="/merchant-app/dashboard" className="srow">
              <label className="ck">
                <input type="radio" name="br" defaultChecked />
                <span />
              </label>
              <span className="sq"><Icon name="store" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t sm text-sm2">Downtown</div>
                <div className="d">214 Market Street</div>
              </div>
              <div className="text-right">
                <span className="badge ok">Open</span>
                <div className="xs text-xs2 m text-ink-3 mt-1">42 orders</div>
              </div>
            </Act>
            <Act as="label" go="/merchant-app/dashboard" className="srow">
              <label className="ck">
                <input type="radio" name="br" />
                <span />
              </label>
              <span className="sq"><Icon name="store" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t sm text-sm2">Riverside</div>
                <div className="d">88 Harbour Walk</div>
              </div>
              <div className="text-right">
                <span className="badge ok">Open</span>
                <div className="xs text-xs2 m text-ink-3 mt-1">31 orders</div>
              </div>
            </Act>
            <Act as="label" go="/merchant-app/dashboard" className="srow">
              <label className="ck">
                <input type="radio" name="br" />
                <span />
              </label>
              <span className="sq"><Icon name="store" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t sm text-sm2">Airport T2</div>
                <div className="d">Terminal 2, Gate C</div>
              </div>
              <div className="text-right">
                <span className="badge warn">Busy</span>
                <div className="xs text-xs2 m text-ink-3 mt-1">57 orders</div>
              </div>
            </Act>
            <Act as="label" go="/merchant-app/dashboard" className="srow">
              <label className="ck">
                <input type="radio" name="br" />
                <span />
              </label>
              <span className="sq n"><Icon name="store" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t sm text-sm2">Uptown Kitchen</div>
                <div className="d">1200 Park Avenue</div>
              </div>
              <div className="text-right">
                <span className="badge bad">Closed</span>
                <div className="xs text-xs2 m text-ink-3 mt-1">0 orders</div>
              </div>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}
