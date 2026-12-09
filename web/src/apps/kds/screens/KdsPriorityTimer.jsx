/* Kitchen Display · KDS priority / timer
   Converted from the HTML design (assets/js/screens/kds.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function KdsPriorityTimer() {
  return (
    <>
      <div className="t-dark" style={{ height: "100%", minHeight: "600px" }}>
        <div className="kds">
          <div className="kds-top">
            <span className="logo">S</span>
            <div>
              <div className="b font-b text-md2">Expo · All stations</div>
              <div className="xs text-xs2 m text-ink-3">Downtown · KDS-01</div>
            </div>
            <Choice as="div" item=":scope>button" className="seg" role="tablist">
              <button className="on" role="tab">Tickets</button>
              <button role="tab">All-day counts</button>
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
          <div style={{ padding: "12px 16px 0" }} className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1.5 sm text-sm2">
              <i className="dot" style={{ color: "#1F3B3A", width: "12px", height: "12px" }} />
              {"On time (< 8 min)"}
            </span>
            <span className="flex items-center gap-1.5 sm text-sm2">
              <i className="dot" style={{ color: "#5B4310", width: "12px", height: "12px" }} />
              Warning (8–15)
            </span>
            <span className="flex items-center gap-1.5 sm text-sm2">
              <i className="dot" style={{ color: "#6A1E19", width: "12px", height: "12px" }} />
              {"Late (> 15)"}
            </span>
            <span className="ml-auto">
              <button className="btn sm">
                <Icon name="flame" size={15} />
                <span>Rush mode</span>
              </button>
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 300px", gap: "14px", flex: "1", overflow: "auto" }}>
            <div className="kds-cols" style={{ overflow: "visible" }}>
              <Act as="div" go="/kds/kds-ticket-details" className="tkt late" style={{ cursor: "pointer" }}>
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
              <Act as="div" go="/kds/kds-ticket-details" className="tkt warn" style={{ cursor: "pointer" }}>
                <div className="tkt-h">
                  <div>
                    <div className="b font-b" style={{ fontSize: "18px" }}>#479</div>
                    <div className="xs text-xs2" style={{ opacity: ".8" }}>⚡ PRIORITY · Uber Eats · Courier 2m</div>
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
              <Act as="div" go="/kds/kds-ticket-details" className="tkt" style={{ cursor: "pointer" }}>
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
              <Act as="div" go="/kds/kds-ticket-details" className="tkt" style={{ cursor: "pointer" }}>
                <div className="tkt-h">
                  <div>
                    <div className="b font-b" style={{ fontSize: "18px" }}>#482</div>
                    <div className="xs text-xs2" style={{ opacity: ".8" }}>Web · Delivery</div>
                  </div>
                  <span className="tm">03:12</span>
                </div>
                <div className="tkt-b">
                  <div className="tkt-i">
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
              <Act as="div" go="/kds/kds-ticket-details" className="tkt" style={{ cursor: "pointer" }}>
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
            </div>
            <div style={{ padding: "16px 16px 110px 0" }} className="flex flex-col gap-3">
              <div className="card">
                <div className="card-h"><h3>All-day</h3></div>
                <div className="card-b">
                  <div className="flex items-center justify-between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                    <span>Smash Burger</span>
                    <b className="lg text-[18px]" style={{ color: "var(--cyan)" }}>6</b>
                  </div>
                  <div className="flex items-center justify-between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                    <span>Tacos al Pastor</span>
                    <b className="lg text-[18px]" style={{ color: "var(--cyan)" }}>3</b>
                  </div>
                  <div className="flex items-center justify-between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                    <span>Margherita</span>
                    <b className="lg text-[18px]" style={{ color: "var(--cyan)" }}>2</b>
                  </div>
                  <div className="flex items-center justify-between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                    <span>Spicy Ramen</span>
                    <b className="lg text-[18px]" style={{ color: "var(--cyan)" }}>2</b>
                  </div>
                  <div className="flex items-center justify-between" style={{ padding: "8px 0", borderBottom: "1px solid var(--line)" }}>
                    <span>Butter Chicken</span>
                    <b className="lg text-[18px]" style={{ color: "var(--cyan)" }}>3</b>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-b">
                  <dl className="kv">
                    <dt>Target</dt>
                    <dd>12:00</dd>
                    <dt>Warn at</dt>
                    <dd>08:00</dd>
                    <dt>Late at</dt>
                    <dd>15:00</dd>
                    <dt>Sound</dt>
                    <dd>On late</dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
