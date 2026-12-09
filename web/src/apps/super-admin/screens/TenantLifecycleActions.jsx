/* Super Admin · Tenant lifecycle actions
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function TenantLifecycleActions() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Tenants
            <Icon name="chevR" size={12} />
            Burger Republic
            <Icon name="chevR" size={12} />
            Lifecycle
          </div>
          <h1>Lifecycle actions · Burger Republic</h1>
          <div className="sub">Every action is audited and notifies the tenant owner</div>
        </div>
      </div>
      <div className="mb-4">
        <div className="steps">
          <span className="step done">
            <i><Icon name="check" size={13} /></i>
            <span className="hide-m">Trial</span>
          </span>
          <span className="step-sep done" />
          <span className="step done">
            <i><Icon name="check" size={13} /></i>
            <span className="hide-m">Active</span>
          </span>
          <span className="step-sep done" />
          <span className="step now">
            <i>3</i>
            <span className="hide-m">Past due</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>4</i>
            <span className="hide-m">Grace period</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>5</i>
            <span className="hide-m">Suspended (read-only)</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>6</i>
            <span className="hide-m">Cancelled</span>
          </span>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <span className="sq ok lg"><Icon name="play" size={22} /></span>
            <div className="b font-b text-md2 mt-3">Activate</div>
            <p className="sm text-sm2 m text-ink-3 mt-1">Restore full access immediately</p>
          </div>
          <div className="card-f">
            <Act as="button" overlay={{ kind: "modal", title: "Activate?", body: (
  <>
    <p className="text-ink-2">
      {"This will apply to "}
      <b>Burger Republic</b>
      {" (tn_6fx1) and notify the owner by email. The action is recorded in the audit log."}
    </p>
    <div className="mt-4">
      <div className="field">
        <label>Reason (required)</label>
        <textarea className="ta" rows="3" placeholder="Explain why…" />
      </div>
    </div>
    <div className="mt-3">
      <div className="field">
        <label>Type tenant name to confirm</label>
        <input className="inp" type="text" placeholder="Burger Republic" defaultValue="" />
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Action submitted for approval" close className="btn danger solid">
      <span>Activate</span>
    </Act>
  </>
) }} className="btn sm primary" data-action="Activate">
              <span>Activate</span>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <span className="sq warn lg"><Icon name="pause" size={22} /></span>
            <div className="b font-b text-md2 mt-3">Suspend</div>
            <p className="sm text-sm2 m text-ink-3 mt-1">Read-only: storefront shows “temporarily closed”</p>
          </div>
          <div className="card-f">
            <Act as="button" overlay={{ kind: "modal", title: "Suspend?", body: (
  <>
    <p className="text-ink-2">
      {"This will apply to "}
      <b>Burger Republic</b>
      {" (tn_6fx1) and notify the owner by email. The action is recorded in the audit log."}
    </p>
    <div className="mt-4">
      <div className="field">
        <label>Reason (required)</label>
        <textarea className="ta" rows="3" placeholder="Explain why…" />
      </div>
    </div>
    <div className="mt-3">
      <div className="field">
        <label>Type tenant name to confirm</label>
        <input className="inp" type="text" placeholder="Burger Republic" defaultValue="" />
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Action submitted for approval" close className="btn danger solid">
      <span>Suspend</span>
    </Act>
  </>
) }} className="btn sm danger" data-action="Suspend">
              <span>Suspend</span>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <span className="sq info lg"><Icon name="clock" size={22} /></span>
            <div className="b font-b text-md2 mt-3">Extend grace period</div>
            <p className="sm text-sm2 m text-ink-3 mt-1">Add 7–30 days before suspension</p>
          </div>
          <div className="card-f">
            <Act as="button" overlay={{ kind: "modal", title: "Extend grace period?", body: (
  <>
    <p className="text-ink-2">
      {"This will apply to "}
      <b>Burger Republic</b>
      {" (tn_6fx1) and notify the owner by email. The action is recorded in the audit log."}
    </p>
    <div className="mt-4">
      <div className="field">
        <label>Reason (required)</label>
        <textarea className="ta" rows="3" placeholder="Explain why…" />
      </div>
    </div>
    <div className="mt-3">
      <div className="field">
        <label>Type tenant name to confirm</label>
        <input className="inp" type="text" placeholder="Burger Republic" defaultValue="" />
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Action submitted for approval" close className="btn danger solid">
      <span>Extend grace period</span>
    </Act>
  </>
) }} className="btn sm" data-action="Extend grace period">
              <span>Extend grace period</span>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <span className="sq pri lg"><Icon name="swap" size={22} /></span>
            <div className="b font-b text-md2 mt-3">Change plan</div>
            <p className="sm text-sm2 m text-ink-3 mt-1">Upgrade/downgrade with proration</p>
          </div>
          <div className="card-f">
            <Act as="button" overlay={{ kind: "modal", title: "Change plan?", body: (
  <>
    <p className="text-ink-2">
      {"This will apply to "}
      <b>Burger Republic</b>
      {" (tn_6fx1) and notify the owner by email. The action is recorded in the audit log."}
    </p>
    <div className="mt-4">
      <div className="field">
        <label>Reason (required)</label>
        <textarea className="ta" rows="3" placeholder="Explain why…" />
      </div>
    </div>
    <div className="mt-3">
      <div className="field">
        <label>Type tenant name to confirm</label>
        <input className="inp" type="text" placeholder="Burger Republic" defaultValue="" />
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Action submitted for approval" close className="btn danger solid">
      <span>Change plan</span>
    </Act>
  </>
) }} className="btn sm" data-action="Change plan">
              <span>Change plan</span>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <span className="sq n lg"><Icon name="download" size={22} /></span>
            <div className="b font-b text-md2 mt-3">Export tenant data</div>
            <p className="sm text-sm2 m text-ink-3 mt-1">Full JSON + CSV export (GDPR portability)</p>
          </div>
          <div className="card-f">
            <Act as="button" overlay={{ kind: "modal", title: "Export tenant data?", body: (
  <>
    <p className="text-ink-2">
      {"This will apply to "}
      <b>Burger Republic</b>
      {" (tn_6fx1) and notify the owner by email. The action is recorded in the audit log."}
    </p>
    <div className="mt-4">
      <div className="field">
        <label>Reason (required)</label>
        <textarea className="ta" rows="3" placeholder="Explain why…" />
      </div>
    </div>
    <div className="mt-3">
      <div className="field">
        <label>Type tenant name to confirm</label>
        <input className="inp" type="text" placeholder="Burger Republic" defaultValue="" />
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Action submitted for approval" close className="btn danger solid">
      <span>Export tenant data</span>
    </Act>
  </>
) }} className="btn sm" data-action="Export tenant data">
              <span>Export tenant data</span>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <span className="sq bad lg"><Icon name="trash" size={22} /></span>
            <div className="b font-b text-md2 mt-3">{"Cancel & schedule deletion"}</div>
            <p className="sm text-sm2 m text-ink-3 mt-1">Data retained 90 days then purged</p>
          </div>
          <div className="card-f">
            <Act as="button" overlay={{ kind: "modal", title: "Cancel & schedule deletion?", body: (
  <>
    <p className="text-ink-2">
      {"This will apply to "}
      <b>Burger Republic</b>
      {" (tn_6fx1) and notify the owner by email. The action is recorded in the audit log."}
    </p>
    <div className="mt-4">
      <div className="field">
        <label>Reason (required)</label>
        <textarea className="ta" rows="3" placeholder="Explain why…" />
      </div>
    </div>
    <div className="mt-3">
      <div className="field">
        <label>Type tenant name to confirm</label>
        <input className="inp" type="text" placeholder="Burger Republic" defaultValue="" />
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Action submitted for approval" close className="btn danger solid">
      <span>{"Cancel & schedule deletion"}</span>
    </Act>
  </>
) }} className="btn sm danger" data-action="Cancel & schedule deletion">
              <span>{"Cancel & schedule deletion"}</span>
            </Act>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Lifecycle history</h3></div></div>
          <div className="card-b">
            <div className="tl">
              <div className="tl-i bad">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Entered dunning</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Nov 12</div>
                </div>
                <div className="td">Invoice INV-26-8812 failed (card_declined)</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Plan changed Growth → Professional</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Aug 3</div>
                </div>
                <div className="td">by tenant owner</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Trial converted</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Jul 14</div>
                </div>
                <div className="td">Auto-charged Visa •• 0019</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2">
                  <div className="tt">Tenant provisioned</div>
                  <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Jun 30</div>
                </div>
                <div className="td">Self-serve signup</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
