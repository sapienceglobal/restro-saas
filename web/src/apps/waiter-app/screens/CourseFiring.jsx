/* Waiter app · Course firing
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function CourseFiring() {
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
          <Act as="button" go="/waiter-app/table-order" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Courses · T4</h2>
        </div>
        <div className="ps-b">
          <div className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b flex items-center gap-3">
              <span className="sq ok"><Icon name="checkc" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Course 1 · Starters</div>
                <div className="xs text-xs2 m text-ink-3">Served 12:18 · 2 items</div>
              </div>
            </div>
          </div>
          <div className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b flex items-center gap-3">
              <span className="sq warn"><Icon name="flame" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Course 2 · Mains</div>
                <div className="xs text-xs2 m text-ink-3">Fired 12:31 · 11 min · 2 items</div>
              </div>
            </div>
          </div>
          <div className="card mb10" style={{ marginBottom: "10px", borderColor: "var(--pri)" }}>
            <div className="card-b flex items-center gap-3">
              <span className="sq"><Icon name="pause" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Course 3 · Dessert</div>
                <div className="xs text-xs2 m text-ink-3">Held · 2 items · 2 items</div>
              </div>
              <Act as="button" toast="Dessert fired to kitchen" className="btn sm primary">
                <Icon name="flame" size={15} />
                <span>Fire</span>
              </Act>
            </div>
          </div>
          <div className="alert info sm text-sm2 mt-2">
            <Icon name="info" size={16} />
            <span>Tip: fire dessert when mains are cleared. Kitchen sees “Fired by Leo”.</span>
          </div>
        </div>
      </div>
    </>
  );
}
