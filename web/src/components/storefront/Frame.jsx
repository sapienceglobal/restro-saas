"use client";
/* Restaurant website frame: header, mobile/tablet drawer, footer, chat button and phone bottom bar. */
import { useId, useRef, useState } from "react";
import { Icon, MapSvg } from "@/components/ui";
import { themeClass, themeVars } from "@/lib/themes";
import Go from "./Go";
import { LiveAuthPill, LiveCartPillCount } from "./LiveCartControls";

const LINKS = [["Home", "homepage"], ["Order online", "menu-landing"], ["Menu", "category-listing"], ["Book a table", "book-a-table"], ["Catering", "catering"], ["About us", "about-us"], ["Contact us", "contact-us"]];
const BAR = [["home", "Home", "homepage"], ["book", "Menu", "category-listing"], ["bag", "Order", "menu-landing"], ["cal", "Reserve", "book-a-table"]];

const NAV_PARENT = {
  "menu-landing": "menu-landing",
  "delivery-address": "menu-landing",
  "location-selection": "menu-landing",
  "category-listing": "category-listing",
  "item-details": "category-listing",
  "modifier-selection": "category-listing",
  "combo-builder": "category-listing",
  "search-results": "category-listing",
  "book-a-table": "book-a-table",
  "reservation-confirmed": "book-a-table",
  "catering": "catering",
  "quote-requested": "catering",
  "contact-us": "contact-us",
  "about-us": "about-us",
  "homepage": "homepage",
};

const Logo = ({ t }) => (
  <>
    <span className="mk2">
      {t.logoUrl ? (
        <img src={t.logoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} />
      ) : (
        t.name?.[0] || "R"
      )}
    </span>
    <span className="w"><b>{t.name}</b><small>{t.cuisine}</small></span>
  </>
);

