/* Merchant Admin · Staff management
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function StaffManagement() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Staff</h1>
          <div className="sub">42 team members across 4 locations</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="upload" size={17} />
            <span>Import</span>
          </button>
          <Act as="button" overlay={{ kind: "drawer", title: "Invite staff", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Email or phone</label>
        <input className="inp" type="text" placeholder="name@example.com" defaultValue="" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>First name</label>
          <input className="inp" type="text" placeholder="" defaultValue="" />
        </div>
        <div className="field">
          <label>Last name</label>
          <input className="inp" type="text" placeholder="" defaultValue="" />
        </div>
      </div>
      <div className="field">
        <label>Role</label>
        <select className="sel">
          <option>Manager</option>
          <option>Shift Manager</option>
          <option>Cashier</option>
          <option>Chef</option>
          <option>Waiter</option>
          <option>Rider</option>
          <option>Accountant</option>
        </select>
      </div>
      <div className="field">
        <label>Locations</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Downtown</button>
          <button className="chip">Riverside</button>
          <button className="chip">Airport T2</button>
          <button className="chip">Uptown</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Require MFA</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="alert info">
        <Icon name="info" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Seats</b>
          42 of 75 seats used on Professional plan.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Invite sent" close className="btn primary">
      <Icon name="send" size={17} />
      <span>Send invite</span>
    </Act>
  </>
) }} className="btn primary">
            <Icon name="plus" size={17} />
            <span>Invite staff</span>
          </Act>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search staff…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Managers</button>
            <button className="chip">Front of house</button>
            <button className="chip">Kitchen</button>
            <button className="chip">Riders</button>
          </Choice>
          <div className="ml-auto flex items-center gap-2 flex-wrap">
            <button className="btn sm">
              <Icon name="filter" size={15} />
              <span>Filters</span>
            </button>
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
          </div>
        </div>
        <TableX>
          <div className="bulk">
            <b data-count>0</b>
            {" selected"}
            <span className="f1 flex-1 min-w-0" />
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
            <button className="btn sm">
              <Icon name="trash" size={15} />
              <span>Delete</span>
            </button>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th className="ck"><input type="checkbox" data-check-all aria-label="Select all" /></th>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Location</th>
                  <th>PIN / MFA</th>
                  <th>Last active</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2E8B57" }}>MP</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Maya Patel</div>
                        <div className="s trunc">maya@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Owner</span></td>
                  <td>All locations</td>
                  <td><span className="badge ok">MFA on</span></td>
                  <td>Now</td>
                  <td><span className="badge ok">Active</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>JB</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Jordan Blake</div>
                        <div className="s trunc">jordan@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">General Manager</span></td>
                  <td>Downtown</td>
                  <td><span className="badge ok">MFA on</span></td>
                  <td>5 min ago</td>
                  <td><span className="badge ok">Active</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#5A6470" }}>AT</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Ana Torres</div>
                        <div className="s trunc">ana@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Shift Manager</span></td>
                  <td>Riverside</td>
                  <td><span className="badge ok">MFA on</span></td>
                  <td>1 h ago</td>
                  <td><span className="badge ok">Active</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#5A6470" }}>BO</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Ben Okafor</div>
                        <div className="s trunc">ben@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Cashier</span></td>
                  <td>Downtown</td>
                  <td><span className="badge n nd">POS PIN</span></td>
                  <td>Today 9:02</td>
                  <td><span className="badge ok">Active</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>KN</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Kai Nakamura</div>
                        <div className="s trunc">kai@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Head Chef</span></td>
                  <td>Downtown</td>
                  <td><span className="badge n nd">POS PIN</span></td>
                  <td>Today 8:30</td>
                  <td><span className="badge ok">Active</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2A65AA" }}>RG</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Rita Gomes</div>
                        <div className="s trunc">rita@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Accountant</span></td>
                  <td>All locations</td>
                  <td><span className="badge n nd">POS PIN</span></td>
                  <td>Never</td>
                  <td><span className="badge warn">Invited</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2E8B57" }}>LP</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Leo Park</div>
                        <div className="s trunc">leo@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Waiter</span></td>
                  <td>Airport T2</td>
                  <td><span className="badge n nd">POS PIN</span></td>
                  <td>Yesterday</td>
                  <td><span className="badge ok">Active</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>ZA</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Zara Ali</div>
                        <div className="s trunc">zara@saffronandsage.com</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Rider</span></td>
                  <td>Downtown</td>
                  <td><span className="badge n nd">POS PIN</span></td>
                  <td>6 days ago</td>
                  <td><span className="badge warn">On leave</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}
