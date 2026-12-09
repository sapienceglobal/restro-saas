/* Customer app · Loyalty
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Loyalty() {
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
            <Act as="button" go="/customer-app/profile" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">Rewards</div>
          </div>
          <div className="ps-b">
            <div className="cx-prof">
              <div className="flex items-center justify-between" style={{ position: "relative", zIndex: "1" }}>
                <b className="sm text-sm2">Masala House Rewards</b>
                <span className="badge nd" style={{ background: "rgba(255,255,255,.22)", color: "inherit" }}>
                  <Icon name="crown" size={12} />
                  {" Gold"}
                </span>
              </div>
              <div style={{ fontSize: "44px", fontWeight: "900", letterSpacing: "-.03em", marginTop: "14px", position: "relative", zIndex: "1" }}>
                6,990
              </div>
              <div className="xs text-xs2" style={{ opacity: ".85", position: "relative", zIndex: "1" }}>
                points · worth $69.90
              </div>
              <div className="prog mt-3" style={{ background: "rgba(255,255,255,.25)", position: "relative", zIndex: "1" }}>
                <i style={{ width: "82%", background: "#fff" }} />
              </div>
              <div className="xs text-xs2 mt-2" style={{ opacity: ".85", position: "relative", zIndex: "1" }}>
                1,010 pts to Platinum
              </div>
            </div>
            <div className="cx-card p mt-3 flex items-center gap-3">
              <div className="qr" style={{ padding: "4px", border: "0" }}>
                <svg width="70" height="70" viewBox="0 0 70 70">
                  <rect x="25.2" y="0" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="0" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="0" width="3" height="3" fill="#111" />
                  <rect x="42" y="0" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="0" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="2.8" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="2.8" width="3" height="3" fill="#111" />
                  <rect x="42" y="2.8" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="5.6" width="3" height="3" fill="#111" />
                  <rect x="28" y="5.6" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="5.6" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="5.6" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="8.399999999999999" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="8.399999999999999" width="3" height="3" fill="#111" />
                  <rect x="28" y="8.399999999999999" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="8.399999999999999" width="3" height="3" fill="#111" />
                  <rect x="42" y="8.399999999999999" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="11.2" width="3" height="3" fill="#111" />
                  <rect x="28" y="11.2" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="11.2" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="11.2" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="11.2" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="11.2" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="14" width="3" height="3" fill="#111" />
                  <rect x="28" y="14" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="14" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="14" width="3" height="3" fill="#111" />
                  <rect x="42" y="14" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="16.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="28" y="16.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="16.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="16.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="16.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="19.599999999999998" width="3" height="3" fill="#111" />
                  <rect x="28" y="19.599999999999998" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="19.599999999999998" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="19.599999999999998" width="3" height="3" fill="#111" />
                  <rect x="2.8" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="8.399999999999999" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="11.2" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="42" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="22.4" width="3" height="3" fill="#111" />
                  <rect x="5.6" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="11.2" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="16.799999999999997" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="19.599999999999998" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="56" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="58.8" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="61.599999999999994" y="25.2" width="3" height="3" fill="#111" />
                  <rect x="2.8" y="28" width="3" height="3" fill="#111" />
                  <rect x="8.399999999999999" y="28" width="3" height="3" fill="#111" />
                  <rect x="11.2" y="28" width="3" height="3" fill="#111" />
                  <rect x="14" y="28" width="3" height="3" fill="#111" />
                  <rect x="16.799999999999997" y="28" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="28" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="28" width="3" height="3" fill="#111" />
                  <rect x="28" y="28" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="28" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="28" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="28" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="28" width="3" height="3" fill="#111" />
                  <rect x="42" y="28" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="28" width="3" height="3" fill="#111" />
                  <rect x="58.8" y="28" width="3" height="3" fill="#111" />
                  <rect x="61.599999999999994" y="28" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="28" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="28" width="3" height="3" fill="#111" />
                  <rect x="5.6" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="8.399999999999999" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="11.2" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="16.799999999999997" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="28" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="42" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="56" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="58.8" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="61.599999999999994" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="30.799999999999997" width="3" height="3" fill="#111" />
                  <rect x="2.8" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="14" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="19.599999999999998" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="42" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="33.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="0" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="2.8" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="8.399999999999999" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="11.2" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="14" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="16.799999999999997" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="42" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="56" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="58.8" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="36.4" width="3" height="3" fill="#111" />
                  <rect x="0" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="5.6" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="8.399999999999999" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="11.2" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="14" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="16.799999999999997" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="19.599999999999998" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="42" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="56" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="39.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="0" y="42" width="3" height="3" fill="#111" />
                  <rect x="2.8" y="42" width="3" height="3" fill="#111" />
                  <rect x="16.799999999999997" y="42" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="42" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="42" width="3" height="3" fill="#111" />
                  <rect x="28" y="42" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="42" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="42" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="42" width="3" height="3" fill="#111" />
                  <rect x="56" y="42" width="3" height="3" fill="#111" />
                  <rect x="61.599999999999994" y="42" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="42" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="42" width="3" height="3" fill="#111" />
                  <rect x="0" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="5.6" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="16.799999999999997" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="28" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="42" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="56" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="61.599999999999994" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="44.8" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="47.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="47.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="47.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="47.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="47.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="47.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="47.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="50.4" width="3" height="3" fill="#111" />
                  <rect x="28" y="50.4" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="50.4" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="50.4" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="50.4" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="50.4" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="50.4" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="28" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="56" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="58.8" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="61.599999999999994" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="53.199999999999996" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="56" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="56" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="56" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="56" width="3" height="3" fill="#111" />
                  <rect x="42" y="56" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="56" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="56" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="28" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="53.199999999999996" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="56" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="58.8" width="3" height="3" fill="#111" />
                  <rect x="28" y="61.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="61.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="61.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="42" y="61.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="61.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="50.4" y="61.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="67.19999999999999" y="61.599999999999994" width="3" height="3" fill="#111" />
                  <rect x="22.4" y="64.39999999999999" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="64.39999999999999" width="3" height="3" fill="#111" />
                  <rect x="30.799999999999997" y="64.39999999999999" width="3" height="3" fill="#111" />
                  <rect x="33.599999999999994" y="64.39999999999999" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="64.39999999999999" width="3" height="3" fill="#111" />
                  <rect x="64.39999999999999" y="64.39999999999999" width="3" height="3" fill="#111" />
                  <rect x="25.2" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="28" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="36.4" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="39.199999999999996" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="44.8" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="47.599999999999994" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="56" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="61.599999999999994" y="67.19999999999999" width="3" height="3" fill="#111" />
                  <rect x="0" y="0" width="19.599999999999998" height="19.599999999999998" fill="#111" />
                  <rect x="2.8" y="2.8" width="14" height="14" fill="#fff" />
                  <rect x="5.6" y="5.6" width="8.399999999999999" height="8.399999999999999" fill="#111" />
                  <rect x="50.4" y="0" width="19.599999999999998" height="19.599999999999998" fill="#111" />
                  <rect x="53.199999999999996" y="2.8" width="14" height="14" fill="#fff" />
                  <rect x="56" y="5.6" width="8.399999999999999" height="8.399999999999999" fill="#111" />
                  <rect x="0" y="50.4" width="19.599999999999998" height="19.599999999999998" fill="#111" />
                  <rect x="2.8" y="53.199999999999996" width="14" height="14" fill="#fff" />
                  <rect x="5.6" y="56" width="8.399999999999999" height="8.399999999999999" fill="#111" />
                </svg>
              </div>
              <div className="f1 flex-1 min-w-0">
                <b>Scan in store</b>
                <div className="xs text-xs2 mut">{"Earn points on dine-in & takeaway"}</div>
              </div>
            </div>
            <div className="cx-sec">
              <h3>Redeem rewards</h3>
              <Act as="a" go="/customer-app/loyalty">
                All
                <Icon name="chevR" size={14} />
              </Act>
            </div>
            <div className="cx-hs">
              <div className="cx-pop" style={{ width: "160px" }}>
                <div className="ph4" style={{ height: "110px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="award" size={12} />
                    800
                  </span>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Free Paneer Tikka</div>
                  <Act as="button" toast="Reward added to cart" className="btn sm primary btn-block mt-2">Redeem</Act>
                </div>
              </div>
              <div className="cx-pop" style={{ width: "160px" }}>
                <div className="ph4" style={{ height: "110px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="award" size={12} />
                    600
                  </span>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Free Mango Lassi</div>
                  <Act as="button" toast="Reward added to cart" className="btn sm primary btn-block mt-2">Redeem</Act>
                </div>
              </div>
              <div className="cx-pop" style={{ width: "160px" }}>
                <div className="ph4" style={{ height: "110px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d7.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="award" size={12} />
                    1,000
                  </span>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Free Gulab Jamun</div>
                  <Act as="button" toast="Reward added to cart" className="btn sm primary btn-block mt-2">Redeem</Act>
                </div>
              </div>
              <div className="cx-pop" style={{ width: "160px" }}>
                <div className="ph4" style={{ height: "110px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d8.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="award" size={12} />
                    1,500
                  </span>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Free Dal Makhani</div>
                  <Act as="button" toast="Reward added to cart" className="btn sm primary btn-block mt-2">Redeem</Act>
                </div>
              </div>
            </div>
            <div className="cx-sec"><h3>History</h3></div>
            <div className="cx-card">
              <div className="cx-li">
                <span className="cx-t t-green"><Icon name="plus" size={20} /></span>
                <div className="tx2">
                  <b>Order #SR-10492</b>
                  <small>Today</small>
                </div>
                <b className="ok-t">+570</b>
              </div>
              <div className="cx-li">
                <span className="cx-t t-pink"><Icon name="gift" size={20} /></span>
                <div className="tx2">
                  <b>Redeemed free dessert</b>
                  <small>Nov 10</small>
                </div>
                <b className="bad-t">−800</b>
              </div>
              <div className="cx-li">
                <span className="cx-t t-yellow"><Icon name="plus" size={20} /></span>
                <div className="tx2">
                  <b>Birthday bonus</b>
                  <small>Oct 2</small>
                </div>
                <b className="ok-t">+500</b>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
