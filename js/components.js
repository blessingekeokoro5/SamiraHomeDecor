/* Customer-facing office titles must not expose the BDO supplier label. */
(function(){
 if(typeof PRODUCTS==='undefined'||!Array.isArray(PRODUCTS))return;
 for(const p of PRODUCTS){
  if(!p||!(p.bdoImport||/^bdo/i.test(String(p.id||''))))continue;
  if(typeof p.name==='string')p.name=p.name.replace(/\b(?:BDO|Buy\s*Direct\s*Online)\b\s*[-–—:]?\s*/gi,'').replace(/\s{2,}/g,' ').trim();
  if(typeof p.title==='string')p.title=p.title.replace(/\b(?:BDO|Buy\s*Direct\s*Online)\b\s*[-–—:]?\s*/gi,'').replace(/\s{2,}/g,' ').trim();
 }
})();

/* Remove supplier-branded Koala bed listings from all storefront collections and recommendations. */
(function(){
  if(typeof PRODUCTS==='undefined'||!Array.isArray(PRODUCTS))return;
  const flagged=p=>{const name=String(p.name||p.title||''); const koala=/^(kl|koala)/i.test(String(p.id||''))||/koala/i.test(String(p.supplier||p.source||'')); return koala&&/(?:cream velvet king|mustard velvet queen|stone cream queen|stone cream king single|white fabric queen.*floating drawers|\bgertrude\b|\bjacques\b|\bmadrid\b|\bharlow\b|\bsummerton\b|\bpoppy\b|\briviera\b|\bantonella\b|\bestelle\b)/i.test(name);};
  for(let i=PRODUCTS.length-1;i>=0;i--)if(PRODUCTS[i]&&flagged(PRODUCTS[i]))PRODUCTS.splice(i,1);
})();
/* Do not display products with temporary placeholder-only imagery. */
(function(){
  if(typeof PRODUCTS==='undefined'||!Array.isArray(PRODUCTS))return;
  for(let i=PRODUCTS.length-1;i>=0;i--){
    const p=PRODUCTS[i];
    if(p&&['freedom13172273','kl131951'].includes(p.id))PRODUCTS.splice(i,1);
  }
})();

/* ============================================================
   SAMIRA HOME DECOR, Shared components (header, mega-menu, footer)
   Injected into every page for a single source of truth.
   ============================================================ */

/* ---- Canonical URL (points every page at the www host; keeps only meaningful params) ---- */
(function () {
  if (document.querySelector('link[rel="canonical"]')) return;
  const keep = ["id", "doc", "post", "cat"];
  const sp = new URLSearchParams(location.search);
  const out = new URLSearchParams();
  keep.forEach((k) => { if (sp.get(k)) out.set(k, sp.get(k)); });
  const qs = out.toString();
  const link = document.createElement("link");
  link.rel = "canonical";
  link.href = "https://samirahomedecor.com.au" + location.pathname + (qs ? "?" + qs : "");
  document.head.appendChild(link);
})();

/* ---- PWA: manifest + iOS home-screen meta (injected site-wide) ---- */
(function () {
  function ensureMeta(attr, key, content) {
    if (document.querySelector("meta[" + attr + '="' + key + '"]')) return;
    var el = document.createElement("meta");
    el.setAttribute(attr, key); el.setAttribute("content", content);
    document.head.appendChild(el);
  }
  if (!document.querySelector('link[rel="manifest"]')) {
    var link = document.createElement("link");
    link.rel = "manifest"; link.href = "/manifest.json";
    document.head.appendChild(link);
  }
  ensureMeta("name", "theme-color", "#B67280");
  ensureMeta("name", "mobile-web-app-capable", "yes");
  ensureMeta("name", "apple-mobile-web-app-capable", "yes");
  ensureMeta("name", "apple-mobile-web-app-status-bar-style", "default");
  ensureMeta("name", "apple-mobile-web-app-title", "Samira Home Decor");
})();

/* ---- OneSignal Web Push (promo notifications) ---- */
(function () {
  var s = document.createElement("script");
  s.src = "https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js";
  s.defer = true;
  document.head.appendChild(s);
  window.OneSignalDeferred = window.OneSignalDeferred || [];
  window.OneSignalDeferred.push(async function (OneSignal) {
    try { await OneSignal.init({ appId: "ecd08b6a-ec83-4816-a6a8-e5ced92225e5" }); } catch (e) {}
  });
})();

/* ---- Google Analytics 4 (loads on every page via this shared script) ---- */
(function () {
  var GA_ID = "G-JX43NY5BPC";
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
})();

/* ---- Icon set (inline SVG) ---- */
const IC = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.9 5.6L19.5 9l-4.5 3.3L16.7 18 12 14.7 7.3 18l1.7-5.7L4.5 9l5.6-1.4z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  caret: '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2 0-3.5 1.5-3.5 3.5V11H8v3h2.5v7h3v-7H16l.5-3h-3V9.8c0-.5.3-.8.8-.8z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.1-.1-.2-1-1.4-1-2.6 0-1.3.7-1.9.9-2.1.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.2z"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 8 12 3 3 8l9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:16px;height:16px"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>',
  camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.2"/></svg>'
};

/* Australian flag as inline SVG, renders everywhere (Windows can't draw the 🇦🇺 emoji). */
const AU_FLAG_SVG = '<svg class="au-flag" viewBox="0 0 60 40" width="19" height="13" aria-hidden="true" focusable="false" style="border-radius:2px;vertical-align:middle;flex:0 0 auto"><rect width="60" height="40" fill="#012169"/><clipPath id="auJack"><rect width="30" height="20"/></clipPath><g clip-path="url(#auJack)"><path d="M0,0 30,20 M30,0 0,20" stroke="#fff" stroke-width="4"/><path d="M0,0 30,20 M30,0 0,20" stroke="#E4002B" stroke-width="2"/><rect x="13" width="4" height="20" fill="#fff"/><rect y="8" width="30" height="4" fill="#fff"/><rect x="13.75" width="2.5" height="20" fill="#E4002B"/><rect y="8.75" width="30" height="2.5" fill="#E4002B"/></g><circle cx="15" cy="30" r="2.6" fill="#fff"/><circle cx="46" cy="9" r="1.7" fill="#fff"/><circle cx="53" cy="19" r="1.7" fill="#fff"/><circle cx="46" cy="30" r="1.7" fill="#fff"/><circle cx="39" cy="19" r="1.7" fill="#fff"/><circle cx="46" cy="19.5" r="1" fill="#fff"/></svg>';

/* Australia map silhouette (trust badge) */
const AU_MAP_SVG = '<svg viewBox="0 0 100 88" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 30c-2-8 4-14 12-15 6-1 9-6 15-6l5 5c6-1 11 1 16 0 6-1 10-6 14-4 3 4 0 9 4 12 5 2 12 2 14 8 1 5-5 8-4 13 1 6 7 9 4 15-4 6-12 4-17 8-4 3-5 9-11 9-5 0-7-5-12-4-6 1-9 7-15 5-6-2-6-9-11-12-6-4-14-4-15-11-1-6 4-10 2-16-1-3-1-5-1-7z"/><circle cx="62" cy="83" r="3.4"/></svg>';

/* UK (Union Jack) flag for the English language label, inline SVG (Windows can't draw 🇬🇧). */
const UK_FLAG_SVG = '<svg class="uk-flag" viewBox="0 0 60 40" width="19" height="13" aria-hidden="true" focusable="false" style="border-radius:2px;vertical-align:middle;flex:0 0 auto"><rect width="60" height="40" fill="#012169"/><path d="M0,0 60,40 M60,0 0,40" stroke="#fff" stroke-width="8"/><path d="M0,0 60,40 M60,0 0,40" stroke="#C8102E" stroke-width="4"/><rect x="25" width="10" height="40" fill="#fff"/><rect y="15" width="60" height="10" fill="#fff"/><rect x="26.5" width="7" height="40" fill="#C8102E"/><rect y="16.5" width="60" height="7" fill="#C8102E"/></svg>';

/* TikTok icon (no IC entry) */
const TIKTOK_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M16.5 3c.3 2.1 1.6 3.5 3.6 3.8v2.5c-1.2.1-2.5-.2-3.6-.9v5.9c0 3.4-2.8 5.9-6 5.4-2.6-.4-4.4-2.7-4.2-5.3.2-2.6 2.5-4.5 5.1-4.3v2.6c-.5-.1-1-.1-1.4.1-1 .3-1.6 1.4-1.3 2.4.3 1 1.3 1.6 2.3 1.4 1-.2 1.6-1.1 1.6-2.1V3h2.3z"/></svg>';
const YOUTUBE_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M23 12s0-3.2-.4-4.7c-.2-.9-.9-1.5-1.7-1.7C19.4 5.2 12 5.2 12 5.2s-7.4 0-8.9.4c-.8.2-1.5.8-1.7 1.7C1 8.8 1 12 1 12s0 3.2.4 4.7c.2.9.9 1.5 1.7 1.7 1.5.4 8.9.4 8.9.4s7.4 0 8.9-.4c.8-.2 1.5-.8 1.7-1.7.4-1.5.4-4.7.4-4.7zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/></svg>';


/* Mobile menu: accordion toggle + search */
function mNavToggle(btn) { const li = btn.closest(".m-acc"); if (li) li.classList.toggle("open"); }
function mNavSearch(e) {
  e.preventDefault();
  const v = (document.getElementById("mNavSearchInput").value || "").trim();
  if (v) location.href = "shop.html?q=" + encodeURIComponent(v);
  return false;
}

/* ---- Nav links (main utility row) ---- */
const NAV_LINKS = [
  { label: "Home", href: "index.html" },
  { label: "Shop", href: "shop.html" },
  { label: "Gifting", href: "hampers.html" },
  { label: "Styling & Design", href: "staging.html" },
  { label: "About", href: "about.html" },
  { label: "Contact", href: "contact.html" }
];

// Category photos used in the mega-menu dropdown promo panels
const CAT_IMG = {
  living:    "assets/nav/living.png",
  home:      "assets/nav/home-decor.png",
  bedroom:   "assets/nav/bedroom.png",
  bathroom:  "assets/nav/bathroom.png",
  office:    "assets/nav/office.png",
  outdoor:   "assets/nav/outdoor.png",
  kitchen:   "assets/nav/kitchenware.png",
  hampers:   "assets/cat-gifting.png",
  lifestyle: "assets/cat-lifestyle.png",
  sale:      "assets/hero.jpg"
};

const SAMIRA_DEPARTMENTS = [
  [
    "offers",
    "Offers",
    "collections.html?dept=offers"
  ],
  [
    "sale",
    "Sale",
    "sale.html"
  ],
  [
    "cooking",
    "Cooking",
    "collections.html?dept=cooking"
  ],
  [
    "appliances",
    "Appliances",
    "collections.html?dept=appliances"
  ],
  [
    "knives",
    "Knives",
    "collections.html?dept=knives"
  ],
  [
    "bedroom-bathroom",
    "Bedroom & Bathroom",
    "collections.html?dept=bedroom-bathroom"
  ],
  [
    "kitchenware",
    "Kitchenware",
    "kitchenware.html"
  ],
  [
    "bakeware",
    "Bakeware",
    "collections.html?dept=bakeware"
  ],
  [
    "dining",
    "Dining",
    "collections.html?dept=dining"
  ],
  [
    "living",
    "Living",
    "collections.html?dept=living"
  ],
  [
    "pets",
    "Pets",
    "collections.html?dept=pets"
  ],
  [
    "brands",
    "Brands",
    "collections.html?dept=brands"
  ],
  [
    "gifting",
    "Gifting",
    "collections.html?dept=gifting"
  ]
];

