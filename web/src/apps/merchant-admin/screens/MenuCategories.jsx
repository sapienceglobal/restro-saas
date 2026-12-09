/* Merchant Admin · Menu categories
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice } from "@/components/admin/runtime";

export default function MenuCategories() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Categories</h1>
          <div className="sub">Main menu · 7 categories · drag to reorder</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="eye" size={17} />
            <span>Preview</span>
          </button>
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New category</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card flush-ish">
          <div className="card-b flush">
            <div className="srow">
              <span className="m text-ink-3" style={{ cursor: "grab" }}><Icon name="morev" size={18} /></span>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Popular</div>
                <div className="d">8 items · Smart category (top sellers)</div>
              </div>
              <span className="hide-m"><span className="tag">All channels</span></span>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="m text-ink-3" style={{ cursor: "grab" }}><Icon name="morev" size={18} /></span>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Starters</div>
                <div className="d">6 items · All day</div>
              </div>
              <span className="hide-m"><span className="tag">All channels</span></span>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="m text-ink-3" style={{ cursor: "grab" }}><Icon name="morev" size={18} /></span>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Mains</div>
                <div className="d">14 items · All day</div>
              </div>
              <span className="hide-m"><span className="tag">All channels</span></span>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="m text-ink-3" style={{ cursor: "grab" }}><Icon name="morev" size={18} /></span>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Pizza</div>
                <div className="d">5 items · All day</div>
              </div>
              <span className="hide-m"><span className="tag">All channels</span></span>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="m text-ink-3" style={{ cursor: "grab" }}><Icon name="morev" size={18} /></span>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Bowls</div>
                <div className="d">6 items · All day</div>
              </div>
              <span className="hide-m"><span className="tag">All channels</span></span>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="m text-ink-3" style={{ cursor: "grab" }}><Icon name="morev" size={18} /></span>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Desserts</div>
                <div className="d">4 items · All day</div>
              </div>
              <span className="hide-m"><span className="tag">Web, App</span></span>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="m text-ink-3" style={{ cursor: "grab" }}><Icon name="morev" size={18} /></span>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/mexican/d1.jpg" alt="Tacos al Pastor" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Drinks</div>
                <div className="d">9 items · All day</div>
              </div>
              <span className="hide-m"><span className="tag">All channels</span></span>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Category details</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Name</label>
                <input className="inp" type="text" placeholder="" defaultValue="Bowls" />
              </div>
              <div className="field">
                <label>Description</label>
                <textarea className="ta" rows="2" placeholder="" defaultValue="Wholesome rice & grain bowls, made fresh." />
              </div>
              <div className="field">
                <label>Image</label>
                <div className="dropzone">
                  <Icon name="image" size={26} />
                  <div className="sm text-sm2 mt-2">
                    {"Drop image or "}
                    <a>browse</a>
                    {" · 1200×800"}
                  </div>
                </div>
              </div>
              <div className="field">
                <label>Channels</label>
                <Choice as="div" item=":scope>.chip" multi className="chips">
                  <button className="chip on">Website</button>
                  <button className="chip on">App</button>
                  <button className="chip on">POS</button>
                  <button className="chip on">QR</button>
                  <button className="chip">Aggregators</button>
                </Choice>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Schedule</div>
                  <div className="d">Only show during selected menu hours</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
