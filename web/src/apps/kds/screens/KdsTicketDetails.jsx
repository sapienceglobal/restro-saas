/* Kitchen Display · KDS ticket details
   Converted from the HTML design (assets/js/screens/kds.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function KdsTicketDetails() {
  return (
    <>
      <div className="t-dark" style={{ height: "100%", minHeight: "600px" }}>
        <div className="kds">
          <div className="kds-top">
            <span className="logo">S</span>
            <div>
              <div className="b font-b text-md2">Ticket #479</div>
              <div className="xs text-xs2 m text-ink-3">Downtown · KDS-01</div>
            </div>
            <Act as="button" go="/kds/kds-station-queue" className="btn sm">
              <Icon name="arrowL" size={15} />
              <span>Back to queue</span>
            </Act>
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
          <div className="kds-detail">
            <div className="tkt warn" style={{ fontSize: "18px" }}>
              <div className="tkt-h" style={{ padding: "18px" }}>
                <div>
                  <div className="b font-b" style={{ fontSize: "26px" }}>#479</div>
                  <div className="sm text-sm2" style={{ opacity: ".8" }}>Uber Eats · Delivery · courier arriving in 2 min</div>
                </div>
                <span className="tm" style={{ fontSize: "32px" }}>11:30</span>
              </div>
              <div className="tkt-b" style={{ padding: "8px 18px" }}>
                <div className="tkt-i" style={{ fontSize: "18px", padding: "14px 0" }}>
                  <span className="q">3×</span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="b font-b">Tacos al Pastor</div>
                    <div className="mods" style={{ fontSize: "14px" }}>Salsa verde on side</div>
                  </div>
                  <span className="tag">Grill</span>
                </div>
                <div className="tkt-i" style={{ fontSize: "18px", padding: "14px 0" }}>
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="b font-b">Crispy Falafel Wrap</div>
                    <div className="mods" style={{ fontSize: "14px", color: "#FF7A6B !important" }}>
                      ⚠ ALLERGY: SESAME — use clean board
                    </div>
                  </div>
                  <span className="tag">Cold</span>
                </div>
                <div className="tkt-i" style={{ fontSize: "18px", padding: "14px 0" }}>
                  <span className="q">1×</span>
                  <div className="f1 flex-1 min-w-0"><div className="b font-b">Loaded Truffle Fries</div></div>
                  <span className="tag">Fryer</span>
                </div>
              </div>
              <div className="tkt-f" style={{ padding: "14px 18px" }}>
                <button className="btn lg">
                  <Icon name="printer" size={17} />
                  <span>Print</span>
                </button>
                <button className="btn lg">
                  <Icon name="pause" size={17} />
                  <span>Hold</span>
                </button>
                <Act as="button" toast="Ticket bumped" className="btn primary lg f1 flex-1 min-w-0">
                  <Icon name="check" size={17} />
                  <span>Bump all</span>
                </Act>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="card">
                <div className="card-b">
                  <dl className="kv">
                    <dt>Order</dt>
                    <dd>#SR-10479</dd>
                    <dt>Channel</dt>
                    <dd>Uber Eats</dd>
                    <dt>Customer</dt>
                    <dd>Daniel K.</dd>
                    <dt>Placed</dt>
                    <dd>12:30 PM</dd>
                    <dt>Promised</dt>
                    <dd>12:45 PM</dd>
                  </dl>
                </div>
              </div>
              <div className="card">
                <div className="card-b">
                  <div className="tl">
                    <div className="tl-i done">
                      <div className="flex items-center justify-between gap-2">
                        <div className="tt">Received</div>
                        <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:30</div>
                      </div>
                    </div>
                    <div className="tl-i done">
                      <div className="flex items-center justify-between gap-2">
                        <div className="tt">Started — Grill</div>
                        <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:32</div>
                      </div>
                    </div>
                    <div className="tl-i done">
                      <div className="flex items-center justify-between gap-2">
                        <div className="tt">Fryer done</div>
                        <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">12:38</div>
                      </div>
                    </div>
                    <div className="tl-i now">
                      <div className="flex items-center justify-between gap-2"><div className="tt">Cold station</div></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="alert bad">
                <Icon name="alert" size={18} />
                <div>
                  <b>Allergy flagged</b>
                  Expo must confirm before handoff.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