function buildHeader() {
  const page = document.body.dataset.page || "";

  // Each category tab / dropdown routes to its own collection page
  const CAT_PAGES = {
    living: "living-room.html",
    dining: "dining.html",
    home: "home-decor.html",
    bedroom: "bedroom.html",
    bathroom: "bathroom.html",
    office: "office.html",
    outdoor: "outdoor.html",
    kitchen: "kitchenware.html",
    hampers: "gifts-packaging.html",
    lifestyle: "lifestyle.html",
    sale: "sale.html"
  };
  const catDest = (cat) => CAT_PAGES[cat.key] || ("shop.html?cat=" + encodeURIComponent(cat.label));
  // Category pages that support ?sub= sub-category filtering
  const SUB_PAGES = new Set(["dining.html"]);
  const SUB_ENABLED = new Set(["living", "dining", "home", "bedroom", "bathroom", "office", "outdoor", "kitchen", "lifestyle"]);
  // A few menu entries are their own page rather than a filter on a category page
  const LINK_PAGES = {
    "corporate gifting": "corporate-gifting.html",
    "create my own hamper": "hamper-maker.html",
    "shop all hampers": "hampers.html",
    "by occasion": "hampers.html#gift-catalogue",
    "gift cards": "gift-cards.html",
    "request a bulk quote": "packaging.html#bulk",
    "on sale": "sale.html",
    "shop all dining": "dining.html",
    "ready to ship": "shop.html?avail=ready",
    "made to order": "shop.html?avail=made"
  };
  const linkHref = (cat, col, l) => {
    const direct = LINK_PAGES[String(l).toLowerCase()];
    if (direct) return direct;
    const dest = col.page || catDest(cat);
    if (/^shop all/i.test(l)) return dest;
    // A column can point at its own page and still filter it.
    if (col.page) return SUB_PAGES.has(col.page)
      ? dest + (dest.indexOf("?") > -1 ? "&" : "?") + "sub=" + encodeURIComponent(l)
      : dest;
    if (!SUB_ENABLED.has(cat.key)) return dest;
    return dest + (dest.indexOf("?") > -1 ? "&" : "?") + "sub=" + encodeURIComponent(l);
  };

  const categories = MEGA_MENU.filter(category => category.key !== "lifestyle").map(category => {
    if (category.key !== "hampers") return category;
    return {
      ...category,
      label: "Gifts, Packaging &amp; Lifestyle",
      columns: [...category.columns, {
        title: "Lifestyle",
        page: "hampers.html?collection=lifestyle#gift-catalogue",
        links: ["Browse Lifestyle Gifts"]
      }]
    };
  });

  // Mega menu markup
  const megaMarkup = categories.map(cat => {
    const cols = cat.columns.map(col => {
      return `
      <div class="mega-col">
        <h5>${col.title}</h5>
        <ul>${col.links.map(l => {
          const isSale = /sale/i.test(l);
          return `<li class="${isSale ? 'sale' : ''}"><a href="${linkHref(cat, col, l)}">${l}</a></li>`;
        }).join("")}</ul>
      </div>`;
    }).join("");
    return `
      <div class="mega" data-mega="${cat.key}">
        <div class="container mega-inner">
          <div>
            <h4>${cat.label}</h4>
            <div class="mega-cols">${cols}</div>
          </div>
          <div class="mega-promo">
            <div class="ph" data-label="Samira Home Decor">${CAT_IMG[cat.key] ? `<img class="ph-img" src="${CAT_IMG[cat.key]}" alt="${cat.label}" loading="lazy" onerror="this.remove()">` : ""}</div>
            <div class="mega-promo-actions">
              <a href="rewards.html">Rewards</a><a href="refer-a-friend.html">Referrals</a>
            </div>
          </div>
        </div>
      </div>`;
  }).join("");

  // Services mega panel, same look as the category mega-menus
  const servicesMega = `
      <div class="mega" data-mega="services">
        <div class="container mega-inner">
          <div>
            <h4>Design House</h4>
            <div class="mega-cols">
              <div class="mega-col">
                <h5>Design House, digital products &amp; cleaning</h5>
                <ul>
                  <li><a href="staging.html#services">All design services</a></li>
                  <li><a href="digital-products.html">Digital Products</a></li>
                  <li><a href="cleaning-services.html">Cleaning Services</a></li>
                </ul>
              </div>
              <div class="mega-col">
                <h5>Explore</h5>
                <ul>
                  <li><a href="portfolio.html">Our portfolio</a></li>
                  <li><a href="staging.html#book">Consultation update</a></li>
                  <li><a href="stylist.html">Samira Stylera</a></li>
                  <li><a href="careers.html">Careers</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div class="mega-promo">
            <div class="ph" data-label="Samira Home Decor services"><img class="ph-img" src="assets/services/interior-design-feature.jpg" alt="Samira Home Decor styling services" loading="lazy" onerror="this.remove()"></div>
            <div class="mega-promo-actions">
              <a href="#" onclick="if(typeof openEnquire==='function'){openEnquire();return false;}">Request a quote</a>
              <a href="portfolio.html">Portfolio</a>
            </div>
          </div>
        </div>
      </div>`;

  const catTabs = categories.map(cat => {
    const href = catDest(cat);
    return `<li data-cat="${cat.key}"><a href="${href}">${cat.label} ${IC.caret}</a></li>`;
  }).join("");

  // Mobile navigation is a full-screen catalogue, grouped like a retail app.
  const mobileRows = rows => rows.map(row => `<a class="m-menu-row" href="${row.href}"><span class="m-menu-icon" aria-hidden="true">${row.icon}</span><span>${row.label}</span><span class="m-menu-go" aria-hidden="true">›</span></a>`).join("");
  const roomRows = [
    { label: "Living Room", href: "living-room.html", icon: "🛋" },
    { label: "Dining Room", href: "dining.html", icon: "🍽" },
    { label: "Bedroom", href: "bedroom.html", icon: "🛏" },
    { label: "Bathroom", href: "bathroom.html", icon: "🛁" },
    { label: "Home Office", href: "office.html", icon: "🪑" },
    { label: "Outdoor", href: "outdoor.html", icon: "🌿" }
  ];
  const categoryRows = [
    { label: "Ready-to-Ship Furniture", href: "ready-to-ship-dining-kitchen.html", icon: "✓" },
    { label: "Sofas & Seating", href: "living-room.html?sub=Sofas", icon: "▱" },
    { label: "Tables", href: "dining.html?sub=Tables", icon: "▰" },
    { label: "Chairs & Stools", href: "dining.html?sub=Chairs%20%26%20Stools", icon: "♧" },
    { label: "Lighting", href: "home-decor.html?sub=Lighting", icon: "☼" },
    { label: "Mirrors & Wall Art", href: "home-decor.html?sub=Mirrors", icon: "◇" },
    { label: "Rugs, Cushions & Throws", href: "home-decor.html?sub=Rugs", icon: "▧" },
    { label: "Kitchen & Dining", href: "kitchenware.html", icon: "⌂" },
    { label: "Gifts, Packaging & Lifestyle", href: "gifts-packaging.html", icon: "🎁" },
    { label: "All Home Décor", href: "home-decor.html", icon: "✦" }
  ];
  const inspirationRows = [
    { label: "New Arrivals", href: "shop.html", icon: "NEW" },
    { label: "Ready to Ship", href: "ready-to-ship-dining-kitchen.html", icon: "✓" },
    { label: "Our Collections", href: "index.html#ranges", icon: "▦" },
    { label: "Sale & Promotions", href: "promotions.html", icon: "%" },
    { label: "Styling Inspiration", href: "inspire.html", icon: "✧" }
  ];
  const helpRows = [
    { label: "Contact Us", href: "contact.html", icon: "☎" },
    { label: "Help & FAQs", href: "support.html", icon: "?" },
    { label: "Track Delivery", href: "track.html", icon: "▣" },
    { label: "Wishlist", href: "wishlist.html", icon: "♡" },
    { label: "My Account / Sign In", href: "account.html", icon: "♙" }
  ];

  const navMain = `
    <div class="m-drawer-head">
      <button class="m-drawer-close" type="button" aria-label="Close menu">×</button>
      <a href="index.html" class="m-drawer-brand" aria-label="Samira Home Decor home"><img src="/assets/samira-logo-tagline.svg?v=3" alt="Samira Home Decor"></a>
      <button class="m-drawer-region" type="button" aria-label="Choose region and currency" onclick="document.querySelector('.m-drawer-close')?.click();openCountryModal()">${AU_FLAG_SVG}</button>
    </div>
    <div class="m-menu-scroll">
      <a class="m-menu-promo" href="ready-to-ship-dining-kitchen.html"><span class="m-menu-promo-kicker">JUST LANDED</span><strong>Ready-to-ship dining &amp; kitchen</strong><span>Shop 303 new pieces →</span></a>
      <section class="m-menu-section" aria-labelledby="mRooms"><h2 id="mRooms">Shop by room</h2><div class="m-menu-list">${mobileRows(roomRows)}</div></section>
      <section class="m-menu-section" aria-labelledby="mCats"><h2 id="mCats">Shop by category</h2><div class="m-menu-list">${mobileRows(categoryRows)}</div></section>
      <section class="m-menu-section" aria-labelledby="mServices"><h2 id="mServices">Design House</h2><div class="m-menu-list">${mobileRows([
      { label: "Design House", href: "staging.html", icon: "⌂" },
        { label: "Digital Products", href: "digital-products.html", icon: "▤" },
        { label: "Cleaning Services", href: "cleaning-services.html", icon: "🧼" }
      ])}</div></section>
      <section class="m-menu-section" aria-labelledby="mInspire"><h2 id="mInspire">Deals &amp; inspiration</h2><div class="m-menu-list">${mobileRows(inspirationRows)}</div></section>
      <section class="m-menu-section" aria-labelledby="mHelp"><h2 id="mHelp">Help &amp; account</h2><div class="m-menu-list">${mobileRows(helpRows)}</div></section>
      <div class="m-menu-region"><button type="button" onclick="document.querySelector('.m-drawer-close')?.click();openCountryModal()">${AU_FLAG_SVG}<span>${(typeof curLabel === "function" ? curLabel() : "AUD $")} · Australia</span><span aria-hidden="true">›</span></button></div>
    </div>`;

  return `
  ${page === "index.html" ? "" : `
  <link rel="stylesheet" href="/css/christmas-bows.css">
  <div class="shd-festive">
    <a href="/hampers?collection=Christmas#gift-catalogue">
      <span class="shd-festive-bow" aria-hidden="true"></span>
      <img class="shd-festive-santa" src="/assets/christmas-santa-portrait.webp" width="56" height="56" alt="Santa Claus">
      <span class="shd-festive-label">Shop this Christmas season <span aria-hidden="true">→</span></span>
      <span class="shd-festive-bow" aria-hidden="true"></span>
    </a>
  </div>
  `}
  <div class="top-utility">
    <div class="container top-utility-inner">
      <div class="tu-left"><a href="policy.html?doc=returns">✓ 30-Day Returns · Free shipping over $3,500</a></div>
      <div class="tu-right">
        <a href="staging.html#book">Consultation update</a>
        <a href="support.html">Customer Care</a>
        <a href="about.html">About Us</a>
        <a href="trade.html">Trade</a>
        <a href="track.html">Track Delivery</a>
        <button class="tu-region" type="button" aria-label="Choose your region, currency and language" onclick="openCountryModal()">${AU_FLAG_SVG}<span>${(typeof curLabel === "function" ? curLabel() : "AUD $")}</span><span class="tu-dot">·</span>${UK_FLAG_SVG}<span>English</span> ${IC.caret}</button>
      </div>
    </div>
  </div>

  <header class="site-header">
    <div class="container nav-utility">
      <button class="nav-toggle" id="navToggle" aria-label="Menu">${IC.menu}</button>
      <a class="brand" href="index.html" aria-label="Samira Home Decor home">
        <img class="brand-logo-full" src="/assets/samira-logo-tagline.svg?v=3" alt="Samira Home Decor — A home that feels freshly styled, every time you walk in." width="420" height="205" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
        <span class="brand-logo-error" hidden>Samira Home Decor</span>
      </a>
      <form class="header-search" id="headerSearch" role="search">
        <button type="button" class="hs-tag" onclick="location.href='inspire.html'">Get inspired</button>
        <button type="button" class="hs-tag" onclick="location.href='promotions.html'">🎁 Promotions</button>
        <input type="search" id="headerSearchInput" placeholder="What are you looking for?" aria-label="Search products" autocomplete="off">
        <button type="button" class="hs-icon" id="hsVoice" aria-label="Search by voice" title="Search by voice">${IC.mic}</button>
        <button type="button" class="hs-icon" id="hsCamera" aria-label="Search by photo" title="Search by photo">${IC.camera}</button>
        <input type="file" id="hsCameraInput" accept="image/*" capture="environment" hidden>
        <button type="submit" class="hs-btn" aria-label="Search">${IC.search}</button>
      </form>
      <div class="nav-utility-right">
        <button class="ask-muse" type="button" onclick="if(typeof openMuseChat==='function')openMuseChat();else location.href='stylist.html';" aria-label="Ask Samira Stylera"><span class="am-star">✦</span> Ask Samira Stylera</button>
        <button class="region-btn" id="regionBtn" aria-label="Choose region" title="Choose your region"><span id="regionFlag">🇦🇺</span></button>
        <a class="icon-btn wish-link" href="wishlist.html" aria-label="Wishlist">${IC.heart}</a>
        <div class="account-menu" id="accountMenu">
          <a class="account-trigger" href="account.html">
            <span class="acc-label">My account</span>${IC.user}
          </a>
          <div class="account-dropdown">
            <div class="ad-head">
              <span class="ad-avatar">${IC.user}</span>
              <div class="ad-hi"><strong>Hi there</strong><small>Sign in &amp; discover Samira Home Decor</small></div>
            </div>
            <div class="ad-auth">
              <a class="btn btn--primary btn--sm btn--block" href="account.html">Log in</a>
              <a class="btn btn--outline btn--sm btn--block" href="account.html">Register</a>
            </div>
            <a class="ad-item" href="track.html"><span class="ad-ic">📦</span><div><strong>My orders</strong><small>Track &amp; view your orders</small></div></a>
            <a class="ad-item" href="account.html"><span class="ad-ic">👤</span><div><strong>My account</strong><small>Details, addresses &amp; payments</small></div></a>
            <a class="ad-item" href="wishlist.html"><span class="ad-ic">♡</span><div><strong>My wishlist</strong><small>Your saved favourites</small></div></a>
            <a class="ad-item" href="account.html"><span class="ad-ic">🏷️</span><div><strong>Discount vouchers</strong><small>Your member coupons</small></div></a>
            <a class="ad-item" href="stylist.html"><span class="ad-ic">✦</span><div><strong>Samira Stylera</strong><small>Get styled &amp; shop the look</small></div></a>
            <a class="ad-item" href="contact.html"><span class="ad-ic">💬</span><div><strong>Help &amp; contact</strong><small>We're here to help</small></div></a>
          </div>
        </div>
        <a class="icon-btn" href="cart.html" aria-label="Cart" title="Cart">${IC.bag}<span class="cart-count" id="cartCount">0</span></a>
      </div>
    </div>
    <div class="nav-main" id="navMain" aria-hidden="true">${navMain}</div>
    <nav aria-label="Shop departments" style="border-block:1px solid var(--line);background:var(--cream)">
      <div class="container" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;padding-block:8px">
        ${SAMIRA_DEPARTMENTS.map(([key, label, url]) => `<a href="${url}" class="pill">${label.replaceAll("&", "&amp;")}</a>`).join("")}
      </div>
    </nav>
    <div class="nav-cats-row" id="navCatsRow">
      <div class="container">
        <ul class="nav-cats" id="navCats">
          <li><a href="index.html#ranges">Our Ranges</a></li>
          <li><a class="nav-ready" href="shop.html?avail=ready">✓ Ready to Ship</a></li>
          ${catTabs}
          <li data-cat="services"><a href="staging.html">Design House ${IC.caret}</a></li>
        </ul>
      </div>
      ${megaMarkup}${servicesMega}
    </div>
  </header>`;
}

