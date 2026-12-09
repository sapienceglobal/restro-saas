/* Super Admin · System health
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function SystemHealth() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>System health</h1>
          <div className="sub">All systems operational except 1 degraded</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="arrowUR" size={17} />
            <span>Status page</span>
          </button>
        </div>
      </div>
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Degraded: Webhook delivery (eu-west-1)</b>
          Elevated retries to 3 downstream endpoints since 09:14 UTC. Investigating.
        </div>
      </div>
      <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">API gateway</b>
              <span className="badge ok">Operational</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,27.8 11.6,13.3 23.2,12.3 34.7,16.4 46.3,3.0 57.9,17.5 69.5,20.6 81.1,26.8 92.6,28.9 104.2,30.9 115.8,27.8 127.4,11.3 138.9,17.5 150.5,10.2 162.1,6.1 173.7,5.1 185.3,19.6 196.8,32.0 208.4,33.0 220.0,22.7" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">212 ms p95</div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">Checkout service</b>
              <span className="badge ok">Operational</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,25.9 11.6,18.9 23.2,16.2 34.7,10.9 46.3,10.1 57.9,15.4 69.5,16.2 81.1,18.0 92.6,19.8 104.2,16.2 115.8,26.8 127.4,18.9 138.9,14.5 150.5,7.4 162.1,3.0 173.7,12.7 185.3,12.7 196.8,28.6 208.4,31.2 220.0,33.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">99.99%</div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">Payments callbacks</b>
              <span className="badge ok">Operational</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,27.9 11.6,16.7 23.2,9.9 34.7,15.0 46.3,11.6 57.9,9.9 69.5,16.7 81.1,31.3 92.6,32.1 104.2,21.0 115.8,15.9 127.4,20.1 138.9,5.6 150.5,9.0 162.1,3.0 173.7,14.1 185.3,26.1 196.8,30.4 208.4,20.1 220.0,33.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">0 backlog</div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">Webhooks</b>
              <span className="badge warn">Degraded</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,25.3 11.6,18.5 23.2,15.6 34.7,3.0 46.3,13.6 57.9,8.8 69.5,21.4 81.1,25.3 92.6,26.2 104.2,24.3 115.8,28.2 127.4,20.4 138.9,5.9 150.5,10.7 162.1,7.8 173.7,15.6 185.3,17.5 196.8,29.1 208.4,33.0 220.0,24.3" fill="none" style={{ stroke: "#E9A21B" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">2.1% retry</div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">KDS realtime</b>
              <span className="badge ok">Operational</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,26.6 11.6,11.2 23.2,16.6 34.7,8.5 46.3,13.0 57.9,13.0 69.5,19.4 81.1,31.2 92.6,33.0 104.2,30.3 115.8,19.4 127.4,20.3 138.9,3.0 150.5,10.3 162.1,6.6 173.7,14.8 185.3,25.7 196.8,30.3 208.4,23.9 220.0,21.2" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">38k sockets</div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">Search</b>
              <span className="badge ok">Operational</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,26.1 11.6,8.1 23.2,9.0 34.7,4.7 46.3,16.7 57.9,19.3 69.5,24.4 81.1,32.1 92.6,33.0 104.2,22.7 115.8,24.4 127.4,22.7 138.9,3.0 150.5,14.1 162.1,12.4 173.7,18.4 185.3,25.3 196.8,30.4 208.4,28.7 220.0,27.9" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">41 ms</div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">PostgreSQL (primary)</b>
              <span className="badge ok">Operational</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,29.7 11.6,9.7 23.2,17.4 34.7,15.2 46.3,7.4 57.9,18.6 69.5,13.0 81.1,26.3 92.6,27.4 104.2,23.0 115.8,19.7 127.4,18.6 138.9,8.6 150.5,3.0 162.1,17.4 173.7,9.7 185.3,19.7 196.8,31.9 208.4,25.2 220.0,33.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">CPU 46%</div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="sm text-sm2">Redis</b>
              <span className="badge ok">Operational</span>
            </div>
            <div className="mt-3">
              <svg width="220" height="36" viewBox="0 0 220 36">
                <polyline points="0.0,28.0 11.6,9.0 23.2,3.0 34.7,12.0 46.3,8.0 57.9,24.0 69.5,27.0 81.1,28.0 92.6,30.0 104.2,23.0 115.8,14.0 127.4,14.0 138.9,18.0 150.5,15.0 162.1,13.0 173.7,9.0 185.3,21.0 196.8,33.0 208.4,19.0 220.0,31.0" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="xs text-xs2 m text-ink-3">hit 97%</div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>API latency (p95, ms)</h3></div></div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 200" role="img" aria-label="Line chart">
              <defs>
                <linearGradient id="g86fxf" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                  <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                </linearGradient>
              </defs>
              <line x1="38" x2="632" y1="174" y2="174" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="30" y="178" textAnchor="end">0</text>
              <line x1="38" x2="632" y1="133.5" y2="133.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="137.5" textAnchor="end">125</text>
              <line x1="38" x2="632" y1="93" y2="93" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="97" textAnchor="end">250</text>
              <line x1="38" x2="632" y1="52.5" y2="52.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="56.5" textAnchor="end">375</text>
              <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="16" textAnchor="end">500</text>
              <text x="38" y="194" textAnchor="middle">0:00</text>
              <text x="115.47826086956522" y="194" textAnchor="middle">3:00</text>
              <text x="192.95652173913044" y="194" textAnchor="middle">6:00</text>
              <text x="270.4347826086956" y="194" textAnchor="middle">9:00</text>
              <text x="347.9130434782609" y="194" textAnchor="middle">12:00</text>
              <text x="425.39130434782606" y="194" textAnchor="middle">15:00</text>
              <text x="502.8695652173913" y="194" textAnchor="middle">18:00</text>
              <text x="580.3478260869565" y="194" textAnchor="middle">21:00</text>
              <text x="632" y="194" textAnchor="middle">23:00</text>
              <path d="M38.0,109.2 L38.0,109.2 L63.8,96.2 L89.7,94.9 L115.5,92.4 L141.3,90.7 L167.1,94.6 L193.0,110.2 L218.8,116.7 L244.6,118.3 L270.4,101.7 L296.3,110.2 L322.1,96.6 L347.9,92.7 L373.7,97.5 L399.6,97.2 L425.4,92.4 L451.2,108.9 L477.0,114.1 L502.9,115.4 L528.7,114.7 L554.5,111.1 L580.3,110.2 L606.2,90.7 L632.0,85.9 L632,174 L38,174 Z" fill="url(#g86fxf)" />
              <polyline points="38.0,109.2 63.8,96.2 89.7,94.9 115.5,92.4 141.3,90.7 167.1,94.6 193.0,110.2 218.8,116.7 244.6,118.3 270.4,101.7 296.3,110.2 322.1,96.6 347.9,92.7 373.7,97.5 399.6,97.2 425.4,92.4 451.2,108.9 477.0,114.1 502.9,115.4 528.7,114.7 554.5,111.1 580.3,110.2 606.2,90.7 632.0,85.9" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <polyline points="38.0,144.8 63.8,141.9 89.7,136.7 115.5,141.0 141.3,137.4 167.1,138.0 193.0,143.2 218.8,146.8 244.6,147.4 270.4,144.8 296.3,143.2 322.1,140.0 347.9,139.3 373.7,139.7 399.6,138.7 425.4,138.0 451.2,144.5 477.0,146.1 502.9,144.8 528.7,144.2 554.5,142.2 580.3,144.2 606.2,141.6 632.0,139.7" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="5 5" />
              <circle cx="632" cy="85.872" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
            </svg>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>SLO burn</h3></div></div>
          <div className="card-b">
            <div className="mb-3">
              <div className="flex items-center justify-between sm text-sm2">
                <span>Availability 99.9%</span>
                <b>18% budget used</b>
              </div>
              <div className="prog ok sm"><i style={{ width: "18%" }} /></div>
            </div>
            <div className="mb-3">
              <div className="flex items-center justify-between sm text-sm2">
                <span>{"Checkout p95 < 500ms"}</span>
                <b>42% budget used</b>
              </div>
              <div className="prog ok sm"><i style={{ width: "42%" }} /></div>
            </div>
            <div className="mb-3">
              <div className="flex items-center justify-between sm text-sm2">
                <span>Webhook delivery 99%</span>
                <b>71% budget used</b>
              </div>
              <div className="prog warn sm"><i style={{ width: "71%" }} /></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
