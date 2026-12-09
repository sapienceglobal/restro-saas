/* Merchant Admin · Customer segments
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function CustomerSegments() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Segments</h1>
          <div className="sub">Dynamic audiences that update nightly</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New segment</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="crown" size={18} /></span>
            <div className="b font-b text-md2 mt-3">VIP regulars</div>
            <div className="text-[30px] b font-b tnum">812</div>
            <div className="sm text-sm2 m text-ink-3">{"≥ 10 orders & LTV ≥ $400"}</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="alert" size={18} /></span>
            <div className="b font-b text-md2 mt-3">At risk</div>
            <div className="text-[30px] b font-b tnum">1,340</div>
            <div className="sm text-sm2 m text-ink-3">No order in 45–90 days</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="sparkle" size={18} /></span>
            <div className="b font-b text-md2 mt-3">New this month</div>
            <div className="text-[30px] b font-b tnum">640</div>
            <div className="sm text-sm2 m text-ink-3">First order in last 30 days</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="clock" size={18} /></span>
            <div className="b font-b text-md2 mt-3">Lunch crowd</div>
            <div className="text-[30px] b font-b tnum">2,210</div>
            <div className="sm text-sm2 m text-ink-3">≥ 60% orders 11a–2p</div>
          </div>
        </div>
      </div>
      <div className="card mt-4">
        <div className="card-h"><div><h3>Segment builder · At risk</h3></div></div>
        <div className="card-b">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="tag">WHERE</span>
              <select className="sel sm" defaultValue="Last order date"><option>Last order date</option></select>
              <select className="sel sm" defaultValue="is between"><option>is between</option></select>
              <input className="inp sm" style={{ maxWidth: "220px" }} defaultValue="45 and 90 days ago" />
              <button className="btn xs ghost icon"><Icon name="x" size={15} /></button>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="tag">AND</span>
              <select className="sel sm" defaultValue="Total orders"><option>Total orders</option></select>
              <select className="sel sm" defaultValue="is at least"><option>is at least</option></select>
              <input className="inp sm" style={{ maxWidth: "220px" }} defaultValue="3" />
              <button className="btn xs ghost icon"><Icon name="x" size={15} /></button>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="tag">AND</span>
              <select className="sel sm" defaultValue="Marketing consent"><option>Marketing consent</option></select>
              <select className="sel sm" defaultValue="is"><option>is</option></select>
              <input className="inp sm" style={{ maxWidth: "220px" }} defaultValue="Email or Push" />
              <button className="btn xs ghost icon"><Icon name="x" size={15} /></button>
            </div>
            <div>
              <button className="btn sm">
                <Icon name="plus" size={15} />
                <span>Add condition</span>
              </button>
            </div>
          </div>
          <div className="dvd" />
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span>
              <b>1,340</b>
              {" "}
              <span className="m text-ink-3">customers match · est. reach 1,102</span>
            </span>
            <div className="flex items-center gap-2">
              <Act as="button" go="/merchant-admin/campaigns" className="btn">
                <Icon name="mega" size={17} />
                <span>Create campaign</span>
              </Act>
              <button className="btn primary"><span>Save segment</span></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
