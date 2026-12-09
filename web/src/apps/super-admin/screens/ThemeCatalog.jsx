/* Super Admin · Theme catalog
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice } from "@/components/admin/runtime";

export default function ThemeCatalog() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Theme catalog</h1>
          <div className="sub">30 storefront themes · website + white-label app</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="doc" size={17} />
            <span>Theme guidelines</span>
          </button>
          <button className="btn primary">
            <Icon name="upload" size={17} />
            <span>Upload theme</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Themes
            <span className="sq"><Icon name="palette" size={17} /></span>
          </div>
          <div className="v">30</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+20 this quarter "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Published
            <span className="sq"><Icon name="globe" size={17} /></span>
          </div>
          <div className="v">27</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"3 in review "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Tenants on a theme
            <span className="sq"><Icon name="store" size={17} /></span>
          </div>
          <div className="v">9,584</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+8.4% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Most popular
            <span className="sq"><Icon name="star" size={17} /></span>
          </div>
          <div className="v">Masala House</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"1,240 tenants "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Avg. Lighthouse
            <span className="sq"><Icon name="zap" size={17} /></span>
          </div>
          <div className="v">94</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+3 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="toolbar">
        <div style={{ width: "260px", maxWidth: "100%" }}>
          <div className="inp-ic">
            <Icon name="search" size={17} />
            <input className="inp" placeholder="Search themes or cuisines" defaultValue="" />
          </div>
        </div>
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All 30</button>
          <button className="chip">Classic (10)</button>
          <button className="chip">New (20)</button>
          <button className="chip">Light</button>
          <button className="chip">Dark</button>
          <button className="chip">Draft</button>
        </Choice>
        <div className="ml-auto flex items-center gap-2 flex-wrap">
          <select className="sel sm">
            <option>Sort: Most used</option>
            <option>Sort: Newest</option>
            <option>Sort: A–Z</option>
          </select>
          <Choice as="div" item=":scope>button" className="seg">
            <button className="on" aria-label="Grid"><Icon name="grid" size={15} /></button>
            <button aria-label="List"><Icon name="list" size={15} /></button>
          </Choice>
        </div>
      </div>
      <div className="tc-sec">
        <h3>Classic collection</h3>
        <span className="m text-ink-3 sm text-sm2">10 themes · original signature layout</span>
      </div>
      <div className="tc-grid">
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>masalahouse.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/masala-d.jpg" alt="Masala House desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/masala-m.jpg" alt="Masala House mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">01</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=masala#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Masala House</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Indian</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#7A1420" }} />
                <i style={{ background: "#F2B33D" }} />
                <i style={{ background: "#1B0D0A" }} />
                <i style={{ background: "#FBF6EF" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Yeseva One', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Yeseva One · Mulish</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>1,240</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>trattorianonna.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/trattoria-d.jpg" alt="Trattoria Nonna desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/trattoria-m.jpg" alt="Trattoria Nonna mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">02</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=trattoria#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Trattoria Nonna</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Italian</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#B3342A" }} />
                <i style={{ background: "#5E7A3A" }} />
                <i style={{ background: "#22201B" }} />
                <i style={{ background: "#F6F1E7" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "600" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Cormorant Garamond · Lato</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>1,012</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>kikuomakase.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/kiku-d.jpg" alt="Kiku Omakase desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/kiku-m.jpg" alt="Kiku Omakase mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">03</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=kiku#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Kiku Omakase</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Japanese</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#D7263D" }} />
                <i style={{ background: "#C9A86A" }} />
                <i style={{ background: "#000000" }} />
                <i style={{ background: "#0E0E0F" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Shippori Mincho', Georgia, serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Shippori Mincho · Zen Kaku Gothic New</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
              <span>Dark mode</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>868</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>smokeoak.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/smoke-d.jpg" alt="Smoke & Oak desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/smoke-m.jpg" alt="Smoke & Oak mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">04</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=smoke#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">{"Smoke & Oak"}</div>
                <div className="sm text-sm2 m text-ink-3 trunc">BBQ smokehouse</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#E2572B" }} />
                <i style={{ background: "#F2B33D" }} />
                <i style={{ background: "#0B0907" }} />
                <i style={{ background: "#16130F" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Bebas Neue · Barlow</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
              <span>Dark mode</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>790</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>petitcaf.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/petit-d.jpg" alt="Petit Café desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/petit-m.jpg" alt="Petit Café mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">05</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=petit#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Petit Café</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Café & bakery"}</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#6B3F2A" }} />
                <i style={{ background: "#F4B6C2" }} />
                <i style={{ background: "#2A1B15" }} />
                <i style={{ background: "#FDF6F1" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">DM Serif Display · Nunito</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>655</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>verdebowls.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/verde-d.jpg" alt="Verde Bowls desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/verde-m.jpg" alt="Verde Bowls mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">06</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=verde#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Verde Bowls</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Healthy & plant-forward"}</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#1F7A4D" }} />
                <i style={{ background: "#C6E86B" }} />
                <i style={{ background: "#0E1D14" }} />
                <i style={{ background: "#F3F7EF" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontWeight: "750" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Outfit · Outfit</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>610</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>lataquera.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/taqueria-d.jpg" alt="La Taquería desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/taqueria-m.jpg" alt="La Taquería mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">07</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=taqueria#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">La Taquería</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Mexican street food</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#E4335B" }} />
                <i style={{ background: "#12A39A" }} />
                <i style={{ background: "#1E1B2E" }} />
                <i style={{ background: "#FFF7EC" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Lilita One', Impact, sans-serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Lilita One · Rubik</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>548</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>maisonnoir.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/noir-d.jpg" alt="Maison Noir desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/noir-m.jpg" alt="Maison Noir mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">08</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=noir#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Maison Noir</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Fine dining</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#C9A35B" }} />
                <i style={{ background: "#EDE6D8" }} />
                <i style={{ background: "#000000" }} />
                <i style={{ background: "#0B0B0B" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Cormorant', Georgia, serif", fontWeight: "500" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Cormorant · Montserrat</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
              <span>Dark mode</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>497</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>goldendragon.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/dragon-d.jpg" alt="Golden Dragon desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/dragon-m.jpg" alt="Golden Dragon mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">09</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=dragon#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Golden Dragon</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Cantonese & dim sum"}</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#B3121B" }} />
                <i style={{ background: "#D4A017" }} />
                <i style={{ background: "#1A0705" }} />
                <i style={{ background: "#FFF8F0" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Marcellus', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Marcellus · Noto Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>452</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>stackburgerco.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/stack-d.jpg" alt="Stack Burger Co. desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/stack-m.jpg" alt="Stack Burger Co. mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">10</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=stack#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Stack Burger Co.</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Burgers & shakes"}</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#FFC72C" }} />
                <i style={{ background: "#111111" }} />
                <i style={{ background: "#111111" }} />
                <i style={{ background: "#FFFBEF" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Archivo Black', Impact, sans-serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Archivo Black · Archivo</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Signature layout</span>
              <span>Dark header</span>
              <span>Photo hero</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>430</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">All plans</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
      </div>
      <div className="tc-sec">
        <h3>New collection</h3>
        <span className="m text-ink-3 sm text-sm2">
          20 themes · same pages and features, new header, hero, card and footer styles
        </span>
      </div>
      <div className="tc-grid">
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>siamstreet.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/siam-d.jpg" alt="Siam Street desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/siam-m.jpg" alt="Siam Street mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">11</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=siam#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Siam Street</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Thai street food</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#0F7B45" }} />
                <i style={{ background: "#F2A20C" }} />
                <i style={{ background: "#12321F" }} />
                <i style={{ background: "#FFF9EC" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Righteous', Impact, sans-serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Righteous · Nunito</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Colour header</span>
              <span>Split hero</span>
              <span>Outline cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>250</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>seoulgrill.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/seoul-d.jpg" alt="Seoul Grill desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/seoul-m.jpg" alt="Seoul Grill mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">12</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=seoul#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Seoul Grill</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Korean BBQ</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#FF3D7F" }} />
                <i style={{ background: "#21D4C2" }} />
                <i style={{ background: "#070608" }} />
                <i style={{ background: "#121014" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Space Grotesk · Rubik</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Floating header</span>
              <span>Centred hero</span>
              <span>Photo cards</span>
              <span>Dark mode</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>237</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>aegeantable.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/aegean-d.jpg" alt="Aegean Table desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/aegean-m.jpg" alt="Aegean Table mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">13</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=aegean#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Aegean Table</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Greek taverna</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#1D4E9E" }} />
                <i style={{ background: "#F2B544" }} />
                <i style={{ background: "#0B1F3F" }} />
                <i style={{ background: "#F7FAFD" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Prata · Josefin Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Light header</span>
              <span>Card hero</span>
              <span>Flat cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>224</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>primecut.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/primecut-d.jpg" alt="Prime Cut desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/primecut-m.jpg" alt="Prime Cut mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">14</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=primecut#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Prime Cut</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Steakhouse</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#B8452A" }} />
                <i style={{ background: "#D9A441" }} />
                <i style={{ background: "#0C0806" }} />
                <i style={{ background: "#17110D" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Libre Baskerville', Georgia, serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Libre Baskerville · Lato</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Dark header</span>
              <span>Full-bleed hero</span>
              <span>Outline cards</span>
              <span>Dark mode</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>211</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>harborcatch.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/harbor-d.jpg" alt="Harbor & Catch desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/harbor-m.jpg" alt="Harbor & Catch mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">15</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=harbor#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">{"Harbor & Catch"}</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Seafood & oyster bar"}</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#0E4C6E" }} />
                <i style={{ background: "#F26B5B" }} />
                <i style={{ background: "#08263A" }} />
                <i style={{ background: "#F4F8FA" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Abril Fatface', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Abril Fatface · Josefin Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Light header</span>
              <span>Photo hero</span>
              <span>Shadow cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>198</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>cedarolive.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/cedar-d.jpg" alt="Cedar & Olive desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/cedar-m.jpg" alt="Cedar & Olive mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">16</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=cedar#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">{"Cedar & Olive"}</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Lebanese mezze</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#3F6B3A" }} />
                <i style={{ background: "#C86B3C" }} />
                <i style={{ background: "#1F2A1B" }} />
                <i style={{ background: "#FAF6EE" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Prata · Nunito</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Colour header</span>
              <span>Centred hero</span>
              <span>Flat cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>185</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>sunnysidediner.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/sunny-d.jpg" alt="Sunny Side Diner desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/sunny-m.jpg" alt="Sunny Side Diner mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">17</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=sunny#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Sunny Side Diner</div>
                <div className="sm text-sm2 m text-ink-3 trunc">All-day American diner</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#E2302F" }} />
                <i style={{ background: "#14A5A0" }} />
                <i style={{ background: "#1D1B2A" }} />
                <i style={{ background: "#FFFDF6" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Righteous', Impact, sans-serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Righteous · Rubik</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Colour header</span>
              <span>Split hero</span>
              <span>Outline cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>172</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>scoopsprinkle.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/scoop-d.jpg" alt="Scoop & Sprinkle desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/scoop-m.jpg" alt="Scoop & Sprinkle mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">18</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=scoop#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">{"Scoop & Sprinkle"}</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Ice cream & desserts"}</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#E8559A" }} />
                <i style={{ background: "#7C5CFF" }} />
                <i style={{ background: "#3A1F35" }} />
                <i style={{ background: "#FFF7FB" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Fredoka', system-ui, sans-serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Fredoka · Nunito</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>undefined</span>
              <span>Centred hero</span>
              <span>Flat cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>159</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>phosaigon.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/pho-d.jpg" alt="Pho Saigon desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/pho-m.jpg" alt="Pho Saigon mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">19</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=pho#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Pho Saigon</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Vietnamese kitchen</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#C8322B" }} />
                <i style={{ background: "#2F7D32" }} />
                <i style={{ background: "#1A2618" }} />
                <i style={{ background: "#F6FAF3" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Space Grotesk · Outfit</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Light header</span>
              <span>Split hero</span>
              <span>Shadow cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>146</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>casatapas.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/tapas-d.jpg" alt="Casa Tapas desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/tapas-m.jpg" alt="Casa Tapas mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">20</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=tapas#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Casa Tapas</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Spanish tapas bar</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#B83A1E" }} />
                <i style={{ background: "#F4B400" }} />
                <i style={{ background: "#2E1A12" }} />
                <i style={{ background: "#FFF6EC" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Abril Fatface', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Abril Fatface · Lato</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Dark header</span>
              <span>Card hero</span>
              <span>Photo cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>133</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Growth+</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>fornorosso.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/forno-d.jpg" alt="Forno Rosso desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/forno-m.jpg" alt="Forno Rosso mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">21</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=forno#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Forno Rosso</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Neapolitan pizzeria</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#C8102E" }} />
                <i style={{ background: "#1F6F43" }} />
                <i style={{ background: "#1E1412" }} />
                <i style={{ background: "#FFF8F0" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "800" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Playfair Display · DM Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Light header</span>
              <span>undefined</span>
              <span>Photo cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>120</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>anatoliagrill.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/anatolia-d.jpg" alt="Anatolia Grill desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/anatolia-m.jpg" alt="Anatolia Grill mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">22</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=anatolia#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Anatolia Grill</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Turkish kebab house</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#A4161A" }} />
                <i style={{ background: "#D9A441" }} />
                <i style={{ background: "#25120E" }} />
                <i style={{ background: "#FAF5EE" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Alfa Slab One', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Alfa Slab One · Work Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Dark header</span>
              <span>Centred hero</span>
              <span>Shadow cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>107</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>riadmarrakech.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/riad-d.jpg" alt="Riad Marrakech desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/riad-m.jpg" alt="Riad Marrakech mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">23</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=riad#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Riad Marrakech</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Moroccan kitchen</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#B4471F" }} />
                <i style={{ background: "#0E6E73" }} />
                <i style={{ background: "#2A140C" }} />
                <i style={{ background: "#FBF3EA" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Prata · Josefin Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Floating header</span>
              <span>Card hero</span>
              <span>Outline cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>94</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>limacevichera.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/lima-d.jpg" alt="Lima Cevichería desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/lima-m.jpg" alt="Lima Cevichería mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">24</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=lima#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Lima Cevichería</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Peruvian & Nikkei"}</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#0E8C7F" }} />
                <i style={{ background: "#FF6B4A" }} />
                <i style={{ background: "#082220" }} />
                <i style={{ background: "#F4FBF9" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: "800" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Syne · DM Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Colour header</span>
              <span>Photo hero</span>
              <span>Flat cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>81</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>islandjerkshack.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/island-d.jpg" alt="Island Jerk Shack desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/island-m.jpg" alt="Island Jerk Shack mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">25</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=island#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Island Jerk Shack</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Caribbean grill</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#0A7D3B" }} />
                <i style={{ background: "#FFC400" }} />
                <i style={{ background: "#0F2A18" }} />
                <i style={{ background: "#FFFBEA" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Fredoka', system-ui, sans-serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Fredoka · Nunito</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Colour header</span>
              <span>Photo hero</span>
              <span>Photo cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>68</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>habeshakitchen.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/habesha-d.jpg" alt="Habesha Kitchen desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/habesha-m.jpg" alt="Habesha Kitchen mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">26</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=habesha#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Habesha Kitchen</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Ethiopian</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#2F6B3A" }} />
                <i style={{ background: "#E0A21B" }} />
                <i style={{ background: "#1F150D" }} />
                <i style={{ background: "#FBF6EC" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Libre Baskerville', Georgia, serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Libre Baskerville · Outfit</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Dark header</span>
              <span>Split hero</span>
              <span>Outline cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>55</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>alohapokeco.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/aloha-d.jpg" alt="Aloha Poke Co. desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/aloha-m.jpg" alt="Aloha Poke Co. mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">27</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=aloha#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Aloha Poke Co.</div>
                <div className="sm text-sm2 m text-ink-3 trunc">Hawaiian poke bar</div>
              </div>
              <span className="badge ok">Published</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#0582A8" }} />
                <i style={{ background: "#FF7A59" }} />
                <i style={{ background: "#05212B" }} />
                <i style={{ background: "#F2FAFC" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Sora', system-ui, sans-serif", fontWeight: "800" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Sora · Sora</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Light header</span>
              <span>Centred hero</span>
              <span>Flat cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>42</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>delanceydeli.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/delancey-d.jpg" alt="Delancey Deli desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/delancey-m.jpg" alt="Delancey Deli mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">28</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=delancey#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Delancey Deli</div>
                <div className="sm text-sm2 m text-ink-3 trunc">New York deli</div>
              </div>
              <span className="badge warn">Draft</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#1D4E89" }} />
                <i style={{ background: "#E8B12A" }} />
                <i style={{ background: "#161A22" }} />
                <i style={{ background: "#FBF8F1" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Anton', Impact, sans-serif", fontWeight: "400" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Anton · Work Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Light header</span>
              <span>Photo hero</span>
              <span>Outline cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>0</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>himalayamomohouse.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/himalaya-d.jpg" alt="Himalaya Momo House desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/himalaya-m.jpg" alt="Himalaya Momo House mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">29</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=himalaya#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Himalaya Momo House</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Nepali & Tibetan"}</div>
              </div>
              <span className="badge warn">Draft</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#5B2A86" }} />
                <i style={{ background: "#F2542D" }} />
                <i style={{ background: "#191428" }} />
                <i style={{ background: "#F7F7FB" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Bitter', Georgia, serif", fontWeight: "800" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Bitter · Poppins</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>undefined</span>
              <span>Split hero</span>
              <span>Shadow cards</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>0</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
        <div className="tc-card">
          <div className="tc-shot">
            <div className="tc-bar">
              <i />
              <i />
              <i />
              <span>chengdufire.sapience.app</span>
            </div>
            <div className="tc-desk">
              <img src="/img/catalog/chengdu-d.jpg" alt="Chengdu Fire desktop homepage" loading="lazy" />
            </div>
            <div className="tc-phone">
              <img src="/img/catalog/chengdu-m.jpg" alt="Chengdu Fire mobile homepage" loading="lazy" />
            </div>
            <span className="tc-num">30</span>
            <span className="tc-new">New</span>
            <div className="tc-hover">
              <a className="btn primary sm" href="storefront.html?theme=chengdu#homepage" target="_blank" rel="noopener">
                <Icon name="eye" size={15} />
                Live preview
              </a>
              <button className="btn sm" style={{ background: "#fff" }}>
                <Icon name="edit" size={15} />
                Edit theme
              </button>
            </div>
          </div>
          <div className="tc-b">
            <div className="flex items-center justify-between gap-2">
              <div style={{ minWidth: "0" }}>
                <div className="tc-name trunc">Chengdu Fire</div>
                <div className="sm text-sm2 m text-ink-3 trunc">{"Sichuan & hot pot"}</div>
              </div>
              <span className="badge warn">Draft</span>
            </div>
            <div className="tc-meta">
              <div className="tc-sw" title="Theme colours">
                <i style={{ background: "#E8352B" }} />
                <i style={{ background: "#F5B82E" }} />
                <i style={{ background: "#0A0606" }} />
                <i style={{ background: "#140C0B" }} />
              </div>
              <div className="tc-font">
                <b style={{ fontFamily: "'Oswald', Impact, sans-serif", fontWeight: "700" }}>Aa</b>
                <span className="xs text-xs2 m text-ink-3 trunc">Oswald · Noto Sans</span>
              </div>
            </div>
            <div className="tc-tags">
              <span>Dark header</span>
              <span>Card hero</span>
              <span>Photo cards</span>
              <span>Dark mode</span>
            </div>
            <div className="tc-foot">
              <span className="sm text-sm2">
                <Icon name="store" size={14} />
                {" "}
                <b>0</b>
                {" "}
                <span className="m text-ink-3">tenants</span>
              </span>
              <span className="sm text-sm2 m text-ink-3">Pro</span>
              <button className="ibtn sm text-sm2 ml-auto" aria-label="More"><Icon name="morev" size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
