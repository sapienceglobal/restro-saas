"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, kdsAPI, platformAPI } from "@/lib/api";

export default function KdsStationConfigLive() {
  const router = useRouter();
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [stations, setStations] = useState([]);
  const [settings, setSettings] = useState(null);
  const [stationName, setStationName] = useState("");
  const [stationCode, setStationCode] = useState("");
  const [stationType, setStationType] = useState("Preparation");
  const [busy, setBusy] = useState(false);

  const load = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s?.restaurantId;
      setRestaurantId(restId);
      if (!restId) return;
      const [stRes, setRes] = await Promise.all([
        kdsAPI.getStations(restId),
        kdsAPI.getSettings(restId),
      ]);
      setStations(stRes.data || []);
      setSettings(setRes.data || null);
    } catch (err) {
      toast?.(err.message || "Failed to load KDS configuration");
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (!s) {
      router.replace("/merchant-login");
      return;
    }
    load(s);
  }, [router]);

  const addStation = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    setBusy(true);
    try {
      await kdsAPI.createStation(restaurantId, {
        stationName,
        stationCode: stationCode || `KDS-${Math.floor(100 + Math.random() * 900)}`,
        stationType,
        status: "Online",
      });
      setStationName("");
      setStationCode("");
      toast?.("KDS station added");
      load(session);
    } catch (err) {
      toast?.(err.message || "Could not create station");
    } finally {
      setBusy(false);
    }
  };

  const toggleStation = async (st) => {
    if (!restaurantId) return;
    try {
      await kdsAPI.updateStation(restaurantId, st._id, {
        status: st.status === "Online" ? "Offline" : "Online",
      });
      toast?.(`${st.stationName} updated`);
      load(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const deleteStation = async (id) => {
    if (!restaurantId) return;
    try {
      await kdsAPI.deleteStation(restaurantId, id);
      toast?.("Station removed");
      load(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const saveSettings = async () => {
    if (!restaurantId || !settings) return;
    try {
      await kdsAPI.updateSettings(restaurantId, {
        showCustomerName: Boolean(settings.showCustomerName),
        showModifiers: Boolean(settings.showModifiers),
        showOrderTimer: Boolean(settings.showOrderTimer),
        newOrderAlert: settings.newOrderAlert,
      });
      toast?.("KDS settings saved");
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="t-dark p-8 text-center">
        <Link href="/merchant-login" className="btn primary">Merchant Login</Link>
      </div>
    );
  }

  return (
    <div className="t-dark" style={{ height: "100%", minHeight: "600px" }}>
      <div className="kds">
        <div className="kds-top">
          <span className="logo">S</span>
          <div>
            <div className="b font-b text-md2">KDS Stations &amp; Display Configuration</div>
            <div className="xs text-xs2 m text-ink-3">Tenant: <code>{session.tenantId}</code></div>
          </div>
          <Link href="/kds/kds-station-queue" className="btn sm primary ml-auto">
            <Icon name="arrowL" size={14} /> Back to Queue
          </Link>
        </div>

        <div style={{ padding: "20px", overflow: "auto" }}>
          <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
            <div className="card">
              <div className="card-h"><h3>Kitchen Stations ({stations.length})</h3></div>
              <div className="card-b space-y-3">
                {stations.map((st) => (
                  <div key={st._id} className="flex items-center justify-between gap-2 p-2 rounded border border-white/10">
                    <div>
                      <b>{st.stationName}</b>
                      <div className="text-xs2 text-ink-3">{st.stationCode} · {st.stationType}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" className="btn sm" onClick={() => toggleStation(st)}>
                        {st.status}
                      </button>
                      <button type="button" className="btn sm" onClick={() => deleteStation(st._id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}

                <form onSubmit={addStation} className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
                  <input
                    className="inp"
                    required
                    placeholder="Station Name"
                    value={stationName}
                    onChange={(e) => setStationName(e.target.value)}
                  />
                  <input
                    className="inp"
                    placeholder="Code (KDS-04)"
                    value={stationCode}
                    onChange={(e) => setStationCode(e.target.value)}
                  />
                  <button type="submit" disabled={busy} className="btn primary">
                    Add Station
                  </button>
                </form>
              </div>
            </div>

            <div className="card">
              <div className="card-h"><h3>Ticket Display Preferences</h3></div>
              <div className="card-b space-y-3">
                {settings && (
                  <>
                    <label className="srow">
                      <span>Show Customer Name on Ticket</span>
                      <input
                        type="checkbox"
                        checked={Boolean(settings.showCustomerName)}
                        onChange={(e) => setSettings({ ...settings, showCustomerName: e.target.checked })}
                      />
                    </label>
                    <label className="srow">
                      <span>Highlight Size &amp; Add-on Modifiers</span>
                      <input
                        type="checkbox"
                        checked={Boolean(settings.showModifiers)}
                        onChange={(e) => setSettings({ ...settings, showModifiers: e.target.checked })}
                      />
                    </label>
                    <label className="srow">
                      <span>Live Prep Timer</span>
                      <input
                        type="checkbox"
                        checked={Boolean(settings.showOrderTimer)}
                        onChange={(e) => setSettings({ ...settings, showOrderTimer: e.target.checked })}
                      />
                    </label>
                    <button type="button" className="btn primary btn-block mt-3" onClick={saveSettings}>
                      Save KDS Settings
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