function buildFooter() {
  const accountLinks = [
    { t: "My Details", h: "account.html" },
    { t: "My Orders", h: "track.html" },
    { t: "My Communications", h: "account.html" },
    { t: "Samira Stylera", h: "stylist.html" }
  ];
  const shopLinks = [
    { t: "Shop All", h: "shop.html" },
    { t: "Digital Products", h: "digital-products.html" },
    { t: "Ready to Ship", h: "shop.html?avail=ready" },
    { t: "On Sale", h: "sale.html" },
    { t: "Gift Cards", h: "gift-cards.html" },
    { t: "Gift Hamper Maker", h: "hamper-maker.html" }
  ];
  const helpLinks = [
    { t: "Track Delivery", h: "track.html" },
    { t: "Report a Problem", h: "contact.html" },
    { t: "Return an Item", h: "returns.html" },
    { t: "Frequent Questions", h: "policy.html?doc=faq" }
  ];
  const tradeLinks = [
    { t: "Become a Supplier", h: "become-a-supplier.html" },
    { t: "Supplier Sign In", h: "supplier-signin.html" },
    { t: "Trade & Commercial", h: "trade.html" }
  ];
  const aboutLinks = [
    { t: "About Samira Home Decor", h: "about.html" },
    { t: "Property Styling & Design", h: "staging.html" },
    { t: "Portfolio", h: "portfolio.html" },
    { t: "The Edit, Journal", h: "blog.html" },
    { t: "Careers", h: "careers.html" },
    { t: "Store locator", h: "store-locator.html" }
  ];
  const policyLinks = [
    { t: "Returns (Change of Mind)", h: "policy.html?doc=returns" },
    { t: "Free Shipping", h: "policy.html?doc=delivery" },
    { t: "Promotion Terms", h: "policy.html?doc=terms" },
    { t: "Warranties", h: "policy.html?doc=returns" },
    { t: "Website Terms", h: "policy.html?doc=terms" },
    { t: "Online Shopping Terms", h: "policy.html?doc=terms" },
    { t: "Privacy Policy", h: "policy.html?doc=privacy" }
  ];
  const col = (title, links) => `<div class="fcol"><h4>${title}</h4>${links.map(l => `<a href="${l.h}">${l.t}</a>`).join("")}</div>`;

  return `
  <footer class="site-footer">
    <link rel="stylesheet" href="/css/footer-christmas.css?v=3">
    <div class="news-bar">
      <div class="container news-bar-inner">
        <div class="news-copy">
          <span class="news-badge">✦ The Edit</span>
          <div><strong>Sign up &amp; get 10% off one item in your first order</strong><span>New arrivals, member offers &amp; styling inspiration, straight to your inbox.</span></div>
        </div>
        <form class="news-form2" data-newsletter>
          <input type="email" placeholder="Your email address" aria-label="Email" required>
          <button type="submit" class="btn btn--primary">Sign up</button>
        </form>
      </div>
    </div>

    <div class="container">
      <div class="footer-main">
        <div class="footer-help">
          <h3 class="fh-title">Questions?<br>We're here to help</h3>
          <p class="fh-avail">We're available <strong>Monday to Friday, 9am&ndash;5pm</strong><br><span>(All times ACST, Adelaide)</span></p>
          <a class="fh-help-btn" href="support.html"><span>Customer Care Centre</span><span class="fh-chev">&rsaquo;</span></a>
          <div class="fh-policies">${col("Our policies", policyLinks)}</div>
          <p class="fh-legal">By using our website, you agree to our <a href="policy.html?doc=terms">Terms</a> and, by providing us with your information, you are agreeing to our <a href="policy.html?doc=privacy">Privacy Policy</a>.</p>
        </div>

        <div class="footer-colstack">
          ${col("My Account", accountLinks)}
          ${col("Orders &amp; Returns", helpLinks)}
          ${col("Suppliers &amp; Trade", tradeLinks)}
        </div>

        <div class="footer-colstack">
          ${col("Shop", shopLinks)}
          ${col("About us", aboutLinks)}
        </div>

        <div class="footer-rail">
          <h4>Payment options</h4>
          <div class="pay-row">
            <span class="pay-badge pay-visa">VISA</span>
            <span class="pay-badge pay-mc"><span class="mc-c1"></span><span class="mc-c2"></span></span>
            <span class="pay-badge pay-afterpay">afterpay</span>
            <span class="pay-badge pay-zip">zip</span>
            <span class="pay-badge pay-klarna">Klarna.</span>
            <span class="pay-badge pay-amex">AMEX</span>
          </div>

          <h4 style="margin-top:24px">Follow us on</h4>
          <div class="socials">
            <a href="${SAMIRA.socials.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${IC.instagram}</a>
            <a href="${SAMIRA.socials.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${TIKTOK_SVG}</a>
            <a href="${SAMIRA.socials.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${YOUTUBE_SVG}</a>
          </div>

          <div class="fr-office">
            <strong>Office</strong>
            Samira Home Decor<br>Klemzig, SA 5087
          </div>
          <div class="fr-office">
            <strong>Mail</strong>
            PO Box 109, Klemzig,<br>SA 5087, Australia
          </div>

          <div class="fr-christmas-scene" aria-hidden="true">
            <img class="fr-christmas-photo"
              src="/assets/footer-christmas-photo-360.webp"
              srcset="/assets/footer-christmas-photo-360.webp 360w, /assets/footer-christmas-photo-720.webp 720w"
              sizes="auto, 360px" width="360" height="188" alt="" loading="lazy" decoding="async">
            <span class="fr-christmas-snow">
              <i style="--x:8%;--delay:-2s;--size:2px"></i>
              <i style="--x:16%;--delay:-6s;--size:3px"></i>
              <i style="--x:27%;--delay:-4s;--size:2px"></i>
              <i style="--x:35%;--delay:-1s;--size:2px"></i>
              <i style="--x:43%;--delay:-7s;--size:3px"></i>
              <i style="--x:54%;--delay:-5s;--size:2px"></i>
              <i style="--x:64%;--delay:-3s;--size:2px"></i>
              <i style="--x:72%;--delay:-8s;--size:3px"></i>
              <i style="--x:81%;--delay:-1s;--size:2px"></i>
              <i style="--x:91%;--delay:-6s;--size:2px"></i>
            </span>
          </div>

          <p class="fr-ref">Your customer reference #:<br><strong class="fr-brand" id="custRef">&mdash;</strong></p>
          <p class="fr-copy">&copy; ${SAMIRA.est} <strong class="fr-brand">Samira Home Decor</strong> &middot; Proudly Australian ${SAMIRA.flag}</p>
          <span class="fr-app">📱 <strong class="fr-brand">Samira Home Decor</strong> app &mdash; coming soon</span>
        </div>
      </div>

      <div class="footer-bottom">
        <span class="footer-bottom-links">
          <a href="policy.html?doc=delivery">Delivery &amp; Shipping</a> ·
          <a href="policy.html?doc=returns">Returns</a> ·
          <a href="policy.html?doc=privacy">Privacy</a> ·
          <a href="policy.html?doc=terms">Terms</a> ·
          <a href="index.html#why-us">Why shop with us</a>
        </span>

      </div>
    </div>
  </footer>`;
}

/* Customer reference — a stable per-shopper code (like Temple & Webster's).
   Generated once per browser, stored locally, shown in the footer so a shopper
   can quote it when they contact us. Format: NN-NN-NN-NN-NN-N. */
// Returns the shopper's stable reference, generating & storing it on first use.
function getCustomerRef() {
  let ref = "";
  try { ref = localStorage.getItem("shd_cust_ref") || ""; } catch (e) {}
  if (!/^\d{2}(-\d{2}){4}-\d$/.test(ref)) {
    const d = [];
    for (let i = 0; i < 11; i++) d.push(Math.floor(Math.random() * 10));
    ref = `${d[0]}${d[1]}-${d[2]}${d[3]}-${d[4]}${d[5]}-${d[6]}${d[7]}-${d[8]}${d[9]}-${d[10]}`;
    try { localStorage.setItem("shd_cust_ref", ref); } catch (e) {}
  }
  return ref;
}
/* Referral links: remember who sent this shopper (?ref=CODE) for 60 days, so
   their first order or booking can be credited to the friend who shared it. */
const REF_KEY = "dm_ref", REF_DAYS = 60;
function captureReferral() {
  try {
    const code = (new URLSearchParams(location.search).get("ref") || "").toUpperCase();
    if (!/^[A-Z0-9]{8}$/.test(code)) return;
    const prev = JSON.parse(localStorage.getItem(REF_KEY) || "null");
    localStorage.setItem(REF_KEY, JSON.stringify({ code, ts: Date.now() }));
    // Count each browser once, so the referrer can see their link was opened
    if (!prev || prev.code !== code) fetch("/.netlify/functions/referral-status", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, click: true }) }).catch(() => {});
  } catch (e) {}
}
function getReferralCode() {
  try {
    const r = JSON.parse(localStorage.getItem(REF_KEY) || "null");
    return (r && Date.now() - r.ts < REF_DAYS * 864e5) ? r.code : "";
  } catch (e) { return ""; }
}
captureReferral();
/* A referrer's own progress: who opened their link and who shopped. */
async function renderReferralProgress(el, email, name) {
  if (!el || !email) return;
  try {
    const post = (fn, body) => fetch("/.netlify/functions/" + fn, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(r => r.json());
    const { code } = await post("referral-link", { email, name: name || "" });
    if (!code) return;
    const p = await post("referral-status", { code });
    const LABEL = {
      to_reward: "Shopped with us. Your 30% reward is on its way",
      check: "Enquired or booked. We'll confirm once it goes ahead",
      rewarded: "Reward sent ✓",
      own_link: "Your own link, so no reward",
      repeat: "Already counted once"
    };
    const safe = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const friends = p.friends || [];
    const opened = p.clicks || 0;
    el.innerHTML = `<div class="ref-prog">
      <h4>Your referrals</h4>
      <p>${opened ? `Your link has been opened by <strong>${opened}</strong> ${opened === 1 ? "person" : "people"}.` : "Nobody has opened your link yet. Share it with a friend to get started."}</p>
      ${friends.length ? `<ul>${friends.map(f => `<li><strong>${safe(f.name)}</strong><span>${LABEL[f.status] || ""}</span></li>`).join("")}</ul>` : ""}
    </div>`;
  } catch (e) { /* progress is a nice-to-have: leave the space empty */ }
}
function setCustomerRef() {
  const el = document.getElementById("custRef");
  if (el) el.textContent = getCustomerRef();
}

/* Visit tracking for the "come back" reminder email. Only runs for
   visitors whose email we already have (they subscribed, or are logged
   in); anonymous visitors send nothing. The server only updates people
   who are already Brevo subscribers. Throttled: product views every
   5 min at most, other pages every 6 hours. */
function knownEmail() {
  try {
    const s = localStorage.getItem("shd_sub_email");
    if (s) return s;
    const a = (typeof getAccount === "function") ? getAccount() : null;
    return (a && a.email) || "";
  } catch (e) { return ""; }
}
function syncVisit(productView) {
  const email = knownEmail();
  if (!email) return;
  let last = 0;
  try { last = +localStorage.getItem("shd_visit_ts") || 0; } catch (e) {}
  if (Date.now() - last < (productView ? 5 * 60 * 1000 : 6 * 60 * 60 * 1000)) return;
  let viewed = [];
  try { viewed = JSON.parse(localStorage.getItem("dm_recent") || "[]").slice(0, 3); } catch (e) {}
  try { localStorage.setItem("shd_visit_ts", String(Date.now())); } catch (e) {}
  try {
    fetch("/.netlify/functions/track-visit", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, viewed }), keepalive: true,
    }).catch(() => {});
  } catch (e) {}
}
// General page visits (product pages report their own view instead)
window.addEventListener("load", () => { if (!document.getElementById("pdpWrap")) syncVisit(false); });

/* Each footer link group collapses under its heading at every screen
   size; clicking or tapping the heading opens it. */
function initFooterAccordion() {
  document.querySelectorAll(".site-footer .fcol h4").forEach(h => {
    h.setAttribute("role", "button");
    h.setAttribute("tabindex", "0");
    h.setAttribute("aria-expanded", "false");
    const toggle = () => {
      const open = h.parentElement.classList.toggle("open");
      h.setAttribute("aria-expanded", open ? "true" : "false");
    };
    h.addEventListener("click", toggle);
    h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
  });
}

/* Previous page: go back if we came from this site, otherwise to the home page */
function dmGoBack() {
  let same = false;
  try { same = document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) {}
  if (same && history.length > 1) history.back(); else location.href = "index.html";
}

