/* POS · Receipt / invoice
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function ReceiptInvoice() {
  return (
    <>
      <div style={{ height: "100%", minHeight: "600px" }}>
        <div className="pos nt" style={{ position: "relative" }}>
          <nav className="pos-rail">
            <span className="logo" style={{ marginBottom: "14px" }}>S</span>
            <Act as="a" go="/pos/pos-order-builder">
              <Icon name="bag" size={22} />
              Order
            </Act>
            <a>
              <Icon name="table" size={22} />
              Tables
            </a>
            <Act as="a" go="/pos/receipt-invoice" className="on">
              <Icon name="receipt" size={22} />
              Orders
            </Act>
            <Act as="a" go="/pos/refund-void">
              <Icon name="undo" size={22} />
              Refunds
            </Act>
            <Act as="a" go="/pos/cash-drawer-close">
              <Icon name="cash" size={22} />
              Cash
            </Act>
            <Act as="a" go="/pos/pos-login" style={{ marginTop: "auto" }}>
              <Icon name="logout" size={22} />
              Lock
            </Act>
          </nav>
          <div className="pos-main">
            <div className="pos-top">
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Payment complete</div>
                <div className="xs text-xs2 m text-ink-3">Downtown · Register 1 · Ben Okafor</div>
              </div>
              <span className="badge ok">Online</span>
              <span className="xs text-xs2 m text-ink-3 tnum hide-m">12:42 PM</span>
              <span className="av" style={{ background: "#5A6470" }}>BO</span>
            </div>
            <div className="pos-body">
              <div className="grid gap-4 grid-cols-2 mob:grid-cols-1" style={{ alignItems: "start" }}>
                <div className="text-center" style={{ padding: "20px" }}>
                  <div className="sq" style={{ width: "96px", height: "96px", borderRadius: "30px", margin: "auto", background: "var(--ok-50)", color: "var(--ok)" }}>
                    <Icon name="checkc" size={48} />
                  </div>
                  <div className="text-[30px] b font-b mt-4">$62.57 paid</div>
                  <div className="m text-ink-3">Change due $8.72 · Order #1048</div>
                  <div className="flex flex-col gap-2.5 mt-6" style={{ maxWidth: "340px", marginLeft: "auto", marginRight: "auto" }}>
                    <Act as="button" toast="Printing…" className="btn xl btn-block">
                      <Icon name="printer" size={17} />
                      <span>Print receipt</span>
                    </Act>
                    <button className="btn xl btn-block">
                      <Icon name="mail" size={17} />
                      <span>Email receipt</span>
                    </button>
                    <button className="btn xl btn-block">
                      <Icon name="msg" size={17} />
                      <span>Text receipt</span>
                    </button>
                    <button className="btn xl btn-block">
                      <Icon name="doc" size={17} />
                      <span>Tax invoice (B2B)</span>
                    </button>
                    <Act as="button" go="/pos/pos-order-builder" className="btn primary xl btn-block">
                      <Icon name="plus" size={17} />
                      <span>New order</span>
                    </Act>
                  </div>
                </div>
                <div className="font-[family-name:var(--mono)] text-sm2" style={{ background: "#fff", color: "#111", borderRadius: "6px", boxShadow: "var(--sh-2)", padding: "24px", fontSize: "12.5px", lineHeight: "1.7", maxWidth: "340px", margin: "auto", width: "100%" }}>
                  <div className="text-center b font-b" style={{ fontSize: "15px" }}>{"SAFFRON & SAGE"}</div>
                  <div className="text-center">
                    214 Market St · (415) 555-0110
                    <br />
                    Tax ID US-CA-88214-01
                  </div>
                  --------------------------------
                  <br />
                  Order #1048 · Table 4 · Ben
                  <br />
                  Nov 19, 2026 12:44 PM
                  <br />
                  --------------------------------
                  <br />
                  <div className="flex items-center justify-between">
                    <span>2 Smash Burger Deluxe</span>
                    <span>32.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>1 Butter Chicken Bowl</span>
                    <span>16.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>1 Loaded Truffle Fries</span>
                    <span>7.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>2 Fresh Mint Lemonade</span>
                    <span>9.00</span>
                  </div>
                  --------------------------------
                  <div className="flex items-center justify-between">
                    <span>Subtotal</span>
                    <span>64.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Discount 10%</span>
                    <span>-6.40</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tax 8.625%</span>
                    <span>4.97</span>
                  </div>
                  <div className="flex items-center justify-between b font-b" style={{ fontSize: "15px" }}>
                    <span>TOTAL</span>
                    <span>62.57</span>
                  </div>
                  --------------------------------
                  <div className="flex items-center justify-between">
                    <span>VISA ••4242</span>
                    <span>31.29</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>CASH</span>
                    <span>40.00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>CHANGE</span>
                    <span>8.72</span>
                  </div>
                  <div className="text-center mt-3">
                    <div className="qr" style={{ border: "0", padding: "0" }}>
                      <svg width="84" height="84" viewBox="0 0 84 84">
                        <rect x="30.24" y="0" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="0" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="0" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="3.36" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="3.36" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="3.36" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="6.72" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="6.72" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="10.08" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="10.08" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="10.08" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="10.08" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="10.08" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="10.08" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="13.44" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="13.44" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="13.44" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="13.44" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="13.44" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="13.44" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="16.8" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="16.8" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="16.8" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="16.8" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="16.8" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="20.16" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="20.16" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="20.16" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="20.16" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="20.16" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="20.16" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="23.52" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="23.52" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="23.52" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="23.52" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="23.52" width="3.56" height="3.56" fill="#111" />
                        <rect x="3.36" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="10.08" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="16.8" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="57.12" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="63.839999999999996" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="26.88" width="3.56" height="3.56" fill="#111" />
                        <rect x="6.72" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="13.44" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="23.52" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="63.839999999999996" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="73.92" y="30.24" width="3.56" height="3.56" fill="#111" />
                        <rect x="3.36" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="16.8" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="23.52" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="73.92" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="33.6" width="3.56" height="3.56" fill="#111" />
                        <rect x="0" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="6.72" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="10.08" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="13.44" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="23.52" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="73.92" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="36.96" width="3.56" height="3.56" fill="#111" />
                        <rect x="3.36" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="6.72" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="16.8" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="40.32" width="3.56" height="3.56" fill="#111" />
                        <rect x="0" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="6.72" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="16.8" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="63.839999999999996" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="43.68" width="3.56" height="3.56" fill="#111" />
                        <rect x="0" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="3.36" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="6.72" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="10.08" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="23.52" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="47.04" width="3.56" height="3.56" fill="#111" />
                        <rect x="0" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="3.36" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="20.16" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="23.52" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="63.839999999999996" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="73.92" y="50.4" width="3.56" height="3.56" fill="#111" />
                        <rect x="0" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="63.839999999999996" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="73.92" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="53.76" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="57.12" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="57.12" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="57.12" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="57.12" width="3.56" height="3.56" fill="#111" />
                        <rect x="57.12" y="57.12" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="57.12" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="57.12" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="53.76" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="57.12" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="60.48" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="63.839999999999996" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="63.839999999999996" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="63.839999999999996" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="63.839999999999996" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="63.839999999999996" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="63.839999999999996" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="63.839999999999996" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="67.2" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="67.2" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="70.56" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="70.56" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="70.56" width="3.56" height="3.56" fill="#111" />
                        <rect x="57.12" y="70.56" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="70.56" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="70.56" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="47.04" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="57.12" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="73.92" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="73.92" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="50.4" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="60.48" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="77.28" width="3.56" height="3.56" fill="#111" />
                        <rect x="26.88" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="30.24" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="33.6" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="36.96" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="40.32" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="43.68" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="57.12" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="70.56" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="77.28" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="80.64" y="80.64" width="3.56" height="3.56" fill="#111" />
                        <rect x="0" y="0" width="23.52" height="23.52" fill="#111" />
                        <rect x="3.36" y="3.36" width="16.8" height="16.8" fill="#fff" />
                        <rect x="6.72" y="6.72" width="10.08" height="10.08" fill="#111" />
                        <rect x="60.48" y="0" width="23.52" height="23.52" fill="#111" />
                        <rect x="63.839999999999996" y="3.36" width="16.8" height="16.8" fill="#fff" />
                        <rect x="67.2" y="6.72" width="10.08" height="10.08" fill="#111" />
                        <rect x="0" y="60.48" width="23.52" height="23.52" fill="#111" />
                        <rect x="3.36" y="63.839999999999996" width="16.8" height="16.8" fill="#fff" />
                        <rect x="6.72" y="67.2" width="10.08" height="10.08" fill="#111" />
                      </svg>
                    </div>
                    <br />
                    Scan to earn 626 points
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
