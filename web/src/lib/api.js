const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050/api";

const MERCHANT_SESSION_KEY = "sapience_merchant_session";
const SUPER_SESSION_KEY = "sapience_super_session";
const CUSTOMER_SESSION_PREFIX = "sapience_customer_session_";
const POS_STAFF_SESSION_KEY = "sapience_pos_staff_session";

export function getPosStaffSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(POS_STAFF_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setPosStaffSession(session) {
  if (typeof window === "undefined") return;
  if (!session) {
    window.localStorage.removeItem(POS_STAFF_SESSION_KEY);
    return;
  }
  window.localStorage.setItem(POS_STAFF_SESSION_KEY, JSON.stringify(session));
}

export function getMerchantSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(MERCHANT_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setMerchantSession(session) {
  if (typeof window === "undefined") return;
  if (!session) {
    window.localStorage.removeItem(MERCHANT_SESSION_KEY);
    return;
  }
  window.localStorage.setItem(MERCHANT_SESSION_KEY, JSON.stringify(session));
}

export function getSuperSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SUPER_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSuperSession(session) {
  if (typeof window === "undefined") return;
  if (!session) {
    window.localStorage.removeItem(SUPER_SESSION_KEY);
    return;
  }
  window.localStorage.setItem(SUPER_SESSION_KEY, JSON.stringify(session));
}

export function getCustomerSession(tenantId) {
  if (typeof window === "undefined" || !tenantId) return null;
  try {
    const raw = window.localStorage.getItem(`${CUSTOMER_SESSION_PREFIX}${tenantId}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setCustomerSession(tenantId, session) {
  if (typeof window === "undefined" || !tenantId) return;
  const key = `${CUSTOMER_SESSION_PREFIX}${tenantId}`;
  if (!session) {
    window.localStorage.removeItem(key);
    return;
  }
  window.localStorage.setItem(key, JSON.stringify(session));
}

export async function apiFetch(path, options = {}) {
  const {
    method = "GET",
    body,
    token,
    tenantId,
    scope = "merchant",
    headers: extraHeaders = {},
    cache = "no-store",
  } = options;

  let resolvedToken = token;
  let resolvedTenantId = tenantId;

  if (typeof window !== "undefined" && !resolvedToken) {
    const session =
      scope === "super"
        ? getSuperSession()
        : scope === "customer"
          ? getCustomerSession(resolvedTenantId)
          : scope === "public"
            ? null
            : getMerchantSession();
    if (session) {
      resolvedToken = session.token;
      if (!resolvedTenantId && session.tenantId) resolvedTenantId = session.tenantId;
    }
  }

  const headers = {
    ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
    ...(resolvedToken ? { Authorization: `Bearer ${resolvedToken}` } : {}),
    ...(resolvedTenantId ? { "x-tenant-id": resolvedTenantId } : {}),
    ...extraHeaders,
  };

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    credentials: "include",
    ...(body !== undefined ? { body: typeof body === "string" ? body : JSON.stringify(body) } : {}),
    cache,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined") {
      if (scope === "merchant" && !path.includes("/auth/login")) setMerchantSession(null);
      if (scope === "super" && !path.includes("/auth/login")) setSuperSession(null);
    }
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}

export const platformAPI = {
  getPublicDirectory: () =>
    apiFetch("/platform/public-directory", { scope: "public" }),
  getPublicConfig: () =>
    apiFetch("/platform/public-config", { scope: "public" }),
  checkSubdomain: (subdomain) =>
    apiFetch(`/platform/check-subdomain?subdomain=${encodeURIComponent(subdomain)}`, { scope: "public" }),
  onboard: (payload) =>
    apiFetch("/platform/onboard", { method: "POST", body: payload, scope: "public" }),
  lookupMerchant: (email) =>
    apiFetch("/platform/merchant-lookup", { method: "POST", body: { email }, scope: "public" }),
  getStorefront: (identifier, byDomain = false) =>
    apiFetch(`/platform/storefront/${encodeURIComponent(identifier)}${byDomain ? "?by=domain" : ""}`, { scope: "public" }),
  getMobileConfig: (tenantId) =>
    apiFetch(`/platform/mobile-config/${encodeURIComponent(tenantId)}`, { scope: "public" }),
  getScaleHealth: () =>
    apiFetch("/platform/health-scale", { scope: "public" }),
  getMyStore: () =>
    apiFetch("/platform/my-store", { scope: "merchant" }),
  updateMyTheme: (payload) =>
    apiFetch("/platform/my-store/theme", { method: "PUT", body: payload, scope: "merchant" }),
  updateMyDomain: (payload) =>
    apiFetch("/platform/my-store/domain", { method: "PUT", body: payload, scope: "merchant" }),
  verifyMyDomain: (simulateDevVerify = true) =>
    apiFetch("/platform/my-store/domain/verify", {
      method: "POST",
      body: { simulateDevVerify },
      scope: "merchant",
    }),
  getMyBilling: () =>
    apiFetch("/platform/my-store/billing", { scope: "merchant" }),
  subscribePlan: (plan) =>
    apiFetch("/platform/my-store/billing/subscribe", { method: "POST", body: { plan }, scope: "merchant" }),
  confirmBillingSession: (sessionId) =>
    apiFetch("/platform/my-store/billing/confirm", { method: "POST", body: { sessionId }, scope: "merchant" }),
  getStripeConnect: () =>
    apiFetch("/platform/my-store/stripe-connect", { scope: "merchant" }),
  updateStripeConnect: (stripeAccountId) =>
    apiFetch("/platform/my-store/stripe-connect", { method: "PUT", body: { stripeAccountId }, scope: "merchant" }),
  onboardStripeConnect: () =>
    apiFetch("/platform/my-store/stripe-connect/onboard", { method: "POST", scope: "merchant" }),
  superOverview: () =>
    apiFetch("/platform/super/overview", { scope: "super", tenantId: "marketplace" }),
  superListTenants: (params = "") =>
    apiFetch(`/platform/super/tenants${params ? `?${params}` : ""}`, { scope: "super", tenantId: "marketplace" }),
  superCreateTenant: (payload) =>
    apiFetch("/platform/super/tenants", { method: "POST", body: payload, scope: "super", tenantId: "marketplace" }),
  superUpdateTenant: (tenantId, payload) =>
    apiFetch(`/platform/super/tenants/${encodeURIComponent(tenantId)}`, {
      method: "PATCH",
      body: payload,
      scope: "super",
      tenantId: "marketplace",
    }),
  superImpersonate: (tenantId) =>
    apiFetch(`/platform/super/tenants/${encodeURIComponent(tenantId)}/impersonate`, {
      method: "POST",
      scope: "super",
      tenantId: "marketplace",
    }),
  superListInvoices: () =>
    apiFetch("/platform/super/invoices", { scope: "super", tenantId: "marketplace" }),
  superGenerateInvoice: (payload) =>
    apiFetch("/platform/super/invoices/generate", {
      method: "POST",
      body: payload,
      scope: "super",
      tenantId: "marketplace",
    }),
  superAuditLogs: () =>
    apiFetch("/platform/super/audit-logs", { scope: "super", tenantId: "marketplace" }),
  verifyDomainCaddy: (domain) =>
    apiFetch(`/platform/verify-domain-caddy?domain=${encodeURIComponent(domain)}`, { scope: "public" }),
  getBackendHealth: () =>
    apiFetch("/health", { scope: "public" }),
};

export const authAPI = {
  login: (email, password, tenantId = "marketplace") =>
    apiFetch("/auth/login", { method: "POST", body: { email, password }, tenantId, scope: "public" }),
  verify2FA: (tempToken, token, tenantId = "marketplace") =>
    apiFetch("/auth/2fa/verify", { method: "POST", body: { tempToken, token, rememberMe: true }, tenantId, scope: "public" }),
  getMe: (scope = "merchant", tenantId) =>
    apiFetch("/auth/me", { scope, ...(tenantId ? { tenantId } : {}) }),
  logout: (scope = "merchant") =>
    apiFetch("/auth/logout", { method: "POST", scope }).catch(() => ({})),
  logoutAll: (scope = "merchant") =>
    apiFetch("/auth/logout-all", { method: "POST", scope }),
  changePassword: (currentPassword, newPassword, scope = "merchant") =>
    apiFetch("/auth/me/password", { method: "PUT", body: { currentPassword, newPassword }, scope }),
  generate2FA: (scope = "merchant") =>
    apiFetch("/auth/2fa/generate", { scope }),
  enable2FA: (secret, token, scope = "merchant") =>
    apiFetch("/auth/2fa/enable", { method: "POST", body: { secret, token }, scope }),
  disable2FA: (token, scope = "merchant") =>
    apiFetch("/auth/2fa/disable", { method: "POST", body: { token }, scope }),
};

export const customerAuthAPI = {
  register: (payload, tenantId) =>
    apiFetch("/auth/register", { method: "POST", body: { ...payload, agreedToTerms: true }, tenantId, scope: "public" }),
  verifyOtp: (email, otp, tenantId) =>
    apiFetch("/auth/verify-otp", { method: "POST", body: { email, otp }, tenantId, scope: "public" }),
  resendOtp: (email, tenantId) =>
    apiFetch("/auth/resend-otp", { method: "POST", body: { email }, tenantId, scope: "public" }),
  login: (email, password, tenantId) =>
    apiFetch("/auth/login", { method: "POST", body: { email, password }, tenantId, scope: "public" }),
  getMe: (tenantId) =>
    apiFetch("/auth/me", { tenantId, scope: "customer" }),
  updateProfile: (payload, tenantId) =>
    apiFetch("/auth/me", { method: "PUT", body: payload, tenantId, scope: "customer" }),
  addAddress: (payload, tenantId) =>
    apiFetch("/auth/me/addresses", { method: "POST", body: payload, tenantId, scope: "customer" }),
  removeAddress: (addressId, tenantId) =>
    apiFetch(`/auth/me/addresses/${addressId}`, { method: "DELETE", tenantId, scope: "customer" }),
};

export const menuAPI = {
  getRestaurantMenu: (restaurantId, tenantId) =>
    apiFetch(`/menu/restaurant/${restaurantId}`, { tenantId, scope: "public" }),
  getCategories: (restaurantId, tenantId) =>
    apiFetch(`/menu/categories/${restaurantId}`, { tenantId, scope: "public" }),
  createCategory: (payload) =>
    apiFetch("/menu/categories", { method: "POST", body: payload, scope: "merchant" }),
  deleteCategory: (id) =>
    apiFetch(`/menu/categories/${id}`, { method: "DELETE", scope: "merchant" }),
  createItem: (payload) =>
    apiFetch("/menu/items", { method: "POST", body: payload, scope: "merchant" }),
  updateItem: (id, payload) =>
    apiFetch(`/menu/items/${id}`, { method: "PUT", body: payload, scope: "merchant" }),
  toggleItem: (id) =>
    apiFetch(`/menu/items/${id}/toggle`, { method: "PATCH", scope: "merchant" }),
  deleteItem: (id) =>
    apiFetch(`/menu/items/${id}`, { method: "DELETE", scope: "merchant" }),
};

export const orderAPI = {
  placeOrder: (payload, tenantId) =>
    apiFetch("/orders", { method: "POST", body: payload, tenantId, scope: "customer" }),
  getOrderById: (id, tenantId, trackingToken = "") =>
    apiFetch(`/orders/${id}${trackingToken ? `?token=${encodeURIComponent(trackingToken)}` : ""}`, {
      tenantId,
      scope: "customer",
    }),
  getMyOrders: (tenantId) =>
    apiFetch("/orders/my-orders", { tenantId, scope: "customer" }),
  getMerchantOrders: () =>
    apiFetch("/orders/merchant/all", { scope: "merchant" }),
  acceptOrder: (id, prepTime = 20) =>
    apiFetch(`/orders/${id}/accept`, { method: "PUT", body: { prepTime }, scope: "merchant" }),
  updateStatus: (id, status) =>
    apiFetch(`/orders/${id}/status`, { method: "PUT", body: { status }, scope: "merchant" }),
};

export const paymentAPI = {
  createIntent: (payload, tenantId) =>
    apiFetch("/payments/create-intent", { method: "POST", body: payload, tenantId, scope: "customer" }),
};

export const couponAPI = {
  validate: (payload, tenantId) =>
    apiFetch("/coupons/validate", { method: "POST", body: payload, tenantId, scope: "customer" }),
  getActive: (restaurantId, tenantId) =>
    apiFetch(`/coupons/active?restaurantId=${encodeURIComponent(restaurantId)}`, { tenantId, scope: "public" }),
  listMerchant: () =>
    apiFetch("/coupons", { scope: "merchant" }),
  createMerchant: (payload) =>
    apiFetch("/coupons", { method: "POST", body: payload, scope: "merchant" }),
  deleteMerchant: (id) =>
    apiFetch(`/coupons/${id}`, { method: "DELETE", scope: "merchant" }),
};

export const reservationAPI = {
  create: (payload, tenantId) =>
    apiFetch("/reservations", { method: "POST", body: payload, tenantId, scope: "customer" }),
  myReservations: (tenantId) =>
    apiFetch("/reservations/my-reservations", { tenantId, scope: "customer" }),
  listMerchant: (restaurantId) =>
    apiFetch(`/reservations/restaurant/${restaurantId}`, { scope: "merchant" }),
  updateStatus: (id, status) =>
    apiFetch(`/reservations/${id}/status`, { method: "PUT", body: { status }, scope: "merchant" }),
};

export const cateringAPI = {
  createInquiry: (payload, tenantId) =>
    apiFetch("/catering", { method: "POST", body: payload, tenantId, scope: "public" }),
  listMerchant: (restaurantId) =>
    apiFetch(`/catering/restaurant/${restaurantId}`, { scope: "merchant" }),
  updateStatus: (id, status) =>
    apiFetch(`/catering/${id}/status`, { method: "PUT", body: { status }, scope: "merchant" }),
};

export const loyaltyAPI = {
  getHistory: (tenantId) =>
    apiFetch("/loyalty/history", { tenantId, scope: "customer" }),
  getMyCoupons: (tenantId) =>
    apiFetch("/loyalty/my-coupons", { tenantId, scope: "customer" }),
  redeem: (points, tenantId) =>
    apiFetch("/loyalty/redeem", { method: "POST", body: { points }, tenantId, scope: "customer" }),
  getMerchantStats: () =>
    apiFetch("/loyalty/stats", { scope: "merchant" }),
};

export const referralAPI = {
  getProgram: (tenantId) =>
    apiFetch("/referrals/program", { tenantId, scope: "public" }),
  getMe: (tenantId) =>
    apiFetch("/referrals/me", { tenantId, scope: "customer" }),
  applyCode: (code, tenantId) =>
    apiFetch("/referrals/apply", { method: "POST", body: { code }, tenantId, scope: "customer" }),
  getAdminSettings: () =>
    apiFetch("/referrals/admin/settings", { scope: "merchant" }),
  updateAdminSettings: (payload) =>
    apiFetch("/referrals/admin/settings", { method: "PUT", body: payload, scope: "merchant" }),
  listAdminReferrals: () =>
    apiFetch("/referrals/admin/list", { scope: "merchant" }),
};

export const employeeAPI = {
  list: (restaurantId) =>
    apiFetch(`/employees/restaurant/${restaurantId}`, { scope: "merchant" }),
  create: (restaurantId, payload) =>
    apiFetch(`/employees/restaurant/${restaurantId}`, { method: "POST", body: payload, scope: "merchant" }),
  remove: (employeeId) =>
    apiFetch(`/employees/${employeeId}`, { method: "DELETE", scope: "merchant" }),
  payroll: (restaurantId) =>
    apiFetch(`/employees/restaurant/${restaurantId}/payroll`, { scope: "merchant" }),
  clockIn: (pin, restaurantId) =>
    apiFetch("/employees/pin/clock-in", { method: "POST", body: { pin, restaurantId }, scope: "merchant" }),
  clockOut: (pin, restaurantId) =>
    apiFetch("/employees/pin/clock-out", { method: "POST", body: { pin, restaurantId }, scope: "merchant" }),
};

export const inventoryAPI = {
  list: (restaurantId) =>
    apiFetch(`/inventory/restaurant/${restaurantId}`, { scope: "merchant" }),
  create: (restaurantId, payload) =>
    apiFetch(`/inventory/restaurant/${restaurantId}`, { method: "POST", body: payload, scope: "merchant" }),
  receive: (itemId, payload) =>
    apiFetch(`/inventory/${itemId}/receive`, { method: "POST", body: payload, scope: "merchant" }),
  wastage: (itemId, payload) =>
    apiFetch(`/inventory/${itemId}/wastage`, { method: "POST", body: payload, scope: "merchant" }),
  remove: (itemId) =>
    apiFetch(`/inventory/${itemId}`, { method: "DELETE", scope: "merchant" }),
};

export const crmAPI = {
  listCustomers: (restaurantId) =>
    apiFetch(`/crm/restaurant/${restaurantId}/customers`, { scope: "merchant" }),
  createCustomer: (restaurantId, payload) =>
    apiFetch(`/crm/restaurant/${restaurantId}/customers`, { method: "POST", body: payload, scope: "merchant" }),
  deleteCustomer: (restaurantId, customerId) =>
    apiFetch(`/crm/restaurant/${restaurantId}/customers/${customerId}`, { method: "DELETE", scope: "merchant" }),
};

export const analyticsAPI = {
  getSales: (restaurantId, days = 30) =>
    apiFetch(`/analytics/restaurant/${restaurantId}?days=${days}`, { scope: "merchant" }),
};

export const tableAPI = {
  list: (restaurantId) =>
    apiFetch(`/tables/${restaurantId}`, { scope: "merchant" }),
  create: (payload) =>
    apiFetch("/tables", { method: "POST", body: payload, scope: "merchant" }),
  update: (id, payload) =>
    apiFetch(`/tables/${id}`, { method: "PUT", body: payload, scope: "merchant" }),
  updateStatus: (id, payload) =>
    apiFetch(`/tables/${id}/status`, { method: "PUT", body: payload, scope: "merchant" }),
  remove: (id) =>
    apiFetch(`/tables/${id}`, { method: "DELETE", scope: "merchant" }),
};

export const kdsAPI = {
  getStations: (restaurantId) =>
    apiFetch(`/kds/restaurants/${restaurantId}/stations`, { scope: "merchant" }),
  createStation: (restaurantId, payload) =>
    apiFetch(`/kds/restaurants/${restaurantId}/stations`, { method: "POST", body: payload, scope: "merchant" }),
  updateStation: (restaurantId, stationId, payload) =>
    apiFetch(`/kds/restaurants/${restaurantId}/stations/${stationId}`, { method: "PUT", body: payload, scope: "merchant" }),
  deleteStation: (restaurantId, stationId) =>
    apiFetch(`/kds/restaurants/${restaurantId}/stations/${stationId}`, { method: "DELETE", scope: "merchant" }),
  getSettings: (restaurantId) =>
    apiFetch(`/kds/restaurants/${restaurantId}/settings`, { scope: "merchant" }),
  updateSettings: (restaurantId, payload) =>
    apiFetch(`/kds/restaurants/${restaurantId}/settings`, { method: "PUT", body: payload, scope: "merchant" }),
  getStats: (restaurantId) =>
    apiFetch(`/kds/restaurants/${restaurantId}/stats`, { scope: "merchant" }),
};

export const posAPI = {
  verifyPin: (pin, restaurantId, tenantId) =>
    apiFetch("/employees/pin/verify", {
      method: "POST",
      body: { pin, restaurantId },
      tenantId,
      scope: "merchant",
    }),
  placeOrder: (payload) =>
    apiFetch("/orders", {
      method: "POST",
      body: { ...payload, orderSource: "pos" },
      scope: "merchant",
    }),
  voidOrder: (orderId) =>
    apiFetch(`/orders/${orderId}/status`, {
      method: "PUT",
      body: { status: "cancelled" },
      scope: "merchant",
    }),
};

export const restaurantSettingsAPI = {
  getMy: () =>
    apiFetch("/restaurants/merchant/my", { scope: "merchant" }),
  update: (id, payload) =>
    apiFetch(`/restaurants/${id}`, { method: "PUT", body: payload, scope: "merchant" }),
  updateHours: (id, operatingHours) =>
    apiFetch(`/restaurants/${id}/hours`, { method: "PUT", body: { operatingHours }, scope: "merchant" }),
  toggleActive: (id) =>
    apiFetch(`/restaurants/${id}/toggle`, { method: "PUT", scope: "merchant" }),
};

export const supplierAPI = {
  list: (restaurantId) =>
    apiFetch(`/suppliers/restaurant/${restaurantId}`, { scope: "merchant" }),
  create: (restaurantId, payload) =>
    apiFetch(`/suppliers/restaurant/${restaurantId}`, { method: "POST", body: payload, scope: "merchant" }),
  update: (id, payload) =>
    apiFetch(`/suppliers/${id}`, { method: "PUT", body: payload, scope: "merchant" }),
  remove: (id) =>
    apiFetch(`/suppliers/${id}`, { method: "DELETE", scope: "merchant" }),
};

export const contactAPI = {
  submitPublic: (payload, tenantId) =>
    apiFetch("/contact", { method: "POST", body: payload, tenantId, scope: "public" }),
  listMerchant: () =>
    apiFetch("/contact/merchant/messages", { scope: "merchant" }),
  updateStatus: (id, status) =>
    apiFetch(`/contact/merchant/messages/${id}`, { method: "PATCH", body: { status }, scope: "merchant" }),
  remove: (id) =>
    apiFetch(`/contact/merchant/messages/${id}`, { method: "DELETE", scope: "merchant" }),
};

export const marketingAPI = {
  audienceStats: () =>
    apiFetch("/marketing/audience-stats", { scope: "merchant" }),
  listCampaigns: () =>
    apiFetch("/marketing", { scope: "merchant" }),
  getCms: (restaurantId) =>
    apiFetch(`/cms?restaurantId=${encodeURIComponent(restaurantId)}`, { scope: "merchant" }),
  updateCms: (payload) =>
    apiFetch("/cms", { method: "PUT", body: payload, scope: "merchant" }),
};

export const auditAPI = {
  list: (params = "", scope = "merchant") =>
    apiFetch(`/audit${params ? `?${params}` : ""}`, { scope }),
  stats: (scope = "merchant") =>
    apiFetch("/audit/stats", { scope }),
};
