/* Kitchen Display · KDS item bump
   Converted from the HTML design (assets/js/screens/kds.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function KdsItemBump() {
  return (
    <>
      <div className="t-dark" style={{ height: "100%", minHeight: "600px" }}>
        <div className="kds">
          <div className="kds-top">
            <span className="logo">S</span>
            <div>
              <div className="b font-b text-md2">Grill station</div>
              <div className="xs text-xs2 m text-ink-3">Downtown · KDS-01</div>
            </div>
            <Choice as="div" item=":scope>button" className="seg" role="tablist">
              <button role="tab">All (6)</button>
              <button className="on" role="tab">Grill (3)</button>
              <button role="tab">Fryer (2)</button>
              <button role="tab">Pizza (1)</button>
              <button role="tab">Cold (2)</button>
              <button role="tab">Bar (1)</button>
              <button role="tab">Expo</button>
            </Choice>
            <div className="ml-auto flex items-center gap-3">
              <span className="flex items-center gap-1.5 sm text-sm2">
                <Icon name="timer" size={16} />
                {"Avg "}
                <b>8:41</b>
              </span>
              <span className="badge ok">Live</span>
              <span className="font-[family-name:var(--mono)] text-sm2 b font-b lg text-[18px]">12:42</span>
            </div>
          </div>
          <div style={{ padding: "12px 16px 0" }}>
            <div className="alert ok">
              <Icon name="checkc" size={18} />
              <div className="f1 flex-1 min-w-0">
                <b>Bumped: 2× Smash Burger Deluxe (#482)</b>
                Sent to Expo · tap a line to bump single items, or the ticket to bump all.
              </div>
              <button className="btn sm">
                <Icon name="undo" size={15} />
                <span>Undo</span>
              </button>
            </div>
          </div>
          <div className="kds-cols">
            <Act as="div" go="/kds/kds-item-bump" className="tkt sel" style={{ cursor: "pointer" }}>
              <div className="tkt-h">
                <div>
                  <div className="b font-b" style={{ fontSize: "18px" }}>#482</div>
                  <div className="xs text-xs2" style={{ opacity: ".8" }}>Web · Delivery</div>
                </div>
                <span className="tm">03:12</span>
              </div>
              <div className="tkt-b">
                <div className="tkt-i bumped">
                  <span className="q">2×</span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="b font-b">Smash Burger Deluxe</div>
                    <div className="mods">+ Double, + Bacon</div>
                    <div className="mods" style={{ color: "#FF7A6B !important" }}>⚠ NO ONION</div>
                  </div>
                </div>
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Loaded Truffle Fries</div></div>
                </div>
              </div>
              <div className="tkt-f">
                <Act as="button" toast="Ticket bumped to Expo" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Bump</span>
                </Act>
              </div>
            </Act>
            <Act as="div" go="/kds/kds-item-bump" className="tkt" style={{ cursor: "pointer" }}>
              <div className="tkt-h">
                <div>
                  <div className="b font-b" style={{ fontSize: "18px" }}>#483</div>
                  <div className="xs text-xs2" style={{ opacity: ".8" }}>Table 4 · Ben</div>
                </div>
                <span className="tm">06:48</span>
              </div>
              <div className="tkt-b">
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="b font-b">Spicy Miso Ramen</div>
                    <div className="mods">Extra egg</div>
                  </div>
                </div>
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="b font-b">Butter Chicken Bowl</div>
                    <div className="mods">Medium spice</div>
                  </div>
                </div>
              </div>
              <div className="tkt-f">
                <Act as="button" toast="Ticket bumped to Expo" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Bump</span>
                </Act>
              </div>
            </Act>
            <Act as="div" go="/kds/kds-item-bump" className="tkt warn" style={{ cursor: "pointer" }}>
              <div className="tkt-h">
                <div>
                  <div className="b font-b" style={{ fontSize: "18px" }}>#479</div>
                  <div className="xs text-xs2" style={{ opacity: ".8" }}>Uber Eats · Courier 2m</div>
                </div>
                <span className="tm">11:30</span>
              </div>
              <div className="tkt-b">
                <div className="tkt-i">
                  <span className="q">3×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Tacos al Pastor</div></div>
                </div>
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="b font-b">Crispy Falafel Wrap</div>
                    <div className="mods" style={{ color: "#FF7A6B !important" }}>⚠ ALLERGY: SESAME</div>
                  </div>
                </div>
              </div>
              <div className="tkt-f">
                <Act as="button" toast="Ticket bumped to Expo" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Bump</span>
                </Act>
              </div>
            </Act>
            <Act as="div" go="/kds/kds-item-bump" className="tkt late" style={{ cursor: "pointer" }}>
              <div className="tkt-h">
                <div>
                  <div className="b font-b" style={{ fontSize: "18px" }}>#477</div>
                  <div className="xs text-xs2" style={{ opacity: ".8" }}>Table 9 · Leo</div>
                </div>
                <span className="tm">16:05</span>
              </div>
              <div className="tkt-b">
                <div className="tkt-i">
                  <span className="q">2×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Wood-fired Margherita</div></div>
                </div>
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Truffle Mushroom Risotto</div></div>
                </div>
              </div>
              <div className="tkt-f">
                <Act as="button" toast="Ticket bumped to Expo" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Bump</span>
                </Act>
              </div>
            </Act>
            <Act as="div" go="/kds/kds-item-bump" className="tkt" style={{ cursor: "pointer" }}>
              <div className="tkt-h">
                <div>
                  <div className="b font-b" style={{ fontSize: "18px" }}>#484</div>
                  <div className="xs text-xs2" style={{ opacity: ".8" }}>App · Pickup 1:00 PM</div>
                </div>
                <span className="tm">00:40</span>
              </div>
              <div className="tkt-b">
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Butter Chicken Bowl</div></div>
                </div>
                <div className="tkt-i">
                  <span className="q">2×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Fresh Mint Lemonade</div></div>
                </div>
              </div>
              <div className="tkt-f">
                <Act as="button" toast="Ticket bumped to Expo" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Bump</span>
                </Act>
              </div>
            </Act>
            <Act as="div" go="/kds/kds-item-bump" className="tkt done" style={{ cursor: "pointer" }}>
              <div className="tkt-h">
                <div>
                  <div className="b font-b" style={{ fontSize: "18px" }}>#476</div>
                  <div className="xs text-xs2" style={{ opacity: ".8" }}>POS · Takeaway</div>
                </div>
                <span className="tm">09:02</span>
              </div>
              <div className="tkt-b">
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Smash Burger Deluxe</div></div>
                </div>
                <div className="tkt-i">
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Classic Tiramisu</div></div>
                </div>
              </div>
              <div className="tkt-f">
                <button className="btn sm f1 flex-1 min-w-0">
                  <Icon name="undo" size={15} />
                  <span>Recall</span>
                </button>
              </div>
            </Act>
          </div>
          <div style={{ position: "absolute", right: "20px", bottom: "90px" }} className="card">
            <div className="card-b flex items-center gap-2">
              <span className="xs text-xs2 m text-ink-3">Bump bar</span>
              <span className="kbd" style={{ background: "var(--pri)", color: "#fff" }}>1</span>
              <span className="kbd">2</span>
              <span className="kbd">3</span>
              <span className="kbd">4</span>
              <span className="kbd">5</span>
              <span className="kbd">6</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