function buildFloating() {
  return `
    <div class="float-left">
      <button class="float-btn" onclick="dmGoBack()" aria-label="Previous page" title="Previous page">←<span>Previous page</span></button>
      <button class="float-btn rose" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Return to top" title="Return to top">↑<span>Return to top</span></button>
    </div>

    <div class="chat-nudge" id="chatNudge">
      <button class="nudge-x" id="nudgeX" aria-label="Dismiss">✕</button>
      <span>We're here to help if you need us.</span>
    </div>

    <div class="dm-launch" id="dmLaunch">
      <button class="launch-btn launch-gift" id="giftFab" aria-label="Ask Samira Stylera, gifts, décor, styling & support">
        <span class="lb-star" aria-hidden="true">SHD</span>
        <span class="visually-hidden">Ask Samira Stylera</span>
      </button>
    </div>

    <div class="chat-panel" id="chatPanel" aria-hidden="true">
      <div class="chat-head">
        <div class="chat-head-id">
          <span class="chat-avatar">${IC.spark}</span>
          <div>
            <strong>Samira Stylera</strong>
            <small><span class="chat-online"></span> AI Home Stylist · Available 24/7</small>
          </div>
        </div>
        <button class="chat-close" id="chatClose" aria-label="Close chat">✕</button>
      </div>
      <div class="chat-tabs" id="chatTabs">
        <button type="button" class="chat-tab active" data-tab="chat">✦ Samira Stylera</button>
        <button type="button" class="chat-tab" data-tab="support">💬 Help desk</button>
      </div>
      <div class="chat-view" id="chatViewChat">
        <div class="chat-body" id="chatBody"></div>
        <div class="chat-quick" id="chatQuick"></div>
        <div class="chat-quick"><button type="button" id="chatEnd">End chat &amp; rate</button></div>
        <form class="chat-input" id="chatForm">
          <input type="text" id="chatText" placeholder="Ask me anything…" autocomplete="off">
          <button type="submit" aria-label="Send">${IC.arrow}</button>
        </form>
      </div>
      <div class="chat-view chat-support" id="chatViewText" hidden>
        <div class="support-scroll" id="supportBody"></div>
      </div>
    </div>`;
}

/* ============================================================
   Weekly flash sale, a different random day each week (auto-resets),
   active for a 3-hour window, with a live countdown.
   Deterministic per ISO week so it's the same for every visitor.
   ============================================================ */
function isoWeekKey(d) {
  const dt = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = (dt.getUTCDay() + 6) % 7;
  dt.setUTCDate(dt.getUTCDate() - dayNum + 3);
  const firstThu = new Date(Date.UTC(dt.getUTCFullYear(), 0, 4));
  const week = 1 + Math.round(((dt - firstThu) / 86400000 - 3 + ((firstThu.getUTCDay() + 6) % 7)) / 7);
  return dt.getUTCFullYear() * 100 + week;
}
function hashInt(n) { n = (n ^ 61) ^ (n >>> 16); n = n + (n << 3); n = n ^ (n >>> 4); n = Math.imul(n, 0x27d4eb2d); n = n ^ (n >>> 15); return Math.abs(n); }

const WEEKLY_FLASH_SALES_ENABLED = false;
const FLASH_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Deterministic flash config for the ISO week containing a given date
function flashForDate(d) {
  const h = hashInt(isoWeekKey(d));
  return { day: h % 7, startHour: 10 + (h % 7), percent: [10, 15, 20][h % 3] };
}
function fmtHour12(h) { const ap = h >= 12 ? "pm" : "am"; return `${((h + 11) % 12) + 1}${ap}`; }

function getFlashSale(now) {
  if (!WEEKLY_FLASH_SALES_ENABLED) return { active: false };
  now = now || new Date();
  const f = flashForDate(now);
  const start = new Date(now); start.setHours(f.startHour, 0, 0, 0);
  const endsAt = start.getTime() + 3 * 3600 * 1000;   // 3-hour window
  const preview = typeof location !== "undefined" && /flashpreview/.test(location.search);
  const active = preview || (now.getDay() === f.day && now.getTime() >= start.getTime() && now.getTime() < endsAt);
  return { active, day: f.day, percent: f.percent, code: "FLASH" + f.percent, startHour: f.startHour, endsAt: preview ? (now.getTime() + 3 * 3600 * 1000) : endsAt };
}

// Is the flash sale tomorrow? (for the day-before teaser)
function getUpcomingFlash(now) {
  if (!WEEKLY_FLASH_SALES_ENABLED) return { isTomorrow: false };
  now = now || new Date();
  const tomorrow = new Date(now); tomorrow.setDate(now.getDate() + 1);
  const f = flashForDate(tomorrow);
  const preview = typeof location !== "undefined" && /flashtomorrow/.test(location.search);
  if (preview || tomorrow.getDay() === f.day) {
    return { isTomorrow: true, percent: f.percent, startHour: f.startHour, dayName: FLASH_DAYS[f.day] };
  }
  return { isTomorrow: false };
}

function initFlashBar() {
  const f = getFlashSale();
  if (f.active) { showFlashLive(f); maybeNotifyLive(f); return; }
  const up = getUpcomingFlash();
  if (up.isTomorrow) showFlashTeaser(up);
}

function showFlashLive(f) {
  let dismissed = null; try { dismissed = sessionStorage.getItem("dm_flash_" + f.endsAt); } catch (e) {}
  if (dismissed) return;
  const html = `<div class="flash-bar" id="flashBar"><span class="flash-ic">⚡</span>
    <span class="flash-text">Flash Sale, <strong>${f.percent}% OFF</strong> everything! Ends in <span id="flashTimer">--:--:--</span></span>
    <a class="flash-cta" href="shop.html">Shop now →</a>
    <button class="flash-x" id="flashX" aria-label="Close">✕</button></div>`;
  document.body.insertAdjacentHTML("afterbegin", html);
  const timerEl = document.getElementById("flashTimer");
  const tick = () => {
    const ms = f.endsAt - Date.now();
    if (ms <= 0) { const b = document.getElementById("flashBar"); if (b) b.remove(); clearInterval(iv); return; }
    const s = Math.floor(ms / 1000);
    if (timerEl) timerEl.textContent = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(n => String(n).padStart(2, "0")).join(":");
  };
  tick(); const iv = setInterval(tick, 1000);
  document.getElementById("flashX").addEventListener("click", () => {
    const b = document.getElementById("flashBar"); if (b) b.remove();
    try { sessionStorage.setItem("dm_flash_" + f.endsAt, "1"); } catch (e) {}
  });
}

function showFlashTeaser(up) {
  let dismissed = null; try { dismissed = sessionStorage.getItem("dm_teaser_" + up.dayName); } catch (e) {}
  if (dismissed) return;
  const html = `<div class="flash-bar teaser" id="flashTeaser"><span class="flash-ic">⏰</span>
    <span class="flash-text">Heads up! Our <strong>Flash Sale is tomorrow</strong> (${up.dayName}), <strong>${up.percent}% OFF</strong> from ${fmtHour12(up.startHour)} for 3 hours.</span>
    <button class="flash-cta" id="flashRemind">🔔 Remind me</button>
    <button class="flash-x" id="teaserX" aria-label="Close">✕</button></div>`;
  document.body.insertAdjacentHTML("afterbegin", html);
  document.getElementById("teaserX").addEventListener("click", () => {
    const b = document.getElementById("flashTeaser"); if (b) b.remove();
    try { sessionStorage.setItem("dm_teaser_" + up.dayName, "1"); } catch (e) {}
  });
  document.getElementById("flashRemind").addEventListener("click", () => {
    try { localStorage.setItem("dm_flash_notify", "1"); } catch (e) {}
    if (window.Notification && Notification.permission !== "denied") {
      Notification.requestPermission().then(p => {
        showToast(p === "granted" ? "Great, we'll notify you when it starts 🔔" : "Saved! We'll flag it next time you visit ✦");
      });
    } else { showToast("Saved! We'll flag the sale for you ✦"); }
  });
}

// Fire an on-device notification when the sale goes live (if they opted in)
function maybeNotifyLive(f) {
  let want = null, done = null;
  try { want = localStorage.getItem("dm_flash_notify"); done = localStorage.getItem("dm_flash_notified_" + f.endsAt); } catch (e) {}
  if (!want || done) return;
  if (window.Notification && Notification.permission === "granted") {
    try {
      new Notification("Samira Home Decor Flash Sale is live! ⚡", { body: `${f.percent}% off everything for the next 3 hours. Shop now!` });
      localStorage.setItem("dm_flash_notified_" + f.endsAt, "1");
    } catch (e) {}
  }
}

/* ---- Enquire side tab + modal (site-wide) ---- */
function buildEnquire() {
  return `
    <button class="enquire-tab" onclick="openEnquire()" aria-label="Make an enquiry">Enquire</button>
    <div class="enquire-modal" id="enquireModal" aria-hidden="true">
      <div class="enquire-overlay" onclick="closeEnquire()"></div>
      <div class="enquire-card" role="dialog" aria-modal="true" aria-label="Make an enquiry">
        <button class="enquire-close" onclick="closeEnquire()" aria-label="Close">✕</button>
        <span class="eyebrow">Services</span>
        <h3>Make an enquiry</h3>
        <p style="color:var(--muted);font-size:0.9rem;margin:0 0 16px">Tell us about your space or project and we'll be in touch shortly.</p>
        <form id="enquireForm">
          <div class="field-row">
            <div class="field"><label>Your name</label><input required></div>
            <div class="field"><label>Email</label><input type="email" required></div>
          </div>
          <div class="field-row">
            <div class="field"><label>Phone</label><input type="tel"></div>
            <div class="field"><label>Service</label>
              <select><option>Styled Spaces by Samira Home Decor (new builds)</option><option>Interior Styling</option><option>Property Styling &amp; Staging (for sale)</option><option>Interior Design</option><option>Trade &amp; Commercial</option><option>Gift hampers</option><option>Something else</option></select></div>
          </div>
          <div class="field"><label>How did you hear about us?</label>
            <select><option value="">Select an option</option><option>Google search</option><option>Instagram</option><option>Pinterest</option><option>Friend or referral</option><option>Real estate agent</option><option>Shopped with us before</option><option>Other</option></select></div>
          <div class="field"><label>Tell us more</label><textarea placeholder="Your space, timing, and what you're after…" style="min-height:90px"></textarea></div>
          <button type="submit" class="btn btn--primary btn--block">Send enquiry</button>
          <div class="form-success" id="enquireSuccess"></div>
        </form>
      </div>
    </div>`;
}
function openEnquire() { const m = document.getElementById("enquireModal"); if (m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); } }
function closeEnquire() { const m = document.getElementById("enquireModal"); if (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); } }
function initEnquire() {
  const form = document.getElementById("enquireForm");
  if (!form) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const data = (typeof collectForm === "function") ? collectForm(form) : [];
    if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
    try { if (typeof deliverForm === "function") await deliverForm(data, "Samira Home Decor, Services enquiry"); } catch (err) {}
    const s = document.getElementById("enquireSuccess");
    if (s) { s.classList.add("show"); s.textContent = "Thank you! Your enquiry has been sent, we'll be in touch shortly."; }
    form.reset();
    if (btn) { btn.disabled = false; btn.textContent = "Send enquiry"; }
  });
}

/* ---- Newsletter popup (timed, once per visitor) → 10% off one item in your first order ---- */
function buildNewsletterPopup() {
  return `
  <style id="nl-pop-css">
    .nl-pop{position:fixed;inset:0;background:rgba(6,21,37,.6);display:none;align-items:center;justify-content:center;z-index:10000;padding:18px}
    .nl-pop.open{display:flex}
    .nl-card{position:relative;background:#fff;border-radius:16px;overflow:hidden;max-width:760px;width:100%;display:grid;grid-template-columns:1fr;box-shadow:0 30px 80px rgba(0,0,0,.45);max-height:92vh}
    @media(min-width:640px){.nl-card{grid-template-columns:1fr 1fr}}
    .nl-img{display:none;background:url('/assets/products/lx03.webp') center/cover no-repeat;min-height:420px}
    @media(min-width:640px){.nl-img{display:block}}
    .nl-body{padding:38px 32px;display:flex;align-items:center;overflow:auto}
    .nl-x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;background:rgba(11,31,58,.06);border-radius:50%;font-size:1.5rem;line-height:1;color:#0B1F3A;cursor:pointer;z-index:2}
    .nl-x:hover{background:rgba(11,31,58,.12)}
    .nl-body h2{font-family:Georgia,'Times New Roman',serif;font-size:1.7rem;line-height:1.15;color:#0B1F3A;margin:0 0 10px}
    .nl-rule{width:54px;height:2px;background:#C6A15B;margin:0 0 16px}
    .nl-body p{color:#5a5049;font-size:.98rem;line-height:1.6;margin:0 0 16px}
    .nl-body input[type=email]{width:100%;padding:13px 15px;border:1.5px solid #d9cfc0;border-radius:10px;font-size:1rem;margin-bottom:12px;box-sizing:border-box}
    .nl-body button[type=submit]{width:100%;background:#C6A15B;color:#0B1F3A;border:0;border-radius:30px;padding:14px;font-weight:bold;font-size:1rem;cursor:pointer}
    .nl-body button[type=submit]:hover{background:#b8934c}
    .nl-fine{font-size:.74rem!important;color:#8a7f77!important;margin:12px 0 0!important}
    .nl-status{font-size:.85rem!important;margin:8px 0 0!important}
    .nl-status.err{color:#b23b3b!important}.nl-status.ok{color:#2e7d52!important}
    .nl-thanks .nl-happy{font-weight:bold;color:#0B1F3A}
    .nl-shop{margin-top:8px;background:#0B1F3A!important;color:#fff!important}
  </style>
  <div class="nl-pop" id="nlPop" aria-hidden="true">
    <div class="nl-card" role="dialog" aria-modal="true" aria-label="Subscribe for a 10% off one item in your first order">
      <button class="nl-x" id="nlClose" type="button" aria-label="Close">&times;</button>
      <div class="nl-img"></div>
      <div class="nl-body">
        <div id="nlFormWrap">
          <h2>A welcome gift before you go</h2>
          <div class="nl-rule"></div>
          <p>Join our list for design news and early access — and receive a <strong>10% off one item in your first order</strong>.</p>
          <form id="nlSubscribe" novalidate>
            <input type="email" name="email" placeholder="Your email address" autocomplete="email" required>
            <button type="submit">Send me my code</button>
            <p class="nl-fine">*We email thoughtfully. Unsubscribe anytime. T&amp;Cs apply.</p>
            <p class="nl-status" id="nlStatus" role="status"></p>
          </form>
        </div>
        <div class="nl-thanks" id="nlThanks" hidden>
          <h2>Thank you for subscribing</h2>
          <div class="nl-rule"></div>
          <p>An email is on its way with your <strong>10% off</strong> code. Sign in or join free as a member to use it on your first order.</p>
          <p class="nl-happy">Happy shopping!</p>
          <button type="button" class="nl-shop" onclick="location.href='shop.html'">Start shopping</button>
        </div>
      </div>
    </div>
  </div>`;
}

