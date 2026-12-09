/* Merchant Admin · Menu import / export
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function MenuImportExport() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Import / export menu</h1>
          <div className="sub">CSV, Excel or from Square, Toast, Uber Eats</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Download template</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>1 · Upload file</h3></div></div>
            <div className="card-b">
              <div className="dropzone" style={{ padding: "40px" }}>
                <span className="sq lg"><Icon name="upload" size={22} /></span>
                <div className="b font-b mt-3">Drop menu_downtown_nov.csv here</div>
                <div className="sm text-sm2 m text-ink-3">Up to 20 MB · CSV, XLSX</div>
                <div className="mt-3"><button className="btn sm"><span>Choose file</span></button></div>
              </div>
            </div>
          </div>
          <div className="card flush">
            <div className="card-h"><div><h3>2 · Map columns</h3></div></div>
            <div className="card-b flush">
              <TableX>
                <div className="tbl-wrap">
                  <table className="tbl compact">
                    <thead>
                      <tr>
                        <th>Your column</th>
                        <th>Maps to</th>
                        <th>Sample</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><span className="font-[family-name:var(--mono)] text-sm2">item_name</span></td>
                        <td>
                          <select className="sel sm" defaultValue="Item name">
                            <option>Item name</option>
                            <option>Category</option>
                            <option>Base price</option>
                            <option>Description</option>
                            <option>Image URL</option>
                            <option>— Skip —</option>
                          </select>
                        </td>
                        <td><span className="m text-ink-3">Smash Burger</span></td>
                      </tr>
                      <tr>
                        <td><span className="font-[family-name:var(--mono)] text-sm2">cat</span></td>
                        <td>
                          <select className="sel sm" defaultValue="Category">
                            <option>Item name</option>
                            <option>Category</option>
                            <option>Base price</option>
                            <option>Description</option>
                            <option>Image URL</option>
                            <option>— Skip —</option>
                          </select>
                        </td>
                        <td><span className="m text-ink-3">Mains</span></td>
                      </tr>
                      <tr>
                        <td><span className="font-[family-name:var(--mono)] text-sm2">price_usd</span></td>
                        <td>
                          <select className="sel sm" defaultValue="Base price">
                            <option>Item name</option>
                            <option>Category</option>
                            <option>Base price</option>
                            <option>Description</option>
                            <option>Image URL</option>
                            <option>— Skip —</option>
                          </select>
                        </td>
                        <td><span className="m text-ink-3">14.00</span></td>
                      </tr>
                      <tr>
                        <td><span className="font-[family-name:var(--mono)] text-sm2">desc</span></td>
                        <td>
                          <select className="sel sm" defaultValue="Description">
                            <option>Item name</option>
                            <option>Category</option>
                            <option>Base price</option>
                            <option>Description</option>
                            <option>Image URL</option>
                            <option>— Skip —</option>
                          </select>
                        </td>
                        <td><span className="m text-ink-3">Double patty…</span></td>
                      </tr>
                      <tr>
                        <td><span className="font-[family-name:var(--mono)] text-sm2">img_url</span></td>
                        <td>
                          <select className="sel sm" defaultValue="Image URL">
                            <option>Item name</option>
                            <option>Category</option>
                            <option>Base price</option>
                            <option>Description</option>
                            <option>Image URL</option>
                            <option>— Skip —</option>
                          </select>
                        </td>
                        <td><span className="m text-ink-3">https://…</span></td>
                      </tr>
                      <tr>
                        <td><span className="font-[family-name:var(--mono)] text-sm2">allergen</span></td>
                        <td>
                          <select className="sel sm" defaultValue="— Skip —">
                            <option>Item name</option>
                            <option>Category</option>
                            <option>Base price</option>
                            <option>Description</option>
                            <option>Image URL</option>
                            <option>— Skip —</option>
                          </select>
                        </td>
                        <td><span className="m text-ink-3">gluten</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TableX>
            </div>
          </div>
          <div className="card">
            <div className="card-h">
              <div><h3>3 · Validate</h3></div>
              <div className="flex items-center gap-2">
                <Act as="button" toast="Import queued — you’ll be notified" className="btn primary">
                  <Icon name="check" size={17} />
                  <span>Import 51 items</span>
                </Act>
              </div>
            </div>
            <div className="card-b">
              <div className="alert ok">
                <Icon name="checkc" size={18} />
                <div className="f1 flex-1 min-w-0"><b>48 rows ready to import</b></div>
              </div>
              <div className="mt-2">
                <div className="alert warn">
                  <Icon name="alert" size={18} />
                  <div className="f1 flex-1 min-w-0">
                    <b>3 rows have warnings</b>
                    Row 14, 22: price missing — will import as draft. Row 31: unknown category “Specials”.
                  </div>
                </div>
              </div>
              <div className="mt-2">
                <div className="alert bad">
                  <Icon name="alert" size={18} />
                  <div className="f1 flex-1 min-w-0">
                    <b>1 row failed</b>
                    Row 40: duplicate SKU BRG-D.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Export</h3></div></div>
            <div className="card-b">
              <Choice as="div" item=":scope>.opt" className="opts">
                <div className="opt on"><div className="b font-b sm text-sm2">CSV (all fields)</div></div>
                <div className="opt"><div className="b font-b sm text-sm2">Excel workbook</div></div>
                <div className="opt"><div className="b font-b sm text-sm2">Uber Eats format</div></div>
                <div className="opt"><div className="b font-b sm text-sm2">Printable PDF menu</div></div>
              </Choice>
              <div className="mt-3">
                <button className="btn btn-block">
                  <Icon name="download" size={17} />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Recent jobs</h3></div></div>
            <div className="card-b">
              <div className="li">
                <span className="sq n"><Icon name="doc" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Import · 51 items</div>
                  <div className="s">Today 9:12</div>
                </div>
                <div className="r"><span className="badge ok">Completed</span></div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="doc" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Export · CSV</div>
                  <div className="s">Nov 14</div>
                </div>
                <div className="r"><span className="badge ok">Completed</span></div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="doc" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Import · Toast sync</div>
                  <div className="s">Nov 02</div>
                </div>
                <div className="r"><span className="badge bad">Failed</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
