/* =====================================================================
   Sapience RestaurantCloud — UI core
   Icons, components, charts, mock data, screen router, state switcher,
   design toolbar. Each panel registers its screens with S.app({...}).
   ===================================================================== */
(function () {
  const S = (window.S = {});
  S.cur = '$';
  S.money = (n, d = 2) => (n < 0 ? '-' : '') + S.cur + Math.abs(Number(n)).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  S.num = (n) => Number(n).toLocaleString('en-US');
  S.pad = (n) => String(n).padStart(2, '0');
  S.rnd = (seed) => { let s = seed || 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
  const cx = (...a) => a.filter(Boolean).join(' ');

  /* ---------------- Icons (24px stroke set) ---------------- */
  const I = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    bar: '<path d="M5 20V11M11 20V5M17 20v-6M2 20h20"/>',
    pie: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.8.7 3 2.4 3.5 5.2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6"/>',
    store: '<path d="M3 9 4.5 4h15L21 9"/><path d="M3 9h18v1.5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/><path d="M10 21v-5h4v5"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M8 7h7M8 11h5"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.4-1.1L21 8H6"/>',
    receipt: '<path d="M5 3h14v18l-2.5-1.5L14 21l-2-1.5L10 21l-2.5-1.5L5 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    truck: '<path d="M2 6h11v10H2z"/><path d="M13 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    bike: '<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M5.5 17 9 9h5l4.5 8M9 9 7.5 6H5M14 9l1.5-3H18"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cal: '<rect x="3" y="4.5" width="18" height="16" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>', check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
    xc: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>', chevL: '<path d="m15 6-6 6 6 6"/>', chevD: '<path d="m6 9 6 6 6-6"/>', chevU: '<path d="m6 15 6-6 6 6"/>',
    arrowR: '<path d="M5 12h14M13 6l6 6-6 6"/>', arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
    filter: '<path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    more: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
    morev: '<circle cx="12" cy="5" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    unlock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 7.7-1.5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
    gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 3.5 7 8 12 8zM12 8s1.5-5 4-4.5S17 8 12 8z"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    starf: '<path fill="currentColor" d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    heart: '<path d="M12 20s-7.5-4.6-9-9.5C2 6.9 4.5 4 7.5 4 9.6 4 11 5.2 12 6.7 13 5.2 14.4 4 16.5 4c3 0 5.5 2.9 4.5 6.5-1.5 4.9-9 9.5-9 9.5z"/>',
    heartf: '<path fill="currentColor" d="M12 20s-7.5-4.6-9-9.5C2 6.9 4.5 4 7.5 4 9.6 4 11 5.2 12 6.7 13 5.2 14.4 4 16.5 4c3 0 5.5 2.9 4.5 6.5-1.5 4.9-9 9.5-9 9.5z"/>',
    utensils: '<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 0-3.8 2.6-3.8 6.2 0 2.6 1.6 3.8 3.8 3.8"/>',
    chef: '<path d="M7 14v6h10v-6"/><path d="M7 14a4 4 0 0 1-1-7.8A4.5 4.5 0 0 1 12 4a4.5 4.5 0 0 1 6 2.2A4 4 0 0 1 17 14z"/><path d="M7 17h10"/>',
    flame: '<path d="M12 21c-4 0-7-2.8-7-6.5 0-3 2-5 3.5-6.5.3 2 1.3 3 2.5 3.5C11 8 12 5 14 3c.5 3 5 5.5 5 11 0 4-3 7-7 7z"/>',
    box: '<path d="m12 3 8.5 4.5v9L12 21l-8.5-4.5v-9z"/><path d="m3.5 7.5 8.5 4.5 8.5-4.5M12 12v9"/>',
    table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h3v4"/>',
    phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    monitor: '<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    tablet: '<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6 8.5 7 8.5-7"/>',
    msg: '<path d="M4 5h16v11H9l-5 4z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    alert: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-2 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.4 0-1.1.9-2 2-2H17a4 4 0 0 0 4-4c0-4.4-4-7.2-9-7.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    doc: '<path d="M6 2.5h8l5 5V21a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 6 21z"/><path d="M14 2.5V8h5M9 13h6M9 17h6"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    mega: '<path d="M3 10v4h4l9 5V5L7 10z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.8-3.5M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.8 3.5M20 20v-4h-4"/>',
    logout: '<path d="M9 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h4M16 17l5-5-5-5M21 12H9"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16.2a5 5 0 0 1 7 0M12 20h.01"/>',
    wifiOff: '<path d="m2 2 20 20M8.5 16.2a5 5 0 0 1 7 0M5 12.5a10 10 0 0 1 4.5-2.6M19 12.5a10 10 0 0 0-2-1.5M2 8.8a15 15 0 0 1 4-2.6M22 8.8A15 15 0 0 0 11 5M12 20h.01"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    camera: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.5"/>',
    nav: '<path d="M3 11 21 3l-8 18-2-8z"/>',
    route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H17a3.5 3.5 0 0 0 0-7H7a3.5 3.5 0 0 1 0-7h8.5"/>',
    building: '<path d="M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
    life: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    split: '<path d="M16 3h5v5M8 3H3v5M21 3l-7 7M3 3l7 7M12 14v7"/>',
    merge: '<path d="M8 3v5a4 4 0 0 0 4 4 4 4 0 0 1 4 4v5M16 3v5a4 4 0 0 1-4 4"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    burger: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    dot: '<circle cx="12" cy="12" r="3"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    play: '<path d="M7 4v16l13-8z"/>', pause: '<path d="M8 4v16M16 4v16"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    trend: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
    hash: '<path d="M5 9h14M5 15h14M10 3 8 21M16 3l-2 18"/>',
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
    crown: '<path d="m3 7 4.5 4L12 4l4.5 7L21 7l-2 12H5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    thumb: '<path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h5.5a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.3 20H7"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>',
    fingerprint: '<path d="M12 11v3a8 8 0 0 1-2 5M8 7.5A5 5 0 0 1 17 11v2M5 10a7 7 0 0 1 13.5-2.5M6.5 18A10 10 0 0 0 9 13v-2a3 3 0 0 1 6 0v1M14.5 20a14 14 0 0 0 1.5-5"/>',
    signal: '<path d="M4 20v-3M9 20v-7M14 20V9M19 20V4"/>',
    battery: '<rect x="2" y="7" width="18" height="10" rx="2.5"/><rect x="4" y="9" width="12" height="6" rx="1" fill="currentColor" stroke="none"/><path d="M22 11v2"/>',
    drawer: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h18M10 16h4"/>',
    plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4"/>',
    pkg: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M7.5 5.2 16.5 10v4"/>',
  };
  S.I = I;
  S.icon = (n, s = 18, cls = '') => `<svg class="ic ${cls}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || I.dot}</svg>`;
  const ic = S.icon;

  /* ---------------- Mock data ---------------- */
  const D = (S.D = {});
  D.brand = { name: 'Saffron & Sage', short: 'S&S', domain: 'saffronandsage.com', sub: 'saffron-sage.sapience.app' };
  D.branches = [
    { id: 'dt', n: 'Downtown', a: '214 Market Street', st: 'Open', o: 42, rev: 6840 },
    { id: 'rv', n: 'Riverside', a: '88 Harbour Walk', st: 'Open', o: 31, rev: 4920 },
    { id: 'ap', n: 'Airport T2', a: 'Terminal 2, Gate C', st: 'Busy', o: 57, rev: 8115 },
    { id: 'up', n: 'Uptown Kitchen', a: '1200 Park Avenue', st: 'Closed', o: 0, rev: 0 },
  ];
  D.cats = ['Popular', 'Starters', 'Mains', 'Pizza', 'Bowls', 'Desserts', 'Drinks'];
  D.menu = [
    { id: 1, n: 'Truffle Mushroom Risotto', c: 'Mains', p: 18.5, e: '🍄', d: 'Arborio rice, wild mushrooms, aged parmesan, white truffle oil', h: ['#F6DBA8', '#B0743A'], tags: ['Chef pick'], veg: 1, kcal: 640, sold: 412 },
    { id: 2, n: 'Smash Burger Deluxe', c: 'Mains', p: 14, e: '🍔', d: 'Double smashed patty, aged cheddar, house pickles, brioche bun', h: ['#FFC98F', '#BE5428'], tags: ['Bestseller'], kcal: 880, sold: 988 },
    { id: 3, n: 'Wood-fired Margherita', c: 'Pizza', p: 13.5, e: '🍕', d: 'San Marzano tomato, fior di latte, fresh basil, olive oil', h: ['#FFD8A1', '#D3553A'], veg: 1, kcal: 720, sold: 760 },
    { id: 4, n: 'Butter Chicken Bowl', c: 'Bowls', p: 16, e: '🍛', d: 'Slow-cooked makhani, saffron rice, garlic naan crisps', h: ['#FFCB7C', '#BF5E1D'], tags: ['Spicy'], kcal: 790, sold: 845 },
    { id: 5, n: 'Salmon Poke Bowl', c: 'Bowls', p: 17.25, e: '🍣', d: 'Sushi rice, avocado, edamame, cucumber, ponzu dressing', h: ['#FFCBBB', '#DB6754'], kcal: 560, sold: 534 },
    { id: 6, n: 'Spicy Miso Ramen', c: 'Mains', p: 15, e: '🍜', d: 'Rich tonkotsu broth, chashu pork, ajitama egg, chili oil', h: ['#FFDFA8', '#B4522A'], tags: ['Spicy'], kcal: 910, sold: 621 },
    { id: 7, n: 'Tacos al Pastor', c: 'Starters', p: 12, e: '🌮', d: 'Three corn tacos, charred pineapple, salsa verde', h: ['#FFE39C', '#CF7D2A'], kcal: 540, sold: 488 },
    { id: 8, n: 'Crispy Falafel Wrap', c: 'Starters', p: 11, e: '🥙', d: 'Herb falafel, tahini, pickled turnip, fresh greens', h: ['#ECE4A8', '#899838'], veg: 1, kcal: 610, sold: 302 },
    { id: 9, n: 'Loaded Truffle Fries', c: 'Starters', p: 7, e: '🍟', d: 'Hand-cut fries, parmesan, truffle aioli, chives', h: ['#FFE9A2', '#D49824'], veg: 1, kcal: 480, sold: 1104 },
    { id: 10, n: 'Classic Tiramisu', c: 'Desserts', p: 8.5, e: '🍰', d: 'Mascarpone cream, espresso-soaked savoiardi, cocoa', h: ['#F0DCC7', '#87573A'], veg: 1, kcal: 450, sold: 377 },
    { id: 11, n: 'Iced Matcha Latte', c: 'Drinks', p: 5.5, e: '🍵', d: 'Ceremonial-grade matcha, oat milk, light vanilla', h: ['#DAEDC2', '#6B9845'], veg: 1, kcal: 180, sold: 690 },
    { id: 12, n: 'Fresh Mint Lemonade', c: 'Drinks', p: 4.5, e: '🍋', d: 'Cold-pressed lemons, garden mint, cane sugar', h: ['#FFF2A9', '#D6B224'], veg: 1, kcal: 140, sold: 540 },
  ];
  const PH = { 1: 'italian/d4', 2: 'burger/d1', 3: 'italian/d1', 4: 'indian/d1', 5: 'healthy/d5', 6: 'sushi/d3', 7: 'mexican/d1', 8: 'healthy/d8', 9: 'burger/d3', 10: 'italian/d6', 11: 'sushi/d7', 12: 'bbq/d8' };
  D.menu.forEach((m) => { m.img = `assets/img/themes/${PH[m.id]}.jpg`; });
  D.people = ['Aisha Khan', 'Marco Rossi', 'Priya Nair', 'Liam Carter', 'Sofia Mendes', 'Daniel Kim', 'Emma Wilson', 'Omar Haddad', 'Yuki Tanaka', 'Chloe Martin', 'Arjun Mehta', 'Nora Lindqvist', 'Ethan Brooks', 'Fatima Zahra', 'Lucas Silva', 'Grace Lee'];
  const ost = ['New', 'New', 'Accepted', 'Preparing', 'Preparing', 'Ready', 'Out for delivery', 'Completed', 'Completed', 'Completed', 'Cancelled', 'Completed'];
  const och = ['Web', 'App', 'POS', 'QR table', 'Uber Eats', 'App', 'Web', 'DoorDash', 'POS', 'App', 'Web', 'QR table'];
  const omd = ['Delivery', 'Pickup', 'Dine-in', 'Dine-in', 'Delivery', 'Pickup', 'Delivery', 'Delivery', 'Takeaway', 'Pickup', 'Delivery', 'Dine-in'];
  D.orders = ost.map((st, i) => ({
    id: 'SR-' + (10492 - i), cust: D.people[i], st, ch: och[i], mode: omd[i],
    items: 1 + ((i * 3) % 5), total: [42.5, 18.75, 63.2, 27, 88.4, 15.5, 36.9, 54.1, 22.8, 31.25, 19.9, 71.6][i],
    t: i === 0 ? 'Just now' : i * 6 + ' min ago', br: D.branches[i % 3].n, pay: i % 4 === 2 ? 'Cash' : i % 4 === 3 ? 'Wallet' : 'Card',
    table: omd[i] === 'Dine-in' ? 'T' + (4 + i) : '',
  }));
  D.tenants = [
    ['Saffron & Sage', 'Professional', 'Active', 499, 4, 'US', 'Maya Patel'],
    ['Bella Napoli', 'Growth', 'Active', 199, 2, 'IT', 'Giulia Romano'],
    ['Tokyo Ramen House', 'Enterprise', 'Active', 2400, 18, 'JP', 'Kenji Sato'],
    ['Green Bowl Co.', 'Starter', 'Trial', 0, 1, 'UK', 'Hannah Moore'],
    ['Burger Republic', 'Professional', 'Past due', 499, 6, 'US', 'Jake Turner'],
    ['Spice Route', 'Growth', 'Active', 199, 3, 'IN', 'Rohan Iyer'],
    ['The Daily Grind', 'Starter', 'Active', 49, 1, 'AU', 'Olivia Chen'],
    ['Taco Loco', 'Growth', 'Suspended', 199, 2, 'MX', 'Diego Ramirez'],
    ['Ocean Catch', 'Professional', 'Active', 499, 5, 'CA', 'Sam Wright'],
    ['Le Petit Bistro', 'Starter', 'Trial', 0, 1, 'FR', 'Camille Dubois'],
    ['Dragon Wok', 'Growth', 'Active', 199, 3, 'SG', 'Wei Lin'],
    ['Urban Bakehouse', 'Enterprise', 'Active', 1800, 12, 'DE', 'Lena Fischer'],
  ].map((t, i) => ({ n: t[0], plan: t[1], st: t[2], mrr: t[3], locs: t[4], cc: t[5], owner: t[6], id: 'tn_' + (8301 + i * 37).toString(36), orders: Math.round(1200 + ((i * 7919) % 9000)), since: ['Jan', 'Mar', 'Apr', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'][i % 8] + ' 2026' }));
  D.plans = [
    { n: 'Starter', p: 49, y: 39, d: 'Launch your branded ordering site', f: ['1 location', 'Branded website & QR menu', 'Online ordering & payments', 'Basic reports', 'Email support'] },
    { n: 'Growth', p: 199, y: 159, d: 'Run front & back of house', f: ['Everything in Starter', 'POS & Kitchen Display', 'Promotions & coupons', 'CRM & loyalty', 'Advanced analytics'], pop: 1 },
    { n: 'Professional', p: 499, y: 399, d: 'Scale across locations', f: ['Everything in Growth', 'Multi-location (up to 10)', 'Inventory & recipes', 'Delivery integrations', 'Priority support'] },
    { n: 'Enterprise', p: null, d: 'For chains & franchises', f: ['Everything in Professional', 'SSO & SCIM', 'Custom SLA', 'Dedicated infrastructure', 'Full API & webhooks'] },
  ];
  D.staff = [
    ['Maya Patel', 'Owner', 'All locations', 'Active'], ['Jordan Blake', 'General Manager', 'Downtown', 'Active'], ['Ana Torres', 'Shift Manager', 'Riverside', 'Active'],
    ['Ben Okafor', 'Cashier', 'Downtown', 'Active'], ['Kai Nakamura', 'Head Chef', 'Downtown', 'Active'], ['Rita Gomes', 'Accountant', 'All locations', 'Invited'],
    ['Leo Park', 'Waiter', 'Airport T2', 'Active'], ['Zara Ali', 'Rider', 'Downtown', 'On leave'],
  ];
  D.find = (id) => D.menu.find((m) => m.id === id);

  /* ---------------- Basic components ---------------- */
  const TONE = {
    ok: ['active', 'completed', 'delivered', 'paid', 'published', 'healthy', 'resolved', 'approved', 'online', 'ready', 'in stock', 'live', 'succeeded', 'connected', 'verified', 'available', 'open', 'enabled', 'served', 'success', 'operational', 'settled', 'on time', 'passed', 'done', 'met'],
    warn: ['trial', 'pending', 'preparing', 'past due', 'degraded', 'in progress', 'low stock', 'scheduled', 'draft', 'awaiting', 'busy', 'invited', 'on leave', 'partial', 'due soon', 'retrying', 'warning', 'review', 'waiting', 'paused', 'at risk', 'grace period', 'reserved', 'occupied'],
    bad: ['suspended', 'cancelled', 'failed', 'overdue', 'rejected', 'out of stock', 'down', 'critical', 'breached', 'offline', 'disputed', 'closed', 'blocked', 'expired', 'high', 'urgent', 'void', 'refunded', 'late', 'dead-letter'],
    info: ['new', 'accepted', 'out for delivery', 'processing', 'queued', 'assigned', 'picked up', 'escalated', 'sent', 'running', 'medium', 'submitted', 'seated', 'confirmed', 'on route'],
  };
  S.tone = (t) => { const k = String(t).toLowerCase(); for (const [tn, arr] of Object.entries(TONE)) if (arr.includes(k)) return tn; return ''; };
  S.badge = (t, tone, cls = '') => `<span class="badge ${tone ?? S.tone(t)} ${cls}">${t}</span>`;
  S.st = (t) => S.badge(t);
  S.tag = (t, cls = '') => `<span class="tag ${cls}">${t}</span>`;
  S.btn = (label, kind = '', icon = '', attrs = '') => `<button class="btn ${kind}" ${attrs}>${icon ? ic(icon, kind.includes('sm') || kind.includes('xs') ? 15 : 17) : ''}${label ? `<span>${label}</span>` : ''}</button>`;
  S.ibtn = (icon, attrs = '', badge = '') => `<button class="ibtn" ${attrs}>${ic(icon, 19)}${badge ? `<span class="pill-count">${badge}</span>` : ''}</button>`;
  S.head = (title, sub = '', actions = '', crumbs = '') => `<div class="ph-head"><div class="f1">${crumbs ? `<div class="crumbs">${crumbs.split('/').map((c) => c.trim()).join(ic('chevR', 12))}</div>` : ''}<h1>${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${actions ? `<div class="flex g8 wrap">${actions}</div>` : ''}</div>`;
  S.card = (title, body, actions = '', cls = '', sub = '') => `<div class="card ${cls}">${title ? `<div class="card-h"><div><h3>${title}</h3>${sub ? `<div class="sub">${sub}</div>` : ''}</div>${actions ? `<div class="flex g8">${actions}</div>` : ''}</div>` : ''}<div class="card-b ${cls.includes('flush') ? 'flush' : ''}">${body}</div></div>`;
  S.kpi = (l, v, d = '', icon = '', note = 'vs last period') => {
    const neg = String(d).trim().startsWith('-');
    return `<div class="card kpi"><div class="l">${l}${icon ? `<span class="sq">${ic(icon, 17)}</span>` : ''}</div><div class="v">${v}</div>${d ? `<div class="d ${neg ? 'down' : 'up'}">${ic(neg ? 'chevD' : 'chevU', 14)}${d} <span class="m">${note}</span></div>` : ''}</div>`;
  };
  S.kpis = (arr) => `<div class="kpis">${arr.map((a) => S.kpi(...a)).join('')}</div>`;
  S.g = (cls, ...kids) => `<div class="grid ${cls}">${kids.join('')}</div>`;
  S.field = (label, control, hint = '', cls = '') => `<div class="field ${cls}">${label ? `<label>${label}</label>` : ''}${control}${hint ? `<div class="hint">${hint}</div>` : ''}</div>`;
  S.inp = (ph = '', val = '', type = 'text', attrs = '') => `<input class="inp" type="${type}" placeholder="${ph}" value="${val}" ${attrs}>`;
  S.inpi = (icon, ph = '', val = '', cls = '') => `<div class="inp-ic ${cls}">${ic(icon, 17)}<input class="inp" placeholder="${ph}" value="${val}"></div>`;
  S.inpg = (pre, ph = '', val = '', suf = '') => `<div class="inp-g">${pre ? `<span class="pre">${pre}</span>` : ''}<input class="inp" placeholder="${ph}" value="${val}">${suf ? `<span class="suf">${suf}</span>` : ''}</div>`;
  S.sel = (opts, val = '', cls = '') => `<select class="sel ${cls}">${opts.map((o) => `<option ${o === val ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  S.ta = (ph = '', val = '', rows = 3) => `<textarea class="ta" rows="${rows}" placeholder="${ph}">${val}</textarea>`;
  S.tg = (on = false, label = '') => `<label class="tg"><input type="checkbox" ${on ? 'checked' : ''}><i></i>${label ? `<span>${label}</span>` : ''}</label>`;
  S.ck = (on = false, label = '', name = '') => `<label class="ck"><input type="checkbox" ${on ? 'checked' : ''} ${name ? `name="${name}"` : ''}><span>${label}</span></label>`;
  S.rd = (name, on = false, label = '') => `<label class="ck"><input type="radio" name="${name}" ${on ? 'checked' : ''}><span>${label}</span></label>`;
  S.seg = (opts, active = 0, cls = '') => `<div class="seg ${cls}" role="tablist">${opts.map((o, i) => `<button class="${i === active ? 'on' : ''}" role="tab">${o}</button>`).join('')}</div>`;
  S.tabs = (opts, active = 0) => `<div class="tabs" role="tablist">${opts.map((o, i) => `<button class="${i === active ? 'on' : ''}" role="tab">${o}</button>`).join('')}</div>`;
  S.chips = (opts, active = 0, multi = false) => `<div class="chips" ${multi ? 'data-multi' : ''}>${opts.map((o, i) => `<button class="chip ${(Array.isArray(active) ? active.includes(i) : i === active) ? 'on' : ''}">${o}</button>`).join('')}</div>`;
  S.srow = (t, d, control) => `<div class="srow"><div class="f1"><div class="t">${t}</div>${d ? `<div class="d">${d}</div>` : ''}</div>${control}</div>`;
  S.kv = (pairs) => `<dl class="kv">${pairs.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
  S.alert = (tone, title, text = '', icon) => `<div class="alert ${tone}">${ic(icon || { info: 'info', warn: 'alert', bad: 'alert', ok: 'checkc', pri: 'sparkle' }[tone] || 'info', 18)}<div class="f1">${title ? `<b>${title}</b>` : ''}${text}</div></div>`;
  S.prog = (pct, tone = '', cls = '') => `<div class="prog ${tone} ${cls}"><i style="width:${pct}%"></i></div>`;
  S.empty = (icon, title, text, action = '', tone = '') => `<div class="empty ${tone}"><div class="eic">${ic(icon, 28)}</div><h3>${title}</h3><p>${text}</p>${action}</div>`;
  const AVC = ['#0E8F8A', '#C2501A', '#6B4FD3', '#2A65AA', '#B8860B', '#BE3D6B', '#2E8B57', '#5A6470'];
  S.av = (name, cls = '') => { const n = String(name); const i = [...n].reduce((a, c) => a + c.charCodeAt(0), 0) % AVC.length; const ini = n.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase(); return `<span class="av ${cls}" style="background:${AVC[i]}">${ini}</span>`; };
  S.who = (name, sub = '', cls = '') => `<div class="cell">${S.av(name, cls)}<div class="f1"><div class="t trunc">${name}</div>${sub ? `<div class="s trunc">${sub}</div>` : ''}</div></div>`;
  S.li = (lead, t, s = '', r = '', attrs = '') => `<div class="li ${attrs.includes('data-go') || attrs.includes('data-drawer') ? 'clickable' : ''}" ${attrs}>${lead}<div class="f1"><div class="t trunc">${t}</div>${s ? `<div class="s">${s}</div>` : ''}</div>${r ? `<div class="r">${r}</div>` : ''}</div>`;
  S.sq = (icon, tone = '', cls = '') => `<span class="sq ${tone} ${cls}">${ic(icon, cls.includes('lg') ? 22 : 18)}</span>`;
  S.tl = (items) => `<div class="tl">${items.map((x) => `<div class="tl-i ${x.s || ''}"><div class="flex between g8"><div class="tt">${x.t}</div>${x.time ? `<div class="xs m nowrap">${x.time}</div>` : ''}</div>${x.d ? `<div class="td">${x.d}</div>` : ''}</div>`).join('')}</div>`;
  S.steps = (steps, cur) => `<div class="steps">${steps.map((s, i) => `${i ? `<span class="step-sep ${i <= cur ? 'done' : ''}"></span>` : ''}<span class="step ${i < cur ? 'done' : i === cur ? 'now' : ''}"><i>${i < cur ? ic('check', 13) : i + 1}</i><span class="hide-m">${s}</span></span>`).join('')}</div>`;
  S.qty = (n = 1, cls = '') => `<div class="qty ${cls}"><button data-d="-1" aria-label="Decrease">${ic('minus', 15)}</button><span>${n}</span><button data-d="1" aria-label="Increase">${ic('plus', 15)}</button></div>`;
  S.ph = (m, cls = '', style = '') => m.img
    ? `<div class="ph has-img ${cls}" style="${style}"><img src="${m.img}" alt="${m.n || ''}" loading="lazy"></div>`
    : `<div class="ph ${cls}" style="--h1:${m.h[0]};--h2:${m.h[1]};${style}"><span>${m.e}</span></div>`;
  S.pimg = (src, cls = '', style = '', alt = '') => `<div class="pimg ${cls}" style="${style}"><img src="${src}" alt="${alt}" loading="lazy"></div>`;
  S.veg = () => '<span class="veg" title="Vegetarian"></span>';
  S.search = (ph = 'Search…', cls = '') => S.inpi('search', ph, '', cls);
  S.filters = (left, right = '') => `<div class="toolbar">${left}<div class="ml-auto flex g8 wrap">${right}</div></div>`;
  S.stars = (n = 5, s = 14) => `<span class="flex g4" style="color:#E9A21B">${Array.from({ length: 5 }, (_, i) => ic(i < n ? 'starf' : 'star', s)).join('')}</span>`;
  S.money0 = (n) => S.money(n, 0);
  S.pager = (shown, total) => `<div class="pager"><span>Showing 1–${shown} of ${S.num(total)}</span><div class="flex g6">${S.btn('', 'sm icon', 'chevL', 'aria-label="Previous"')}${S.btn('', 'sm icon', 'chevR', 'aria-label="Next"')}</div></div>`;

  S.table = (cols, rows, o = {}) => {
    const cl = cols.map((c) => (typeof c === 'string' ? '' : c.c || ''));
    const th = cols.map((c, i) => `<th class="${cl[i]}">${typeof c === 'string' ? c : c.t}</th>`).join('');
    const tr = rows.map((r, ri) => {
      const go = typeof o.go === 'function' ? o.go(ri) : o.go;
      const dr = o.drawer ? (typeof o.drawer === 'function' ? o.drawer(ri) : o.drawer) : '';
      return `<tr class="${go || dr ? 'clickable' : ''}" ${go ? `data-go="${go}"` : ''} ${dr ? `data-drawer="${dr}"` : ''}>${o.select ? '<td class="ck"><input type="checkbox" data-row aria-label="Select row"></td>' : ''}${r.map((v, i) => `<td class="${cl[i]}">${v}</td>`).join('')}</tr>`;
    }).join('');
    const bulk = o.select ? `<div class="bulk"><b data-count>0</b>&nbsp;selected<span class="f1"></span>${o.bulk || S.btn('Export', 'sm', 'download') + S.btn('Delete', 'sm', 'trash')}</div>` : '';
    return `<div class="tblx">${bulk}<div class="tbl-wrap"><table class="tbl ${o.compact ? 'compact' : ''}"><thead><tr>${o.select ? '<th class="ck"><input type="checkbox" data-check-all aria-label="Select all"></th>' : ''}${th}</tr></thead><tbody>${tr}</tbody></table></div>${o.pager ? S.pager(rows.length, o.pager) : ''}</div>`;
  };
  S.tcard = (title, cols, rows, o = {}) => `<div class="card">${title ? `<div class="card-h" style="padding-bottom:14px"><div><h3>${title}</h3>${o.sub ? `<div class="sub">${o.sub}</div>` : ''}</div><div class="flex g8">${o.actions || ''}</div></div>` : ''}${o.toolbar || ''}${S.table(cols, rows, o)}</div>`;

  /* ---------------- Charts ---------------- */
  const short = (v) => (v >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : v >= 1000 ? (v / 1000).toFixed(v >= 1e4 ? 0 : 1) + 'k' : Math.round(v));
  const nice = (v) => { const p = Math.pow(10, Math.floor(Math.log10(v || 1))); const f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
  S.COL = ['var(--pri)', '#9AA4AE', '#E9A21B', '#6B4FD3', '#D9573B', '#2A65AA'];
  S.line = (series, o = {}) => {
    const W = o.w || 640, H = o.h || 230, P = { l: 38, r: 8, t: 12, b: 26 };
    const n = series[0].d.length, max = nice(Math.max(...series.flatMap((s) => s.d)) * 1.08);
    const X = (i) => P.l + (i * (W - P.l - P.r)) / (n - 1), Y = (v) => P.t + (H - P.t - P.b) * (1 - v / max);
    const gid = 'g' + Math.random().toString(36).slice(2, 7);
    let g = '';
    for (let k = 0; k <= 4; k++) { const v = (max * k) / 4; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--line)" stroke-dasharray="${k ? '3 4' : ''}"/><text x="${P.l - 8}" y="${Y(v) + 4}" text-anchor="end">${o.pre || ''}${short(v)}</text>`; }
    const lb = o.labels || [];
    const every = Math.ceil(n / (o.ticks || 8));
    lb.forEach((l, i) => { if (i % every === 0 || i === n - 1) g += `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${l}</text>`; });
    const paths = series.map((s, si) => {
      const pts = s.d.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`);
      const col = s.c || S.COL[si];
      const area = si === 0 && o.area !== false ? `<path d="M${pts[0]} L${pts.join(' L')} L${X(n - 1)},${Y(0)} L${X(0)},${Y(0)} Z" fill="url(#${gid})"/>` : '';
      return `${area}<polyline points="${pts.join(' ')}" fill="none" style="stroke:${col}" stroke-width="${si ? 2 : 2.5}" stroke-linejoin="round" stroke-linecap="round" ${s.dash ? 'stroke-dasharray="5 5"' : ''}/>`;
    }).join('');
    const last = series[0].d.length - 1;
    const dotp = `<circle cx="${X(last)}" cy="${Y(series[0].d[last])}" r="4.5" style="fill:var(--surface);stroke:${series[0].c || S.COL[0]}" stroke-width="2.5"/>`;
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.label || 'Line chart'}"><defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${series[0].c || S.COL[0]};stop-opacity:.18"/><stop offset="1" style="stop-color:${series[0].c || S.COL[0]};stop-opacity:0"/></linearGradient></defs>${g}${paths}${dotp}</svg>`;
  };
  S.bars = (vals, labels, o = {}) => {
    const W = o.w || 640, H = o.h || 220, P = { l: 36, r: 6, t: 10, b: 26 };
    const max = nice(Math.max(...vals) * 1.08), n = vals.length, bw = ((W - P.l - P.r) / n) * 0.62;
    const X = (i) => P.l + ((i + 0.5) * (W - P.l - P.r)) / n, Y = (v) => P.t + (H - P.t - P.b) * (1 - v / max);
    let g = '';
    for (let k = 0; k <= 4; k++) { const v = (max * k) / 4; g += `<line x1="${P.l}" x2="${W - P.r}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--line)" stroke-dasharray="${k ? '3 4' : ''}"/><text x="${P.l - 8}" y="${Y(v) + 4}" text-anchor="end">${o.pre || ''}${short(v)}</text>`; }
    const hi = o.hi ?? vals.indexOf(Math.max(...vals));
    const b = vals.map((v, i) => `<rect x="${X(i) - bw / 2}" y="${Y(v)}" width="${bw}" height="${Math.max(0, Y(0) - Y(v))}" rx="${Math.min(6, bw / 3)}" style="fill:${i === hi ? o.c || 'var(--pri)' : o.c2 || 'var(--pri-100)'}"/>${labels ? `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${labels[i]}</text>` : ''}`).join('');
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart">${g}${b}</svg>`;
  };
  S.stack = (series, labels, o = {}) => {
    const W = o.w || 640, H = o.h || 220, P = { l: 36, r: 6, t: 10, b: 26 }, n = labels.length;
    const tot = labels.map((_, i) => series.reduce((a, s) => a + s.d[i], 0));
    const max = nice(Math.max(...tot) * 1.05), bw = ((W - P.l - P.r) / n) * 0.6;
    const X = (i) => P.l + ((i + 0.5) * (W - P.l - P.r)) / n, Hh = (v) => ((H - P.t - P.b) * v) / max;
    let g = '';
    for (let k = 0; k <= 4; k++) { const v = (max * k) / 4, y = H - P.b - Hh(v); g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}" style="stroke:var(--line)" stroke-dasharray="${k ? '3 4' : ''}"/><text x="${P.l - 8}" y="${y + 4}" text-anchor="end">${o.pre || ''}${short(v)}</text>`; }
    let b = '';
    labels.forEach((l, i) => { let y = H - P.b; series.forEach((s, si) => { const h = Hh(s.d[i]); y -= h; b += `<rect x="${X(i) - bw / 2}" y="${y}" width="${bw}" height="${Math.max(0, h - 1.5)}" rx="3" style="fill:${s.c || S.COL[si]}"/>`; }); b += `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${l}</text>`; });
    return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}${b}</svg>`;
  };
  S.donut = (parts, size = 170, center = '', sub = '') => {
    const tot = parts.reduce((a, p) => a + p.v, 0), r = 15.9155; let off = 25;
    const segs = parts.map((p, i) => { const pct = (p.v / tot) * 100; const s = `<circle cx="21" cy="21" r="${r}" fill="none" style="stroke:${p.c || S.COL[i]}" stroke-width="5.2" stroke-dasharray="${Math.max(0, pct - 0.8)} ${100 - pct + 0.8}" stroke-dashoffset="${off}"/>`; off -= pct; return s; }).join('');
    return `<div class="flex g20 wrap" style="align-items:center"><svg width="${size}" height="${size}" viewBox="0 0 42 42" role="img" aria-label="Donut chart"><circle cx="21" cy="21" r="${r}" fill="none" style="stroke:var(--sunken)" stroke-width="5.2"/>${segs}<text x="21" y="21.5" text-anchor="middle" style="font-size:6px;font-weight:700;fill:var(--ink)">${center}</text><text x="21" y="26.5" text-anchor="middle" style="font-size:2.8px;fill:var(--ink-3)">${sub}</text></svg><div class="col g8 f1" style="min-width:140px">${parts.map((p, i) => `<div class="flex g8 sm"><i class="dot" style="background:${p.c || S.COL[i]};width:10px;height:10px;border-radius:3px"></i><span class="f1 m2">${p.l}</span><b class="tnum">${p.t ?? Math.round((p.v / tot) * 100) + '%'}</b></div>`).join('')}</div></div>`;
  };
  S.spark = (d, w = 110, h = 34, c = 'var(--pri)') => { const mx = Math.max(...d), mn = Math.min(...d); const pts = d.map((v, i) => `${((i * w) / (d.length - 1)).toFixed(1)},${(h - 3 - ((v - mn) / (mx - mn || 1)) * (h - 6)).toFixed(1)}`).join(' '); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" style="stroke:${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`; };
  S.hbars = (rows, tone = '') => { const mx = Math.max(...rows.map((r) => r[1])); return rows.map((r) => `<div class="hbar"><span class="trunc m2">${r[0]}</span>${S.prog((r[1] / mx) * 100, tone, 'sm')}<b class="tnum sm">${r[2] ?? r[1]}</b></div>`).join(''); };
  S.heat = (rows, cols, seed = 3) => { const r = S.rnd(seed); return `<div class="flex g8 top"><div class="col xs m" style="gap:3px;padding-top:18px">${rows.map((x) => `<div style="height:calc((100% - 0px));min-height:18px;display:flex;align-items:center">${x}</div>`).join('')}</div><div class="f1"><div class="heat xs m" style="grid-template-columns:repeat(${cols.length},1fr)">${cols.map((c) => `<span class="mid">${c}</span>`).join('')}</div><div class="heat mt4" style="grid-template-columns:repeat(${cols.length},1fr)">${rows.map((_, ri) => cols.map((_, ci) => { const peak = Math.exp(-Math.pow(ci - 3, 2) / 2) * 0.6 + Math.exp(-Math.pow(ci - 9, 2) / 3); const v = Math.min(1, 0.08 + peak * (0.6 + r() * 0.5) * (ri >= 4 ? 1.2 : 1)); return `<i style="opacity:${v.toFixed(2)};aspect-ratio:auto;height:18px"></i>`; }).join('')).join('')}</div></div></div>`; };
  S.series = (n, base, amp, seed = 1, trend = 0) => { const r = S.rnd(seed); return Array.from({ length: n }, (_, i) => Math.round(base + Math.sin(i / 1.7) * amp * 0.5 + r() * amp + i * trend)); };
  S.days = (n) => { const out = [], d = new Date(2026, 10, 19); for (let i = n - 1; i >= 0; i--) { const x = new Date(d); x.setDate(d.getDate() - i); out.push(x.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })); } return out; };
  S.months = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  S.legend = (items) => `<div class="legend">${items.map(([l, c]) => `<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>`;

  /* ---------------- Map & QR ---------------- */
  S.map = (o = {}) => {
    const h = o.h || 240;
    const pins = (o.pins || []).map((p) => `<g transform="translate(${p.x},${p.y})"><circle r="${p.big ? 16 : 11}" style="fill:${p.c || 'var(--pri)'};opacity:.18"/><circle r="${p.big ? 8 : 6}" style="fill:${p.c || 'var(--pri)'}" stroke="#fff" stroke-width="2.5"/>${p.t ? `<g transform="translate(0,-22)"><rect x="${-p.t.length * 3.6 - 8}" y="-12" width="${p.t.length * 7.2 + 16}" height="22" rx="11" fill="#1D2125"/><text y="3" text-anchor="middle" style="font:600 11px var(--font);fill:#fff">${p.t}</text></g>` : ''}</g>`).join('');
    const route = o.route ? `<polyline points="${o.route.map((p) => p.join(',')).join(' ')}" fill="none" style="stroke:var(--pri)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><polyline points="${o.route.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="1 7" stroke-linecap="round"/>` : '';
    const zones = (o.zones || []).map((z, i) => `<circle cx="${z.x}" cy="${z.y}" r="${z.r}" style="fill:${z.c || S.COL[i]};fill-opacity:.1;stroke:${z.c || S.COL[i]}" stroke-width="1.5" stroke-dasharray="6 5"/>`).join('');
    return `<div class="map ${o.cls || ''}" style="height:${h}px"><svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="#E8EDE6"/><path d="M0 190 C80 170 120 230 210 205 S330 160 400 175 V260 H0z" fill="#CFE3EE"/><rect x="250" y="20" width="90" height="60" rx="8" fill="#D6E8CF"/><rect x="40" y="40" width="60" height="40" rx="6" fill="#D6E8CF"/><g stroke="#fff" stroke-linecap="round"><path d="M-10 120 H410" stroke-width="10"/><path d="M150 -10 V270" stroke-width="10"/><path d="M-10 60 L410 100" stroke-width="6"/><path d="M300 -10 L260 270" stroke-width="6"/><path d="M60 -10 L90 270" stroke-width="4"/><path d="M-10 160 H230" stroke-width="4"/><path d="M200 20 H380" stroke-width="4"/></g><g stroke="#F3D98B" stroke-linecap="round"><path d="M-10 120 H410" stroke-width="3"/></g>${zones}${route}${pins}</svg>${o.overlay || ''}</div>`;
  };
  S.qr = (size = 120, seed = 5) => {
    const n = 25, r = S.rnd(seed), c = size / n; let s = '';
    const fin = (x, y) => `<rect x="${x * c}" y="${y * c}" width="${7 * c}" height="${7 * c}" fill="#111"/><rect x="${(x + 1) * c}" y="${(y + 1) * c}" width="${5 * c}" height="${5 * c}" fill="#fff"/><rect x="${(x + 2) * c}" y="${(y + 2) * c}" width="${3 * c}" height="${3 * c}" fill="#111"/>`;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9); if (!inF && r() > 0.52) s += `<rect x="${x * c}" y="${y * c}" width="${c + 0.2}" height="${c + 0.2}" fill="#111"/>`; }
    return `<div class="qr"><svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">${s}${fin(0, 0)}${fin(n - 7, 0)}${fin(0, n - 7)}</svg></div>`;
  };

  /* ---------------- Mobile helpers ---------------- */
  S.m = {};
  S.m.status = (dark) => `<div class="ps-sb" ${dark ? 'style="color:#fff"' : ''}><span>9:41</span><span class="r">${ic('signal', 16)}${ic('wifi', 16)}${ic('battery', 22)}</span></div>`;
  S.m.head = (title, o = {}) => `<div class="ps-h ${o.big ? 'big' : ''}">${o.back ? `<button class="hb" data-go="${o.back}" aria-label="Back">${ic('chevL', 20)}</button>` : ''}${o.lead || ''}<h2>${title}</h2>${o.right || ''}</div>`;
  S.m.tab = (items, active) => `<nav class="ps-tab">${items.map((t) => `<a class="${t.id === active ? 'on' : ''}" data-go="${t.go}">${ic(t.icon, 23)}${t.l}${t.b ? `<span class="pill-count">${t.b}</span>` : ''}</a>`).join('')}</nav>`;
  S.m.screen = (body, o = {}) => `<div class="ps ${o.cls || ''}" ${o.style ? `style="${o.style}"` : ''}>${o.nostatus ? '' : S.m.status(o.dark)}${o.head || ''}<div class="ps-b" ${o.bstyle ? `style="${o.bstyle}"` : ''}>${body}</div>${o.over || ''}${o.foot ? `<div class="ps-f">${o.foot}</div>` : ''}${o.tab || ''}</div>`;
  /* premium staff-app building blocks */
  S.mx = {};
  S.mx.logo = (name, sub, big) => `<div class="mx-logo ${big ? 'big' : ''}"><span class="mk">${name[0]}</span><div><b>${name}</b><small>${sub}</small></div></div>`;
  S.mx.login = (o) => S.m.screen(`<div class="mx-login"><div style="display:flex;justify-content:center;padding-top:6px">${S.mx.logo(o.brand, o.brandSub, 1)}</div><h1>${o.title}</h1><p class="mid sm m" style="margin-top:-8px">${o.sub}</p><div class="mx-panel">${o.tabs ? `<div class="mx-sw"><b>${o.tabs[0]}</b><span>${o.tabs[1]}</span></div>` : ''}${o.fields.map(([l, i, ph, val, tail]) => `<div class="mx-lbl">${l}</div><div class="mx-in"><span class="ic3">${ic(i, 18)}</span><input placeholder="${ph}" value="${val || ''}" aria-label="${l}">${tail ? `<span class="m" style="padding-right:8px">${ic(tail, 19)}</span>` : ''}</div>`).join('')}${o.extra || ''}<div class="mx-cta mt16" data-go="${o.go}">${o.cta}${ic('arrowR', 19)}</div>${o.alt ? `<div class="mx-or mt16">OR</div><div class="btn lg block mt12" style="background:#fff;border:1.5px solid var(--line);border-radius:18px">${o.alt}</div>` : ''}</div>${o.guest ? `<div class="mx-guest" data-go="${o.guest[2]}"><span style="color:var(--g2)">${ic(o.guest[3] || 'user', 24)}</span><div class="f1"><b>${o.guest[0]}</b><span class="xs m">${o.guest[1]}</span></div>${ic('chevR', 18)}</div>` : ''}<div class="mx-art"><img src="${o.art}" alt=""></div></div>`, { bstyle: 'padding-bottom:0' });
  S.mx.drawer = (o) => `<div class="mx-scrim" onclick="this.closest('.ps').classList.remove('dopen')"></div><aside class="mx-dr"><div class="flex between">${S.mx.logo(o.brand, o.brandSub)}<button class="hb" style="background:var(--soft);color:var(--g2)" onclick="this.closest('.ps').classList.remove('dopen')" aria-label="Close menu">${ic('x', 20)}</button></div><div class="mx-prof">${S.av(o.user)}<div class="f1" style="min-width:0"><b>${o.user}</b><div class="xs m trunc">${o.email}</div><span class="badge pri nd mt4" style="background:#fff">${ic('store', 12)} ${o.branch}</span></div></div><nav class="mx-nav">${o.items.map(([i, l, g], k) => `<a class="${k === 0 ? 'on' : ''}" ${g ? `data-go="${g}"` : ''}>${ic(i, 20)}<span>${l}</span>${ic('chevR', 16, 'chv')}</a>`).join('')}</nav><div class="mx-dfoot"><a ${o.settings ? `data-go="${o.settings}"` : ''}><span class="tile">${ic('gear', 20)}</span>Settings</a><a data-go="${o.logout}"><span class="tile">${ic('logout', 20)}</span>Logout</a></div><div class="mid xs m mt12">v2.4.0 ${ic('refresh', 12)}</div></aside>`;
  S.mx.burger = () => `<button class="hb" onclick="this.closest('.ps').classList.add('dopen')" aria-label="Open menu" style="background:transparent;box-shadow:none">${ic('burger', 24)}</button>`;
  S.m.sec = (t, r = '') => `<div class="flex between mt20 mb12"><h3 style="font-size:16.5px;font-weight:680">${t}</h3>${r}</div>`;

  /* ---------------- Overlays ---------------- */
  let ovl;
  const ensureOvl = () => { if (!ovl) { ovl = document.createElement('div'); ovl.id = 'ovl'; ovl.innerHTML = '<div class="scrim" data-close></div><aside class="drawer" role="dialog" aria-modal="true"></aside><aside class="drawer left" role="dialog"></aside><div class="modal" role="dialog" aria-modal="true"></div><div class="toasts" aria-live="polite"></div>'; document.body.appendChild(ovl); } return ovl; };
  S.close = () => { const o = ensureOvl(); o.querySelectorAll('.show').forEach((e) => e.classList.remove('show')); };
  S.drawer = (title, body, foot = '', left = false) => {
    const o = ensureOvl(); S.close();
    const d = o.querySelector(left ? '.drawer.left' : '.drawer:not(.left)');
    d.innerHTML = `<div class="dr-h"><h3>${title}</h3><button class="ibtn" data-close aria-label="Close">${ic('x', 18)}</button></div><div class="dr-b">${body}</div>${foot ? `<div class="dr-f">${foot}</div>` : ''}`;
    void d.offsetWidth; o.querySelector('.scrim').classList.add('show'); d.classList.add('show');
    return d;
  };
  S.modal = (title, body, foot = '') => {
    const o = ensureOvl(); S.close();
    const d = o.querySelector('.modal');
    d.innerHTML = `<div class="dr-h"><h3>${title}</h3><button class="ibtn" data-close aria-label="Close">${ic('x', 18)}</button></div><div class="dr-b" style="padding-top:8px">${body}</div>${foot ? `<div class="dr-f">${foot}</div>` : ''}`;
    void d.offsetWidth; o.querySelector('.scrim').classList.add('show'); d.classList.add('show');
  };
  S.toast = (msg, icon = 'checkc') => { const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = ic(icon, 18) + `<span>${msg}</span>`; ensureOvl().querySelector('.toasts').appendChild(t); setTimeout(() => t.remove(), 2800); };

  /* ---------------- State templates ---------------- */
  const STATES = ['Default', 'Loading', 'Empty', 'Error', 'Offline', 'Denied'];
  S.state = 'Default';
  const skel = (kind) => {
    const b = (w, h, extra = '') => `<div class="sk" style="width:${w};height:${h}px;${extra}"></div>`;
    if (kind === 'phone') return `<div class="col g12">${b('60%', 26)}${b('100%', 150, 'border-radius:18px')}<div class="flex g10">${b('30%', 34, 'border-radius:99px')}${b('30%', 34, 'border-radius:99px')}${b('30%', 34, 'border-radius:99px')}</div>${[1, 2, 3, 4].map(() => `<div class="flex g12">${b('76px', 76, 'border-radius:14px;flex:none')}<div class="col g8 f1">${b('80%', 14)}${b('55%', 12)}${b('30%', 14)}</div></div>`).join('')}</div>`;
    return `<div class="col g16">${b('240px', 28)}${b('380px', 14)}<div class="kpis mt8">${[1, 2, 3, 4].map(() => `<div class="card p16 col g10">${b('50%', 12)}${b('70%', 26)}${b('40%', 12)}</div>`).join('')}</div><div class="card p20 col g12">${b('30%', 16)}${b('100%', 180, 'border-radius:12px')}</div><div class="card p20 col g12">${[1, 2, 3, 4, 5].map(() => `<div class="flex g16">${b('36px', 36, 'border-radius:50%;flex:none')}${b('100%', 14)}${b('90px', 14, 'flex:none')}</div>`).join('')}</div></div>`;
  };
  const stateBody = (sc, st, kind) => {
    const L = sc.label;
    if (st === 'Loading') return skel(kind);
    if (st === 'Empty') return S.empty(sc.emptyIcon || 'box', sc.emptyTitle || `Nothing in ${L} yet`, sc.emptyText || 'When records are created they’ll appear here. Adjust your filters or create the first one to get started.', `<div class="flex g8 center wrap">${S.btn(sc.emptyCta || 'Create new', 'primary', 'plus')}${S.btn('Clear filters', 'ghost')}</div>`);
    if (st === 'Error') return S.empty('alert', 'We couldn’t load this screen', 'The service took too long to respond. Your data is safe — try again, or contact support with the reference below.', `<div class="flex g8 center wrap">${S.btn('Retry', 'primary', 'refresh', 'data-toast="Retrying…"')}${S.btn('Contact support', '', 'life')}</div><div class="xs m mt16 mono">Ref: REQ-7F3A-91C2 · 504 Gateway Timeout</div>`, 'bad');
    if (st === 'Denied') return S.empty('lock', 'You don’t have access', `Your role <b>Shift Manager</b> is missing the permission <span class="mono">${sc.perm || sc.id.replace(/-/g, '.') + '.read'}</span> for this location. Ask an owner or admin to grant access.`, `<div class="flex g8 center wrap">${S.btn('Request access', 'primary', 'key', 'data-toast="Access request sent to owner"')}${S.btn('Go back', 'ghost', 'arrowL')}</div>`, 'n');
    return '';
  };
  const stateNote = (st) => `<div class="alert info mb16" style="align-items:center">${ic('eye', 18)}<div class="f1"><b style="display:inline">Design preview: ${st} state.</b> This shows how the screen looks while ${{ Loading: 'data is loading', Empty: 'there is no data yet', Error: 'the server fails', Denied: 'the user lacks permission' }[st] || st.toLowerCase()}.</div><button class="btn sm primary" data-state="Default">Show real screen</button></div>`;
  const offlineBar = () => `<div class="offline-bar">${ic('wifiOff', 18)}<span class="f1">You’re offline — showing cached data from 9:32 AM. Changes will sync automatically when the connection returns.</span><span class="badge nd">3 queued</span></div>`;
  S.wrapState = (sc, kind, html) => {
    const st = S.state;
    if (st === 'Default') return html;
    if (st === 'Offline') return offlineBar() + html;
    return null;
  };

  /* ---------------- App / router ---------------- */
  S.app = (cfg) => {
    S.cfg = cfg;
    const scr = cfg.screens;
    scr.forEach((s, i) => { s.i = i; if (!s.id) s.id = s.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); });
    const body = document.body;
    body.dataset.kind = cfg.kind;
    body.dataset.viewport = 'desktop';
    body.innerHTML = `<div class="vp" id="vp"></div>`;
    ensureOvl();
    buildToolbar(cfg);
    window.addEventListener('hashchange', () => render());
    bindEvents();
    render();
  };
  const cur = () => { const id = location.hash.slice(1); return S.cfg.screens.find((s) => s.id === id) || S.cfg.screens[0]; };
  S.go = (id) => { if (location.hash.slice(1) === id) render(); else location.hash = id; };

  const sidebar = (cfg, sc) => {
    let html = '', g = null;
    cfg.screens.forEach((s) => {
      if (s.hidden) return;
      if (s.group !== g) { g = s.group; html += `<div class="sb-group">${g}</div>`; }
      html += `<a class="sb-item ${s.id === sc.id ? 'on' : ''}" data-go="${s.id}" title="${s.label}">${ic(s.icon || 'dot', 18)}<span class="lbl trunc">${s.label}</span><span class="n">${S.pad(s.i + 1)}</span></a>`;
    });
    return `<aside class="sb"><div class="sb-brand">${cfg.logo || '<span class="logo">S</span>'}<div class="tx"><div class="n">${cfg.brand}</div><div class="s">${cfg.brandSub || ''}</div></div></div>${cfg.ctx || ''}<div class="sb-find">${S.inpi('search', 'Jump to screen…', '', 'sb-q')}</div><nav class="sb-nav">${html}</nav>${cfg.sbFoot || ''}</aside><div class="sb-scrim" data-sb></div>`;
  };
  const topbar = (cfg, sc) => `<header class="topbar"><button class="ibtn burger" data-sb aria-label="Menu">${ic('burger', 20)}</button>${cfg.topLeft ? cfg.topLeft(sc) : `<div class="search">${S.search(cfg.searchPh || 'Search…')}</div>`}<div class="ml-auto flex g8">${cfg.topRight ? cfg.topRight(sc) : ''}</div></header>`;

  function render() {
    const cfg = S.cfg, sc = cur(), vp = document.getElementById('vp');
    S.current = sc;
    const sbScroll = vp.querySelector('.sb-nav')?.scrollTop || 0;
    const kind = cfg.kind, st = S.state;
    if (kind === 'phone') {
      vp.innerHTML = S.overview ? overview(cfg) : phoneStage(cfg, sc);
    } else {
      let inner;
      if (st === 'Default' || st === 'Offline') { inner = sc.render(); if (st === 'Offline') inner = offlineBar() + inner; }
      else inner = stateNote(st) + (kind === 'sidebar' ? S.head(sc.label, sc.sub || '') : '') + `<div class="card">${stateBody(sc, st, kind)}</div>`;
      if (kind === 'sidebar') {
        vp.innerHTML = `<div class="shell ${cfg.theme || ''}">${sidebar(cfg, sc)}<div class="main">${topbar(cfg, sc)}<main class="content" id="view"><div class="inner">${inner}</div></main></div></div>`;
        const n = vp.querySelector('.sb-nav'); if (n) { n.scrollTop = sbScroll; const on = n.querySelector('.on'); if (on && (on.offsetTop < n.scrollTop || on.offsetTop > n.scrollTop + n.clientHeight - 40)) n.scrollTop = on.offsetTop - 120; }
      } else if (kind === 'site') {
        vp.innerHTML = `<div class="${cfg.theme || ''}" style="min-height:100%">${cfg.frame ? cfg.frame(sc, st === 'Default' || st === 'Offline' ? inner : `<div class="site-in" style="padding-top:40px;padding-bottom:40px">${inner}</div>`) : inner}</div>`;
        vp.scrollTop = 0;
      } else {
        vp.innerHTML = `<div class="${cfg.theme || ''}" style="height:100%;min-height:600px">${st === 'Default' || st === 'Offline' ? inner : `<div style="padding:40px">${inner}</div>`}</div>`;
      }
    }
    sc.after && (S.state === 'Default' || S.state === 'Offline') && sc.after(vp);
    document.title = `${sc.label} · ${cfg.title}`;
    const dn = document.getElementById('dname');
    if (dn) dn.innerHTML = `<small>${S.pad(sc.i + 1)}/${S.pad(cfg.screens.length)}</small>${sc.label}`;
    document.querySelectorAll('[data-state]').forEach((b) => b.classList.toggle('on', b.dataset.state === S.state));
  }
  S.render = render;

  const phoneScr = (cfg, sc) => {
    const st = S.state;
    let html;
    if (st === 'Default') html = sc.render();
    else if (st === 'Offline') { html = sc.render().replace('<div class="ps-b"', `<div style="margin:0 16px 8px" class="offline-bar sm">${ic('wifiOff', 16)}<span class="f1">Offline · showing saved data</span></div><div class="ps-b"`); }
    else html = S.m.screen(`<div style="padding-top:40px">${stateBody(sc, st, 'phone')}</div>`, { head: S.m.head(sc.label, { back: cfg.screens[Math.max(0, sc.i - 1)].id }) });
    if (cfg.wrapScr) html = cfg.wrapScr(html);
    return `<div class="phone"><div class="isl"></div><div class="scr ${cfg.theme || ''}">${html}</div></div>`;
  };
  const phoneStage = (cfg, sc) => {
    let list = '', g = null;
    cfg.screens.forEach((s) => { if (s.group && s.group !== g) { g = s.group; list += `<div class="sb-group" style="padding-left:10px">${g}</div>`; } list += `<a class="${s.id === sc.id ? 'on' : ''}" data-go="${s.id}"><span class="n">${S.pad(s.i + 1)}</span>${s.label}</a>`; });
    const info = `<div class="card"><div class="card-b"><div class="xs m upper sb6">Screen ${S.pad(sc.i + 1)} of ${cfg.screens.length}</div><h3 class="mt4" style="font-size:18px">${sc.label}</h3><p class="sm m2 mt8">${sc.note || 'Tap highlighted controls inside the device to move between connected screens.'}</p><div class="dvd"></div><div class="xs m upper sb6 mb8">Preview state</div><div class="col g6">${STATES.map((x) => `<button class="btn sm ${S.state === x ? 'soft' : 'ghost'}" style="justify-content:flex-start" data-state="${x}">${ic({ Default: 'eye', Loading: 'refresh', Empty: 'box', Error: 'alert', Offline: 'wifiOff', Denied: 'lock' }[x], 15)}${x}</button>`).join('')}</div><div class="dvd"></div><div class="xs m upper sb6 mb8">Specs</div>${S.kv([['Frame', '390 × 844 (iOS) · 360 × 800 (Android)'], ['Touch targets', '≥ 44 × 44 pt'], ['Type', 'Inter 13–28 / 1.5'], ['Platform', 'React Native']])}</div></div>`;
    return `<div class="stage"><div class="side"><div class="card"><div class="card-b" style="padding:12px"><div class="flex g10 mb8">${cfg.logo || '<span class="logo">S</span>'}<div><div class="b">${cfg.brand}</div><div class="xs m">${cfg.brandSub || ''}</div></div></div><div class="side-list">${list}</div></div></div></div>${phoneScr(cfg, sc)}<div class="side info">${info}</div></div>`;
  };
  const overview = (cfg) => `<div class="stage ovw" style="flex-direction:column;align-items:center"><div class="mid mb24"><h2 class="xl">${cfg.brand} — all ${cfg.screens.length} screens</h2><p class="m mt4">Click any screen to open it full size.</p></div><div class="ov-grid">${cfg.screens.map((s) => `<div class="mini-w" data-ov="${s.id}"><div class="mini">${phoneScr(cfg, s)}</div><div class="mini-l">${S.pad(s.i + 1)} · ${s.label}</div></div>`).join('')}</div></div>`;

  /* ---------------- Design toolbar ---------------- */
  function buildToolbar(cfg) {
    const t = document.createElement('div');
    t.className = 'dtb'; t.id = 'dtb';
    const vps = cfg.kind === 'phone' ? '' : `<span class="sep"></span><div class="seg">${['desktop', 'tablet', 'mobile'].map((v, i) => `<button class="${i ? '' : 'on'}" data-vp="${v}" title="${v}">${ic(['monitor', 'tablet', 'phone'][i], 15)}</button>`).join('')}</div>`;
    const themeSel = cfg.themed && S.THEMES ? `<span class="sep"></span><label class="db" style="padding-right:4px">${ic('palette', 16)}<select class="dsel" data-theme-sel aria-label="Restaurant theme">${S.THEMES.map((x, i) => `<option value="${x.id}" ${x.id === S.TH.id ? 'selected' : ''}>${i + 1}. ${x.name}</option>`).join('')}</select></label>` : '';
    t.innerHTML = `<a class="db" href="index.html" title="All panels">${ic('grid', 16)}<span class="hide-s">Hub</span></a>${themeSel}<button class="db" data-screens>${ic('list', 16)}Screens</button><span class="sep"></span><button class="db" data-prev aria-label="Previous screen">${ic('chevL', 16)}</button><span class="dname" id="dname"></span><button class="db" data-next aria-label="Next screen">${ic('chevR', 16)}</button><span class="sep"></span><div class="seg">${STATES.map((s) => `<button data-state="${s}" class="${s === 'Default' ? 'on' : ''}">${s}</button>`).join('')}</div>${vps}${cfg.kind === 'phone' ? `<span class="sep"></span><button class="db" data-overview>${ic('grid', 16)}All screens</button>` : ''}<button class="db" data-hidetb title="Hide toolbar (press D)">${ic('x', 15)}</button>`;
    document.body.appendChild(t);
    const sh = document.createElement('button'); sh.className = 'dtb-show hide'; sh.innerHTML = ic('sliders', 16) + 'Design tools'; sh.dataset.showtb = '1'; document.body.appendChild(sh);
  }
  const screensDrawer = () => {
    const cfg = S.cfg, sc = cur(); let g = null, h = '';
    cfg.screens.forEach((s) => { if (s.group && s.group !== g) { g = s.group; h += `<div class="sb-group">${g}</div>`; } h += `<div class="sdr-i ${s.id === sc.id ? 'on' : ''}" data-go="${s.id}" data-close><span class="n">${S.pad(s.i + 1)}</span>${ic(s.icon || 'dot', 16)}<span class="f1">${s.label}</span></div>`; });
    S.drawer(`${cfg.title} · ${cfg.screens.length} screens`, `${S.inpi('search', 'Filter screens…', '', 'sdr-q')}<div class="mt12 sdr-list">${h}</div>`, '', true);
  };

  /* ---------------- Event delegation ---------------- */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const t = e.target;
      const ov = t.closest('[data-ov]'); if (ov) { S.overview = false; document.querySelector('[data-overview]')?.classList.remove('on'); S.go(ov.dataset.ov); return; }
      const st = t.closest('[data-state]'); if (st) { S.state = st.dataset.state; render(); return; }
      const v = t.closest('[data-vp]'); if (v) { document.body.dataset.viewport = v.dataset.vp; v.parentElement.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b === v)); return; }
      if (t.closest('[data-screens]')) { screensDrawer(); return; }
      if (t.closest('[data-prev]') || t.closest('[data-next]')) { const s = S.cfg.screens, i = cur().i, n = t.closest('[data-next]') ? (i + 1) % s.length : (i - 1 + s.length) % s.length; S.go(s[n].id); return; }
      if (t.closest('[data-overview]')) { S.overview = !S.overview; t.closest('[data-overview]').classList.toggle('on', S.overview); render(); return; }
      if (t.closest('[data-hidetb]')) { toggleTb(false); return; }
      if (t.closest('[data-showtb]')) { toggleTb(true); return; }
      const sb = t.closest('[data-sb]'); if (sb) { document.querySelector('.shell')?.classList.toggle('sb-open'); return; }
      const qb = t.closest('.qty button'); if (qb) { const sp = qb.parentElement.querySelector('span'); sp.textContent = Math.max(0, +sp.textContent + +qb.dataset.d); return; }
      const pop = t.closest('.pop>[data-pop]'); if (pop) { const p = pop.parentElement; document.querySelectorAll('.pop.open').forEach((x) => x !== p && x.classList.remove('open')); p.classList.toggle('open'); return; }
      if (!t.closest('.menu-pop')) document.querySelectorAll('.pop.open').forEach((x) => x.classList.remove('open'));
      const segb = t.closest('.seg>button, .tabs>button'); if (segb && !segb.dataset.state && !segb.dataset.vp) { segb.parentElement.querySelectorAll(':scope>button').forEach((b) => b.classList.toggle('on', b === segb)); }
      const chip = t.closest('.chips>.chip'); if (chip) { if (chip.parentElement.hasAttribute('data-multi')) chip.classList.toggle('on'); else chip.parentElement.querySelectorAll('.chip').forEach((b) => b.classList.toggle('on', b === chip)); }
      const opt = t.closest('.opts>.opt'); if (opt) { if (opt.parentElement.hasAttribute('data-multi')) opt.classList.toggle('on'); else opt.parentElement.querySelectorAll(':scope>.opt').forEach((b) => b.classList.toggle('on', b === opt)); }
      const sw = t.closest('.swatch'); if (sw) { sw.parentElement.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('on', b === sw)); }
      const fav = t.closest('.fav'); if (fav) { fav.classList.toggle('on'); fav.innerHTML = ic(fav.classList.contains('on') ? 'heartf' : 'heart', 17); e.stopPropagation(); return; }
      const tk = t.closest('[data-toggle]'); if (tk) { tk.classList.toggle(tk.dataset.toggle); }
      const toast = t.closest('[data-toast]'); if (toast) S.toast(toast.dataset.toast, toast.dataset.icon || 'checkc');
      const dr = t.closest('[data-drawer]'); if (dr && S.cfg.drawers?.[dr.dataset.drawer]) { const o = S.cfg.drawers[dr.dataset.drawer](dr); S.drawer(o.title, o.body, o.foot); return; }
      const md = t.closest('[data-modal]'); if (md && S.cfg.modals?.[md.dataset.modal]) { const o = S.cfg.modals[md.dataset.modal](md); S.modal(o.title, o.body, o.foot); return; }
      const go = t.closest('[data-go]');
      if (go) {
        const inter = t.closest('input,select,textarea,label,.qty,.fav');
        if (!inter || !go.contains(inter) || inter === go) { if (go.hasAttribute('data-close') || go.closest('#ovl')) S.close(); S.state = 'Default'; document.querySelector('.shell')?.classList.remove('sb-open'); S.go(go.dataset.go); return; }
      }
      if (t.closest('[data-close]')) S.close();
    });
    document.addEventListener('change', (e) => {
      const t = e.target;
      if (t.matches('[data-theme-sel]')) { S.setTheme(t.value); render(); return; }
      if (t.matches('[data-check-all]')) { const tb = t.closest('.tblx'); tb.querySelectorAll('[data-row]').forEach((c) => (c.checked = t.checked)); upd(tb); }
      if (t.matches('[data-row]')) upd(t.closest('.tblx'));
    });
    document.addEventListener('input', (e) => {
      const t = e.target;
      if (t.closest('.sb-q')) { const q = t.value.toLowerCase(); document.querySelectorAll('.sb-item').forEach((a) => a.classList.toggle('hide', !a.textContent.toLowerCase().includes(q))); document.querySelectorAll('.sb-group').forEach((g) => g.classList.toggle('hide', !!q)); }
      if (t.closest('.sdr-q')) { const q = t.value.toLowerCase(); document.querySelectorAll('.sdr-i').forEach((a) => a.classList.toggle('hide', !a.textContent.toLowerCase().includes(q))); }
      if (t.matches('[data-pin]')) { /* pin pads */ }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') S.close();
      if (e.target.closest('input,textarea,select')) return;
      if (e.key === ']') document.querySelector('[data-next]')?.click();
      if (e.key === '[') document.querySelector('[data-prev]')?.click();
      if (e.key.toLowerCase() === 'd' && !e.ctrlKey && !e.metaKey) toggleTb(document.getElementById('dtb').classList.contains('hide'));
    });
    const upd = (tb) => { const n = tb.querySelectorAll('[data-row]:checked').length; tb.querySelector('[data-count]').textContent = n; tb.querySelector('.bulk').classList.toggle('show', n > 0); };
  }
  const toggleTb = (show) => { document.getElementById('dtb').classList.toggle('hide', !show); document.querySelector('.dtb-show').classList.toggle('hide', show); };
})();