function initNewsletterPopup() {
  const pop = document.getElementById("nlPop");
  if (!pop) return;
  let done = false;
  try { done = localStorage.getItem("shd_news"); } catch (e) {}
  // Don't interrupt people who are buying
  const page = (document.body.getAttribute("data-page") || location.pathname || "").toLowerCase();
  const skip = /cart|checkout|order-confirmed|account|admin/.test(page);
  if (done || skip) return;

  const close = (mark) => { pop.classList.remove("open"); pop.setAttribute("aria-hidden", "true"); if (mark) { try { localStorage.setItem("shd_news", mark); } catch (e) {} } };
  const open = () => { pop.classList.add("open"); pop.setAttribute("aria-hidden", "false"); };

  document.getElementById("nlClose").addEventListener("click", () => close("dismissed"));
  pop.addEventListener("click", (e) => { if (e.target === pop) close("dismissed"); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && pop.classList.contains("open")) close("dismissed"); });

  const timer = setTimeout(open, 60000); // 60s after landing

  document.getElementById("nlSubscribe").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, st = document.getElementById("nlStatus");
    const email = (new FormData(form).get("email") || "").toString().trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { st.className = "nl-status err"; st.textContent = "Please enter a valid email address."; return; }
    st.className = "nl-status"; st.textContent = "Sending your code…";
    try { localStorage.setItem("shd_news", "subscribed"); localStorage.setItem("shd_sub_email", email); } catch (e2) {}
    try {
      await fetch("/.netlify/functions/send-submission", {
        method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          subject: "New newsletter subscriber — 10% off one item in your first order",
          fields: [["Email", email], ["Source", "Welcome popup"], ["Code issued", "WELCOME10 (10% off first order)"]],
          replyto: email, name: "",
          welcomeCode: "WELCOME10", discountLabel: "10% off one item in your first order",
          customerSubject: "Your 10% off one item in your first order — Samira Home Decor",
        }),
      });
    } catch (e3) { /* code still works on-site even if the email send hiccups */ }
    document.getElementById("nlFormWrap").hidden = true;
    document.getElementById("nlThanks").hidden = false;
  });

  // Stop the timer if they navigate away quickly
  window.addEventListener("pagehide", () => clearTimeout(timer), { once: true });
}

/* ---- Inject on load ---- */
function renderSeasonalCollections(header) {
  if (!header || document.querySelector(".shd-seasonal")) return;

  const festivePhoto = "/assets/gifts-packaging-christmas.webp";
  const christmas = "/hampers?collection=Christmas#gift-catalogue";
  const corporate = "/hampers?collection=Promotional%20Gift%20Packs#gift-catalogue";
  const wrapping = "/packaging#signature-packaging";
  const gifts = ["/hampers", "Gifts & Hampers", "/assets/cat-gifting.png"];
  const packaging = [wrapping, "Gift Packaging", "/assets/packaging/gift-packaging-branded-box.webp"];
  const homeTiles = [
    gifts,
    ["/home-decor", "Home Décor", "/assets/home-decor-kitchen.webp"],
    ["/dining", "Dining & Entertaining", "/assets/products/lx59.webp"],
    packaging
  ];
  const giftTiles = [
    [christmas, "Christmas Hampers", festivePhoto],
    ["/hamper-maker", "Custom Hampers", gifts[2]],
    [corporate, "Corporate Gift Packs", "/assets/corporate-gift-packs.webp"],
    packaging
  ];
  const roomEdits = {
    "living-room.html": ["A welcoming living room", [
      ["Sofas & Seating", "/assets/products/lx02.webp"],
      ["Coffee & Side Tables", "/assets/products/hd05.webp"],
      ["TV Units", "/assets/products/lx08.webp"]
    ]],
    "home-decor.html": ["Finishing touches for Christmas", [
      ["Vases", "/assets/products/hd02.webp"],
      ["Mirrors", "/assets/products/kl14.webp"]
    ]],
    "dining.html": ["Set the scene for Christmas dinner", [
      ["Dining Tables", "/assets/products/lx59.webp"],
      ["Dining Chairs", "/assets/products/lx36.webp"],
      ["Bar & Counter Stools", "/assets/products/kl25.webp"]
    ]],
    "bedroom.html": ["Make guests feel at home", [
      ["Quilt Covers", "/assets/products/bl078.webp"],
      ["Blankets", "/assets/products/bl280.webp"],
      ["Bedside Tables", "/assets/products/lx74.webp"]
    ]],
    "bathroom.html": ["Get the guest bathroom ready", [
      ["Soap Dispensers", "/assets/products/bt01-5.webp"],
      ["Vanity Trays", "/assets/nav/bathroom.png"]
    ]],
    "office.html": ["Refresh your home office", [
      ["Desks", "/assets/nav/office.png"],
      ["Office Chairs", "/assets/products/of01.webp"]
    ]],
    "outdoor.html": ["Make room for outdoor celebrations", [
      ["Outdoor Lounges", "/assets/products/lx37.webp"],
      ["Chairs", "/assets/products/lx91.webp"]
    ]]
  };
  const edits = {
    "index.html": ["Christmas at Samira", homeTiles],
    "shop.html": ["Shop by collection this Christmas", homeTiles],
    "gifts-packaging.html": ["Find the right Christmas gift", giftTiles],
    "hampers.html": ["Find a hamper for every occasion", giftTiles.slice(0, 3)],
    "corporate-gifting.html": ["Corporate gifts for the festive season", [
      giftTiles[2], gifts, packaging
    ]]
  };
  const page = document.body.dataset.page;
  const room = roomEdits[page];
  const edit = edits[page] || (room && [room[0], room[1].map(([label, photo]) =>
    ["/" + page + "?sub=" + encodeURIComponent(label) + "#roomGrid", label, photo]
  )]);
  if (!edit) return;

  const [title, cards] = edit;
  const homepage = page === "index.html";
  const tiles = cards.map(([url, label, photo]) => `
      <a class="shd-seasonal-tile" href="${url}">
        <img src="${photo}" alt="" width="400" height="280" loading="lazy" decoding="async">
        <span>${label} <span aria-hidden="true">→</span></span>
      </a>`).join("");
  const block = `
    <link rel="stylesheet" href="/css/seasonal-collections.css">
    <section class="shd-seasonal" aria-labelledby="shd-seasonal-title">
      ${homepage ? `
      <div class="shd-seasonal-feature">
        <div>
          <h2 id="shd-seasonal-title">${title}</h2>
          <p>Find festive hampers, thoughtful gifts and pieces for a warm welcome.</p>
          <a href="${christmas}">Shop Christmas gifts <span aria-hidden="true">→</span></a>
        </div>
        <img src="${festivePhoto}" alt="Christmas tree and wrapped gifts beside a fireplace with a velvet bow" width="900" height="600" decoding="async">
      </div>` : `<h2 id="shd-seasonal-title">${title}</h2>`}
      <div class="shd-seasonal-grid shd-seasonal-grid-${cards.length}">${tiles}</div>
    </section>`;
  const anchor = (homepage ? document.querySelector("section.hero") :
    document.querySelector(".gp-christmas, .collection-hero, .page-banner, .gift-hero")) || header;
  anchor.insertAdjacentHTML("afterend", block);
}

function injectComponents() {
  const h = document.getElementById("site-header");
  const f = document.getElementById("site-footer");
  if (h) h.innerHTML = buildHeader();
  renderSeasonalCollections(h);
  if (f) {
    f.innerHTML = buildFooter();
    setCustomerRef();
    initFooterAccordion();
    const scene = f.querySelector(".fr-christmas-scene");
    if (scene && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(([entry]) => {
        scene.classList.toggle("fr-snow-visible", entry.isIntersecting);
      });
      observer.observe(scene);
    }
  }
  document.body.insertAdjacentHTML("beforeend", buildFloating());
  document.body.insertAdjacentHTML("beforeend", buildMemberModal());
  document.body.insertAdjacentHTML("beforeend", buildSearchOverlay());
  document.body.insertAdjacentHTML("beforeend", buildCountryModal());
  document.body.insertAdjacentHTML("beforeend", buildEnquire());
  document.body.insertAdjacentHTML("beforeend", buildMemberBanner());
  document.body.insertAdjacentHTML("beforeend", buildNewsletterPopup());
  injectFavicon();
  wireNav();
  rotateAnnouncements();
  initChat();
  initSearch();
  initCountry();
  initMemberBanner();
  initMemberModal();
  initFlashBar();
  initEnquire();
  initNewsletterPopup();
  if (Date.now()>=Date.parse("2026-11-12T13:30:00Z") && Date.now()<Date.parse("2026-11-14T13:30:00Z")) {
    document.querySelectorAll(".promo-copy strong,.rw-offer,.news-badge + div strong,.nl-card p").forEach(el=>{
      if(el.textContent.includes("10% off")) el.textContent="Black Friday: 5% off Friday and Saturday only. The 10% new-customer offer resumes Sunday.";
    });
  }
}

/* ---- Favicon (injected on every page), D&M house mark ---- */
function injectFavicon() {
  if (document.querySelector('link[rel="icon"]')) return;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="%23F6EEE8"/><g fill="none" stroke="%23A5586A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 54 V30 A14 14 0 0 1 46 30 V54"/><path d="M32 52 V28"/><path d="M32 44 C28 43 27 40 28 37 C31 38 32 41 32 44"/><path d="M32 44 C36 43 37 40 36 37 C33 38 32 41 32 44"/><path d="M32 37 C29 36 28.5 33 29.5 31 C31.5 32 32 34 32 37"/><path d="M32 37 C35 36 35.5 33 34.5 31 C32.5 32 32 34 32 37"/></g><circle cx="32" cy="27" r="1.6" fill="%23A5586A"/></svg>`;
  const link = document.createElement("link");
  link.rel = "icon"; link.type = "image/svg+xml";
  link.href = "data:image/svg+xml," + svg.replace(/#/g, "%23").replace(/"/g, "'");
  document.head.appendChild(link);
}

/* ---- Cookie settings modal ---- */
function buildCookieBar() {
  return `
  <div class="cookie-modal" id="cookieBar" role="dialog" aria-label="Cookie settings">
    <div class="cookie-card">
      <h3>Cookie settings</h3>
      <p>At Samira Home Decor we use cookies to keep your cart and preferences, improve your browsing and show you more relevant products. You can accept all, or keep only what's essential. Read our <a href="policy.html?doc=privacy">Privacy &amp; Cookie Policy</a>.</p>

      <div class="cookie-row">
        <div>
          <strong>Essential cookies</strong>
          <small>Needed for the site to work, cart, secure checkout and page navigation. Always on.</small>
        </div>
        <span class="cookie-toggle on locked" aria-hidden="true"></span>
      </div>
      <div class="cookie-row">
        <div>
          <strong>Analytics &amp; personalisation</strong>
          <small>Help us understand what you love and tailor recommendations &amp; offers.</small>
        </div>
        <button class="cookie-toggle on" id="cookieAnalytics" role="switch" aria-checked="true" aria-label="Analytics cookies"></button>
      </div>

      <div class="cookie-actions">
        <button class="btn btn--outline btn--sm" id="cookieEssential">Essential only</button>
        <button class="btn btn--primary" id="cookieAccept">Accept all</button>
      </div>
    </div>
  </div>`;
}
function initCookies() {
  const bar = document.getElementById("cookieBar");
  if (!bar) return;
  let choice = null; try { choice = localStorage.getItem("dm_cookies"); } catch (e) {}
  if (choice) return;
  const analytics = document.getElementById("cookieAnalytics");
  if (analytics) analytics.addEventListener("click", () => {
    const on = analytics.classList.toggle("on");
    analytics.setAttribute("aria-checked", on ? "true" : "false");
  });
  const close = (val) => { try { localStorage.setItem("dm_cookies", val); } catch (e) {} bar.classList.remove("show"); };
  document.getElementById("cookieAccept").addEventListener("click", () => close("all"));
  document.getElementById("cookieEssential").addEventListener("click", () => close("essential"));
  setTimeout(() => bar.classList.add("show"), 120000); // cookie bar: 2 minutes
}

/* ============================================================
   Country / region selector (based on visitor's location)
   ============================================================ */
const REGIONS = {
  AU: { name: "Australia", flag: "🇦🇺", cur: "AUD" },
  NZ: { name: "New Zealand", flag: "🇳🇿", cur: "NZD" },
};
const HOME_REGION = "AU";

function detectRegion() {
  try {
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || "");
    if (/Australia/.test(tz)) return "AU";
    if (/Auckland/.test(tz)) return "NZ";
    const lang = (navigator.language || "").toUpperCase();
    for (const code of Object.keys(REGIONS)) if (lang.endsWith("-" + code)) return code;
  } catch (e) {}
  return HOME_REGION;
}

function buildCountryModal() {
  const options = Object.keys(REGIONS).map(c => `<option value="${c}">${REGIONS[c].flag} ${REGIONS[c].name} (${REGIONS[c].cur})</option>`).join("");
  return `
  <div class="country-modal" id="countryModal" aria-hidden="true">
    <div class="country-overlay" id="countryOverlay"></div>
    <div class="country-card" role="dialog" aria-label="Confirm your country">
      <button class="country-close" id="countryClose" aria-label="Close">✕</button>
      <h3>Confirm your country</h3>
      <p>You're shopping the <strong>Samira Home Decor Australia</strong> store <span id="homeFlag">🇦🇺</span>. We deliver across Australia and ship eligible lightweight, non-bulky décor, homewares and gifts to New Zealand. Furniture and heavy or bulky items ship within Australia only. Confirm your region to see prices in your currency.</p>
      <div class="country-detected" id="countryDetected"></div>
      <label class="country-select-label">Shopping from another country?
        <select id="countrySelect">${options}</select>
      </label>
      <div class="country-note" id="countryNote"></div>
      <div class="country-actions">
        <button class="btn btn--outline btn--sm" id="countryStay">Stay on Australia store</button>
        <button class="btn btn--primary" id="countryConfirm">Confirm region</button>
      </div>
    </div>
  </div>`;
}

function updateCountryNote() {
  const sel = document.getElementById("countrySelect");
  const r = REGIONS[sel.value];
  const note = document.getElementById("countryNote");
  if (r.cur === "AUD") note.innerHTML = `✓ Prices shown in <strong>AUD $</strong> · free shipping over $3,500.`;
  else note.innerHTML = `Prices will display in <strong>${r.cur}</strong> at today's exchange rate. Orders are processed in <strong>AUD</strong> at checkout, your bank applies the final conversion. International delivery times &amp; any duties may apply.`;
}

