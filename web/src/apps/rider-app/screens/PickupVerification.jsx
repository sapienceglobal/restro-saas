/* Rider app · Pickup verification
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function PickupVerification() {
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
          <Act as="button" go="/rider-app/assigned-deliveries" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Pick up</h2>
        </div>
        <div className="ps-b">
          <div className="card">
            <div className="card-b">
              <div className="flex items-center justify-between">
                <b>#SR-10492</b>
                <span className="badge ok">Ready</span>
              </div>
              <div className="xs text-xs2 m text-ink-3">Aisha K. · 3 items · paid</div>
              <div className="dvd" />
              <label className="flex items-center gap-2.5 sm text-sm2" style={{ padding: "6px 0" }}>
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span>2 × Smash Burger Deluxe</span>
                </label>
              </label>
              <label className="flex items-center gap-2.5 sm text-sm2" style={{ padding: "6px 0" }}>
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span>1 × Truffle Fries</span>
                </label>
              </label>
              <label className="flex items-center gap-2.5 sm text-sm2" style={{ padding: "6px 0" }}>
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span>2 × Mint Lemonade</span>
                </label>
              </label>
              <div className="alert warn sm text-sm2 mt-2">
                <Icon name="alert" size={15} />
                <span>Drinks in separate bag · keep upright</span>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <div style={{ width: "200px", height: "200px", margin: "auto", borderRadius: "22px", background: "#111", position: "relative", display: "grid", placeItems: "center" }}>
              <div className="qr">
                <svg width="130" height="130" viewBox="0 0 130 130">
                  <rect x="46.800000000000004" y="0" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="0" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="0" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="0" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="0" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="5.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="5.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="5.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="10.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="10.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="10.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="10.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="15.600000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="15.600000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="15.600000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="15.600000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="15.600000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="20.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="20.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="20.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="20.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="20.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="20.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="26" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="26" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="26" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="26" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="26" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="31.200000000000003" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="31.200000000000003" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="31.200000000000003" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="31.200000000000003" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="31.200000000000003" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="36.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="36.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="36.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="36.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="36.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="36.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="0" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="15.600000000000001" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="20.8" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="31.200000000000003" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="93.60000000000001" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="109.2" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="41.6" width="5.4" height="5.4" fill="#111" />
                  <rect x="0" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="5.2" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="10.4" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="20.8" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="31.200000000000003" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="93.60000000000001" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="46.800000000000004" width="5.4" height="5.4" fill="#111" />
                  <rect x="5.2" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="10.4" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="15.600000000000001" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="20.8" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="31.200000000000003" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="36.4" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="52" width="5.4" height="5.4" fill="#111" />
                  <rect x="0" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="15.600000000000001" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="26" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="36.4" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="93.60000000000001" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="98.8" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="109.2" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="57.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="0" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="15.600000000000001" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="26" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="36.4" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="93.60000000000001" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="98.8" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="62.400000000000006" width="5.4" height="5.4" fill="#111" />
                  <rect x="20.8" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="26" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="36.4" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="98.8" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="109.2" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="67.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="0" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="10.4" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="109.2" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="72.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="10.4" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="36.4" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="109.2" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="78" width="5.4" height="5.4" fill="#111" />
                  <rect x="5.2" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="10.4" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="15.600000000000001" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="31.200000000000003" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="36.4" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="83.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="93.60000000000001" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="98.8" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="88.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="93.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="93.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="93.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="93.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="93.60000000000001" y="93.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="93.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="93.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="98.8" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="98.8" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="98.8" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="104" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="93.60000000000001" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="98.8" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="114.4" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="124.80000000000001" y="109.2" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="114.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="46.800000000000004" y="114.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="52" y="114.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="67.60000000000001" y="114.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="114.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="88.4" y="114.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="109.2" y="114.4" width="5.4" height="5.4" fill="#111" />
                  <rect x="41.6" y="119.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="57.2" y="119.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="62.400000000000006" y="119.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="119.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="83.2" y="119.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="109.2" y="119.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="119.60000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="72.8" y="124.80000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="78" y="124.80000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="104" y="124.80000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="119.60000000000001" y="124.80000000000001" width="5.4" height="5.4" fill="#111" />
                  <rect x="0" y="0" width="36.4" height="36.4" fill="#111" />
                  <rect x="5.2" y="5.2" width="26" height="26" fill="#fff" />
                  <rect x="10.4" y="10.4" width="15.600000000000001" height="15.600000000000001" fill="#111" />
                  <rect x="93.60000000000001" y="0" width="36.4" height="36.4" fill="#111" />
                  <rect x="98.8" y="5.2" width="26" height="26" fill="#fff" />
                  <rect x="104" y="10.4" width="15.600000000000001" height="15.600000000000001" fill="#111" />
                  <rect x="0" y="93.60000000000001" width="36.4" height="36.4" fill="#111" />
                  <rect x="5.2" y="98.8" width="26" height="26" fill="#fff" />
                  <rect x="10.4" y="104" width="15.600000000000001" height="15.600000000000001" fill="#111" />
                </svg>
              </div>
              <div style={{ position: "absolute", inset: "16px", border: "3px solid var(--cyan)", borderRadius: "14px" }} />
            </div>
            <div className="sm text-sm2 m text-ink-3 mt-3">Scan the order label or</div>
            <a className="sm text-sm2 b font-b">Enter pickup code</a>
          </div>
        </div>
        <div className="ps-f">
          <Act as="button" go="/rider-app/route-handoff" className="btn primary lg btn-block">
            <Icon name="check" size={17} />
            <span>Confirm pickup</span>
          </Act>
        </div>
      </div>
    </>
  );
}
