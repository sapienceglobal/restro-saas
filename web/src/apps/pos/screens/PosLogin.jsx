/* POS · POS login
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function PosLogin() {
  return (
    <>
      <div style={{ height: "100%", minHeight: "600px" }}>
        <div style={{ height: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", background: "var(--bg)" }}>
          <div style={{ background: "linear-gradient(160deg,#0B3F3D,#0E8F8A 70%,#16B3C6)", color: "#fff", padding: "48px", display: "flex", flexDirection: "column", justifyContent: "space-between" }} className="hide-m">
            <div className="flex items-center gap-3">
              <span className="logo lg" style={{ background: "rgba(255,255,255,.15)" }}>S</span>
              <div>
                <div className="b font-b lg text-[18px]">{"Saffron & Sage"}</div>
                <div className="sm text-sm2" style={{ opacity: ".8" }}>Downtown · Register 1</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: "64px", fontWeight: "300", letterSpacing: "-.03em" }}>12:42</div>
              <div style={{ opacity: ".8" }}>Thursday, November 19</div>
            </div>
            <div className="flex items-center gap-2 sm text-sm2" style={{ opacity: ".85" }}>
              <Icon name="wifi" size={16} />
              Online · Printer ready · Drawer closed
            </div>
          </div>
          <div style={{ display: "grid", placeItems: "center", padding: "24px" }}>
            <div style={{ width: "340px", maxWidth: "100%" }}>
              <div className="text-center">
                <div className="b font-b lg text-[18px]">Who’s working?</div>
                <div className="flex items-center gap-3 justify-center mt-4 flex-wrap">
                  <div className="text-center" style={{ cursor: "pointer", opacity: "1" }}>
                    <span className="av lg" style={{ background: "#5A6470" }}>BO</span>
                    <div className="xs b mt-1">Ben</div>
                  </div>
                  <div className="text-center" style={{ cursor: "pointer", opacity: "0.55" }}>
                    <span className="av lg" style={{ background: "#5A6470" }}>AT</span>
                    <div className="xs b mt-1">Ana</div>
                  </div>
                  <div className="text-center" style={{ cursor: "pointer", opacity: "0.55" }}>
                    <span className="av lg" style={{ background: "#2E8B57" }}>LP</span>
                    <div className="xs b mt-1">Leo</div>
                  </div>
                  <div className="text-center" style={{ cursor: "pointer", opacity: "0.55" }}>
                    <span className="av lg" style={{ background: "#BE3D6B" }}>JB</span>
                    <div className="xs b mt-1">Jordan</div>
                  </div>
                </div>
                <div className="pin-dots mt-6">
                  <i className="on" />
                  <i className="on" />
                  <i />
                  <i />
                </div>
                <div className="sm text-sm2 m text-ink-3 mt-2">Enter your 4-digit PIN</div>
              </div>
              <div className="mt-5">
                <div className="keypad">
                  <button>1</button>
                  <button>2</button>
                  <button>3</button>
                  <button>4</button>
                  <button>5</button>
                  <button>6</button>
                  <button>7</button>
                  <button>8</button>
                  <button>9</button>
                  <button />
                  <button>0</button>
                  <button>⌫</button>
                </div>
              </div>
              <div className="mt-4">
                <Act as="button" go="/pos/open-register" className="btn primary xl btn-block">
                  <span>{"Clock in & continue"}</span>
                </Act>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
