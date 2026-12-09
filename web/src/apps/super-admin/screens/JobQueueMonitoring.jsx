/* Super Admin · Job queue monitoring
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function JobQueueMonitoring() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Job queues</h1>
          <div className="sub">Background workers</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="pause" size={17} />
            <span>Pause queue</span>
          </button>
          <button className="btn primary">
            <Icon name="refresh" size={17} />
            <span>Retry failed</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Queue</th>
                  <th>Workers</th>
                  <th className="num">Waiting</th>
                  <th className="num">Active</th>
                  <th className="num">Failed (24h)</th>
                  <th>Lag</th>
                  <th>Throughput</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">notifications.email</b></td>
                  <td>12</td>
                  <td className="num">340</td>
                  <td className="num">48</td>
                  <td className="num"><span>12</span></td>
                  <td>1.2 s</td>
                  <td>
                    <svg width="100" height="26" viewBox="0 0 100 26">
                      <polyline points="0.0,18.8 7.7,8.5 15.4,12.1 23.1,6.6 30.8,9.7 38.5,9.7 46.2,13.9 53.8,21.8 61.5,23.0 69.2,21.2 76.9,13.9 84.6,14.5 92.3,3.0 100.0,7.8" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">notifications.sms</b></td>
                  <td>8</td>
                  <td className="num">22</td>
                  <td className="num">8</td>
                  <td className="num"><span>3</span></td>
                  <td>0.4 s</td>
                  <td>
                    <svg width="100" height="26" viewBox="0 0 100 26">
                      <polyline points="0.0,20.7 7.7,15.3 15.4,13.0 23.1,3.0 30.8,11.5 38.5,7.6 46.2,17.6 53.8,20.7 61.5,21.5 69.2,19.9 76.9,23.0 84.6,16.8 92.3,5.3 100.0,9.2" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">webhooks.deliver</b></td>
                  <td>16</td>
                  <td className="num">1,840</td>
                  <td className="num">120</td>
                  <td className="num"><span className="bad-t b font-b">211</span></td>
                  <td>14.8 s</td>
                  <td>
                    <svg width="100" height="26" viewBox="0 0 100 26">
                      <polyline points="0.0,22.1 7.7,14.8 15.4,12.1 23.1,6.6 30.8,5.7 38.5,11.2 46.2,12.1 53.8,13.9 61.5,15.7 69.2,12.1 76.9,23.0 84.6,14.8 92.3,10.3 100.0,3.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">reports.generate</b></td>
                  <td>4</td>
                  <td className="num">9</td>
                  <td className="num">4</td>
                  <td className="num"><span>0</span></td>
                  <td>22 s</td>
                  <td>
                    <svg width="100" height="26" viewBox="0 0 100 26">
                      <polyline points="0.0,23.0 7.7,11.1 15.4,15.6 23.1,3.0 30.8,15.6 38.5,8.2 46.2,23.0 53.8,18.6 61.5,20.0 69.2,18.6 76.9,17.8 84.6,20.8 92.3,13.4 100.0,13.4" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">catalog.sync</b></td>
                  <td>6</td>
                  <td className="num">0</td>
                  <td className="num">2</td>
                  <td className="num"><span>1</span></td>
                  <td>0.1 s</td>
                  <td>
                    <svg width="100" height="26" viewBox="0 0 100 26">
                      <polyline points="0.0,18.4 7.7,6.4 15.4,7.0 23.1,4.1 30.8,12.1 38.5,13.9 46.2,17.3 53.8,22.4 61.5,23.0 69.2,16.1 76.9,17.3 84.6,16.1 92.3,3.0 100.0,10.4" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">billing.invoices</b></td>
                  <td>2</td>
                  <td className="num">0</td>
                  <td className="num">0</td>
                  <td className="num"><span>0</span></td>
                  <td>—</td>
                  <td>
                    <svg width="100" height="26" viewBox="0 0 100 26">
                      <polyline points="0.0,21.1 7.7,14.0 15.4,8.8 23.1,3.0 30.8,15.9 38.5,14.0 46.2,22.4 53.8,21.7 61.5,23.0 69.2,15.3 76.9,14.0 84.6,19.1 92.3,8.2 100.0,14.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Recent failures</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Job</th>
                    <th>Queue</th>
                    <th>Error</th>
                    <th>Attempts</th>
                    <th>Tenant</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">job_8812a</span></td>
                    <td>webhooks.deliver</td>
                    <td><span className="bad-t sm text-sm2">ETIMEDOUT bi.internal</span></td>
                    <td>5/5</td>
                    <td>Urban Bakehouse</td>
                    <td><button className="btn sm"><span>Retry</span></button></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">job_8810f</span></td>
                    <td>notifications.email</td>
                    <td><span className="bad-t sm text-sm2">550 mailbox unavailable</span></td>
                    <td>3/3</td>
                    <td>Spice Route</td>
                    <td><button className="btn sm"><span>Retry</span></button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}
