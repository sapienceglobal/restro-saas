/* Support & Partner · Escalation queue
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import { Act, Choice } from "@/components/admin/runtime";

export default function EscalationQueue() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Escalations</h1>
          <div className="sub">Tier 2 / Engineering</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Choice as="div" item=":scope>button" className="seg" role="tablist">
            <button className="on" role="tab">Tier 2</button>
            <button role="tab">Engineering</button>
            <button role="tab">Billing</button>
            <button role="tab">Security</button>
          </Choice>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="font-[family-name:var(--mono)] text-sm2">#48799</b>
              <span className="badge bad">Urgent</span>
            </div>
            <div className="b font-b text-md2 mt-2">KDS disconnects at peak</div>
            <div className="sm text-sm2 m text-ink-3">Tokyo Ramen House</div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Owner</dt>
              <dd>Jin Park</dd>
              <dt>Linked issue</dt>
              <dd><span className="font-[family-name:var(--mono)] text-sm2">ENG-4412</span></dd>
              <dt>Impact</dt>
              <dd>3 locations</dd>
            </dl>
          </div>
          <div className="card-f">
            <Act as="button" go="/support-partner/case-detail" className="btn sm"><span>Open</span></Act>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="font-[family-name:var(--mono)] text-sm2">#48781</b>
              <span className="badge bad">High</span>
            </div>
            <div className="b font-b text-md2 mt-2">Rider app crash Android 15</div>
            <div className="sm text-sm2 m text-ink-3">Ocean Catch</div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Owner</dt>
              <dd>Mobile team</dd>
              <dt>Linked issue</dt>
              <dd><span className="font-[family-name:var(--mono)] text-sm2">ENG-4420</span></dd>
              <dt>Impact</dt>
              <dd>3 locations</dd>
            </dl>
          </div>
          <div className="card-f">
            <Act as="button" go="/support-partner/case-detail" className="btn sm"><span>Open</span></Act>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="font-[family-name:var(--mono)] text-sm2">#48770</b>
              <span className="badge bad">High</span>
            </div>
            <div className="b font-b text-md2 mt-2">Webhook signature mismatch</div>
            <div className="sm text-sm2 m text-ink-3">Urban Bakehouse</div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Owner</dt>
              <dd>Platform team</dd>
              <dt>Linked issue</dt>
              <dd><span className="font-[family-name:var(--mono)] text-sm2">ENG-4398</span></dd>
              <dt>Impact</dt>
              <dd>3 locations</dd>
            </dl>
          </div>
          <div className="card-f">
            <Act as="button" go="/support-partner/case-detail" className="btn sm"><span>Open</span></Act>
          </div>
        </div>
      </div>
    </>
  );
}
