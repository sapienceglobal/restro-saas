"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { THEMES } from "@/lib/themes";
import { getSuperSession, platformAPI, setMerchantSession } from "@/lib/api";
import {
  validateEmail,
  validatePersonName,
  validatePhone,
  validateRequiredText,
  validateStrongPassword,
} from "@/lib/validation";

export default function TenantDirectoryLive() {
  const router = useRouter();
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);

  const [form, setForm] = useState({
    name: "",
    cuisine: "",
    phone: "",
    address: "",
    ownerName: "",
    ownerEmail: "",
    ownerPassword: "",
    plan: "growth",
    themeId: THEMES[0].id,
  });

  const loadTenants = async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (q.trim()) params.set("q", q.trim());
      const res = await platformAPI.superListTenants(params.toString());
      setTenants(res.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load tenants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getSuperSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      return;
    }
    loadTenants();
  }, [statusFilter]);

  const handleCreate = async (e) => {
    e.preventDefault();
    const err =
      validateRequiredText(form.name, "Restaurant Name", 2, 80) ||
      validateRequiredText(form.cuisine, "Cuisine", 2, 50) ||
      validatePersonName(form.ownerName, "Owner Name") ||
      validateEmail(form.ownerEmail) ||
      validatePhone(form.phone, { required: false, label: "Phone" }) ||
      validateStrongPassword(form.ownerPassword);
    if (err) {
      toast?.(err);
      return;
    }
    try {
      const baseTheme = THEMES.find((t) => t.id === form.themeId) || THEMES[0];
      await platformAPI.superCreateTenant({
        name: form.name.trim(),
        cuisine: form.cuisine.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        ownerName: form.ownerName.trim(),
        ownerEmail: form.ownerEmail.trim(),
        ownerPassword: form.ownerPassword,
        plan: form.plan,
        subscriptionStatus: "active",
        themeConfig: { themeId: form.themeId },
        starterMenu: baseTheme.menu.map((m) => ({
          name: m.n,
          description: m.d,
          price: m.p,
          category: m.cat,
          isVeg: Boolean(m.veg),
          imgKey: m.img || "d1",
        })),
      });
      toast?.(`Provisioned ${form.name}`);
      setShowCreate(false);
      setForm({ ...form, name: "", cuisine: "", phone: "", address: "", ownerName: "", ownerEmail: "", ownerPassword: "" });
      loadTenants();
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleToggleStatus = async (t) => {
    const nextStatus = t.subscriptionStatus === "suspended" ? "active" : "suspended";
    try {
      await platformAPI.superUpdateTenant(t.tenantId, { subscriptionStatus: nextStatus });
      toast?.(`${t.name} is now ${nextStatus}`);
      loadTenants();
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handlePlanChange = async (t, plan) => {
    try {
      await platformAPI.superUpdateTenant(t.tenantId, { plan });
      toast?.(`${t.name} plan updated to ${plan}`);
      loadTenants();
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleImpersonate = async (tenantId) => {
    try {
      const res = await platformAPI.superImpersonate(tenantId);
      const d = res.data;
      setMerchantSession({
        token: d.token,
        user: d.user,
        tenantId: d.tenant.tenantId,
        restaurantId: d.tenant.restaurantId,
        name: d.tenant.name,
      });
      toast?.(`Switched into ${d.tenant.name} Merchant Admin`);
      router.push("/merchant-admin/dashboard");
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <h3>Super Admin Authentication Required</h3>
          <Link href="/super-admin-login" className="btn primary mt-4">Super Admin Login</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Tenant Directory</h1>
          <div className="sub">{tenants.length} restaurant tenants in Control Plane</div>
        </div>
        <button type="button" className="btn primary" onClick={() => setShowCreate(!showCreate)}>
          <Icon name="plus" size={16} /> {showCreate ? "Close Form" : "Create Tenant"}
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="card mb-4">
          <div className="card-h"><h3>Provision New Restaurant Tenant</h3></div>
          <div className="card-b form">
            <div className="grid grid-cols-3 gap-3 mob:grid-cols-1">
              <div className="field"><label>Restaurant Name *</label><input className="inp" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Spice Garden" /></div>
              <div className="field"><label>Cuisine *</label><input className="inp" required value={form.cuisine} onChange={(e) => setForm({ ...form, cuisine: e.target.value })} placeholder="Indian, Italian, Sushi…" /></div>
              <div className="field">
                <label>Theme</label>
                <select className="sel" value={form.themeId} onChange={(e) => setForm({ ...form, themeId: e.target.value })}>
                  {THEMES.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.cuisine})</option>)}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mob:grid-cols-1">
              <div className="field"><label>Phone (optional)</label><input className="inp" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 234 5678" /></div>
              <div className="field"><label>Address (optional)</label><input className="inp" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Street, City" /></div>
            </div>
            <div className="grid grid-cols-4 gap-3 mob:grid-cols-1">
              <div className="field"><label>Owner Name *</label><input className="inp" required value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} placeholder="Full name" /></div>
              <div className="field"><label>Owner Email *</label><input className="inp" type="email" required value={form.ownerEmail} onChange={(e) => setForm({ ...form, ownerEmail: e.target.value })} placeholder="owner@restaurant.com" /></div>
              <div className="field"><label>Password (8+ Aa1@) *</label><input className="inp" type="password" required value={form.ownerPassword} onChange={(e) => setForm({ ...form, ownerPassword: e.target.value })} placeholder="Strong password" /></div>
              <div className="field">
                <label>Plan</label>
                <select className="sel" value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })}>
                  <option value="starter">Starter ($39)</option>
                  <option value="growth">Growth ($79)</option>
                  <option value="enterprise">Enterprise ($199)</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end"><button type="submit" className="btn primary">Provision Tenant</button></div>
          </div>
        </form>
      )}

      <div className="card">
        <div className="toolbar">
          <div className="flex items-center gap-2">
            <input className="inp" style={{ width: 260 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tenant, domain, email…" />
            <button type="button" className="btn sm" onClick={loadTenants}>Search</button>
          </div>
          <div className="chips">
            {["all", "active", "trial", "suspended"].map((st) => (
              <button key={st} type="button" className={`chip capitalize ${statusFilter === st ? "on" : ""}`} onClick={() => setStatusFilter(st)}>
                {st}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="card-b">Loading tenants…</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Tenant</th>
                  <th>Owner</th>
                  <th>Theme</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tenants.map((t) => (
                  <tr key={t.tenantId}>
                    <td>
                      <b>{t.name}</b>
                      <div className="text-xs2 text-ink-3">/site/{t.tenantId} {t.customDomain ? `· ${t.customDomain}` : `· ${t.subdomain}`}</div>
                    </td>
                    <td>
                      <div>{t.ownerName}</div>
                      <div className="text-xs2 text-ink-3">{t.ownerEmail}</div>
                    </td>
                    <td className="capitalize">{t.themeConfig?.themeId}</td>
                    <td>
                      <select className="sel sm" value={t.plan} onChange={(e) => handlePlanChange(t, e.target.value)}>
                        <option value="starter">Starter ($39)</option>
                        <option value="growth">Growth ($79)</option>
                        <option value="enterprise">Enterprise ($199)</option>
                      </select>
                    </td>
                    <td><span className={`badge ${t.subscriptionStatus === "suspended" ? "bad" : "ok"}`}>{t.subscriptionStatus}</span></td>
                    <td className="num">
                      <div className="flex items-center justify-end gap-2">
                        <Link href={`/site/${t.tenantId}/homepage`} target="_blank" className="btn sm">Site</Link>
                        <button type="button" className="btn sm" onClick={() => handleToggleStatus(t)}>
                          {t.subscriptionStatus === "suspended" ? "Activate" : "Suspend"}
                        </button>
                        <button type="button" className="btn sm primary" onClick={() => handleImpersonate(t.tenantId)}>
                          Impersonate
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
