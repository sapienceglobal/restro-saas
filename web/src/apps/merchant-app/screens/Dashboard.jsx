/* Merchant app · Dashboard
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Dashboard() {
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
          <Act as="button" closest=".ps" addClass="dopen" className="hb" aria-label="Open menu" style={{ background: "transparent", boxShadow: "none" }}>
            <Icon name="burger" size={24} />
          </Act>
          <div className="mx-logo">
            <span className="mk">S</span>
            <div>
              <b>{"Saffron & Sage"}</b>
              <small>Downtown</small>
            </div>
          </div>
          <span className="f1 flex-1 min-w-0" />
          <Act as="button" go="/merchant-app/incoming-orders" className="hb" aria-label="Search">
            <Icon name="search" size={19} />
          </Act>
          <Act as="button" go="/merchant-app/notifications" className="hb" aria-label="Notifications" style={{ position: "relative" }}>
            <Icon name="bell" size={19} />
            <span className="pill-count" style={{ position: "absolute", top: "-2px", right: "-2px" }}>4</span>
          </Act>
        </div>
        <div className="ps-b">
          <div className="mx-hero">
            <div className="ph3"><img src="/img/themes/indian/d1.jpg" alt="" /></div>
            <div className="tx">
              <div className="sm text-sm2 text-ink-2">Welcome back,</div>
              <div className="nm">Maya Patel 👋</div>
              <div className="sm text-sm2 m text-ink-3 mt-1">Let’s make today outstanding.</div>
              <span className="mx-pillbtn">
                <Icon name="cal" size={16} />
                {"Today "}
                <Icon name="chevD" size={14} />
              </span>
            </div>
          </div>
          <div className="mx-k2 mt-4">
            <div className="mx-kc g">
              <span className="ci2"><Icon name="cash" size={22} /></span>
              <div className="lb">Total revenue</div>
              <div className="vl">$6,840</div>
              <div className="dl">
                <Icon name="chevU" size={12} />
                {" 12.4% vs yesterday"}
              </div>
              <div className="bars">
                <i style={{ height: "30%" }} />
                <i style={{ height: "58%" }} />
                <i style={{ height: "49%" }} />
                <i style={{ height: "56%" }} />
                <i style={{ height: "72%" }} />
                <i style={{ height: "76%" }} />
                <i style={{ height: "40%" }} />
                <i style={{ height: "33%" }} />
                <i style={{ height: "33%" }} />
                <i style={{ height: "86%" }} />
                <i style={{ height: "41%" }} />
                <i style={{ height: "69%" }} />
              </div>
            </div>
            <div className="mx-kc">
              <span className="ci2" style={{ background: "#FFE4E8", color: "#E0284F" }}><Icon name="bag" size={22} /></span>
              <div className="lb text-ink-2">Total orders</div>
              <div className="vl">42</div>
              <div className="dl ok-t">
                <Icon name="chevU" size={12} />
                {" 8.1% vs yesterday"}
              </div>
              <div className="bars" style={{ color: "#E0284F" }}>
                <i style={{ height: "30%" }} />
                <i style={{ height: "94%" }} />
                <i style={{ height: "50%" }} />
                <i style={{ height: "45%" }} />
                <i style={{ height: "81%" }} />
                <i style={{ height: "67%" }} />
                <i style={{ height: "53%" }} />
                <i style={{ height: "83%" }} />
                <i style={{ height: "83%" }} />
                <i style={{ height: "68%" }} />
                <i style={{ height: "78%" }} />
                <i style={{ height: "75%" }} />
              </div>
            </div>
          </div>
          <div className="mx-k2 mt-3">
            <div className="mx-kc" style={{ padding: "12px" }}>
              <div className="flex items-center gap-2.5">
                <span className="tile t-blue" style={{ width: "40px", height: "40px", borderRadius: "13px", display: "grid", placeItems: "center" }}>
                  <Icon name="timer" size={19} />
                </span>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Avg. prep</div>
                  <b className="lg text-[18px]">14 min</b>
                </div>
              </div>
            </div>
            <div className="mx-kc" style={{ padding: "12px" }}>
              <div className="flex items-center gap-2.5">
                <span className="tile t-yellow" style={{ width: "40px", height: "40px", borderRadius: "13px", display: "grid", placeItems: "center" }}>
                  <Icon name="starf" size={19} />
                </span>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Rating</div>
                  <b className="lg text-[18px]">4.8</b>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-sec">
            <h3>Live order tracker</h3>
            <Act as="a" go="/merchant-app/incoming-orders">
              {"View all "}
              <Icon name="arrowR" size={14} />
            </Act>
          </div>
          <div className="mx-track">
            <Act as="div" go="/merchant-app/incoming-orders" className="st2">
              <span className="tile t-pink">
                NEW
                <span className="c">2</span>
              </span>
              New
            </Act>
            <Act as="div" go="/merchant-app/incoming-orders" className="st2">
              <span className="tile t-green">
                <Icon name="checkc" size={22} />
                <span className="c">3</span>
              </span>
              Accepted
            </Act>
            <Act as="div" go="/merchant-app/incoming-orders" className="st2">
              <span className="tile t-yellow">
                <Icon name="utensils" size={22} />
                <span className="c">5</span>
              </span>
              Preparing
            </Act>
            <Act as="div" go="/merchant-app/incoming-orders" className="st2">
              <span className="tile t-blue">
                <Icon name="pkg" size={22} />
                <span className="c">2</span>
              </span>
              Ready
            </Act>
            <Act as="div" go="/merchant-app/incoming-orders" className="st2">
              <span className="tile t-teal">
                <Icon name="bike" size={22} />
                <span className="c">4</span>
              </span>
              Out for delivery
            </Act>
          </div>
          <div className="mx-sec"><h3>Quick actions</h3></div>
          <div className="mx-qa">
            <Act as="a" go="/merchant-app/accept-reject">
              <span className="tile t-orange"><Icon name="check" size={24} /></span>
              Accept orders
            </Act>
            <Act as="a" go="/merchant-app/menu-availability">
              <span className="tile t-pink"><Icon name="eye" size={24} /></span>
              86 an item
            </Act>
            <Act as="a" go="/merchant-app/refund-approvals">
              <span className="tile t-violet"><Icon name="undo" size={24} /></span>
              Refunds
            </Act>
            <Act as="a" go="/merchant-app/daily-sales">
              <span className="tile t-blue"><Icon name="chart" size={24} /></span>
              Reports
            </Act>
            <Act as="a" go="/merchant-app/dispatch">
              <span className="tile t-teal"><Icon name="truck" size={24} /></span>
              Dispatch
            </Act>
            <Act as="a" go="/merchant-app/quick-stock-update">
              <span className="tile t-green"><Icon name="box" size={24} /></span>
              Stock
            </Act>
            <Act as="a" go="/merchant-app/staff-alerts">
              <span className="tile t-yellow"><Icon name="bell" size={24} /></span>
              Alerts
            </Act>
            <Act as="a" go="/merchant-app/offline-sync-status">
              <span className="tile t-orange"><Icon name="wifiOff" size={24} /></span>
              Sync
            </Act>
          </div>
          <div className="mx-sec">
            <h3>Recent orders</h3>
            <Act as="a" go="/merchant-app/incoming-orders">
              {"See all "}
              <Icon name="arrowR" size={14} />
            </Act>
          </div>
          <Act as="div" go="/merchant-app/order-details" className="mx-ord">
            <span className="pimg2"><img src="/img/themes/burger/d1.jpg" alt="" /></span>
            <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
              <div className="flex items-center justify-between">
                <b className="sm text-sm2">#SR-10492</b>
                <span className="badge info">New</span>
              </div>
              <div className="xs text-xs2 m text-ink-3 trunc">Aisha Khan · Delivery · Just now</div>
            </div>
            <b className="sm text-sm2">$42.50</b>
          </Act>
          <Act as="div" go="/merchant-app/order-details" className="mx-ord">
            <span className="pimg2"><img src="/img/themes/italian/d1.jpg" alt="" /></span>
            <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
              <div className="flex items-center justify-between">
                <b className="sm text-sm2">#SR-10491</b>
                <span className="badge info">New</span>
              </div>
              <div className="xs text-xs2 m text-ink-3 trunc">Marco Rossi · Pickup · 6 min ago</div>
            </div>
            <b className="sm text-sm2">$18.75</b>
          </Act>
          <Act as="div" go="/merchant-app/order-details" className="mx-ord">
            <span className="pimg2"><img src="/img/themes/indian/d1.jpg" alt="" /></span>
            <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
              <div className="flex items-center justify-between">
                <b className="sm text-sm2">#SR-10490</b>
                <span className="badge info">Accepted</span>
              </div>
              <div className="xs text-xs2 m text-ink-3 trunc">Priya Nair · Dine-in · 12 min ago</div>
            </div>
            <b className="sm text-sm2">$63.20</b>
          </Act>
          <Act as="div" go="/merchant-app/order-details" className="mx-ord">
            <span className="pimg2"><img src="/img/themes/healthy/d5.jpg" alt="" /></span>
            <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
              <div className="flex items-center justify-between">
                <b className="sm text-sm2">#SR-10489</b>
                <span className="badge warn">Preparing</span>
              </div>
              <div className="xs text-xs2 m text-ink-3 trunc">Liam Carter · Dine-in · 18 min ago</div>
            </div>
            <b className="sm text-sm2">$27.00</b>
          </Act>
        </div>
        <Act as="div" closest=".ps" removeClass="dopen" className="mx-scrim" />
        <aside className="mx-dr">
          <div className="flex items-center justify-between">
            <div className="mx-logo">
              <span className="mk">S</span>
              <div>
                <b>{"Saffron & Sage"}</b>
                <small>Partner app</small>
              </div>
            </div>
            <Act as="button" closest=".ps" removeClass="dopen" className="hb" style={{ background: "var(--soft)", color: "var(--g2)" }} aria-label="Close menu">
              <Icon name="x" size={20} />
            </Act>
          </div>
          <div className="mx-prof">
            <span className="av" style={{ background: "#2E8B57" }}>MP</span>
            <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
              <b>Maya Patel</b>
              <div className="xs text-xs2 m text-ink-3 trunc">maya@saffronandsage.com</div>
              <span className="badge pri nd mt-1" style={{ background: "#fff" }}>
                <Icon name="store" size={12} />
                {" Downtown"}
              </span>
            </div>
          </div>
          <nav className="mx-nav">
            <Act as="a" go="/merchant-app/dashboard" className="on">
              <Icon name="grid" size={20} />
              <span>Dashboard</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/incoming-orders">
              <Icon name="timer" size={20} />
              <span>Live orders</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/order-details">
              <Icon name="plus" size={20} />
              <span>Create order</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/ready-for-pickup">
              <Icon name="receipt" size={20} />
              <span>All orders</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/dispatch">
              <Icon name="truck" size={20} />
              <span>Dispatch</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/menu-availability">
              <Icon name="book" size={20} />
              <span>Menu availability</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/quick-stock-update">
              <Icon name="box" size={20} />
              <span>Quick stock update</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/daily-sales">
              <Icon name="chart" size={20} />
              <span>Sales reports</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/refund-approvals">
              <Icon name="undo" size={20} />
              <span>Refund approvals</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
            <Act as="a" go="/merchant-app/staff-alerts">
              <Icon name="bell" size={20} />
              <span>Staff alerts</span>
              <Icon name="chevR" size={16} className="chv" />
            </Act>
          </nav>
          <div className="mx-dfoot">
            <Act as="a" go="/merchant-app/profile-permissions">
              <span className="tile"><Icon name="gear" size={20} /></span>
              Settings
            </Act>
            <Act as="a" go="/merchant-app/sign-in-mfa">
              <span className="tile"><Icon name="logout" size={20} /></span>
              Logout
            </Act>
          </div>
          <div className="text-center xs text-xs2 m text-ink-3 mt-3">
            {"v2.4.0 "}
            <Icon name="refresh" size={12} />
          </div>
        </aside>
        <nav className="ps-tab">
          <Act as="a" go="/merchant-app/dashboard" className="on">
            <Icon name="home" size={23} />
            Today
          </Act>
          <Act as="a" go="/merchant-app/incoming-orders">
            <Icon name="bag" size={23} />
            Orders
            <span className="pill-count">3</span>
          </Act>
          <Act as="a" go="/merchant-app/menu-availability">
            <Icon name="book" size={23} />
            Menu
          </Act>
          <Act as="a" go="/merchant-app/daily-sales">
            <Icon name="chart" size={23} />
            Reports
          </Act>
          <Act as="a" go="/merchant-app/profile-permissions">
            <Icon name="user" size={23} />
            Me
          </Act>
        </nav>
      </div>
    </>
  );
}
