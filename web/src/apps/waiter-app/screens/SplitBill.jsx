/* Waiter app · Split bill
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function SplitBill() {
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
          <Act as="button" go="/waiter-app/table-map" className="hb" aria-label="Back"><Icon name="chevL" size={20} /></Act>
          <h2>Split · Table 6</h2>
          <span className="sm text-sm2 b font-b">$78.75</span>
        </div>
        <div className="ps-b">
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button role="tab">Evenly</button>
            <button className="on" role="tab">By seat</button>
            <button role="tab">By item</button>
          </Choice>
          <div className="flex flex-col gap-2.5 mt-4">
            <div className="card sel">
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>Seat 1</b>
                  <b>$19.01</b>
                </div>
                <div className="flex items-center justify-between xs text-xs2 m text-ink-3 mt-1">
                  <span>Tacos al Pastor</span>
                  <span>$12.00</span>
                </div>
                <div className="flex items-center justify-between xs text-xs2 m text-ink-3 mt-1">
                  <span>Iced Matcha Latte</span>
                  <span>$5.50</span>
                </div>
                <div className="xs ok-t b mt-2">
                  <Icon name="check" size={12} />
                  {" Paid · Apple Pay"}
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>Seat 2</b>
                  <b>$17.38</b>
                </div>
                <div className="flex items-center justify-between xs text-xs2 m text-ink-3 mt-1">
                  <span>Butter Chicken Bowl</span>
                  <span>$16.00</span>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>Seat 3</b>
                  <b>$25.52</b>
                </div>
                <div className="flex items-center justify-between xs text-xs2 m text-ink-3 mt-1">
                  <span>Spicy Miso Ramen</span>
                  <span>$15.00</span>
                </div>
                <div className="flex items-center justify-between xs text-xs2 m text-ink-3 mt-1">
                  <span>Classic Tiramisu</span>
                  <span>$8.50</span>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-b" style={{ padding: "12px 14px" }}>
                <div className="flex items-center justify-between">
                  <b>Seat 4</b>
                  <b>$16.83</b>
                </div>
                <div className="flex items-center justify-between xs text-xs2 m text-ink-3 mt-1">
                  <span>Loaded Truffle Fries</span>
                  <span>$7.00</span>
                </div>
                <div className="flex items-center justify-between xs text-xs2 m text-ink-3 mt-1">
                  <span>Classic Tiramisu</span>
                  <span>$8.50</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ps-f">
          <Act as="button" go="/waiter-app/table-payment" className="btn primary lg btn-block">
            <span>Pay Seat 2 · $17.38</span>
          </Act>
        </div>
      </div>
    </>
  );
}
