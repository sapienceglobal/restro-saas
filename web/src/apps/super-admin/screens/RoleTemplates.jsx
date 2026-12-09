/* Super Admin · Role templates
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function RoleTemplates() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Role templates</h1>
          <div className="sub">Default roles provisioned into new tenants</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New template</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="crown" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Owner</div>
                <div className="sm text-sm2 m text-ink-3">Full access incl. billing</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">48 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="brief" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">General Manager</div>
                <div className="sm text-sm2 m text-ink-3">All ops, no billing</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">41 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="clock" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Shift Manager</div>
                <div className="sm text-sm2 m text-ink-3">Orders, refunds ≤ threshold, staff</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">28 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="cash" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Cashier</div>
                <div className="sm text-sm2 m text-ink-3">POS, open/close register</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">12 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="chef" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Chef / Kitchen</div>
                <div className="sm text-sm2 m text-ink-3">KDS, availability</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">8 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="utensils" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Waiter</div>
                <div className="sm text-sm2 m text-ink-3">Tables, orders, bills</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">10 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="bike" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Rider</div>
                <div className="sm text-sm2 m text-ink-3">Assigned deliveries only</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">5 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="doc" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Accountant</div>
                <div className="sm text-sm2 m text-ink-3">Reports, exports read-only</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">9 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq"><Icon name="mega" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Marketing</div>
                <div className="sm text-sm2 m text-ink-3">Customers, campaigns</div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 sm text-sm2">
              <span className="m text-ink-3">14 permissions</span>
              <span className="tag">System</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
