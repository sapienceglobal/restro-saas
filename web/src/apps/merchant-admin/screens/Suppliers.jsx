/* Merchant Admin · Suppliers
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function Suppliers() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Suppliers</h1>
          <div className="sub">14 suppliers</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add supplier</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="truck" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Bay Dairy</div>
                <div className="sm text-sm2 m text-ink-3">Dairy</div>
              </div>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Contact</dt>
              <dd>Tom Hughes</dd>
              <dt>Lead time</dt>
              <dd>1 day</dd>
              <dt>Rating</dt>
              <dd>
                <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                </span>
                {" "}
                <span className="sm text-sm2">4.8</span>
              </dd>
              <dt>Terms</dt>
              <dd>Net 15</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost icon"><Icon name="mail" size={15} /></button>
            <button className="btn sm">
              <Icon name="plus" size={15} />
              <span>New PO</span>
            </button>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="truck" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Pacific Fish Co.</div>
                <div className="sm text-sm2 m text-ink-3">Seafood</div>
              </div>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Contact</dt>
              <dd>Lina Ortiz</dd>
              <dt>Lead time</dt>
              <dd>Same day</dd>
              <dt>Rating</dt>
              <dd>
                <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                </span>
                {" "}
                <span className="sm text-sm2">4.6</span>
              </dd>
              <dt>Terms</dt>
              <dd>Net 15</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost icon"><Icon name="mail" size={15} /></button>
            <button className="btn sm">
              <Icon name="plus" size={15} />
              <span>New PO</span>
            </button>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="truck" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">FreshFarm</div>
                <div className="sm text-sm2 m text-ink-3">Produce</div>
              </div>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Contact</dt>
              <dd>Raj Singh</dd>
              <dt>Lead time</dt>
              <dd>1 day</dd>
              <dt>Rating</dt>
              <dd>
                <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                </span>
                {" "}
                <span className="sm text-sm2">4.9</span>
              </dd>
              <dt>Terms</dt>
              <dd>Net 15</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost icon"><Icon name="mail" size={15} /></button>
            <button className="btn sm">
              <Icon name="plus" size={15} />
              <span>New PO</span>
            </button>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="truck" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Prime Meats</div>
                <div className="sm text-sm2 m text-ink-3">Protein</div>
              </div>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Contact</dt>
              <dd>Mark Cole</dd>
              <dt>Lead time</dt>
              <dd>2 days</dd>
              <dt>Rating</dt>
              <dd>
                <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="star" size={12} />
                </span>
                {" "}
                <span className="sm text-sm2">4.3</span>
              </dd>
              <dt>Terms</dt>
              <dd>Net 15</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost icon"><Icon name="mail" size={15} /></button>
            <button className="btn sm">
              <Icon name="plus" size={15} />
              <span>New PO</span>
            </button>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="truck" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Golden Bakery</div>
                <div className="sm text-sm2 m text-ink-3">Bakery</div>
              </div>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Contact</dt>
              <dd>Elise Roy</dd>
              <dt>Lead time</dt>
              <dd>Daily</dd>
              <dt>Rating</dt>
              <dd>
                <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                </span>
                {" "}
                <span className="sm text-sm2">4.7</span>
              </dd>
              <dt>Terms</dt>
              <dd>Net 15</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost icon"><Icon name="mail" size={15} /></button>
            <button className="btn sm">
              <Icon name="plus" size={15} />
              <span>New PO</span>
            </button>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="truck" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Euro Imports</div>
                <div className="sm text-sm2 m text-ink-3">Dry goods</div>
              </div>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Contact</dt>
              <dd>Paolo Neri</dd>
              <dt>Lead time</dt>
              <dd>5 days</dd>
              <dt>Rating</dt>
              <dd>
                <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="star" size={12} />
                </span>
                {" "}
                <span className="sm text-sm2">3.9</span>
              </dd>
              <dt>Terms</dt>
              <dd>Net 15</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost icon"><Icon name="mail" size={15} /></button>
            <button className="btn sm">
              <Icon name="plus" size={15} />
              <span>New PO</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
