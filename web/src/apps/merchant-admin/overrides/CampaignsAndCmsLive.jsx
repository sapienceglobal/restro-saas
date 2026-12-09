"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, marketingAPI, platformAPI } from "@/lib/api";

export default function CampaignsAndCmsLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [audience, setAudience] = useState(null);
  const [campaigns, setCampaigns] = useState([]);
  const [cms, setCms] = useState(null);
  const [heroHome, setHeroHome] = useState("");
  const [heroCatering, setHeroCatering] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s?.restaurantId;
      const [audRes, campRes, cmsRes] = await Promise.all([
        marketingAPI.audienceStats().catch(() => ({ data: null })),
        marketingAPI.listCampaigns().catch(() => ({ data: [] })),
        restId ? marketingAPI.getCms(restId).catch(() => ({ data: null })) : Promise.resolve({ data: null }),
      ]);
      setAudience(audRes.data || null);
      setCampaigns(campRes.data || []);
      const cmsData = cmsRes.data;
      setCms(cmsData);
      setHeroHome(cmsData?.heroBanners?.home || "");
      setHeroCatering(cmsData?.heroBanners?.catering || "");
    } catch (err) {
      toast?.(err.message || "Failed to load marketing & CMS data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (s) load(s);
    else setLoading(false);
  }, []);

  const saveCms = async (e) => {
    e.preventDefault();
    try {
      await marketingAPI.updateCms({
        heroBanners: {
          ...(cms?.heroBanners || {}),
          home: heroHome,
          catering: heroCatering,
        },
      });
      toast?.("Storefront CMS banners updated");
    } catch (err) {
      toast?.(err.message || "Could not update CMS");
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <Link href="/merchant-login" className="btn primary">Sign in</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Marketing Audience &amp; Storefront CMS</h1>
          <div className="sub">Real customer reach and media settings for <code>{session.tenantId}</code></div>
        </div>
      </div>

      {loading ? (
        <div className="card"><div className="card-b">Loading marketing data…</div></div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-4 mob:grid-cols-1 mb-6">
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Registered Customers</div><div className="text-[26px] font-bold mt-1">{audience?.totalCustomers ?? 0}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Push-Subscribed Devices</div><div className="text-[26px] font-bold mt-1">{audience?.pushActiveUsers ?? 0}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Inactive (30+ days)</div><div className="text-[26px] font-bold mt-1">{audience?.inactive30Days ?? 0}</div></div></div>
          </div>

          <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
            <form onSubmit={saveCms} className="card">
              <div className="card-h"><h3>Storefront &amp; App CMS Banners</h3></div>
              <div className="card-b space-y-3">
                <div className="field">
                  <label>Home Hero Banner Image URL</label>
                  <input className="inp" value={heroHome} onChange={(e) => setHeroHome(e.target.value)} />
                </div>
                <div className="field">
                  <label>Catering Banner Image URL</label>
                  <input className="inp" value={heroCatering} onChange={(e) => setHeroCatering(e.target.value)} />
                </div>
                <button type="submit" className="btn primary btn-block">Save CMS Banners</button>
              </div>
            </form>

            <div className="card">
              <div className="card-h"><h3>Past Push Campaigns ({campaigns.length})</h3></div>
              <div className="card-b">
                {campaigns.length === 0 ? (
                  <p className="text-sm2 text-ink-3">No broadcast campaigns launched yet.</p>
                ) : (
                  <div className="space-y-2">
                    {campaigns.map((c) => (
                      <div key={c._id} className="p-2 rounded border border-black/10 text-sm2">
                        <b>{c.title}</b>
                        <div className="text-xs2 text-ink-3">{c.message} · Status: {c.status}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