function updateRegionFlag() {
  let code = null; try { code = localStorage.getItem("dm_region"); } catch (e) {}
  code = code || detectRegion();
  const flag = document.getElementById("regionFlag");
  const btn = document.getElementById("regionBtn");
  if (flag && REGIONS[code]) flag.textContent = REGIONS[code].flag;
  if (btn && REGIONS[code]) btn.title = "Region: " + REGIONS[code].name + ", click to change";
}

function initCountry() {
  const modal = document.getElementById("countryModal");
  const regionBtn = document.getElementById("regionBtn");
  if (regionBtn) regionBtn.addEventListener("click", openCountryModal);
  updateRegionFlag();
  if (!modal) return;
  let chosen = null; try { chosen = localStorage.getItem("dm_region"); } catch (e) {}
  if (chosen && !REGIONS[chosen]) chosen = null;   // a region we no longer ship to
  const detected = detectRegion();

  const sel = document.getElementById("countrySelect");
  sel.value = chosen || detected;
  document.getElementById("countryDetected").innerHTML =
    `<span class="country-flag">${REGIONS[detected].flag}</span> Looks like you're visiting from <strong>${REGIONS[detected].name}</strong>.`;
  updateCountryNote();
  sel.addEventListener("change", updateCountryNote);

  const save = (code) => {
    try { localStorage.setItem("dm_region", code); } catch (e) {}
    const cur = (REGIONS[code] && REGIONS[code].cur) || "AUD";
    applyCurrency(cur); // saves currency + reloads so every price re-renders in the new currency
  };
  document.getElementById("countryConfirm").addEventListener("click", () => save(sel.value));
  document.getElementById("countryStay").addEventListener("click", () => save(HOME_REGION));
  document.getElementById("countryClose").addEventListener("click", closeCountry);
  document.getElementById("countryOverlay").addEventListener("click", closeCountry);

  // Show on first visit (once), shortly after the cookie choice
  if (!chosen) setTimeout(() => modal.classList.add("open"), 1500);
}
function closeCountry() {
  const m = document.getElementById("countryModal");
  if (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }
}
function openCountryModal() {
  const m = document.getElementById("countryModal");
  if (m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
}

/* ============================================================
   Product search overlay
   ============================================================ */
function buildSearchOverlay() {
  return `
  <div class="search-overlay" id="searchOverlay" aria-hidden="true">
    <div class="search-inner">
      <div class="search-bar">
        ${IC.search}
        <input type="text" id="searchInput" placeholder="Search décor, furniture and gifts…" autocomplete="off" aria-label="Search products">
        <button id="searchClose" aria-label="Close search">✕</button>
      </div>
      <div class="search-results" id="searchResults"></div>
    </div>
  </div>`;
}

/* Product search shared by the search overlay and shop.html?q=.
   Matches whole words (plural-tolerant) in the product NAME, its product
   type (last breadcrumb segment only) and category, so "sofa" finds sofas
   rather than every coffee table whose description mentions a sofa.
   Descriptions are only searched when nothing matches by name/type. */
const SEARCH_SYNONYMS = {
  sofa: ["couch", "sectional", "settee"], couch: ["sofa", "sectional", "settee"],
  sectional: ["sofa", "couch"], settee: ["sofa", "couch"],
  lamp: ["light"], rug: ["runner"],
};
function searchProducts(list, query) {
  const words = String(query || "").toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 1);
  if (!words.length) return list;
  const stem = w => (w.length > 4 && /(ch|sh|x|ss)es$/.test(w)) ? w.slice(0, -2)
    : (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) ? w.slice(0, -1) : w;
  const forms = w => { const s = stem(w); return [s].concat(SEARCH_SYNONYMS[s] || []); };
  const has = (text, f) => new RegExp("(^|[^a-z0-9])" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(e?s)?([^a-z0-9]|$)", "i").test(text);
  const matches = text => words.every(w => forms(w).some(f => has(text, f)));
  const typeOf = p => { const t = p.specs && (p.specs.Type || p.specs.type); return t ? String(t).split(">").pop() : ""; };
  const strong = list.filter(p => matches([p.name, typeOf(p), p.cat].join(" | ")));
  if (!strong.length) return list.filter(p => matches(p.name + " | " + (p.desc || "")));
  // Rank: product type matches (it IS a cushion) above a name that merely mentions the word.
  const score = p => (matches(typeOf(p)) ? 2 : 0) + (matches(p.name) ? 1 : 0);
  return strong.map((p, i) => [score(p), i, p]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(x => x[2]);
}

function initSearch() {
  const overlay = document.getElementById("searchOverlay");
  const input = document.getElementById("searchInput");
  const close = document.getElementById("searchClose");
  const results = document.getElementById("searchResults");
  const hsForm = document.getElementById("headerSearch");
  const hsInput = document.getElementById("headerSearchInput");
  if (!overlay) return;

  const open = () => { overlay.classList.add("open"); overlay.setAttribute("aria-hidden", "false");
    renderResults(input.value); setTimeout(() => input.focus(), 150); };
  const closeFn = () => { overlay.classList.remove("open"); overlay.setAttribute("aria-hidden", "true"); };

  // Header search bar drives the overlay
  if (hsForm) hsForm.addEventListener("submit", (e) => { e.preventDefault(); input.value = hsInput.value; open(); });
  if (hsInput) hsInput.addEventListener("input", () => { if (hsInput.value.trim()) { input.value = hsInput.value; if (!overlay.classList.contains("open")) open(); else renderResults(input.value); } });

  // Voice search, always visible; uses the Web Speech API where supported
  const voiceBtn = document.getElementById("hsVoice");
  if (voiceBtn) {
    voiceBtn.addEventListener("click", () => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) { showToast("Voice search works in Chrome, Edge or Safari, please type your search here 🙂"); return; }
      let rec;
      try { rec = new SR(); } catch (e) { showToast("Voice search isn't available right now, please type instead"); return; }
      rec.lang = "en-AU"; rec.interimResults = false; rec.maxAlternatives = 1;
      voiceBtn.classList.add("listening");
      showToast("Listening… say what you're looking for 🎙️");
      rec.onresult = (ev) => {
        const said = ev.results[0][0].transcript || "";
        if (typeof hsInput !== "undefined" && hsInput) hsInput.value = said;
        if (typeof input !== "undefined" && input) input.value = said;
        if (typeof open === "function") open();
        if (typeof renderResults === "function") renderResults(said);
      };
      rec.onerror = (ev) => {
        voiceBtn.classList.remove("listening");
        showToast(ev && ev.error === "not-allowed"
          ? "Microphone access was blocked, allow it in your browser settings"
          : "Couldn't hear that, please try again");
      };
      rec.onend = () => voiceBtn.classList.remove("listening");
      try { rec.start(); } catch (e) { voiceBtn.classList.remove("listening"); }
    });
  }

  // Photo search, snap/upload a photo, hand it to Samira Stylera for visual matching
  const camBtn = document.getElementById("hsCamera");
  const camInput = document.getElementById("hsCameraInput");
  if (camBtn && camInput) {
    camBtn.addEventListener("click", () => camInput.click());
    camInput.addEventListener("change", () => {
      const file = camInput.files && camInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        try { sessionStorage.setItem("dm_visual_search", e.target.result); } catch (err) {}
        showToast("Finding pieces to match your photo ✦");
        location.href = "stylist.html";
      };
      reader.readAsDataURL(file);
    });
  }
  close.addEventListener("click", closeFn);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) closeFn(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeFn(); });
  input.addEventListener("input", () => renderResults(input.value));

  function renderResults(q) {
    q = q.trim().toLowerCase();
    const list = !q
      ? PRODUCTS.filter(p => p.tag).slice(0, 5)
      : searchProducts(PRODUCTS, q);
    if (!q) {
      results.innerHTML = `<div class="search-hint">Popular right now</div>` + itemsHTML(list);
    } else if (!list.length) {
      results.innerHTML = `<div class="search-empty">No matches for “${q.replace(/</g,"&lt;")}”.<br><a href="shop.html">Browse the full shop →</a></div>`;
    } else {
      results.innerHTML = `<div class="search-hint">${list.length} result${list.length > 1 ? "s" : ""}</div>` + itemsHTML(list.slice(0, 7));
    }
  }
  function itemsHTML(list) {
    return list.map(p => `
      <a class="search-item" href="product.html?id=${p.id}">
        <span class="search-thumb"><span class="ph ${p.ph}" data-label="${p.name}"></span></span>
        <span class="search-meta"><strong>${p.name}</strong><span>${p.cat}</span></span>
        <span class="search-price">${money(p.price)}</span>
      </a>`).join("");
  }
}

/* ---- Animated slide-in membership banner (auto show + auto close) ---- */
function buildMemberBanner() {
  return `
  <div class="promo-banner" id="promoBanner" role="dialog" aria-label="Membership offer">
    <button class="promo-close" id="promoClose" aria-label="Close">✕</button>
    <span class="promo-badge">✦ Samira Members</span>
    <div class="promo-copy">
      <strong>Join free and get a 10% off one item in your first order</strong>
      <span>30% referral reward · Christmas vouchers · early access</span>
    </div>
    <button class="btn btn--primary btn--sm" onclick="openMemberModal();hideMemberBanner();">Become a member</button>
  </div>`;
}

let promoTimer;
function hideMemberBanner() {
  const b = document.getElementById("promoBanner");
  if (b) b.classList.remove("show");
  clearTimeout(promoTimer);
  try { sessionStorage.setItem("dm_promo_dismissed", "1"); } catch (e) {}
}
function initMemberBanner() {
  const banner = document.getElementById("promoBanner");
  if (!banner) return;
  const close = document.getElementById("promoClose");
  if (close) close.addEventListener("click", hideMemberBanner);

  let joined = false, dismissed = false;
  try { joined = localStorage.getItem("dm_member"); dismissed = sessionStorage.getItem("dm_promo_dismissed"); } catch (e) {}
  if (joined || dismissed) return;

  // Appear after a short delay, then auto-close after a few seconds (pauses on hover)
  setTimeout(() => {
    banner.classList.add("show");
    const startAutoClose = () => { promoTimer = setTimeout(hideMemberBanner, 7000); };
    startAutoClose();
    banner.addEventListener("mouseenter", () => clearTimeout(promoTimer));
    banner.addEventListener("mouseleave", startAutoClose);
  }, 20000); // member banner: 20 seconds
}

/* ============================================================
   Membership sign-up modal (10% first-order offer + perks)
   ============================================================ */
function buildMemberModal() {
  const icGift = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="7" y="18" width="34" height="9" rx="1.5"/><path d="M10 27v14a1.5 1.5 0 0 0 1.5 1.5h25A1.5 1.5 0 0 0 38 41V27M24 18v24"/><path d="M24 18s-3-8-8-7c-3.4.7-3 6 1 7h7zM24 18s3-8 8-7c3.4.7 3 6-1 7h-7z"/></svg>`;
  const icPoints = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><circle cx="24" cy="24" r="17"/><path d="M24 14l2.9 6 6.6.9-4.8 4.6 1.2 6.5L24 33.5 18.1 36l1.2-6.5-4.8-4.6 6.6-.9z"/></svg>`;
  const icBag = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 16h24l2 24a1.5 1.5 0 0 1-1.5 1.6h-25A1.5 1.5 0 0 1 10 40z"/><path d="M18 20v-4a6 6 0 0 1 12 0v4"/><path d="M24 27.5c-1.2-1.4-4-1-4 1.4 0 1.8 2.6 3.3 4 4.6 1.4-1.3 4-2.8 4-4.6 0-2.4-2.8-2.8-4-1.4z" fill="currentColor" stroke="none"/></svg>`;
  return `
  <div class="member-modal" id="memberModal" aria-hidden="true">
    <div class="member-overlay" id="memberOverlay"></div>
    <div class="member-card member-card--rewards" role="dialog" aria-label="Samira Home Decor Rewards">
      <button class="member-close" id="memberClose" aria-label="Close">✕</button>
      <div class="rw-head">
        <span class="rw-brand">SAMIRA <strong>REWARDS</strong></span>
        <p class="rw-offer">Sign up &amp; get <strong>10% off one item in your first order</strong></p>
      </div>
      <div class="rw-benefits">
        <div class="rw-benefit">
          <div class="rw-ic">${icGift}</div>
          <h4>30% Referral Reward</h4>
          <p>Refer a friend and get 30% off when they shop.</p>
        </div>
        <div class="rw-benefit">
          <div class="rw-ic">${icPoints}</div>
          <h4>Christmas Vouchers</h4>
          <p>Shop 3 times a year and get up to $300.</p>
          <span class="rw-rate">T&amp;Cs apply</span>
        </div>
        <div class="rw-benefit">
          <div class="rw-ic">${icBag}</div>
          <h4>Exclusive Early Access &amp; Offers</h4>
          <p>First to shop new collections.</p>
        </div>
      </div>
      <div class="rw-actions">
        <a class="btn rw-btn" href="account.html">Register now</a>
        <a class="btn rw-btn rw-btn--ghost" href="account.html#login">Login</a>
      </div>
      <button class="member-later" id="memberLater">No thanks</button>
    </div>
  </div>`;
}

