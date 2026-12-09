/* Merchant app · Offline / sync status
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function OfflineSyncStatus() {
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
          <Act as="button" go="/merchant-app/profile-permissions" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Sync status</h2>
        </div>
        <div className="ps-b">
          <div className="card" style={{ background: "#2B2F33", color: "#fff", border: "0" }}>
            <div className="card-b flex items-center gap-3">
              <Icon name="wifiOff" size={26} />
              <div>
                <div className="b font-b">You’re offline</div>
                <div className="xs text-xs2" style={{ opacity: ".75" }}>Last synced 9:32 AM · retrying in 12 s</div>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Queued actions (3)</h3>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="refresh" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Accept #SR-10493</div>
              <div className="xs text-xs2 m text-ink-3">9:34 AM</div>
            </div>
            <span className="badge info">Queued</span>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="refresh" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">86 Salmon Poke Bowl</div>
              <div className="xs text-xs2 m text-ink-3">9:35 AM</div>
            </div>
            <span className="badge info">Queued</span>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="refresh" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Stock: Salmon +4.4 kg</div>
              <div className="xs text-xs2 m text-ink-3">9:36 AM</div>
            </div>
            <span className="badge info">Queued</span>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Conflicts (1)</h3>
          </div>
          <div className="card" style={{ borderColor: "var(--warn)" }}>
            <div className="card-b">
              <div className="sm text-sm2 b font-b">Order #SR-10489 was cancelled by customer</div>
              <div className="xs text-xs2 m text-ink-3 mt-1">Your “Mark ready” could not be applied.</div>
              <div className="mt-2"><button className="btn xs"><span>Dismiss</span></button></div>
            </div>
          </div>
        </div>
        <div className="ps-f">
          <Act as="button" toast="Retrying sync…" className="btn primary lg btn-block">
            <Icon name="refresh" size={17} />
            <span>Retry now</span>
          </Act>
        </div>
      </div>
    </>
  );
}
