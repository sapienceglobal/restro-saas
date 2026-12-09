/* Merchant app · Refund approvals
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function RefundApprovals() {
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
          <Act as="button" go="/merchant-app/dashboard" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Approvals</h2>
        </div>
        <div className="ps-b">
          <div className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b">
              <div className="flex items-center justify-between">
                <b>#SR-10487</b>
                <b className="lg text-[18px]">$31.00</b>
              </div>
              <div className="xs text-xs2 m text-ink-3">Quality issue · Butter Chicken Bowl</div>
              <div className="flex items-center gap-2 mt-2 xs text-xs2 m text-ink-3">
                <span className="av sm" style={{ background: "#5A6470" }}>AT</span>
                Requested by Ana Torres · 12 min ago
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button className="btn sm f1 flex-1 min-w-0"><span>Decline</span></button>
                <Act as="button" toast="Refund approved · sent to gateway" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Approve</span>
                </Act>
              </div>
            </div>
          </div>
          <div className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b">
              <div className="flex items-center justify-between">
                <b>#SR-10470</b>
                <b className="lg text-[18px]">$7.00</b>
              </div>
              <div className="xs text-xs2 m text-ink-3">Missing item · Fries</div>
              <div className="flex items-center gap-2 mt-2 xs text-xs2 m text-ink-3">
                <span className="av sm" style={{ background: "#5A6470" }}>BO</span>
                Requested by Ben Okafor · 1 h ago
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button className="btn sm f1 flex-1 min-w-0"><span>Decline</span></button>
                <Act as="button" toast="Refund approved · sent to gateway" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Approve</span>
                </Act>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