function openMemberModal() {
  const m = document.getElementById("memberModal");
  if (m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
}
function closeMemberModal() {
  const m = document.getElementById("memberModal");
  if (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }
  try { sessionStorage.setItem("dm_member_dismissed", "1"); } catch (e) {}
}

function initMemberModal() {
  const modal = document.getElementById("memberModal");
  if (!modal) return;
  const close = document.getElementById("memberClose");
  const overlay = document.getElementById("memberOverlay");
  const later = document.getElementById("memberLater");
  const form = document.getElementById("memberForm");

  [close, overlay, later].forEach(el => el && el.addEventListener("click", closeMemberModal));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMemberModal(); });

  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = (form.querySelector("input") || {}).value || "";
    try { localStorage.setItem("dm_member", "1"); } catch (er) {}
    // Create / update their account so the profile shows membership + coupon
    if (typeof saveAccount === "function") {
      const existing = getAccount() || {};
      saveAccount({
        name: existing.name || "",
        email: email.trim() || existing.email || "",
        member: true,
        memberSince: existing.memberSince || todayAU(),
        vouchers: existing.vouchers || [WELCOME_VOUCHER]
      });
    }
    closeMemberModal();
    showToast("Welcome to Samira Home Decor! Your 10% off one item in your first order is ready 🎉");
  });

  // Auto-show once per session on visit (unless already a member or dismissed)
  let joined = null, dismissed = null;
  try { joined = localStorage.getItem("dm_member"); dismissed = sessionStorage.getItem("dm_member_dismissed"); } catch (e) {}
  if (!joined && !dismissed) {
    const tryShow = () => {
      // Don't stack on top of the country modal, wait until it's closed
      const country = document.getElementById("countryModal");
      if (country && country.classList.contains("open")) { setTimeout(tryShow, 1500); return; }
      openMemberModal();
    };
    setTimeout(tryShow, 480000); // discount / membership modal: 8 minutes
  }
}

/* ============================================================
   Samira Stylera, shopper chat widget (client-side)
   ============================================================ */
const CHAT_QUICK = [
  { label: "🎁 Help me find a gift" },
  { label: "🏠 Décor finds for my home" },
  { label: "✦ Style a room for me" },
  { label: "📦 Shop packaging supplies" },
  { label: "🚚 Track my order" },
  { label: "🌏 Shopping from overseas" },
  { label: "💬 Live chat with Customer Care Team" }
];

/* ---- Help desk (self-service home → FAQs, tracking, returns, message us) ---- */
const SUPPORT_ISSUES = ["Order", "Change or cancel an order", "Shipping", "Returns", "Faulty or damaged item", "Samira Home Decor Account", "Product", "Online Offers", "Gift Cards & Vouchers", "General"];

// FAQ_ITEMS lives in policies.js (not loaded on every page), so fetch it on first use
function dmLoadFaqs(cb) {
  if (typeof FAQ_ITEMS !== "undefined") return cb(FAQ_ITEMS);
  if (window._dmFaqWait) return window._dmFaqWait.push(cb);
  window._dmFaqWait = [cb];
  const s = document.createElement("script");
  s.src = "js/policies.js";
  const done = () => { const list = typeof FAQ_ITEMS !== "undefined" ? FAQ_ITEMS : []; window._dmFaqWait.forEach(f => f(list)); window._dmFaqWait = null; };
  s.onload = done; s.onerror = done;
  document.head.appendChild(s);
}
function dmFaqList(items) {
  if (!items.length) return `<p class="support-lead">No matching answers. Try other words, or <a href="#" onclick="dmMessageTopics();return false">send us a message</a>.</p>`;
  return `<div class="hd-faqs">${items.map(f => `<details class="hd-faq"><summary>${f.q}</summary><div>${f.a}</div></details>`).join("")}</div>`;
}

function renderSupport() {
  const el = document.getElementById("supportBody");
  if (!el) return;
  el.innerHTML = `
    <div class="hd-hero">
      <div class="hd-hi">Hi there 👋</div>
      <div class="hd-how">How can we help?</div>
      <div class="hd-search">
        <input id="hdSearch" type="search" placeholder="Search for answers…" autocomplete="off" aria-label="Search help articles">
      </div>
    </div>
    <div id="hdResults" hidden></div>
    <div id="hdHome">
      <div class="hd-actions">
        <button type="button" class="hd-card" onclick="window.location.href='support.html#ticket'"><span class="hd-ic">🎫</span><div class="hd-card-t"><strong>Raise a support ticket</strong><small>Queries, complaints, orders or other issues</small></div><span class="hd-go">›</span></button>
        <button type="button" class="hd-card" onclick="openLiveChat()"><span class="hd-ic">🟢</span><div class="hd-card-t"><strong>Live chat with our team</strong><small>Chat with a real person, right here</small></div><span class="hd-go">›</span></button>
        <form class="hd-card hd-track" id="hdTrack">
          <span class="hd-ic">🚚</span>
          <div class="hd-card-t"><strong>Track my order</strong><small>Enter your order number (starts with SHD-)</small></div>
          <div class="hd-track-row">
            <input id="hdTrackNo" placeholder="e.g. SHD-100482" aria-label="Order number" required>
            <button type="submit" class="btn btn--primary btn--sm">Track</button>
          </div>
        </form>
        <a class="hd-card" href="returns.html"><span class="hd-ic">↩️</span><div class="hd-card-t"><strong>Returns &amp; exchanges</strong><small>Start a return or check what's eligible</small></div><span class="hd-go">›</span></a>
        <button type="button" class="hd-card" onclick="dmSelectIssue('Change or cancel an order')"><span class="hd-ic">✏️</span><div class="hd-card-t"><strong>Change or cancel an order</strong><small>Tell us quickly, before it ships</small></div><span class="hd-go">›</span></button>
        <button type="button" class="hd-card" onclick="dmMessageTopics()"><span class="hd-ic">📩</span><div class="hd-card-t"><strong>Send us a message</strong><small>We usually reply within a few hours</small></div><span class="hd-go">›</span></button>
      </div>
      <div class="hd-sec">Popular questions</div>
      <div id="hdPopular"><p class="support-lead">Loading…</p></div>
      <a class="support-more" href="policy.html?doc=faq">View all FAQs</a>
    </div>
    <p class="hd-hours">Our team: Mon to Fri 9am to 5:30pm · Sat 10am to 4pm (Adelaide time)</p>`;

  dmLoadFaqs(items => {
    const pop = document.getElementById("hdPopular");
    if (pop) pop.innerHTML = dmFaqList(items.slice(0, 6));
  });

  const search = document.getElementById("hdSearch");
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    const res = document.getElementById("hdResults"), home = document.getElementById("hdHome");
    if (!q) { res.hidden = true; home.hidden = false; return; }
    dmLoadFaqs(items => {
      const words = q.split(/\s+/).filter(w => w.length > 1);
      const plain = s => s.replace(/<[^>]+>/g, " ").toLowerCase();
      const hits = items.filter(f => { const t = plain(f.q + " " + f.a); return words.every(w => t.includes(w)); });
      res.innerHTML = `<div class="hd-sec">${hits.length} result${hits.length === 1 ? "" : "s"}</div>${dmFaqList(hits)}`;
      res.hidden = false; home.hidden = true;
    });
  });

  document.getElementById("hdTrack").addEventListener("submit", (e) => {
    e.preventDefault();
    const no = document.getElementById("hdTrackNo").value.trim();
    if (no) location.href = "track.html?order=" + encodeURIComponent(no);
  });
}
function dmMessageTopics() {
  const el = document.getElementById("supportBody");
  if (!el) return;
  el.innerHTML = `
    <button class="support-back" type="button" onclick="renderSupport()">← Help desk</button>
    <div class="support-title">Leave us a message</div>
    <p class="support-lead">Please select your issue</p>
    <ul class="support-issues">
      ${SUPPORT_ISSUES.map(i => `<li><button type="button" onclick="dmSelectIssue('${i.replace(/'/g, "\\'")}')">${i}<span>›</span></button></li>`).join("")}
    </ul>
    <a class="support-more" href="support.html">Visit the full Support Centre</a>`;
}
function dmTicketComingSoon() {
  window.location.href = "/support.html#ticket";
}

function dmSelectIssue(issue) {
  const el = document.getElementById("supportBody");
  if (!el) return;
  const orderField = /order|return|faulty|shipping/i.test(issue)
    ? `<div class="field"><label>Order number (if you have one)</label><input id="supOrder" placeholder="SHD-"></div>` : "";
  el.innerHTML = `
    <button class="support-back" type="button" onclick="dmMessageTopics()">← All topics</button>
    <div class="support-title">${issue}</div>
    <p class="support-lead">Leave us a message and our team will get back to you shortly.</p>
    <form id="supForm" class="support-form">
      <div class="field"><label>Your name</label><input id="supName" required></div>
      <div class="field"><label>Email</label><input id="supEmail" type="email" required></div>
      ${orderField}
      <div class="field"><label>Message</label><textarea id="supMsg" placeholder="How can we help with your ${issue.toLowerCase()}?" style="min-height:80px" required></textarea></div>
      <button type="submit" class="btn btn--primary btn--block" id="supSend">Send message</button>
      <div class="form-success" id="supSuccess"></div>
    </form>`;
  const f = document.getElementById("supForm");
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("supSend");
    const data = [
      ["Issue", issue],
      ["Name", document.getElementById("supName").value],
      ["Email", document.getElementById("supEmail").value],
      ["Order number", (document.getElementById("supOrder") || {}).value],
      ["Message", document.getElementById("supMsg").value]
    ].filter(d => d[1]);
    btn.disabled = true; btn.textContent = "Sending…";
    try { if (typeof deliverForm === "function") await deliverForm(data, "Samira Home Decor, Support: " + issue); } catch (err) {}
    const ok = document.getElementById("supSuccess");
    if (ok) { ok.classList.add("show"); ok.innerHTML = "Thank you! Your message has been sent, our team will get back to you shortly. 💬"; }
    f.reset(); btn.disabled = false; btn.textContent = "Send message";
  });
}

// Hand off to the Stylera customer support inbox.
function waButton(label) {
  return `<a class="chat-wa" href="contact.html" onclick="openLiveChat();return false;">${IC.chat || "💬"} ${label || "Live chat with Customer Care Team"}</a>`;
}

/* Stylera answers are now provided exclusively by js/stylera-knowledge.js. */

let chatMsgSeq = 0;
let floatingConversation;

function chatAppend(who, html, opts = {}) {
  const body = document.getElementById("chatBody");
  const msg = document.createElement("div");
  msg.className = "chat-msg " + who;
  msg.innerHTML = who === "bot" ? `<span class="chat-avatar sm">${IC.spark}</span><div class="bubble"></div>` : `<div class="bubble"></div>`;
  const bubble=msg.querySelector(".bubble");
  if(html instanceof Node)bubble.append(html);
  else bubble.innerHTML=String(html);
  body.appendChild(msg);

  // Helpfulness rating under bot answers (not the greeting)
  if (who === "bot" && opts.feedback) {
    const id = "fb" + (++chatMsgSeq);
    const fb = document.createElement("div");
    fb.className = "chat-feedback"; fb.id = id;
    fb.innerHTML = `<span>Was this helpful?</span>
      <button type="button" onclick="chatFeedback('${id}',true)" aria-label="Yes">👍</button>
      <button type="button" onclick="chatFeedback('${id}',false)" aria-label="No">👎</button>`;
    body.appendChild(fb);
  }
  body.scrollTop = body.scrollHeight;
}

function chatFeedback(id, good) {
  const fb = document.getElementById(id);
  if (fb) fb.remove();
  if (good) {
    chatAppend("bot", `Wonderful, so glad that helped! 😊 Anything else I can find or style for you?`);
  } else {
    chatAppend("bot", `Thanks for the honesty, I'd like to get you a better answer. Try rephrasing, or I can connect you with a Samira Home Decor customer representative right now:<br>${waButton()}`);
  }
}

