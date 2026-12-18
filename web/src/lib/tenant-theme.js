import { getTheme, THEMES } from "./themes";

const DISH_KEYS = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];

export function buildLiveTheme(tenant, restaurant, categories = [], items = []) {
  const base = getTheme(tenant?.themeConfig?.themeId) || THEMES[0];
  const tc = tenant?.themeConfig || {};
  const contact = tenant?.contact || {};

  const categoryNameById = new Map(
    categories.map((c) => [String(c._id), c.name])
  );

  const liveCats = categories.length > 0
    ? categories.map((c, idx) => [c.name, c.image || DISH_KEYS[idx % DISH_KEYS.length]])
    : base.cats;

  const liveMenu = items.length > 0
    ? items.map((item, idx) => ({
        _id: String(item._id),
        n: item.name,
        d: item.description || "Prepared fresh to order.",
        p: Number(item.price || 0),
        img: item.image || DISH_KEYS[idx % DISH_KEYS.length],
        cat: categoryNameById.get(String(item.categoryId)) || "Specials",
        veg: Boolean(item.isVeg),
        spice: item.isSpicy ? 2 : 1,
        tag: item.isBestseller ? "Bestseller" : item.isVeg ? "Veg" : "",
        sizeVariations: item.sizeVariations || [],
        addOns: item.addOns || [],
      }))
    : base.menu;

  return {
    ...base,
    name: tenant?.name || restaurant?.name || base.name,
    cuisine: tenant?.cuisine || restaurant?.cuisine || base.cuisine,
    tagline: tenant?.tagline || base.tagline,
    headline: tenant?.headline || base.headline,
    sub: tenant?.sub || restaurant?.description || base.sub,
    badge: tenant?.badge || base.badge,
    addr: contact.address || restaurant?.address || base.addr,
    phone: contact.phone || restaurant?.phone || base.phone,
    email: contact.email || restaurant?.email || "",
    hours: contact.hours || base.hours,
    r: tc.cornerRadius !== undefined && tc.cornerRadius !== null ? Number(tc.cornerRadius) : base.r,
    fd: tc.headingFont || base.fd,
    fb: tc.bodyFont || base.fb,
    hero: tc.heroLayout || base.hero,
    card: tc.cardStyle || base.card,
    logoUrl: tc.logoUrl || restaurant?.logo || "",
    heroBannerUrl: tc.heroBannerUrl || restaurant?.coverImage || restaurant?.themeConfig?.bannerUrl || "",
    promo: {
      t: tc.announcementText || base.promo?.t || "Flat 15% off your first order",
      code: tc.promoCode || base.promo?.code || "WELCOME15",
      min: base.promo?.min || "Min. order $20",
    },
    c: {
      ...base.c,
      ...(tc.primaryColor ? { pri: tc.primaryColor } : {}),
      ...(tc.accentColor ? { acc: tc.accentColor } : {}),
      ...(tc.bgColor ? { bg: tc.bgColor } : {}),
      ...(tc.darkColor ? { dark: tc.darkColor } : {}),
    },
    cats: liveCats,
    menu: liveMenu,
    _live: {
      isLive: true,
      tenantId: tenant?.tenantId,
      restaurantId: restaurant?._id ? String(restaurant._id) : null,
      subdomain: tenant?.subdomain,
      customDomain: tenant?.customDomain || null,
      plan: tenant?.plan,
      subscriptionStatus: tenant?.subscriptionStatus,
      email: contact.email || restaurant?.email || "",
      whatsapp: contact.whatsapp || contact.phone || restaurant?.phone || "",
      deliveryFee: Number(restaurant?.deliveryFee ?? 3.99),
      taxRate: Number(restaurant?.taxRate ?? 8.875),
      serviceCharge: Number(restaurant?.serviceCharge ?? 0),
      minOrderAmount: Number(restaurant?.minimumOrder ?? restaurant?.minOrderAmount ?? 0),
      acceptsOnlineOrders: restaurant?.acceptsOnlineOrders !== false,
      acceptsPickup: restaurant?.acceptsPickup !== false,
      acceptsDineIn: restaurant?.acceptsDineIn !== false,
    },
  };
}
