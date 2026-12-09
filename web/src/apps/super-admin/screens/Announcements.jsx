/* Super Admin · Announcements
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function Announcements() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Announcements</h1>
          <div className="sub">{"In-app banners & release notes for tenants"}</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New announcement</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Audience</th>
                    <th>Channel</th>
                    <th>Schedule</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Scheduled maintenance Nov 24, 02:00 UTC</b></td>
                    <td>All tenants</td>
                    <td>Banner + email</td>
                    <td>Nov 20</td>
                    <td><span className="badge warn">Scheduled</span></td>
                  </tr>
                  <tr>
                    <td><b>New: Menu engineering report</b></td>
                    <td>Growth+</td>
                    <td>In-app</td>
                    <td>Nov 12</td>
                    <td><span className="badge ok">Live</span></td>
                  </tr>
                  <tr>
                    <td><b>Holiday hours reminder</b></td>
                    <td>All tenants</td>
                    <td>Email</td>
                    <td>Nov 15</td>
                    <td><span className="badge info">Sent</span></td>
                  </tr>
                  <tr>
                    <td><b>Payment provider migration (IN)</b></td>
                    <td>India tenants</td>
                    <td>Banner</td>
                    <td>—</td>
                    <td><span className="badge warn">Draft</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Preview</h3></div></div>
          <div className="card-b">
            <div className="alert info">
              <Icon name="info" size={18} />
              <div className="f1 flex-1 min-w-0">
                <b>Scheduled maintenance — Nov 24, 02:00–02:30 UTC</b>
                POS will continue offline; online ordering paused for ~10 min.
              </div>
              <Icon name="x" size={16} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