let styleraKnowledgeLoading=null;
function ensureStyleraKnowledge(){
  if(window.StyleraKnowledge)return Promise.resolve(window.StyleraKnowledge);
  if(styleraKnowledgeLoading)return styleraKnowledgeLoading;
  styleraKnowledgeLoading=new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.src="/js/stylera-knowledge.js?v=12";
    script.onload=()=>window.StyleraKnowledge?resolve(window.StyleraKnowledge):reject(new Error("Stylera knowledge unavailable"));
    script.onerror=()=>reject(new Error("Stylera knowledge could not load"));
    document.head.append(script);
  }).catch(error=>{styleraKnowledgeLoading=null;throw error});
  return styleraKnowledgeLoading;
}
async function chatSend(text) {
  text=String(text||"").trim();
  if(!text)return;
  const body=document.getElementById("chatBody");
  if(!body)return;
  chatAppend("me",text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"));
  const typing=document.createElement("div");
  typing.className="chat-msg bot";
  typing.innerHTML=`<span class="chat-avatar sm">${IC.spark}</span><div class="bubble typing"><span></span><span></span><span></span></div>`;
  body.appendChild(typing);
  body.scrollTop=body.scrollHeight;
  try{
    const knowledge=await ensureStyleraKnowledge();
    floatingConversation ||= knowledge.createConversation("floating");
    const answer = floatingConversation.answer(text);
    chatAppend("bot", answer, {feedback: !answer.classList.contains("stylera-rating")});
  }catch(error){
    console.error("Stylera knowledge error",error);
    chatAppend("bot",'I couldn’t load my shopping guidance just now. Please try again, or <a href="/support.html#ticket">raise a support ticket</a>. You can also <a href="/stylera-supabase-customer.html">chat with Customer Care</a>.');
  }finally{typing.remove()}
}

function initChat() {
  const giftFab = document.getElementById("giftFab");
  const supportFab = document.getElementById("supportFab");
  const launch = document.getElementById("dmLaunch");
  const panel = document.getElementById("chatPanel");
  const close = document.getElementById("chatClose");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatText");
  const quick = document.getElementById("chatQuick");
  const nudge = document.getElementById("chatNudge");
  const nudgeX = document.getElementById("nudgeX");
  if (!panel) return;
  ensureStyleraKnowledge().catch(error=>console.warn("Stylera guidance will retry on next message",error));

  let greeted = false;
  const hideNudge = () => nudge && nudge.classList.remove("show");
  const tabs = panel.querySelectorAll(".chat-tab");
  const viewChat = document.getElementById("chatViewChat");
  const viewText = document.getElementById("chatViewText");

  const greet = () => {
    if (greeted) return; greeted = true;
    chatAppend("bot", "Hi, I’m Stylera, Samira Home Decor’s AI shopping and customer care assistant. I’m not a human. How can I help today?");
  };
  const switchTab = (name) => {
    tabs.forEach(x => x.classList.toggle("active", x.dataset.tab === name));
    const showSupport = name === "support";
    if (viewChat) viewChat.hidden = showSupport;
    if (viewText) viewText.hidden = !showSupport;
    if (!showSupport) greet();
  };
  const open = (tab) => {
    panel.classList.add("open"); panel.setAttribute("aria-hidden", "false");
    if (launch) launch.classList.add("hidden");
    hideNudge();
    switchTab(tab || "chat");
    if (tab !== "support") setTimeout(() => input && input.focus(), 200);
  };
  const closeFn = () => {
    panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true");
    if (launch) launch.classList.remove("hidden");
  };
  window.openMuseChat = () => { if (!panel.classList.contains("open")) open("chat"); else switchTab("chat"); };
  window.openHelpDesk = () => { renderSupport(); if (!panel.classList.contains("open")) open("support"); else switchTab("support"); };

  if (giftFab) giftFab.addEventListener("click", () => { if (!panel.classList.contains("open")) open("chat"); else switchTab("chat"); });

  if (close) close.addEventListener("click", closeFn);
  document.getElementById("chatEnd")?.addEventListener("click", () => {
    const survey = floatingConversation?.rating();
    if (survey) chatAppend("bot", survey);
    else if (!floatingConversation) closeFn();
    else document.querySelector("#chatBody .stylera-rating")?.scrollIntoView({block:"nearest"});
  });

  // Animated greeting nudge (once per session, if not opened)
  if (nudge && !sessionStorage.getItem("dm_nudged")) {
    setTimeout(() => { if (!panel.classList.contains("open")) nudge.classList.add("show"); }, 4000);
    nudge.addEventListener("click", (e) => { if (e.target !== nudgeX) open("chat"); });
  }
  if (nudgeX) nudgeX.addEventListener("click", (e) => { e.stopPropagation(); hideNudge(); sessionStorage.setItem("dm_nudged", "1"); });

  if (quick) {
    quick.innerHTML = CHAT_QUICK.map(q => `<button type="button" data-q="${q.label}">${q.label}</button>`).join("");
    quick.querySelectorAll("button").forEach(b => b.addEventListener("click", () => chatSend(b.dataset.q)));
  }
  if (form) form.addEventListener("submit", (e) => { e.preventDefault(); chatSend(input.value); input.value = ""; });

  tabs.forEach(t => t.addEventListener("click", () => switchTab(t.dataset.tab)));

  renderSupport();

  // Deep link: any page URL ending in #help opens the help desk
  const helpHash = () => { if (location.hash === "#help") window.openHelpDesk(); };
  helpHash();
  window.addEventListener("hashchange", helpHash);
}

/* ---- Rotating announcement ticker ---- */
function rotateAnnouncements() {
  const track = document.getElementById("announceTrack");
  if (!track || typeof ANNOUNCEMENTS === "undefined" || ANNOUNCEMENTS.length < 2) return;
  // Steady bar: one fixed message, no flashing (set ANNOUNCE_STEADY = false to rotate again)
  if (typeof ANNOUNCE_STEADY === "undefined" || ANNOUNCE_STEADY) {
    track.innerHTML = (window.matchMedia && matchMedia("(max-width: 640px)").matches && typeof ANNOUNCE_MOBILE !== "undefined") ? ANNOUNCE_MOBILE : ANNOUNCE_DESKTOP;
    return;
  }
  let i = 0;
  setInterval(() => {
    i = (i + 1) % ANNOUNCEMENTS.length;
    track.classList.add("out");
    setTimeout(() => {
      track.innerHTML = ANNOUNCEMENTS[i];
      track.classList.remove("out");
    }, 500);
  }, 4500);
}

/* ---- Nav behaviour: mega-menu + mobile toggle ---- */
function wireNav() {
  const catsRow = document.getElementById("navCatsRow");
  const cats = document.getElementById("navCats");
  const toggle = document.getElementById("navToggle");
  const navMain = document.getElementById("navMain");

  if (toggle && navMain) {
    const closeButton = navMain.querySelector(".m-drawer-close");
    const setMobileNav = open => {
      navMain.classList.toggle("open", open);
      navMain.setAttribute("aria-hidden", open ? "false" : "true");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("m-nav-open", open);
      if (open && closeButton) setTimeout(() => closeButton.focus(), 40);
      else if (!open && document.activeElement && navMain.contains(document.activeElement)) toggle.focus();
    };
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "navMain");
    toggle.addEventListener("click", () => setMobileNav(!navMain.classList.contains("open")));
    if (closeButton) closeButton.addEventListener("click", () => setMobileNav(false));
    navMain.addEventListener("click", e => { if (e.target.closest("a")) setMobileNav(false); });
    document.addEventListener("keydown", e => {
      if (!navMain.classList.contains("open")) return;
      if (e.key === "Escape") { e.preventDefault(); setMobileNav(false); return; }
      if (e.key !== "Tab") return;
      const focusable = [...navMain.querySelectorAll('a[href],button:not([disabled])')].filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.addEventListener("resize", () => { if (innerWidth > 960 && navMain.classList.contains("open")) setMobileNav(false); });
  }

  if (cats && catsRow) {
    const items = cats.querySelectorAll("li[data-cat]");
    let closeTimer, pinned = false;
    const openMega = (key) => {
      clearTimeout(closeTimer);
      catsRow.classList.add("mega-open");
      catsRow.querySelectorAll(".mega").forEach(m => m.classList.toggle("active", m.dataset.mega === key));
      items.forEach(li => li.classList.toggle("open", li.dataset.cat === key));
    };
    const doClose = () => {
      pinned = false;
      catsRow.classList.remove("mega-open");
      catsRow.querySelectorAll(".mega").forEach(m => m.classList.remove("active"));
      items.forEach(li => li.classList.remove("open"));
    };
    const closeMega = () => { if (pinned) return; closeTimer = setTimeout(doClose, 160); };
    items.forEach(li => {
      li.addEventListener("mouseenter", () => { if (li.dataset.cat !== "services") pinned = false; openMega(li.dataset.cat); });
      li.addEventListener("mouseleave", closeMega);
      li.querySelector("a").addEventListener("click", (e) => {
        // Services: click toggles the mega open and pins it (stays until you click away)
        if (li.dataset.cat === "services") {
          e.preventDefault();
          if (pinned) { doClose(); } else { pinned = true; openMega("services"); }
          return;
        }
        if (e.currentTarget.getAttribute("href")) return; // real link (Gift Baskets & Hampers → hampers.html)
        e.preventDefault();
        window.location.href = "shop.html?cat=" + encodeURIComponent(MEGA_MENU.find(m => m.key === li.dataset.cat).label);
      });
    });
    catsRow.querySelectorAll(".mega").forEach(m => {
      m.addEventListener("mouseenter", () => { clearTimeout(closeTimer); });
      m.addEventListener("mouseleave", closeMega);
    });
    // Clicking anywhere outside the nav closes a pinned (click-opened) mega
    document.addEventListener("click", (e) => { if (pinned && !catsRow.contains(e.target)) doClose(); });
  }
}


/* Never point a shopper at an empty collection. After the header is in the
   DOM, drop any sub-category link that nothing in the catalogue matches. */
function pruneEmptyMenuLinks() {
  if (typeof PRODUCTS === "undefined" || typeof productMatchesSub !== "function") return;
  const live = PRODUCTS.filter(p => !p.comingSoon);
  const cache = {};
  const has = (sub) => {
    if (!(sub in cache)) cache[sub] = live.some(p => productMatchesSub(p, sub));
    return cache[sub];
  };
  document.querySelectorAll('.mega-col a[href*="sub="], .m-acc-body a[href*="sub="]').forEach(a => {
    let sub = "";
    try { sub = new URLSearchParams(a.getAttribute("href").split("?")[1] || "").get("sub") || ""; } catch (e) {}
    if (sub && !has(sub)) { const li = a.closest("li"); if (li) li.remove(); }
  });
  document.querySelectorAll(".mega-col").forEach(col => {
    if (!col.querySelector("li")) col.remove();
  });
}

document.addEventListener("DOMContentLoaded", function () {
  injectComponents();
  try { pruneEmptyMenuLinks(); } catch (e) { console.warn("menu prune:", e && e.message); }
});

/* ============================================================
   Live chat (Tidio). To change accounts, paste the src from
   Tidio → Settings → Live chat → Installation (manual install).
   Left empty = no live chat loaded (the Help desk still works).
   ============================================================ */
const TIDIO_SRC = ""; // Tidio retired; Stylera guest support is live.
(function () {
  if (!TIDIO_SRC) return;
  // Keep Tidio's own bubble hidden so it doesn't sit on top of our
  // Stylera / Help buttons; it's opened from "Live chat" links instead.
  function wire() {
    var api = window.tidioChatApi;
    if (!api) return;
    api.hide();
    api.on("close", function () { api.hide(); });
    api.on("messageFromOperator", function () { api.show(); api.open(); }); // team replied, pop it open
  }
  if (window.tidioChatApi) window.tidioChatApi.on("ready", wire);
  else document.addEventListener("tidioChat-ready", wire);
  var s = document.createElement("script");
  s.async = true; s.src = TIDIO_SRC;
  document.body ? document.body.appendChild(s) : document.head.appendChild(s);
})();

/* Open live chat with the team. Falls back to the Contact page if Tidio hasn't loaded. */
// Open the same secure customer-support conversation from either Stylera or Help Desk.
window.openLiveChat = function () {
  const panel = document.getElementById("chatPanel");
  if (!panel) { window.location.href = "/stylera-supabase-customer.html"; return; }
  let overlay = document.getElementById("styleraLiveSupport");
  if (!overlay) {
    overlay = document.createElement("section");
    overlay.id = "styleraLiveSupport";
    overlay.setAttribute("aria-label", "Stylera live customer support");
    overlay.style.cssText = "position:absolute;inset:0;z-index:50;display:flex;flex-direction:column;background:#fff;border-radius:inherit;overflow:hidden;";
    const top = document.createElement("div");
    top.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;background:#0b1f3a;color:white;flex-shrink:0;";
    const heading = document.createElement("strong");
    heading.textContent = "Stylera · Customer Care";
    const back = document.createElement("button");
    back.type = "button"; back.textContent = "← Back";
    back.setAttribute("aria-label", "Back to Stylera");
    back.style.cssText = "background:transparent;color:white;border:1px solid #c9a55e;border-radius:8px;padding:7px 10px;cursor:pointer;";
    back.addEventListener("click", () => { overlay.hidden = true; overlay.style.display = "none"; });
    top.append(heading, back);
    const iframe = document.createElement("iframe");
    iframe.src = "/stylera-supabase-customer.html";
    iframe.title = "Live chat with Samira Home Decor customer care";
    iframe.style.cssText = "border:0;width:100%;flex:1;min-height:0;background:white;";
    overlay.append(top, iframe);
    panel.appendChild(overlay);
    // Allow the user to close the original chat panel without losing the guest conversation.
  }
  panel.classList.add("open");
  panel.setAttribute("aria-hidden", "false");
  const launch = document.getElementById("dmLaunch");
  if (launch) launch.classList.add("hidden");
  overlay.hidden = false; overlay.style.display = "flex";
};

/* ---- Product photos: no right-click / drag / long-press save ----
   A deterrent for casual copying; watermarks and the protect-photos
   edge function do the heavy lifting. */
(function () {
  var PHOTO = /assets\/(products|hamper)\//;
  function isPhoto(el) { return el && el.tagName === "IMG" && PHOTO.test(el.currentSrc || el.src || ""); }
  document.addEventListener("contextmenu", function (e) { if (isPhoto(e.target)) e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { if (isPhoto(e.target)) e.preventDefault(); });
  try {
    var s = document.createElement("style");
    s.textContent = 'img[src*="assets/products/"],img[src*="assets/hamper/"]{-webkit-touch-callout:none;-webkit-user-drag:none;user-select:none}';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();




/* Samira rewards panel — joins through existing account verification flow. */
(function(){const link=document.createElement('link');link.rel='stylesheet';link.href='/css/samira-rewards.css?v=4';document.head.append(link);function mount(){const script=document.createElement('script');script.src='/js/samira-rewards.js?v=3';document.body.append(script)}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount()})();