export default function Frame({ t, page, children }) {
  const drawerId = useId();
  const drawerRef = useRef(null);
  const sheetRef = useRef(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = () => {
    setDrawerOpen(true);
    drawerRef.current?.showModal?.();
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    if (drawerRef.current?.open) drawerRef.current.close();
  };

  const activeNav = NAV_PARENT[page] || page;
  const mail = t.email || t._live?.email || `hello@${t.name.toLowerCase().replace(/[^a-z0-9]+/g, "") || "restaurant"}.com`;
  const phoneDigits = String(t._live?.whatsapp || t.phone || "").replace(/\D/g, "");
  const waHref = phoneDigits.length >= 7 ? `https://wa.me/${phoneDigits}` : null;
  const mapsHref = t.addr ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.name} ${t.addr}`)}` : null;

  return (
    <div className={themeClass(t)} style={themeVars(t)}>
      <div className="flex flex-col min-h-full">
        <header className="ll-head">
          <div className="sf-in in">
            <Go to="homepage" className="ll-logo"><Logo t={t} /></Go>
            <nav className="ll-nav" aria-label="Primary">
              {LINKS.map(([a, g]) => (
                <Go
                  key={g}
                  to={g}
                  className={activeNav === g ? "on" : ""}
                  aria-current={activeNav === g ? "page" : undefined}
                >
                  {a}
                </Go>
              ))}
            </nav>
            <div className="ll-act">
              <Go as="button" to="search-results" className="ll-circ ll-hide-m" aria-label="Search"><Icon name="search" size={17} /></Go>
              <LiveAuthPill />
              <Go as="button" to="cart" className="ll-circ" aria-label="Cart"><Icon name="cart" size={18} /><LiveCartPillCount /></Go>
              <button
                type="button"
                className="ll-circ ll-menu-btn"
                aria-label="Open navigation menu"
                aria-controls={drawerId}
                aria-expanded={drawerOpen}
                onClick={openDrawer}
              >
                <Icon name="burger" size={18} />
              </button>
            </div>
          </div>
        </header>

        <dialog
          id={drawerId}
          ref={drawerRef}
          className="ll-drawer"
          aria-label={`${t.name} navigation menu`}
          onClose={() => setDrawerOpen(false)}
          onClick={(e) => {
            if (sheetRef.current && !sheetRef.current.contains(e.target)) {
              closeDrawer();
            }
          }}
        >
          <div ref={sheetRef} className="ll-drawer-sheet">
            <div className="ll-drawer-top">
              <Go to="homepage" className="ll-logo" onClick={closeDrawer}><Logo t={t} /></Go>
              <button type="button" className="ll-circ" aria-label="Close navigation menu" autoFocus onClick={closeDrawer}>
                <Icon name="x" size={18} />
              </button>
            </div>
            <nav className="ll-drawer-links" aria-label="Mobile menu">
              {LINKS.map(([a, g]) => (
                <Go
                  key={g}
                  to={g}
                  className={`ll-drawer-link ${activeNav === g ? "on" : ""}`}
                  aria-current={activeNav === g ? "page" : undefined}
                  onClick={closeDrawer}
                >
                  <span>{a}</span>
                  <Icon name="chevR" size={16} />
                </Go>
              ))}
              <div className="ll-drawer-sep" />
              <Go to="search-results" className="ll-drawer-link" onClick={closeDrawer}>
                <span>Search Menu</span>
                <Icon name="search" size={16} />
              </Go>
              <Go to="rewards-wallet" className="ll-drawer-link" onClick={closeDrawer}>
                <span>Rewards Wallet</span>
                <Icon name="award" size={16} />
              </Go>
              <Go to="live-order-tracking" className="ll-drawer-link" onClick={closeDrawer}>
                <span>Track / My Orders</span>
                <Icon name="truck" size={16} />
              </Go>
              <Go to="cart" className="ll-btn p justify-center mt-2" onClick={closeDrawer}>
                <Icon name="cart" size={16} /> View Cart &amp; Checkout
              </Go>
            </nav>
            <div className="ll-drawer-foot">
              <div>{t.addr}</div>
              <div className="mt-1 opacity-80">{t.hours}</div>
            </div>
          </div>
        </dialog>

        <main className="flex-1">{children}</main>

        <footer className="ll-foot">
          <div className="sf-in">
            <div className="g">
              <div>
                <div className="ll-logo"><Logo t={t} /></div>
                <p className="text-sm2 mt-4" style={{ lineHeight: 1.7, maxWidth: 300 }}>{t.tagline}. {t.sub.split(".")[0]}.</p>
                <div className="flex items-center gap-2 mt-4">
                  {mapsHref && (
                    <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="ll-soc" style={{ background: "#1877F2" }} title="Directions">
                      <Icon name="pin" size={15} />
                    </a>
                  )}
                  {waHref && (
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="ll-soc" style={{ background: "#25D366" }} title="WhatsApp">
                      <Icon name="msg" size={15} />
                    </a>
                  )}
                  <a href={`mailto:${mail}`} className="ll-soc" style={{ background: "#E1306C" }} title="Email Us">
                    <Icon name="mail" size={15} />
                  </a>
                  {t.phone && (
                    <a href={`tel:${t.phone}`} className="ll-soc" style={{ background: "#E9A21B" }} title="Call Us">
                      <Icon name="call" size={15} />
                    </a>
                  )}
                </div>
              </div>
              <div>
                <h4>Visit us</h4>
                <div className="li2"><Icon name="pin" size={16} /><span>{t.addr}</span></div>
                <div className="li2"><Icon name="call" size={16} /><span>{t.phone || "Contact via form"}</span></div>
                <div className="li2"><Icon name="mail" size={16} /><span>{mail}</span></div>
              </div>
              <div>
                <h4>Hours of operation</h4>
                <div className="li2"><span>Monday – Sunday</span></div>
                <div className="li2" style={{ color: "#fff", fontWeight: 700 }}>{t.hours}</div>
                <Go as="button" to="contact-us" className="ll-btn o sm mt-2">View all hours <Icon name="chevR" size={14} /></Go>
              </div>
              <div>
                <h4>Find us</h4>
                <div style={{ borderRadius: 14, overflow: "hidden" }}><MapSvg h={150} pins={[{ x: 200, y: 120, big: 1, c: t.c.pri, t: t.name.split(" ")[0] }]} /></div>
              </div>
            </div>
            <div className="bot"><span>© 2026 {t.name}. All rights reserved.</span><span>Privacy policy · Terms &amp; conditions · Powered by Sapience</span></div>
          </div>
        </footer>

        {waHref ? (
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="ll-fab" aria-label="Chat on WhatsApp">
            <Icon name="msg" size={26} />
          </a>
        ) : (
          <Go to="contact-us" className="ll-fab" aria-label="Contact support">
            <Icon name="msg" size={26} />
          </Go>
        )}
        <nav className="ll-bar">
          {BAR.map(([i, l, g]) => <Go key={g} to={g} className={activeNav === g ? "on" : ""}><Icon name={i} size={22} />{l}</Go>)}
        </nav>
      </div>
    </div>
  );
}
