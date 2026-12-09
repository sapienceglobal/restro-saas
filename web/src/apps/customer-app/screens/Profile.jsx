/* Customer app · Profile
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Profile() {
  return (
    <>
      <div className="tw tw-cx b-pill nav-dark ap-root" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#FDBA74", "--t-bg": "#FFF8F1", "--t-surface": "#FFFFFF", "--t-soft": "#FFEEDD", "--t-ink": "#2B1A10", "--t-ink2": "#5C4033", "--t-muted": "#8D7462", "--t-line": "#F2E0CC", "--t-pri": "#EA580C", "--t-pri-ink": "#FFFFFF", "--t-acc": "#7C3F1D", "--t-acc-ink": "#FFFFFF", "--t-dark": "#3B2314", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
        <div className="ap">
          <div className="ps-sb">
            <span>9:41</span>
            <span className="r">
              <Icon name="signal" size={16} />
              <Icon name="wifi" size={16} />
              <Icon name="battery" size={22} />
            </span>
          </div>
          <div className="cx-h">
            <div className="tt">Account</div>
            <button className="cx-ib" aria-label="Settings"><Icon name="gear" size={19} /></button>
          </div>
          <div className="ps-b">
            <div className="cx-prof">
              <div className="flex items-center gap-3" style={{ position: "relative", zIndex: "1" }}>
                <span className="av lg" style={{ background: "#0E8F8A" }}>AK</span>
                <div className="f1 flex-1 min-w-0">
                  <div style={{ fontSize: "19px", fontWeight: "900" }}>Aisha Khan</div>
                  <div className="xs text-xs2" style={{ opacity: ".85" }}>+1 212 555 0142</div>
                  <span className="badge nd mt-1" style={{ background: "rgba(255,255,255,.22)", color: "inherit" }}>
                    <Icon name="crown" size={12} />
                    {" Gold member"}
                  </span>
                </div>
                <span className="cx-ib" style={{ background: "rgba(255,255,255,.2)", color: "inherit", boxShadow: "none" }}>
                  <Icon name="edit" size={17} />
                </span>
              </div>
              <div className="cx-stats">
                <div>
                  <b>34</b>
                  <small>Orders</small>
                </div>
                <div>
                  <b>6,990</b>
                  <small>Points</small>
                </div>
                <div>
                  <b>$18</b>
                  <small>Wallet</small>
                </div>
              </div>
            </div>
            <div className="cx-qg mt-4">
              <Act as="a" go="/customer-app/order-history">
                <span className="cx-t t-orange lg"><Icon name="receipt" size={24} /></span>
                Orders
              </Act>
              <Act as="a" go="/customer-app/favorites">
                <span className="cx-t t-pink lg"><Icon name="heart" size={24} /></span>
                Favourites
              </Act>
              <Act as="a" go="/customer-app/addresses">
                <span className="cx-t t-violet lg"><Icon name="pin" size={24} /></span>
                Addresses
              </Act>
              <Act as="a" go="/customer-app/payment">
                <span className="cx-t t-blue lg"><Icon name="card" size={24} /></span>
                Payments
              </Act>
            </div>
            <div className="cx-grp">Settings</div>
            <div className="cx-card">
              <Act as="div" go="/customer-app/notifications" className="cx-li">
                <span className="cx-t t-blue"><Icon name="bell" size={20} /></span>
                <div className="tx2">
                  <b>Notifications</b>
                  <small>Orders, offers, reminders</small>
                </div>
                <Icon name="chevR" size={16} />
              </Act>
              <Act as="div" go="/customer-app/loyalty" className="cx-li">
                <span className="cx-t t-yellow"><Icon name="award" size={20} /></span>
                <div className="tx2">
                  <b>Rewards</b>
                  <small>Gold · 6,990 pts</small>
                </div>
                <Icon name="chevR" size={16} />
              </Act>
              <div className="cx-li">
                <span className="cx-t t-teal"><Icon name="globe" size={20} /></span>
                <div className="tx2">
                  <b>Language</b>
                  <small>English (US)</small>
                </div>
                <Icon name="chevR" size={16} />
              </div>
              <div className="cx-li">
                <span className="cx-t t-violet"><Icon name="shield" size={20} /></span>
                <div className="tx2">
                  <b>{"Privacy & data"}</b>
                  <small>Download or delete your data</small>
                </div>
                <Icon name="chevR" size={16} />
              </div>
            </div>
            <div className="cx-grp">Support</div>
            <div className="cx-card">
              <Act as="div" go="/customer-app/support" className="cx-li">
                <span className="cx-t t-pink"><Icon name="life" size={20} /></span>
                <div className="tx2">
                  <b>{"Help & support"}</b>
                  <small>Chat, call or report an issue</small>
                </div>
                <Icon name="chevR" size={16} />
              </Act>
              <Act as="div" go="/customer-app/login-otp" className="cx-li">
                <span className="cx-t t-orange"><Icon name="logout" size={20} /></span>
                <div className="tx2"><b>Sign out</b></div>
                <Icon name="chevR" size={16} />
              </Act>
            </div>
            <div className="xs text-xs2 mut text-center mt-4">Masala House app · v3.0.0 · powered by Sapience</div>
          </div>
          <nav className="ap-tab">
            <Act as="a" go="/customer-app/home">
              <Icon name="home" size={22} />
              Home
            </Act>
            <Act as="a" go="/customer-app/menu-categories">
              <Icon name="book" size={22} />
              Menu
            </Act>
            <Act as="a" go="/customer-app/offers">
              <Icon name="tag" size={22} />
              Offers
            </Act>
            <Act as="a" go="/customer-app/order-history">
              <Icon name="receipt" size={22} />
              Orders
            </Act>
            <Act as="a" go="/customer-app/profile" className="on">
              <Icon name="user" size={22} />
              Account
            </Act>
          </nav>
        </div>
      </div>
    </>
  );
}
