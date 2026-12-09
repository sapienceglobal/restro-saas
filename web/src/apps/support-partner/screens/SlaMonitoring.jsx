/* Support & Partner · SLA monitoring
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function SlaMonitoring() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>SLA monitoring</h1>
          <div className="sub">{"Targets by plan & priority"}</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel sm"><option>This month</option></select>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            SLA met
            <span className="sq"><Icon name="checkc" size={17} /></span>
          </div>
          <div className="v">96.4%</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+1.1 pt "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Breached
            <span className="sq"><Icon name="alert" size={17} /></span>
          </div>
          <div className="v">11</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-4 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            At risk now
            <span className="sq"><Icon name="timer" size={17} /></span>
          </div>
          <div className="v">6</div>
        </div>
        <div className="card kpi">
          <div className="l">
            Enterprise met
            <span className="sq"><Icon name="crown" size={17} /></span>
          </div>
          <div className="v">99.1%</div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Targets</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Plan</th>
                    <th>Urgent</th>
                    <th>High</th>
                    <th>Medium</th>
                    <th>Low</th>
                    <th>Met</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Enterprise</b></td>
                    <td>15 min</td>
                    <td>1 h</td>
                    <td>4 h</td>
                    <td>1 d</td>
                    <td>
                      <span className="badge ok">Met</span>
                      {" 99.1%"}
                    </td>
                  </tr>
                  <tr>
                    <td><b>Professional</b></td>
                    <td>30 min</td>
                    <td>2 h</td>
                    <td>8 h</td>
                    <td>2 d</td>
                    <td>
                      <span className="badge ok">Met</span>
                      {" 97.0%"}
                    </td>
                  </tr>
                  <tr>
                    <td><b>Growth</b></td>
                    <td>1 h</td>
                    <td>4 h</td>
                    <td>1 d</td>
                    <td>3 d</td>
                    <td>
                      <span className="badge ok">Met</span>
                      {" 95.8%"}
                    </td>
                  </tr>
                  <tr>
                    <td><b>Starter</b></td>
                    <td>4 h</td>
                    <td>8 h</td>
                    <td>2 d</td>
                    <td>5 d</td>
                    <td>
                      <span className="badge ok">Met</span>
                      {" 94.2%"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>At risk</h3></div></div>
          <div className="card-b">
            <Act as="div" go="/support-partner/case-detail" className="li clickable">
              <span className="sq warn"><Icon name="timer" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">{"#48812 · Saffron & Sage"}</div>
                <div className="s">Menu sync to Uber Eats failing</div>
              </div>
              <div className="r"><span className="warn-t b font-b sm text-sm2">1h 12m</span></div>
            </Act>
            <Act as="div" go="/support-partner/case-detail" className="li clickable">
              <span className="sq warn"><Icon name="timer" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#48807 · Burger Republic</div>
                <div className="s">Charged twice for November</div>
              </div>
              <div className="r"><span className="warn-t b font-b sm text-sm2">5h 02m</span></div>
            </Act>
            <Act as="div" go="/support-partner/case-detail" className="li clickable">
              <span className="sq bad"><Icon name="timer" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#48799 · Tokyo Ramen House</div>
                <div className="s">KDS screens disconnecting at peak</div>
              </div>
              <div className="r"><span className="bad-t b font-b sm text-sm2">Breached</span></div>
            </Act>
            <Act as="div" go="/support-partner/case-detail" className="li clickable">
              <span className="sq warn"><Icon name="timer" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">#48795 · Spice Route</div>
                <div className="s">How to set up happy hour pricing?</div>
              </div>
              <div className="r"><span className="warn-t b font-b sm text-sm2">1d 4h</span></div>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}
