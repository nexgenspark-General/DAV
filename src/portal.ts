/* DÁV Haute Skincare — Amazon-Inspired Account Portal, ZIP Picker, Live Search,
   Shopify-Inspired Admin Storefront Console, Newsletter & Cookie Consent */

interface StoreProduct {
  name: string;
  badge: string;
  hook: string;
  oldPrice: string;
  price: string;
  saving: string;
  numVal: number;
  img: string;
  tag: string;
  rating: string;
  reviews: number;
  stock?: number;
  category?: string;
}

interface StoreLook {
  name: string;
  img: string;
  price: number;
}

interface UserAddress {
  id: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

type OrderStatus = 'En préparation' | 'Expédiée' | 'En cours de livraison' | 'Livré';

interface OrderItem {
  name: string;
  qty: number;
  unitPrice: number;
  img: string;
}

interface CustomerOrder {
  id: string;
  dateLabel: string;
  timestamp: number;
  status: OrderStatus;
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  recipient: string;
  email: string;
  addressLine: string;
  city: string;
  zip: string;
  country: string;
  cardMask: string;
  items: OrderItem[];
  subtotal: number;
  discountAmt: number;
  promoCode: string;
  shippingFee: number;
  total: number;
}

interface PaymentCard {
  id: string;
  label: string;
  last4: string;
  expiry: string;
}

interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  provider: 'email' | 'google' | 'apple' | 'facebook';
  passwordDigest: string;
  createdAt: string;
  addresses: UserAddress[];
  paymentMethods: PaymentCard[];
  favorites: string[];
}

interface PromoDiscount {
  code: string;
  percent: number;
  active: boolean;
  uses: number;
}

interface StoreSettings {
  storeName: string;
  tagline: string;
  freeShippingGoal: number;
  newsletterDiscount: number;
  enableNewsletter: boolean;
  enableCookies: boolean;
}

interface CookiePrefs {
  saved: boolean;
  essential: boolean;
  personalization: boolean;
  analytics: boolean;
}

interface DeliveryLocation {
  city: string;
  zip: string;
  country: string;
}

interface HelpInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  orderRef: string;
  message: string;
  dateLabel: string;
  status: 'Nouveau' | 'Traité';
}

declare global {
  interface Window {
    DAVStore?: {
      getLooks: () => StoreLook[];
      getItems: () => StoreProduct[];
      setItems: (items: StoreProduct[], favNames?: string[]) => void;
      updateLook: (idx: number, patch: Partial<StoreLook>) => void;
      syncFavorites: (favNames: string[]) => void;
      jumpTo: (idx: number) => void;
      addItemToCart: (item: { name: string; price: string; numVal: number; img: string }) => void;
      applyPromo: (explicitCode?: string) => void;
      openCart: () => void;
      renderCart: () => void;
      showToast: (msg: string) => void;
    };
    DAVPortalBridge?: {
      toggleFav: (item: StoreProduct, isPressed: boolean) => void;
      resolvePromo: (code: string) => number;
      getFreeShipGoal: () => number;
      prefillCheckout: () => void;
      recordOrder: (payload: {
        items: OrderItem[];
        subtotal: number;
        discountAmt: number;
        promoCode: string;
        shippingFee: number;
        total: number;
        recipient: string;
        address: string;
        zip: string;
        city: string;
        cardMask: string;
      }) => string;
      closeAllModals: () => void;
    };
  }
}

const ADMIN_CREDENTIAL_DIGEST = '1b31121d5a661a27632f98630dfc7e04a3137170e2e5840dccc266bdfa251716';

const STORAGE_KEYS = {
  USERS: 'dav_users_v1',
  SESSION: 'dav_session_v1',
  ORDERS: 'dav_orders_v1',
  LOCATION: 'dav_location_v1',
  PRODUCTS: 'dav_products_v1',
  PROMOS: 'dav_promos_v1',
  SETTINGS: 'dav_settings_v1',
  COOKIES: 'dav_cookies_v1',
  NEWSLETTER: 'dav_newsletter_v1',
  INQUIRIES: 'dav_inquiries_v1'
};

/* PURE JS SHA-256 FALLBACK SO VERIFICATION WORKS ON BOTH HTTPS AND LOCALHOST/HTTP */
function sha256HexSync(str: string): string {
  const bytes = new TextEncoder().encode(str);
  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);
  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ]);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const rotr = (n: number, x: number) => (x >>> n) | (x << (32 - n));
  const w = new Uint32Array(64);
  for (let i = 0; i < paddedLen; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = view.getUint32(i + t * 4, false);
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(7, w[t - 15]) ^ rotr(18, w[t - 15]) ^ (w[t - 15] >>> 3);
      const s1 = rotr(17, w[t - 2]) ^ rotr(19, w[t - 2]) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return Array.from(H).map(x => x.toString(16).padStart(8, '0')).join('');
}

function esc(val: unknown): string {
  return String(val ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch] || ch));
}

function safeUrl(u: unknown): string {
  const s = String(u ?? '').trim();
  if (s.startsWith('/') || s.startsWith('https://')) return s;
  return '/images/dav-trio-hero.jpg';
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, val: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    /* ignore storage quota errors */
  }
}

function toast(msg: string): void {
  window.DAVStore?.showToast(msg);
}

/* CRISP INLINE SVG ICONS (NO EMOJIS) */
const ICONS = {
  google: '<svg viewBox="0 0 24 24"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"/></svg>',
  apple: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.4 12.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.7-2.7-.7-1.4 0-2.7.8-3.4 2-.1.2-1.5 2.5-.3 5.9.6 1.6 1.5 3.4 2.7 3.3 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 2-1.6 2.6-3.2.8-1.9 1.1-3.7 1.1-3.8-.1 0-1.3-.5-1.3-2.4zM14.3 6.5c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.6 1 .1 1.9-.5 2.5-1.2z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24"><path fill="#1877F2" d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  box: '<svg viewBox="0 0 24 24"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  card: '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20.5 9C20.5 15 12 20 12 20Z"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
  tag: '<svg viewBox="0 0 24 24"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>',
  users: '<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  percent: '<svg viewBox="0 0 24 24"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
  store: '<svg viewBox="0 0 24 24"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 13l4 4L19 7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.5-3.5" stroke-linecap="round"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><line x1="4" y1="7" x2="20" y2="7" stroke-linecap="round"/><line x1="4" y1="12" x2="20" y2="12" stroke-linecap="round"/><line x1="4" y1="17" x2="20" y2="17" stroke-linecap="round"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/></svg>',
  list: '<svg viewBox="0 0 24 24"><line x1="8" y1="6" x2="21" y2="6" stroke-linecap="round"/><line x1="8" y1="12" x2="21" y2="12" stroke-linecap="round"/><line x1="8" y1="18" x2="21" y2="18" stroke-linecap="round"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>',
  eye: '<svg viewBox="0 0 24 24"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  layers: '<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>',
  copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
};

/* DEFAULT SEED DATA */
const DEFAULT_ORDERS: CustomerOrder[] = [
  {
    id: '#DAV-84920',
    dateLabel: '28 novembre 2026',
    timestamp: Date.now() - 86400000 * 7,
    status: 'En cours de livraison',
    trackingNumber: 'TRK-DAV-948201',
    carrier: 'DÁV Express Priority',
    estimatedDelivery: 'Livraison prévue demain avant 18h00',
    recipient: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    addressLine: '740 5th Avenue, Apt 12B',
    city: 'New York',
    zip: '10019',
    country: 'États-Unis',
    cardMask: 'Visa •••• 4242',
    items: [
      { name: 'Coffret Trio Éclat Suprême', qty: 1, unitPrice: 99, img: '/images/dav-trio-hero.jpg' },
      { name: 'Honey Soap Bi-Phase 200g', qty: 1, unitPrice: 20, img: '/images/dav-soap.jpg' }
    ],
    subtotal: 119,
    discountAmt: 11.90,
    promoCode: 'ECLAT10',
    shippingFee: 0,
    total: 107.10
  },
  {
    id: '#DAV-71204',
    dateLabel: '14 octobre 2026',
    timestamp: Date.now() - 86400000 * 50,
    status: 'Livré',
    trackingNumber: 'TRK-DAV-610492',
    carrier: 'DHL Luxury Courier',
    estimatedDelivery: 'Livré en main propre à la réception',
    recipient: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    addressLine: '740 5th Avenue, Apt 12B',
    city: 'New York',
    zip: '10019',
    country: 'États-Unis',
    cardMask: 'Visa •••• 4242',
    items: [
      { name: 'Double Glutathione Inject 500ml', qty: 1, unitPrice: 55, img: '/images/dav-lotion.jpg' },
      { name: 'Papaya Brightening Oil 300ml', qty: 1, unitPrice: 42, img: '/images/dav-oil.jpg' }
    ],
    subtotal: 97,
    discountAmt: 0,
    promoCode: '',
    shippingFee: 0,
    total: 97.00
  }
];

const DEFAULT_PROMOS: PromoDiscount[] = [
  { code: 'ECLAT10', percent: 10, active: true, uses: 42 },
  { code: 'BIENVENUE15', percent: 15, active: true, uses: 19 },
  { code: 'VIP10', percent: 10, active: true, uses: 14 },
  { code: 'CUTE10', percent: 10, active: true, uses: 8 }
];

const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'DÁV Haute Skincare',
  tagline: 'L\'Alchimie de la Haute Beauté Dermatologique',
  freeShippingGoal: 65,
  newsletterDiscount: 15,
  enableNewsletter: true,
  enableCookies: true
};

/* INITIALIZE STATE */
function hydrateProducts(): StoreProduct[] {
  const baseItems = window.DAVStore?.getItems() || [];
  const saved = readJson<StoreProduct[] | null>(STORAGE_KEYS.PRODUCTS, null);
  if (saved && saved.length > 0) {
    return saved.map((p, idx) => ({
      ...p,
      stock: typeof p.stock === 'number' ? p.stock : 24 + ((idx * 7) % 35),
      category: p.category || inferCategory(p.name, p.tag)
    }));
  }
  return baseItems.map((p, idx) => ({
    ...p,
    stock: 28 + ((idx * 9) % 40),
    category: inferCategory(p.name, p.tag)
  }));
}

function inferCategory(name: string, tag = ''): string {
  const txt = `${name} ${tag}`.toLowerCase();
  if (txt.includes('coffret') || txt.includes('duo')) return 'coffret';
  if (txt.includes('huile') || txt.includes('oil') || txt.includes('pipette')) return 'huile';
  if (txt.includes('savon') || txt.includes('soap') || txt.includes('marbre')) return 'savon';
  if (txt.includes('accessoire') || txt.includes('pinceau') || txt.includes('gua') || txt.includes('pompe') || txt.includes('lanterne')) return 'accessoire';
  return 'lait';
}

let users: UserAccount[] = readJson<UserAccount[]>(STORAGE_KEYS.USERS, [
  {
    id: 'usr-sophie',
    fullName: 'Sophie Martin',
    email: 'sophie.martin@example.com',
    phone: '+1 (212) 555-0194',
    provider: 'email',
    passwordDigest: sha256HexSync('dav-user:sophie123'),
    createdAt: '2026-09-12',
    addresses: [
      {
        id: 'addr-1',
        fullName: 'Sophie Martin',
        phone: '+1 (212) 555-0194',
        street: '740 5th Avenue, Apt 12B',
        city: 'New York',
        zip: '10019',
        country: 'États-Unis',
        isDefault: true
      }
    ],
    paymentMethods: [{ id: 'pm-1', label: 'Visa Premier', last4: '4242', expiry: '09/29' }],
    favorites: ['Coffret Trio Éclat Suprême']
  }
]);

let session: { role: 'guest' | 'customer' | 'admin'; userId?: string } = readJson(STORAGE_KEYS.SESSION, { role: 'guest' });
let orders: CustomerOrder[] = readJson<CustomerOrder[]>(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS);
let locationState: DeliveryLocation = readJson<DeliveryLocation>(STORAGE_KEYS.LOCATION, {
  city: 'New York',
  zip: '10019',
  country: 'États-Unis'
});
let products: StoreProduct[] = hydrateProducts();
let promos: PromoDiscount[] = readJson<PromoDiscount[]>(STORAGE_KEYS.PROMOS, DEFAULT_PROMOS);
let settings: StoreSettings = readJson<StoreSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
let cookiePrefs: CookiePrefs = readJson<CookiePrefs>(STORAGE_KEYS.COOKIES, {
  saved: false,
  essential: true,
  personalization: true,
  analytics: true
});
let newsletterDismissed = readJson<boolean>(STORAGE_KEYS.NEWSLETTER, false);
let inquiries: HelpInquiry[] = readJson<HelpInquiry[]>(STORAGE_KEYS.INQUIRIES, []);

/* ACTIVE UI STATE */
let activeAuthTab: 'signin' | 'register' | 'admin' = 'signin';
let activeProviderPending: 'google' | 'apple' | 'facebook' | null = null;
let registrationConfirmUser: UserAccount | null = null;
let activeAccountTab: 'hub' | 'orders' | 'tracking' | 'addresses' | 'security' | 'wishlist' = 'hub';
let inspectedOrderId: string | null = null;
let trackingOrderId: string | null = null;
let adminTab: 'home' | 'orders' | 'products' | 'inventory' | 'customers' | 'discounts' | 'store' = 'home';
let adminOrderFilter = 'all';
let adminSelectedOrderId: string | null = null;
let adminEditingProductIndex: number | null = null;
let adminAddingProduct = false;
let adminSearchQuery = '';
let adminProductView: 'grid' | 'table' = 'grid';
let adminHomePeriod: '7d' | '30d' | '90d' = '7d';
let adminProdCategory = 'all';
let adminSelectedCustomerId: string | null = null;

function currentUser(): UserAccount | null {
  if (session.role !== 'customer' || !session.userId) return null;
  return users.find(u => u.id === session.userId) || null;
}

function saveAll(): void {
  writeJson(STORAGE_KEYS.USERS, users);
  writeJson(STORAGE_KEYS.SESSION, session);
  writeJson(STORAGE_KEYS.ORDERS, orders);
  writeJson(STORAGE_KEYS.LOCATION, locationState);
  writeJson(STORAGE_KEYS.PRODUCTS, products);
  writeJson(STORAGE_KEYS.PROMOS, promos);
  writeJson(STORAGE_KEYS.SETTINGS, settings);
  writeJson(STORAGE_KEYS.INQUIRIES, inquiries);
}

function syncStorefrontCatalog(): void {
  const user = currentUser();
  const favs = user ? user.favorites : [];
  window.DAVStore?.setItems(products, favs);
  const looks = window.DAVStore?.getLooks();
  if (looks) {
    products.slice(0, 6).forEach((p, idx) => {
      if (idx % 2 === 0) {
        const lookIdx = Math.floor(idx / 2);
        if (looks[lookIdx]) {
          window.DAVStore?.updateLook(lookIdx, { price: p.numVal });
        }
      }
    });
  }
  window.DAVStore?.renderCart();
}

function updateHeaderUI(): void {
  const user = currentUser();
  const greetEl = document.getElementById('headerUserGreeting');
  const zipSubEl = document.getElementById('headerZipSub');
  const zipValEl = document.getElementById('headerZipVal');

  if (greetEl) {
    if (session.role === 'admin') {
      greetEl.textContent = 'Direction DÁV (Connectée)';
    } else if (user) {
      const first = user.fullName.split(' ')[0] || user.fullName;
      greetEl.textContent = `Bonjour, ${first}`;
    } else {
      greetEl.textContent = 'Bonjour, Identifiez-vous';
    }
  }

  const mobileZipEl = document.getElementById('mobileZipSubVal');
  if (zipSubEl && zipValEl) {
    if (user) {
      const first = user.fullName.split(' ')[0] || '';
      const defAddr = user.addresses.find(a => a.isDefault) || user.addresses[0];
      zipSubEl.textContent = `Livrer à ${first}`;
      zipValEl.textContent = defAddr ? `${defAddr.city} ${defAddr.zip}` : `${locationState.city} ${locationState.zip}`;
      if (mobileZipEl) mobileZipEl.textContent = defAddr ? defAddr.zip : locationState.zip;
    } else {
      zipSubEl.textContent = 'Livrer à';
      zipValEl.textContent = `${locationState.city} ${locationState.zip}`;
      if (mobileZipEl) mobileZipEl.textContent = locationState.zip;
    }
  }
}

/* =========================================================
   MOUNT OVERLAYS INTO #davPortalsRoot
   ========================================================= */
const root = document.getElementById('davPortalsRoot');
if (root) {
  root.innerHTML = `
    <!-- ZIP / LOCATION MODAL -->
    <div class="dav-modal-backdrop" id="zipModal">
      <div class="dav-modal-card" role="dialog" aria-modal="true" aria-label="Choisissez votre lieu de livraison">
        <div class="dav-modal-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:var(--gold-dark);display:inline-flex;">${ICONS.pin}</span>
            <h3 class="serif" style="font-size:20px;font-weight:700;">Choisissez votre lieu de livraison</h3>
          </div>
          <button type="button" class="close-drawer" id="closeZipModalBtn" aria-label="Fermer">&times;</button>
        </div>
        <div class="dav-modal-body" id="zipModalBody"></div>
      </div>
    </div>

    <!-- AMAZON AUTH / SIGN IN / CREATE ACCOUNT / ADMIN LOGIN MODAL -->
    <div class="dav-modal-backdrop" id="authModal">
      <div class="dav-modal-card" role="dialog" aria-modal="true" aria-label="Compte DÁV">
        <div class="dav-modal-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <img src="/assets/aistudio/IMG_2027_853c9289.jpeg" alt="DÁV" style="height:24px;mix-blend-mode:multiply;">
            <span style="font-size:13px;font-weight:700;color:var(--mid);">Compte &amp; Accès</span>
          </div>
          <button type="button" class="close-drawer" id="closeAuthModalBtn" aria-label="Fermer">&times;</button>
        </div>
        <div class="dav-modal-body" id="authModalBody"></div>
      </div>
    </div>

    <!-- AMAZON FULL ACCOUNT HUB (ORDERS, TRACKING, ADDRESSES, PAYMENTS, WISHLIST) -->
    <div class="dav-modal-backdrop" id="accountPortalModal">
      <div class="dav-modal-card wide-portal" role="dialog" aria-modal="true" aria-label="Votre Compte DÁV">
        <div class="dav-modal-head" id="accountPortalHead"></div>
        <div class="dav-modal-body" id="accountPortalBody"></div>
      </div>
    </div>

    <!-- MOBILE NAVIGATION DRAWER -->
    <div class="mob-nav-backdrop" id="mobileNavBackdrop"></div>
    <aside class="mob-nav-drawer" id="mobileNavDrawer" role="dialog" aria-modal="true" aria-label="Menu de navigation mobile DÁV">
      <div class="mob-nav-head">
        <div style="display:flex;align-items:center;gap:10px;min-width:0;">
          <img src="/assets/aistudio/IMG_2027_853c9289.jpeg" alt="DÁV Haute Skincare" style="height:24px;width:auto;mix-blend-mode:multiply;">
          <span style="font-size:12px;font-weight:700;color:var(--mid);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" id="mobNavGreeting">Menu Boutique</span>
        </div>
        <button type="button" class="close-drawer" id="closeMobileNavBtn" aria-label="Fermer le menu">&times;</button>
      </div>
      <div class="mob-nav-body" id="mobileNavBody"></div>
    </aside>

    <!-- GESTION BOUTIQUE CONSOLE -->
    <div class="shopify-overlay" id="shopifyAdminOverlay" role="dialog" aria-modal="true" aria-label="Gestion Boutique DÁV"></div>

    <!-- CENTRE D'AIDE & CONTACT MODAL -->
    <div class="dav-modal-backdrop" id="helpCenterModal">
      <div class="dav-modal-card" role="dialog" aria-modal="true" aria-label="Centre d'aide et Contact DÁV">
        <div class="dav-modal-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="color:var(--gold-dark);display:inline-flex;width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:1.9;">${ICONS.mail}</span>
            <h3 class="serif" style="font-size:21px;font-weight:700;">Centre d'aide &amp; Contact</h3>
          </div>
          <button type="button" class="close-drawer" id="closeHelpModalBtn" aria-label="Fermer">&times;</button>
        </div>
        <div class="dav-modal-body" id="helpCenterBody"></div>
      </div>
    </div>

    <!-- NEWSLETTER VIP MODAL -->
    <div class="dav-modal-backdrop" id="newsletterModal">
      <div class="dav-modal-card newsletter-split" role="dialog" aria-modal="true" aria-label="Newsletter DÁV">
        <div class="nl-split" id="newsletterModalBody"></div>
      </div>
    </div>

    <!-- COOKIE CONSENT POPUP -->
    <div class="cookie-popup" id="cookieBanner" role="dialog" aria-label="Préférences de confidentialité">
      <div class="cookie-head">
        ${ICONS.shield}
        <span>Confidentialité &amp; Cookies DÁV</span>
      </div>
      <p class="cookie-text">
        Nous utilisons des cookies pour mémoriser votre panier, votre code postal et personnaliser votre rituel beauté en toute sécurité.
      </p>
      <div class="cookie-actions">
        <button type="button" class="dav-btn-primary" style="flex:1;height:36px;font-size:12px;" id="cookieAcceptAllBtn">Tout accepter</button>
        <button type="button" class="dav-btn-outline" style="height:36px;" id="cookieCustomizeBtn">Personnaliser</button>
        <button type="button" class="dav-btn-outline" style="height:36px;" id="cookieRejectBtn">Refuser</button>
      </div>
      <div class="cookie-prefs-panel" id="cookiePrefsPanel">
        <div class="cookie-toggle-row">
          <span>Cookies essentiels (panier &amp; session)</span>
          <strong style="color:var(--sage);">Toujours actif</strong>
        </div>
        <label class="cookie-toggle-row">
          <span>Préférences d'adresse &amp; code postal</span>
          <input type="checkbox" id="cookiePrefPersonal" checked>
        </label>
        <label class="cookie-toggle-row">
          <span>Mesure d'audience &amp; offres privées</span>
          <input type="checkbox" id="cookiePrefAnalytics" checked>
        </label>
        <button type="button" class="dav-btn-dark" style="height:34px;margin-top:4px;" id="cookieSavePrefsBtn">Enregistrer mes choix</button>
      </div>
    </div>
  `;
}

/* =========================================================
   ZIP CODE PICKER MODAL
   ========================================================= */
function openZipModal(): void {
  const modal = document.getElementById('zipModal');
  const body = document.getElementById('zipModalBody');
  if (!modal || !body) return;

  const user = currentUser();
  const savedAddressesHtml = user && user.addresses.length
    ? `
      <div style="margin-bottom:16px;">
        <div style="font-size:12px;font-weight:700;color:var(--mid);margin-bottom:8px;">Vos adresses enregistrées</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${user.addresses.map(a => `
            <button type="button" class="dav-btn-outline zip-saved-pick" data-city="${esc(a.city)}" data-zip="${esc(a.zip)}" data-country="${esc(a.country)}" style="justify-content:space-between;height:auto;padding:10px 12px;text-align:left;">
              <span><strong>${esc(a.fullName)}</strong> · ${esc(a.street)}, ${esc(a.city)} ${esc(a.zip)}</span>
              ${a.isDefault ? '<span style="font-size:11px;color:var(--sage);font-weight:700;">Par défaut</span>' : ''}
            </button>
          `).join('')}
        </div>
      </div>
    `
    : '';

  body.innerHTML = `
    <p style="font-size:12.5px;color:var(--mid);margin-bottom:14px;line-height:1.45;">
      Les options et délais de livraison express varient selon votre code postal et votre ville.
    </p>
    ${savedAddressesHtml}
    <form id="zipForm">
      <div class="dav-grid-2">
        <div class="dav-field">
          <label for="zipCodeInput">Code postal (ZIP)</label>
          <input class="dav-input" id="zipCodeInput" required value="${esc(locationState.zip)}" placeholder="Ex: 10019 ou 75008">
        </div>
        <div class="dav-field">
          <label for="zipCityInput">Ville</label>
          <input class="dav-input" id="zipCityInput" required value="${esc(locationState.city)}" placeholder="Ex: New York, Paris">
        </div>
      </div>
      <div class="dav-field">
        <label for="zipCountryInput">Pays / Région</label>
        <select class="dav-select" id="zipCountryInput">
          ${['États-Unis', 'France', 'Canada', 'Belgique', 'Suisse', 'Côte d\'Ivoire', 'Sénégal', 'Royaume-Uni'].map(c =>
            `<option value="${esc(c)}" ${locationState.country === c ? 'selected' : ''}>${esc(c)}</option>`
          ).join('')}
        </select>
      </div>
      <button type="submit" class="dav-btn-primary">Appliquer ce lieu de livraison</button>
    </form>
    <div class="dav-divider">Raccourcis rapides</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;">
      ${[
        { city: 'New York', zip: '10019', country: 'États-Unis' },
        { city: 'Paris', zip: '75008', country: 'France' },
        { city: 'Montréal', zip: 'H3B 2Y5', country: 'Canada' },
        { city: 'Abidjan', zip: '01 BP', country: 'Côte d\'Ivoire' }
      ].map(p => `
        <button type="button" class="dav-btn-outline zip-preset-btn" data-city="${esc(p.city)}" data-zip="${esc(p.zip)}" data-country="${esc(p.country)}">
          ${esc(p.city)} · ${esc(p.zip)}
        </button>
      `).join('')}
    </div>
  `;

  body.querySelectorAll<HTMLButtonElement>('.zip-saved-pick, .zip-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      locationState = {
        city: btn.dataset.city || 'New York',
        zip: btn.dataset.zip || '10019',
        country: btn.dataset.country || 'États-Unis'
      };
      saveAll();
      updateHeaderUI();
      modal.classList.remove('open');
      toast(`Lieu de livraison mis à jour : ${locationState.city} ${locationState.zip}`);
    });
  });

  body.querySelector('#zipForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const zip = (document.getElementById('zipCodeInput') as HTMLInputElement).value.trim();
    const city = (document.getElementById('zipCityInput') as HTMLInputElement).value.trim();
    const country = (document.getElementById('zipCountryInput') as HTMLSelectElement).value;
    if (!zip || !city) return;
    locationState = { city, zip, country };
    saveAll();
    updateHeaderUI();
    modal.classList.remove('open');
    toast(`Livraison configurée sur ${city} (${zip}).`);
  });

  modal.classList.add('open');
}

/* =========================================================
   LIVE AMAZON SEARCH BAR
   ========================================================= */
function setupSearchBar(): void {
  const input = document.getElementById('searchInput') as HTMLInputElement | null;
  const catSel = document.getElementById('searchCatSelect') as HTMLSelectElement | null;
  const dropdown = document.getElementById('searchDropdown');
  const submitBtn = document.getElementById('searchSubmitBtn');
  if (!input || !catSel || !dropdown || !submitBtn) return;

  const renderResults = (openIfEmpty = false) => {
    const q = input.value.trim().toLowerCase();
    const cat = catSel.value;
    if (!q && !openIfEmpty) {
      dropdown.classList.remove('open');
      return;
    }
    const matches = products
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        const itemCat = item.category || inferCategory(item.name, item.tag);
        const catOk = cat === 'all' || itemCat === cat;
        const textOk = !q || `${item.name} ${item.hook} ${item.badge} ${item.tag}`.toLowerCase().includes(q);
        return catOk && textOk;
      });

    if (matches.length === 0) {
      dropdown.innerHTML = `<div style="padding:16px;font-size:13px;color:var(--mid);text-align:center;">Aucun soin trouvé pour « ${esc(input.value)} ».</div>`;
    } else {
      dropdown.innerHTML = matches.slice(0, 7).map(({ item, idx }) => `
        <div class="amz-search-item" data-idx="${idx}">
          <div class="amz-search-thumb"><img src="${safeUrl(item.img)}" alt="${esc(item.name)}"></div>
          <div class="amz-search-meta">
            <div class="amz-search-title">${esc(item.name)}</div>
            <div class="amz-search-sub">${esc(item.badge)} · ${esc(item.rating)}/5 (${esc(item.reviews)} avis)</div>
          </div>
          <div class="amz-search-price">$${item.numVal.toFixed(2)} USD</div>
        </div>
      `).join('');

      dropdown.querySelectorAll<HTMLElement>('.amz-search-item').forEach(row => {
        row.addEventListener('click', () => {
          const idx = parseInt(row.dataset.idx || '0', 10);
          window.DAVStore?.jumpTo(Math.min(5, Math.floor(idx / 2)));
          dropdown.classList.remove('open');
          input.blur();
          toast(`${products[idx]?.name || 'Produit'} affiché sur la scène 3D.`);
        });
      });
    }
    dropdown.classList.add('open');
  };

  input.addEventListener('input', () => renderResults(false));
  input.addEventListener('focus', () => {
    if (input.value.trim() || catSel.value !== 'all') renderResults(true);
  });
  catSel.addEventListener('change', () => renderResults(true));
  submitBtn.addEventListener('click', () => renderResults(true));

  document.addEventListener('click', e => {
    const target = e.target as HTMLElement;
    if (!target.closest('.amz-search-wrap')) {
      dropdown.classList.remove('open');
    }
  });
}

/* =========================================================
   AMAZON-STYLE AUTH MODAL (SIGN IN / REGISTER / SOCIAL / ADMIN)
   ========================================================= */
function openAuthModal(defaultTab: 'signin' | 'register' | 'admin' = 'signin'): void {
  activeAuthTab = defaultTab;
  activeProviderPending = null;
  registrationConfirmUser = null;
  renderAuthModal();
  document.getElementById('authModal')?.classList.add('open');
}

function renderAuthModal(errorMsg = ''): void {
  const body = document.getElementById('authModalBody');
  if (!body) return;

  if (registrationConfirmUser) {
    const u = registrationConfirmUser;
    const def = u.addresses[0];
    body.innerHTML = `
      <div class="dav-success-box">
        <div style="width:48px;height:48px;border-radius:50%;background:#16a34a;color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;">
          <span style="width:24px;height:24px;display:inline-flex;">${ICONS.check}</span>
        </div>
        <h3 class="serif" style="font-size:24px;font-weight:700;color:#14532d;">Compte DÁV créé avec succès</h3>
        <p style="font-size:13px;color:#166534;margin-top:6px;line-height:1.45;">
          Bienvenue <strong>${esc(u.fullName)}</strong>. Votre espace client DÁV est prêt avec vos coordonnées et votre adresse de livraison par défaut.
        </p>
        <div style="background:#ffffff;border:1px solid #bbf7d0;border-radius:10px;padding:12px;margin:14px 0;text-align:left;font-size:12px;color:var(--ink);line-height:1.5;">
          <div><strong>E-mail :</strong> ${esc(u.email)}</div>
          <div><strong>Téléphone :</strong> ${esc(u.phone || 'Non renseigné')}</div>
          ${def ? `<div><strong>Adresse :</strong> ${esc(def.street)}, ${esc(def.city)} ${esc(def.zip)} (${esc(def.country)})</div>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button type="button" class="dav-btn-primary" id="goAccountAfterRegBtn">Accéder à Mon Compte &amp; Commandes</button>
          <button type="button" class="dav-btn-outline" id="continueShopAfterRegBtn" style="width:100%;">Continuer mes achats</button>
        </div>
      </div>
    `;
    body.querySelector('#goAccountAfterRegBtn')?.addEventListener('click', () => {
      document.getElementById('authModal')?.classList.remove('open');
      openAccountPortal('hub');
    });
    body.querySelector('#continueShopAfterRegBtn')?.addEventListener('click', () => {
      document.getElementById('authModal')?.classList.remove('open');
    });
    return;
  }

  if (activeProviderPending) {
    const providerTitle = activeProviderPending === 'google'
      ? 'Google'
      : activeProviderPending === 'apple'
        ? 'Apple ID'
        : 'Facebook';
    body.innerHTML = `
      <div style="margin-bottom:14px;">
        <button type="button" class="dav-btn-outline" id="backFromProviderBtn" style="height:32px;font-size:11.5px;">&larr; Retour aux options</button>
      </div>
      <h3 class="serif" style="font-size:22px;font-weight:700;margin-bottom:6px;">Continuer avec ${esc(providerTitle)}</h3>
      <p style="font-size:12.5px;color:var(--mid);margin-bottom:16px;">
        Confirmez votre profil ${esc(providerTitle)} pour accéder à votre espace DÁV et au suivi de vos commandes.
      </p>
      ${errorMsg ? `<div class="dav-err-box">${esc(errorMsg)}</div>` : ''}
      <form id="socialProviderForm">
        <div class="dav-field">
          <label for="provFullName">Nom complet</label>
          <input class="dav-input" id="provFullName" required placeholder="Ex: Camille Laurent" value="Camille Laurent">
        </div>
        <div class="dav-field">
          <label for="provEmail">Adresse e-mail ${esc(providerTitle)}</label>
          <input class="dav-input" id="provEmail" type="email" required placeholder="camille@example.com" value="camille.laurent@example.com">
        </div>
        <div class="dav-grid-2">
          <div class="dav-field">
            <label for="provCity">Ville</label>
            <input class="dav-input" id="provCity" required value="${esc(locationState.city)}">
          </div>
          <div class="dav-field">
            <label for="provZip">Code postal (ZIP)</label>
            <input class="dav-input" id="provZip" required value="${esc(locationState.zip)}">
          </div>
        </div>
        <button type="submit" class="dav-btn-primary">Valider et connecter avec ${esc(providerTitle)}</button>
      </form>
    `;
    body.querySelector('#backFromProviderBtn')?.addEventListener('click', () => {
      activeProviderPending = null;
      renderAuthModal();
    });
    body.querySelector('#socialProviderForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const fullName = (document.getElementById('provFullName') as HTMLInputElement).value.trim();
      const email = (document.getElementById('provEmail') as HTMLInputElement).value.trim().toLowerCase();
      const city = (document.getElementById('provCity') as HTMLInputElement).value.trim() || locationState.city;
      const zip = (document.getElementById('provZip') as HTMLInputElement).value.trim() || locationState.zip;
      if (!fullName || !email) {
        renderAuthModal('Veuillez renseigner votre nom et adresse e-mail.');
        return;
      }
      completeCustomerAuth({
        fullName,
        email,
        phone: '+1 (555) 018-4420',
        street: 'Adresse principale',
        city,
        zip,
        country: locationState.country,
        provider: activeProviderPending || 'google',
        password: ''
      }, true);
    });
    return;
  }

  const tabsHtml = `
    <div class="dav-seg-tabs" role="tablist">
      <button type="button" class="${activeAuthTab === 'signin' ? 'active' : ''}" data-auth-tab="signin">S'identifier</button>
      <button type="button" class="${activeAuthTab === 'register' ? 'active' : ''}" data-auth-tab="register">Créer un compte</button>
      <button type="button" class="${activeAuthTab === 'admin' ? 'active' : ''}" data-auth-tab="admin">Accès Direction</button>
    </div>
  `;

  if (activeAuthTab === 'signin') {
    body.innerHTML = `
      ${tabsHtml}
      <h3 class="serif" style="font-size:23px;font-weight:700;margin-bottom:4px;">S'identifier</h3>
      <p style="font-size:12px;color:var(--mid);margin-bottom:14px;">Accédez à vos commandes, livraisons, adresses et listes d'envies.</p>
      ${errorMsg ? `<div class="dav-err-box">${esc(errorMsg)}</div>` : ''}
      <form id="signinForm">
        <div class="dav-field">
          <label for="loginIdentifier">E-mail, téléphone ou identifiant</label>
          <input class="dav-input" id="loginIdentifier" required placeholder="sophie.martin@example.com ou admin">
        </div>
        <div class="dav-field">
          <label for="loginPassword">Mot de passe</label>
          <input class="dav-input" id="loginPassword" type="password" required placeholder="Votre mot de passe">
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:12px;">
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
            <input type="checkbox" checked> Rester connecté(e)
          </label>
          <button type="button" id="demoCustomerBtn" style="color:var(--gold-dark);font-weight:700;text-decoration:underline;">Compte démo client</button>
        </div>
        <button type="submit" class="dav-btn-primary">Se connecter</button>
      </form>
      <p style="font-size:11px;color:var(--dim);margin-top:10px;line-height:1.4;">
        En continuant, vous acceptez les conditions d'utilisation et la politique de confidentialité de DÁV Haute Skincare.
      </p>
      <div class="dav-divider">Ou continuer en un clic</div>
      <div class="social-providers-grid">
        <button type="button" class="social-btn" data-provider="google">${ICONS.google}<span>Google</span></button>
        <button type="button" class="social-btn" data-provider="apple">${ICONS.apple}<span>Apple ID</span></button>
        <button type="button" class="social-btn" data-provider="facebook">${ICONS.facebook}<span>Facebook</span></button>
        <button type="button" class="social-btn" id="focusEmailRegBtn">${ICONS.mail}<span>Par E-mail</span></button>
      </div>
      <div class="dav-divider">Nouveau chez DÁV ?</div>
      <button type="button" class="dav-btn-outline" id="switchToRegisterBtn" style="width:100%;height:40px;">Créer votre compte DÁV</button>
    `;

    body.querySelector('#signinForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const idVal = (document.getElementById('loginIdentifier') as HTMLInputElement).value.trim();
      const pwVal = (document.getElementById('loginPassword') as HTMLInputElement).value;
      handleSignIn(idVal, pwVal);
    });
    body.querySelector('#demoCustomerBtn')?.addEventListener('click', () => {
      const demo = users[0];
      if (demo) {
        session = { role: 'customer', userId: demo.id };
        saveAll();
        updateHeaderUI();
        syncStorefrontCatalog();
        document.getElementById('authModal')?.classList.remove('open');
        openAccountPortal('hub');
        toast(`Connecté en tant que ${demo.fullName}`);
      }
    });
    body.querySelector('#focusEmailRegBtn')?.addEventListener('click', () => {
      activeAuthTab = 'register';
      renderAuthModal();
    });
    body.querySelector('#switchToRegisterBtn')?.addEventListener('click', () => {
      activeAuthTab = 'register';
      renderAuthModal();
    });
    body.querySelectorAll<HTMLButtonElement>('[data-provider]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeProviderPending = btn.dataset.provider as 'google' | 'apple' | 'facebook';
        renderAuthModal();
      });
    });
  } else if (activeAuthTab === 'register') {
    body.innerHTML = `
      ${tabsHtml}
      <h3 class="serif" style="font-size:23px;font-weight:700;margin-bottom:4px;">Créer un compte</h3>
      <p style="font-size:12px;color:var(--mid);margin-bottom:14px;">Renseignez vos coordonnées pour activer la livraison express et le suivi.</p>
      ${errorMsg ? `<div class="dav-err-box">${esc(errorMsg)}</div>` : ''}
      <form id="registerForm">
        <div class="dav-field">
          <label for="regName">Nom complet *</label>
          <input class="dav-input" id="regName" required placeholder="Prénom et Nom">
        </div>
        <div class="dav-grid-2">
          <div class="dav-field">
            <label for="regEmail">Adresse e-mail *</label>
            <input class="dav-input" id="regEmail" type="email" required placeholder="nom@exemple.com">
          </div>
          <div class="dav-field">
            <label for="regPhone">Numéro de téléphone *</label>
            <input class="dav-input" id="regPhone" type="tel" required placeholder="+1 555 234 5678">
          </div>
        </div>
        <div class="dav-field">
          <label for="regStreet">Adresse complète *</label>
          <input class="dav-input" id="regStreet" required placeholder="N° et nom de rue, appartement">
        </div>
        <div class="dav-grid-2">
          <div class="dav-field">
            <label for="regCity">Ville *</label>
            <input class="dav-input" id="regCity" required placeholder="Ex: New York, Paris">
          </div>
          <div class="dav-field">
            <label for="regZip">Code postal (ZIP) *</label>
            <input class="dav-input" id="regZip" required placeholder="Ex: 10019">
          </div>
        </div>
        <div class="dav-field">
          <label for="regCountry">Pays *</label>
          <select class="dav-select" id="regCountry">
            ${['États-Unis', 'France', 'Canada', 'Belgique', 'Suisse', 'Côte d\'Ivoire', 'Sénégal', 'Maroc', 'Royaume-Uni'].map(c =>
              `<option value="${esc(c)}" ${locationState.country === c ? 'selected' : ''}>${esc(c)}</option>`
            ).join('')}
          </select>
        </div>
        <div class="dav-grid-2">
          <div class="dav-field">
            <label for="regPassword">Mot de passe *</label>
            <input class="dav-input" id="regPassword" type="password" minlength="6" required placeholder="6 caractères min.">
          </div>
          <div class="dav-field">
            <label for="regPassword2">Confirmer *</label>
            <input class="dav-input" id="regPassword2" type="password" minlength="6" required placeholder="Répéter le mot de passe">
          </div>
        </div>
        <button type="submit" class="dav-btn-primary">Créer votre compte DÁV</button>
      </form>
      <div class="dav-divider">Inscription rapide</div>
      <div class="social-providers-grid">
        <button type="button" class="social-btn" data-provider="google">${ICONS.google}<span>Google</span></button>
        <button type="button" class="social-btn" data-provider="apple">${ICONS.apple}<span>Apple ID</span></button>
        <button type="button" class="social-btn" data-provider="facebook">${ICONS.facebook}<span>Facebook</span></button>
        <button type="button" class="social-btn" id="goToSignInBtn">${ICONS.mail}<span>Déjà inscrit(e)</span></button>
      </div>
    `;

    body.querySelector('#registerForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const fullName = (document.getElementById('regName') as HTMLInputElement).value.trim();
      const email = (document.getElementById('regEmail') as HTMLInputElement).value.trim().toLowerCase();
      const phone = (document.getElementById('regPhone') as HTMLInputElement).value.trim();
      const street = (document.getElementById('regStreet') as HTMLInputElement).value.trim();
      const city = (document.getElementById('regCity') as HTMLInputElement).value.trim();
      const zip = (document.getElementById('regZip') as HTMLInputElement).value.trim();
      const country = (document.getElementById('regCountry') as HTMLSelectElement).value;
      const pw1 = (document.getElementById('regPassword') as HTMLInputElement).value;
      const pw2 = (document.getElementById('regPassword2') as HTMLInputElement).value;

      if (!fullName || !email || !phone || !street || !city || !zip) {
        renderAuthModal('Veuillez remplir tous les champs obligatoires.');
        return;
      }
      if (pw1.length < 6) {
        renderAuthModal('Le mot de passe doit contenir au moins 6 caractères.');
        return;
      }
      if (pw1 !== pw2) {
        renderAuthModal('Les mots de passe ne correspondent pas.');
        return;
      }
      if (users.some(u => u.email === email)) {
        renderAuthModal('Un compte existe déjà avec cette adresse e-mail.');
        return;
      }

      completeCustomerAuth({ fullName, email, phone, street, city, zip, country, provider: 'email', password: pw1 }, false);
    });
    body.querySelector('#goToSignInBtn')?.addEventListener('click', () => {
      activeAuthTab = 'signin';
      renderAuthModal();
    });
    body.querySelectorAll<HTMLButtonElement>('[data-provider]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeProviderPending = btn.dataset.provider as 'google' | 'apple' | 'facebook';
        renderAuthModal();
      });
    });
  } else {
    body.innerHTML = `
      ${tabsHtml}
      <h3 class="serif" style="font-size:23px;font-weight:700;margin-bottom:4px;">Portail Direction</h3>
      <p style="font-size:12px;color:var(--mid);margin-bottom:14px;">
        Identifiez-vous pour piloter le catalogue, les stocks, les commandes et les promotions de la maison.
      </p>
      ${errorMsg ? `<div class="dav-err-box">${esc(errorMsg)}</div>` : ''}
      <form id="adminLoginForm">
        <div class="dav-field">
          <label for="adminUserInput">Identifiant</label>
          <input class="dav-input" id="adminUserInput" required placeholder="Identifiant de direction" autocomplete="username">
        </div>
        <div class="dav-field">
          <label for="adminPassInput">Mot de passe</label>
          <input class="dav-input" id="adminPassInput" type="password" required placeholder="••••••••" autocomplete="current-password">
        </div>
        <button type="submit" class="dav-btn-primary" style="background:linear-gradient(135deg,#c97378,#a9545c);box-shadow:0 4px 14px rgba(169,84,92,0.28);">Ouvrir la Gestion Boutique</button>
      </form>
    `;

    body.querySelector('#adminLoginForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const userVal = (document.getElementById('adminUserInput') as HTMLInputElement).value.trim().toLowerCase();
      const passVal = (document.getElementById('adminPassInput') as HTMLInputElement).value;
      const candidateDigest = sha256HexSync(`dav-salt:${userVal}:${passVal}`);
      if (candidateDigest === ADMIN_CREDENTIAL_DIGEST) {
        session = { role: 'admin' };
        saveAll();
        updateHeaderUI();
        document.getElementById('authModal')?.classList.remove('open');
        openShopifyAdmin('home');
        toast('Connexion Direction DÁV confirmée.');
      } else {
        renderAuthModal('Identifiants de direction invalides.');
      }
    });
  }

  body.querySelectorAll<HTMLButtonElement>('[data-auth-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeAuthTab = btn.dataset.authTab as 'signin' | 'register' | 'admin';
      renderAuthModal();
    });
  });
}

function handleSignIn(identifier: string, pw: string): void {
  const normalized = identifier.trim().toLowerCase();
  const adminCheck = sha256HexSync(`dav-salt:${normalized}:${pw}`);
  if (adminCheck === ADMIN_CREDENTIAL_DIGEST) {
    session = { role: 'admin' };
    saveAll();
    updateHeaderUI();
    document.getElementById('authModal')?.classList.remove('open');
    openShopifyAdmin('home');
    toast('Bienvenue dans la gestion boutique DÁV.');
    return;
  }

  const found = users.find(u => u.email.toLowerCase() === normalized || u.phone.replace(/\s+/g, '') === identifier.replace(/\s+/g, ''));
  const pwDigest = sha256HexSync(`dav-user:${pw}`);
  if (found && (found.passwordDigest === pwDigest || found.passwordDigest === '')) {
    session = { role: 'customer', userId: found.id };
    saveAll();
    updateHeaderUI();
    syncStorefrontCatalog();
    document.getElementById('authModal')?.classList.remove('open');
    openAccountPortal('hub');
    toast(`Bonjour ${found.fullName}, vous êtes connecté(e).`);
    return;
  }

  renderAuthModal('Identifiant ou mot de passe incorrect. Vérifiez vos informations ou utilisez Compte démo.');
}

function completeCustomerAuth(
  input: {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    zip: string;
    country: string;
    provider: 'email' | 'google' | 'apple' | 'facebook';
    password: string;
  },
  isSocial: boolean
): void {
  let user = users.find(u => u.email.toLowerCase() === input.email.toLowerCase());
  if (!user) {
    user = {
      id: 'usr-' + Date.now().toString(36),
      fullName: input.fullName,
      email: input.email,
      phone: input.phone,
      provider: input.provider,
      passwordDigest: input.password ? sha256HexSync(`dav-user:${input.password}`) : '',
      createdAt: new Date().toISOString().slice(0, 10),
      addresses: [
        {
          id: 'addr-' + Date.now().toString(36),
          fullName: input.fullName,
          phone: input.phone,
          street: input.street,
          city: input.city,
          zip: input.zip,
          country: input.country,
          isDefault: true
        }
      ],
      paymentMethods: [{ id: 'pm-' + Date.now().toString(36), label: 'Visa', last4: '4242', expiry: '10/29' }],
      favorites: []
    };
    users.push(user);
  }
  locationState = { city: input.city, zip: input.zip, country: input.country };
  session = { role: 'customer', userId: user.id };
  saveAll();
  updateHeaderUI();
  syncStorefrontCatalog();

  if (isSocial) {
    registrationConfirmUser = user;
    renderAuthModal();
    toast(`Connecté via ${input.provider.toUpperCase()} en tant que ${user.fullName}.`);
  } else {
    registrationConfirmUser = user;
    renderAuthModal();
    toast('Votre compte DÁV a été créé avec succès.');
  }
}

/* =========================================================
   AMAZON-STYLE FULL CUSTOMER ACCOUNT PORTAL
   ========================================================= */
function openAccountPortal(tab: typeof activeAccountTab = 'hub'): void {
  const user = currentUser();
  if (!user) {
    openAuthModal('signin');
    return;
  }
  activeAccountTab = tab;
  inspectedOrderId = null;
  renderAccountPortal();
  document.getElementById('accountPortalModal')?.classList.add('open');
}

function userOrders(user: UserAccount): CustomerOrder[] {
  return orders.filter(o => o.email.toLowerCase() === user.email.toLowerCase() || o.recipient.toLowerCase() === user.fullName.toLowerCase());
}

function renderAccountPortal(): void {
  const user = currentUser();
  const head = document.getElementById('accountPortalHead');
  const body = document.getElementById('accountPortalBody');
  if (!user || !head || !body) return;

  const listOrders = userOrders(user);
  if (!trackingOrderId && listOrders.length > 0) trackingOrderId = listOrders[0].id;

  head.innerHTML = `
    <div style="display:flex;align-items:center;gap:12px;min-width:0;">
      <div style="width:38px;height:38px;border-radius:50%;background:var(--gold-light);color:var(--gold-dark);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;flex-shrink:0;">
        ${esc(user.fullName.split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase())}
      </div>
      <div style="min-width:0;">
        <div style="font-size:15px;font-weight:800;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Votre Compte · ${esc(user.fullName)}</div>
        <div style="font-size:11.5px;color:var(--mid);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(user.email)} · ${esc(user.phone)}</div>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
      <button type="button" class="dav-btn-outline" id="acctSignOutBtn" style="height:34px;">Se déconnecter</button>
      <button type="button" class="close-drawer" id="closeAccountPortalBtn" aria-label="Fermer">&times;</button>
    </div>
  `;

  head.querySelector('#acctSignOutBtn')?.addEventListener('click', () => {
    session = { role: 'guest' };
    saveAll();
    updateHeaderUI();
    syncStorefrontCatalog();
    document.getElementById('accountPortalModal')?.classList.remove('open');
    toast('Vous avez été déconnecté(e) de votre compte DÁV.');
  });
  head.querySelector('#closeAccountPortalBtn')?.addEventListener('click', () => {
    document.getElementById('accountPortalModal')?.classList.remove('open');
  });

  const navBarHtml = `
    <div class="dav-seg-tabs" style="overflow-x:auto;">
      <button type="button" class="${activeAccountTab === 'hub' ? 'active' : ''}" data-acct-tab="hub">Votre Compte</button>
      <button type="button" class="${activeAccountTab === 'orders' ? 'active' : ''}" data-acct-tab="orders">Vos Commandes (${listOrders.length})</button>
      <button type="button" class="${activeAccountTab === 'tracking' ? 'active' : ''}" data-acct-tab="tracking">Suivi Livraisons</button>
      <button type="button" class="${activeAccountTab === 'addresses' ? 'active' : ''}" data-acct-tab="addresses">Vos Adresses (${user.addresses.length})</button>
      <button type="button" class="${activeAccountTab === 'security' ? 'active' : ''}" data-acct-tab="security">Profil &amp; Sécurité</button>
      <button type="button" class="${activeAccountTab === 'wishlist' ? 'active' : ''}" data-acct-tab="wishlist">Paiements &amp; Favoris</button>
    </div>
  `;

  let contentHtml = '';
  if (activeAccountTab === 'hub') {
    contentHtml = `
      <div class="amz-hub-grid">
        <button type="button" class="amz-hub-tile" data-acct-tab="orders">
          <div class="amz-hub-icon">${ICONS.box}</div>
          <div>
            <div class="amz-hub-title">Vos Commandes</div>
            <div class="amz-hub-desc">Suivre, retourner ou acheter à nouveau vos soins (${listOrders.length} commande(s)).</div>
          </div>
        </button>
        <button type="button" class="amz-hub-tile" data-acct-tab="tracking">
          <div class="amz-hub-icon">${ICONS.truck}</div>
          <div>
            <div class="amz-hub-title">Suivi des Livraisons</div>
            <div class="amz-hub-desc">Localiser vos colis en temps réel et consulter les étapes transporteur.</div>
          </div>
        </button>
        <button type="button" class="amz-hub-tile" data-acct-tab="addresses">
          <div class="amz-hub-icon">${ICONS.pin}</div>
          <div>
            <div class="amz-hub-title">Vos Adresses</div>
            <div class="amz-hub-desc">Gérer vos adresses et code postal de livraison par défaut.</div>
          </div>
        </button>
        <button type="button" class="amz-hub-tile" data-acct-tab="security">
          <div class="amz-hub-icon">${ICONS.shield}</div>
          <div>
            <div class="amz-hub-title">Connexion &amp; Sécurité</div>
            <div class="amz-hub-desc">Modifier votre nom complet, e-mail, téléphone et mot de passe.</div>
          </div>
        </button>
        <button type="button" class="amz-hub-tile" data-acct-tab="wishlist">
          <div class="amz-hub-icon">${ICONS.card}</div>
          <div>
            <div class="amz-hub-title">Moyens de Paiement</div>
            <div class="amz-hub-desc">Gérer vos cartes enregistrées pour le paiement express DÁV.</div>
          </div>
        </button>
        <button type="button" class="amz-hub-tile" data-acct-tab="wishlist">
          <div class="amz-hub-icon">${ICONS.heart}</div>
          <div>
            <div class="amz-hub-title">Votre Liste d'Envies</div>
            <div class="amz-hub-desc">Retrouver vos ${user.favorites.length} soin(s) DÁV sauvegardés en favoris.</div>
          </div>
        </button>
      </div>
    `;
  } else if (activeAccountTab === 'orders') {
    if (inspectedOrderId) {
      const ord = listOrders.find(o => o.id === inspectedOrderId) || orders.find(o => o.id === inspectedOrderId);
      if (ord) {
        contentHtml = `
          <button type="button" class="dav-btn-outline" id="backToOrdersBtn" style="margin-bottom:14px;">&larr; Retour à vos commandes</button>
          <div class="amz-order-card">
            <div class="amz-order-head">
              <div class="amz-order-cols">
                <div class="amz-order-col"><span>Commande</span><strong>${esc(ord.id)}</strong></div>
                <div class="amz-order-col"><span>Date</span><strong>${esc(ord.dateLabel)}</strong></div>
                <div class="amz-order-col"><span>Statut</span><strong>${esc(ord.status)}</strong></div>
              </div>
              <button type="button" class="dav-btn-outline" data-track-order="${esc(ord.id)}">Suivre l'expédition</button>
            </div>
            <div class="amz-order-body">
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:12px;font-size:12.5px;">
                <div>
                  <div style="font-weight:700;margin-bottom:4px;">Adresse de livraison</div>
                  <div style="color:var(--mid);line-height:1.45;">${esc(ord.recipient)}<br>${esc(ord.addressLine)}<br>${esc(ord.city)} ${esc(ord.zip)}<br>${esc(ord.country)}</div>
                </div>
                <div>
                  <div style="font-weight:700;margin-bottom:4px;">Mode de paiement</div>
                  <div style="color:var(--mid);">${esc(ord.cardMask)}</div>
                  <div style="font-weight:700;margin-top:8px;margin-bottom:2px;">Transporteur</div>
                  <div style="color:var(--mid);">${esc(ord.carrier)} · ${esc(ord.trackingNumber)}</div>
                </div>
                <div>
                  <div style="font-weight:700;margin-bottom:4px;">Récapitulatif financier</div>
                  <div style="display:flex;justify-content:space-between;color:var(--mid);"><span>Articles :</span><span>$${ord.subtotal.toFixed(2)} USD</span></div>
                  ${ord.discountAmt > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--rose-accent);"><span>Remise (${esc(ord.promoCode)}) :</span><span>-$${ord.discountAmt.toFixed(2)} USD</span></div>` : ''}
                  <div style="display:flex;justify-content:space-between;color:var(--mid);"><span>Livraison :</span><span>$${ord.shippingFee.toFixed(2)} USD</span></div>
                  <div style="display:flex;justify-content:space-between;font-weight:800;color:var(--ink);margin-top:4px;border-top:1px dashed var(--line);padding-top:4px;"><span>Total TTC :</span><span>$${ord.total.toFixed(2)} USD</span></div>
                </div>
              </div>
              ${ord.items.map(it => `
                <div class="amz-order-item">
                  <img src="${safeUrl(it.img)}" alt="${esc(it.name)}">
                  <div style="flex:1;min-width:0;">
                    <div style="font-weight:700;font-size:13.5px;">${esc(it.name)}</div>
                    <div style="font-size:12px;color:var(--mid);">Quantité : ${it.qty} · $${it.unitPrice.toFixed(2)} USD / unité</div>
                  </div>
                  <button type="button" class="dav-btn-outline buy-again-btn" data-prod="${esc(it.name)}">Acheter à nouveau</button>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }
    } else {
      contentHtml = listOrders.length === 0
        ? `<div style="text-align:center;padding:36px 12px;color:var(--mid);">Vous n'avez encore passé aucune commande. Ajoutez un soin depuis la boutique pour voir votre historique ici.</div>`
        : listOrders.map(ord => `
          <div class="amz-order-card">
            <div class="amz-order-head">
              <div class="amz-order-cols">
                <div class="amz-order-col"><span>Commande effectuée le</span><strong>${esc(ord.dateLabel)}</strong></div>
                <div class="amz-order-col"><span>Total</span><strong>$${ord.total.toFixed(2)} USD</strong></div>
                <div class="amz-order-col"><span>Livraison à</span><strong>${esc(ord.recipient)} (${esc(ord.zip)})</strong></div>
                <div class="amz-order-col"><span>N° de commande</span><strong>${esc(ord.id)}</strong></div>
              </div>
              <div style="display:flex;gap:10px;align-items:center;">
                <button type="button" style="color:var(--gold-dark);font-weight:700;text-decoration:underline;" data-inspect-order="${esc(ord.id)}">Détails de la commande</button>
              </div>
            </div>
            <div class="amz-order-body">
              <div class="amz-order-status">${esc(ord.status)} · ${esc(ord.estimatedDelivery)}</div>
              ${ord.items.map(it => `
                <div class="amz-order-item">
                  <img src="${safeUrl(it.img)}" alt="${esc(it.name)}">
                  <div style="flex:1;min-width:0;">
                    <div style="font-weight:700;font-size:13.5px;color:var(--ink);">${esc(it.name)}</div>
                    <div style="font-size:12px;color:var(--mid);margin-top:2px;">Qté : ${it.qty} · $${(it.unitPrice * it.qty).toFixed(2)} USD</div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="dav-btn-outline" data-track-order="${esc(ord.id)}">Suivre le colis</button>
                    <button type="button" class="dav-btn-outline buy-again-btn" data-prod="${esc(it.name)}">Acheter à nouveau</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('');
    }
  } else if (activeAccountTab === 'tracking') {
    const ord = listOrders.find(o => o.id === trackingOrderId) || listOrders[0] || orders[0];
    const stepMap: Record<OrderStatus, number> = {
      'En préparation': 1,
      'Expédiée': 2,
      'En cours de livraison': 3,
      'Livré': 4
    };
    const currentStep = ord ? stepMap[ord.status] : 1;
    contentHtml = !ord
      ? `<p style="color:var(--mid);padding:24px 0;">Aucun colis actif à suivre.</p>`
      : `
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px;">
          <div>
            <div style="font-size:12px;color:var(--mid);">Suivi en temps réel</div>
            <h4 class="serif" style="font-size:22px;font-weight:700;">Commande ${esc(ord.id)} · ${esc(ord.status)}</h4>
          </div>
          <select class="dav-select" id="trackingOrderSelect" style="max-width:260px;">
            ${listOrders.map(o => `<option value="${esc(o.id)}" ${o.id === ord.id ? 'selected' : ''}>${esc(o.id)} — ${esc(o.status)}</option>`).join('')}
          </select>
        </div>
        <div class="amz-order-card" style="padding:18px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:12.5px;margin-bottom:10px;">
            <div><strong>Transporteur :</strong> ${esc(ord.carrier)}</div>
            <div><strong>N° de suivi :</strong> ${esc(ord.trackingNumber)}</div>
            <div><strong>Destination :</strong> ${esc(ord.addressLine)}, ${esc(ord.city)} ${esc(ord.zip)}</div>
          </div>
          <div class="track-steps">
            <div class="track-step ${currentStep >= 1 ? 'done' : ''}">Commande validée</div>
            <div class="track-step ${currentStep >= 2 ? 'done' : ''}">Expédiée entrepôt</div>
            <div class="track-step ${currentStep >= 3 ? 'done' : ''}">En cours de livraison</div>
            <div class="track-step ${currentStep >= 4 ? 'done' : ''}">Livré à l'adresse</div>
          </div>
          <div style="background:#fbf8f3;border:1px solid var(--line);border-radius:10px;padding:12px;font-size:12px;color:var(--mid);line-height:1.6;">
            <div><strong>Dernière actualisation :</strong> ${esc(ord.estimatedDelivery)}</div>
            <div><strong>Destinataire :</strong> ${esc(ord.recipient)} · ${esc(ord.country)}</div>
          </div>
        </div>
      `;
  } else if (activeAccountTab === 'addresses') {
    contentHtml = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-bottom:18px;">
        ${user.addresses.map(a => `
          <div class="amz-order-card" style="margin:0;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              ${a.isDefault ? '<div style="font-size:10.5px;font-weight:800;color:var(--gold-dark);letter-spacing:.08em;margin-bottom:6px;">ADRESSE PAR DÉFAUT</div>' : ''}
              <div style="font-weight:700;font-size:14px;">${esc(a.fullName)}</div>
              <div style="font-size:12.5px;color:var(--mid);margin-top:4px;line-height:1.45;">
                ${esc(a.street)}<br>${esc(a.city)}, ${esc(a.zip)}<br>${esc(a.country)}<br>Tél : ${esc(a.phone)}
              </div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--line);">
              ${!a.isDefault ? `<button type="button" class="dav-btn-outline set-default-addr-btn" data-id="${esc(a.id)}" style="height:32px;font-size:11px;">Définir par défaut</button>` : ''}
              ${user.addresses.length > 1 ? `<button type="button" class="dav-btn-outline delete-addr-btn" data-id="${esc(a.id)}" style="height:32px;font-size:11px;color:#b91c1c;">Supprimer</button>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
      <div class="amz-order-card" style="padding:16px;">
        <h4 style="font-size:14px;font-weight:800;margin-bottom:12px;">Ajouter une nouvelle adresse</h4>
        <form id="addAddressForm">
          <div class="dav-grid-2">
            <div class="dav-field"><label>Nom complet</label><input class="dav-input" id="newAddrName" required value="${esc(user.fullName)}"></div>
            <div class="dav-field"><label>Téléphone</label><input class="dav-input" id="newAddrPhone" required value="${esc(user.phone)}"></div>
          </div>
          <div class="dav-field"><label>Adresse postale</label><input class="dav-input" id="newAddrStreet" required placeholder="Rue, numéro, appartement"></div>
          <div class="dav-grid-2">
            <div class="dav-field"><label>Ville</label><input class="dav-input" id="newAddrCity" required placeholder="Ville"></div>
            <div class="dav-field"><label>Code postal (ZIP)</label><input class="dav-input" id="newAddrZip" required placeholder="Code postal"></div>
          </div>
          <div class="dav-field">
            <label>Pays</label>
            <input class="dav-input" id="newAddrCountry" required value="France">
          </div>
          <button type="submit" class="dav-btn-primary" style="max-width:260px;">Enregistrer cette adresse</button>
        </form>
      </div>
    `;
  } else if (activeAccountTab === 'security') {
    contentHtml = `
      <div class="amz-order-card" style="padding:18px;max-width:560px;">
        <h4 style="font-size:15px;font-weight:800;margin-bottom:12px;">Informations personnelles &amp; Connexion</h4>
        <form id="profileUpdateForm">
          <div class="dav-field"><label>Nom complet</label><input class="dav-input" id="profName" required value="${esc(user.fullName)}"></div>
          <div class="dav-field"><label>Adresse e-mail</label><input class="dav-input" id="profEmail" type="email" required value="${esc(user.email)}"></div>
          <div class="dav-field"><label>Téléphone</label><input class="dav-input" id="profPhone" required value="${esc(user.phone)}"></div>
          <div class="dav-field"><label>Nouveau mot de passe (optionnel)</label><input class="dav-input" id="profNewPw" type="password" placeholder="Laisser vide pour ne pas modifier"></div>
          <button type="submit" class="dav-btn-primary">Enregistrer les modifications</button>
        </form>
      </div>
    `;
  } else {
    const favProducts = products.filter(p => user.favorites.includes(p.name));
    contentHtml = `
      <div class="dav-grid-2" style="align-items:start;">
        <div class="amz-order-card" style="padding:16px;">
          <h4 style="font-size:14.5px;font-weight:800;margin-bottom:10px;">Moyens de paiement enregistrés</h4>
          ${user.paymentMethods.map(pm => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border:1px solid var(--line);border-radius:8px;margin-bottom:8px;font-size:12.5px;">
              <span><strong>${esc(pm.label)}</strong> se terminant par <strong>${esc(pm.last4)}</strong></span>
              <span style="color:var(--dim);">Exp. ${esc(pm.expiry)}</span>
            </div>
          `).join('')}
          <form id="addCardForm" style="margin-top:12px;display:flex;gap:8px;">
            <input class="dav-input" id="newCardLast4" maxlength="4" pattern="\\d{4}" placeholder="4 derniers chiffres (ex: 8812)" required>
            <button type="submit" class="dav-btn-outline" style="height:42px;">+ Ajouter</button>
          </form>
        </div>

        <div class="amz-order-card" style="padding:16px;">
          <h4 style="font-size:14.5px;font-weight:800;margin-bottom:10px;">Votre Liste d'Envies (${favProducts.length})</h4>
          ${favProducts.length === 0
            ? '<p style="font-size:12.5px;color:var(--mid);">Cliquez sur le cœur d\'un soin pour l\'ajouter ici.</p>'
            : favProducts.map(p => `
              <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);">
                <img src="${safeUrl(p.img)}" alt="${esc(p.name)}" style="width:44px;height:44px;object-fit:contain;border-radius:6px;background:#fbf8f3;">
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:700;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.name)}</div>
                  <div style="font-size:12px;color:var(--gold-dark);font-weight:700;">$${p.numVal.toFixed(2)} USD</div>
                </div>
                <button type="button" class="dav-btn-outline buy-again-btn" data-prod="${esc(p.name)}" style="height:32px;font-size:11px;">+ Panier</button>
              </div>
            `).join('')}
        </div>
      </div>
    `;
  }

  body.innerHTML = navBarHtml + contentHtml;

  body.querySelectorAll<HTMLButtonElement>('[data-acct-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeAccountTab = btn.dataset.acctTab as typeof activeAccountTab;
      inspectedOrderId = null;
      renderAccountPortal();
    });
  });

  body.querySelectorAll<HTMLButtonElement>('[data-inspect-order]').forEach(btn => {
    btn.addEventListener('click', () => {
      inspectedOrderId = btn.dataset.inspectOrder || null;
      renderAccountPortal();
    });
  });

  body.querySelector('#backToOrdersBtn')?.addEventListener('click', () => {
    inspectedOrderId = null;
    renderAccountPortal();
  });

  body.querySelectorAll<HTMLButtonElement>('[data-track-order]').forEach(btn => {
    btn.addEventListener('click', () => {
      trackingOrderId = btn.dataset.trackOrder || null;
      activeAccountTab = 'tracking';
      renderAccountPortal();
    });
  });

  body.querySelector('#trackingOrderSelect')?.addEventListener('change', e => {
    trackingOrderId = (e.target as HTMLSelectElement).value;
    renderAccountPortal();
  });

  body.querySelectorAll<HTMLButtonElement>('.buy-again-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.prod || '';
      const prod = products.find(p => p.name === name);
      if (prod) {
        document.getElementById('accountPortalModal')?.classList.remove('open');
        window.DAVStore?.addItemToCart(prod);
      }
    });
  });

  body.querySelectorAll<HTMLButtonElement>('.set-default-addr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      user.addresses.forEach(a => { a.isDefault = a.id === id; });
      const def = user.addresses.find(a => a.isDefault);
      if (def) locationState = { city: def.city, zip: def.zip, country: def.country };
      saveAll();
      updateHeaderUI();
      renderAccountPortal();
      toast('Adresse par défaut mise à jour.');
    });
  });

  body.querySelectorAll<HTMLButtonElement>('.delete-addr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      user.addresses = user.addresses.filter(a => a.id !== id);
      if (user.addresses[0] && !user.addresses.some(a => a.isDefault)) user.addresses[0].isDefault = true;
      saveAll();
      updateHeaderUI();
      renderAccountPortal();
      toast('Adresse supprimée.');
    });
  });

  body.querySelector('#addAddressForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const fullName = (document.getElementById('newAddrName') as HTMLInputElement).value.trim();
    const phone = (document.getElementById('newAddrPhone') as HTMLInputElement).value.trim();
    const street = (document.getElementById('newAddrStreet') as HTMLInputElement).value.trim();
    const city = (document.getElementById('newAddrCity') as HTMLInputElement).value.trim();
    const zip = (document.getElementById('newAddrZip') as HTMLInputElement).value.trim();
    const country = (document.getElementById('newAddrCountry') as HTMLInputElement).value.trim();
    if (!fullName || !street || !city || !zip) return;
    user.addresses.forEach(a => { a.isDefault = false; });
    user.addresses.push({
      id: 'addr-' + Date.now().toString(36),
      fullName, phone, street, city, zip, country,
      isDefault: true
    });
    locationState = { city, zip, country };
    saveAll();
    updateHeaderUI();
    renderAccountPortal();
    toast('Nouvelle adresse enregistrée et définie par défaut.');
  });

  body.querySelector('#profileUpdateForm')?.addEventListener('submit', e => {
    e.preventDefault();
    user.fullName = (document.getElementById('profName') as HTMLInputElement).value.trim() || user.fullName;
    user.email = (document.getElementById('profEmail') as HTMLInputElement).value.trim().toLowerCase() || user.email;
    user.phone = (document.getElementById('profPhone') as HTMLInputElement).value.trim() || user.phone;
    const newPw = (document.getElementById('profNewPw') as HTMLInputElement).value;
    if (newPw.length >= 6) {
      user.passwordDigest = sha256HexSync(`dav-user:${newPw}`);
    }
    saveAll();
    updateHeaderUI();
    renderAccountPortal();
    toast('Vos informations de compte ont été enregistrées.');
  });

  body.querySelector('#addCardForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const last4 = (document.getElementById('newCardLast4') as HTMLInputElement).value.trim();
    if (!/^\d{4}$/.test(last4)) return;
    user.paymentMethods.push({ id: 'pm-' + Date.now().toString(36), label: 'Mastercard', last4, expiry: '12/29' });
    saveAll();
    renderAccountPortal();
    toast(`Carte se terminant par ${last4} ajoutée.`);
  });
}

/* =========================================================
   DÁV BOUTIQUE MANAGEMENT CONSOLE (DIRECTION)
   ========================================================= */
function buildSparklineSvg(points: number[], stroke: string): string {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = Math.max(1, max - min);
  const coords = points.map((v, i) => {
    const x = Math.round((i / (points.length - 1)) * 78 + 3);
    const y = Math.round(24 - ((v - min) / span) * 18);
    return `${x},${y}`;
  });
  return `<svg viewBox="0 0 84 28" style="width:76px;height:26px;flex-shrink:0;" aria-hidden="true">
    <polyline points="${coords.join(' ')}" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function buildRitualDonutHtml(): string {
  const buckets = [
    { key: 'coffret', label: 'Coffrets & Duos', color: '#c97378' },
    { key: 'lait', label: 'Laits & Crèmes', color: '#cfa763' },
    { key: 'huile', label: 'Huiles & Sérums', color: '#4d826c' },
    { key: 'savon', label: 'Savons Bio', color: '#9c89b8' },
    { key: 'accessoire', label: 'Accessoires', color: '#dfb4ae' }
  ];
  const counts = buckets.map(b => ({
    ...b,
    count: products.filter(p => (p.category || 'lait') === b.key).length
  })).filter(b => b.count > 0);
  const total = Math.max(1, counts.reduce((s, b) => s + b.count, 0));
  const r = 42;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const arcs = counts.map(b => {
    const dash = (b.count / total) * circ;
    const el = `<circle cx="56" cy="56" r="${r}" fill="none" stroke="${b.color}" stroke-width="14" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 56 56)"/>`;
    offset += dash;
    return el;
  }).join('');

  const legend = counts.map(b => {
    const pct = Math.round((b.count / total) * 100);
    return `
      <div class="shp-legend-row">
        <span class="shp-legend-left"><span class="shp-legend-swatch" style="background:${b.color};"></span>${esc(b.label)}</span>
        <span style="font-weight:700;color:#2c2024;">${b.count} <span style="font-weight:500;color:#8e797e;">(${pct}%)</span></span>
      </div>
    `;
  }).join('');

  return `
    <div class="shp-donut-wrap">
      <svg viewBox="0 0 112 112" style="width:118px;height:118px;flex-shrink:0;" role="img" aria-label="Répartition du catalogue">
        <circle cx="56" cy="56" r="${r}" fill="none" stroke="#f6ece9" stroke-width="14"/>
        ${arcs}
        <text x="56" y="54" text-anchor="middle" font-size="18" font-weight="800" fill="#2c2024">${products.length}</text>
        <text x="56" y="68" text-anchor="middle" font-size="9.5" font-weight="600" fill="#8e797e">SOINS</text>
      </svg>
      <div class="shp-donut-legend">${legend}</div>
    </div>
  `;
}

function triggerFileDownload(filename: string, content: string, mime = 'text/csv;charset=utf-8;'): void {
  try {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    toast('Téléchargement prêt.');
  }
}

function downloadOrdersCsv(): void {
  const header = ['Commande', 'Date', 'Client', 'Email', 'Ville', 'CodePostal', 'Statut', 'TotalUSD'];
  const rows = orders.map(o => [
    o.id,
    o.dateLabel,
    o.recipient,
    o.email,
    o.city,
    o.zip,
    o.status,
    o.total.toFixed(2)
  ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(','));
  triggerFileDownload('commandes-dav-skincare.csv', [header.join(','), ...rows].join('\n'));
  toast('Export CSV des commandes téléchargé.');
}

function downloadOrderReceipt(ord: CustomerOrder): void {
  const lines = ord.items.map(it =>
    `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;">${esc(it.name)}</td><td style="text-align:center;border-bottom:1px solid #eee;">${it.qty}</td><td style="text-align:right;border-bottom:1px solid #eee;">$${(it.unitPrice * it.qty).toFixed(2)} USD</td></tr>`
  ).join('');
  const htmlDoc = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Facture ${esc(ord.id)}</title></head><body style="font-family:system-ui,sans-serif;max-width:680px;margin:32px auto;color:#2c2024;padding:0 16px;"><div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #c97378;padding-bottom:16px;margin-bottom:20px;"><div><h1 style="margin:0;font-size:24px;">${esc(settings.storeName)}</h1><p style="margin:4px 0 0;color:#6b585d;font-size:13px;">Bon de commande officiel · ${esc(ord.dateLabel)}</p></div><strong style="font-size:18px;">${esc(ord.id)}</strong></div><div style="margin-bottom:18px;font-size:13px;line-height:1.5;"><strong>Destinataire :</strong> ${esc(ord.recipient)} (${esc(ord.email)})<br><strong>Adresse :</strong> ${esc(ord.addressLine)}, ${esc(ord.city)} ${esc(ord.zip)}, ${esc(ord.country)}<br><strong>Transporteur :</strong> ${esc(ord.carrier)} · Suivi : ${esc(ord.trackingNumber)}</div><table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:18px;"><thead><tr style="text-align:left;border-bottom:2px solid #e5d8d3;"><th>Soin</th><th style="text-align:center;">Qté</th><th style="text-align:right;">Montant</th></tr></thead><tbody>${lines}</tbody></table><div style="text-align:right;font-size:13px;line-height:1.7;">Sous-total : $${ord.subtotal.toFixed(2)} USD<br>${ord.discountAmt > 0 ? `Remise (${esc(ord.promoCode)}) : -$${ord.discountAmt.toFixed(2)} USD<br>` : ''}Livraison : $${ord.shippingFee.toFixed(2)} USD<br><strong style="font-size:16px;">Total réglé : $${ord.total.toFixed(2)} USD</strong></div></body></html>`;
  triggerFileDownload(`bon-${ord.id.replace('#', '')}.html`, htmlDoc, 'text/html;charset=utf-8;');
  toast(`Bon de commande ${ord.id} téléchargé.`);
}

function openShopifyAdmin(tab: typeof adminTab = 'home'): void {
  if (session.role !== 'admin') {
    openAuthModal('admin');
    return;
  }
  adminTab = tab;
  adminSelectedOrderId = null;
  adminEditingProductIndex = null;
  adminAddingProduct = false;
  adminSelectedCustomerId = null;
  renderShopifyAdmin();
  document.getElementById('shopifyAdminOverlay')?.classList.add('open');
}

function renderShopifyAdmin(): void {
  const overlay = document.getElementById('shopifyAdminOverlay');
  if (!overlay) return;

  const pendingCount = orders.filter(o => o.status === 'En préparation' || o.status === 'Expédiée').length;
  const lowStockCount = products.filter(p => (p.stock ?? 25) <= 15).length;
  const navItems: Array<{ id: typeof adminTab; label: string; mobLabel: string; icon: string; badge?: string; section: number }> = [
    { id: 'home', label: 'Tableau de bord', mobLabel: 'Tableau', icon: ICONS.home, section: 1 },
    { id: 'orders', label: 'Commandes', mobLabel: `Commandes (${orders.length})`, icon: ICONS.box, badge: pendingCount > 0 ? String(pendingCount) : undefined, section: 1 },
    { id: 'products', label: 'Catalogue Soins', mobLabel: `Catalogue (${products.length})`, icon: ICONS.tag, badge: String(products.length), section: 1 },
    { id: 'inventory', label: 'Stocks & Réassort', mobLabel: lowStockCount > 0 ? `Stocks (${lowStockCount})` : 'Stocks', icon: ICONS.layers, badge: lowStockCount > 0 ? String(lowStockCount) : undefined, section: 1 },
    { id: 'customers', label: 'Clientèle', mobLabel: `Clients (${users.length})`, icon: ICONS.users, badge: String(users.length), section: 2 },
    { id: 'discounts', label: 'Codes Privilèges', mobLabel: 'Promos', icon: ICONS.percent, section: 2 },
    { id: 'store', label: 'Boutique & Popups', mobLabel: 'Boutique', icon: ICONS.store, section: 2 }
  ];

  overlay.innerHTML = `
    <div class="shp-topbar">
      <div class="shp-brand">
        <button type="button" class="shp-top-btn shp-mobile-menu-btn" id="shpMobileMenuBtn" aria-label="Ouvrir le menu" style="width:36px;padding:0;justify-content:center;">
          <span style="width:16px;height:16px;display:inline-flex;stroke:currentColor;fill:none;stroke-width:2;">${ICONS.menu}</span>
        </button>
        <span class="shp-brand-logo-wrap">
          <img src="/assets/aistudio/IMG_2027_853c9289.jpeg" alt="DÁV Haute Skincare" class="shp-brand-logo">
        </span>
        <div>
          <span>Gestion Boutique</span>
          <span class="shp-brand-sub">Catalogue, Commandes &amp; Stocks USD</span>
        </div>
      </div>

      <div class="shp-top-search">
        ${ICONS.search}
        <input id="shpAdminSearchInput" type="search" value="${esc(adminSearchQuery)}" placeholder="Rechercher soin, commande #DAV ou client..." aria-label="Rechercher dans la gestion boutique">
      </div>

      <div class="shp-top-actions">
        <button type="button" class="shp-top-btn primary" id="shpBackToShopBtn">
          <span style="width:14px;height:14px;display:inline-flex;stroke:currentColor;fill:none;stroke-width:2;">${ICONS.eye}</span>
          <span>Vitrine</span>
        </button>
        <button type="button" class="shp-top-btn" id="shpLogoutBtn">Déconnexion</button>
      </div>
    </div>

    <nav class="shp-mobile-tabs" aria-label="Navigation rapide gestion boutique">
      ${navItems.map(n => `
        <button type="button" class="shp-mob-tab ${adminTab === n.id ? 'active' : ''}" data-shp-nav="${n.id}">${esc(n.mobLabel)}</button>
      `).join('')}
    </nav>

    <div class="shp-workspace">
      <aside class="shp-sidebar" id="shpSidebar">
        <div class="shp-sidebar-label">Pilotage &amp; Ventes</div>
        ${navItems.filter(n => n.section === 1).map(n => `
          <button type="button" class="shp-nav-btn ${adminTab === n.id ? 'active' : ''}" data-shp-nav="${n.id}">
            <span class="shp-nav-icon">${n.icon}</span>
            <span>${esc(n.label)}</span>
            ${n.badge ? `<span class="shp-nav-count">${esc(n.badge)}</span>` : ''}
          </button>
        `).join('')}

        <div class="shp-sidebar-label" style="margin-top:8px;">Clientèle &amp; Vitrine</div>
        ${navItems.filter(n => n.section === 2).map(n => `
          <button type="button" class="shp-nav-btn ${adminTab === n.id ? 'active' : ''}" data-shp-nav="${n.id}">
            <span class="shp-nav-icon">${n.icon}</span>
            <span>${esc(n.label)}</span>
            ${n.badge ? `<span class="shp-nav-count">${esc(n.badge)}</span>` : ''}
          </button>
        `).join('')}

        <div class="shp-sidebar-foot">
          <div class="shp-admin-avatar">DV</div>
          <div style="min-width:0;">
            <div style="font-size:12.5px;font-weight:700;color:#2c2024;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Direction DÁV</div>
            <div style="font-size:11px;color:#8e797e;">Boutique USD active</div>
          </div>
        </div>
      </aside>

      <section class="shp-main" id="shpMainSection"></section>
    </div>
  `;

  overlay.querySelector('#shpMobileMenuBtn')?.addEventListener('click', () => {
    overlay.querySelector('#shpSidebar')?.classList.toggle('open');
  });
  overlay.querySelector('#shpBackToShopBtn')?.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.querySelector('#shpLogoutBtn')?.addEventListener('click', () => {
    session = { role: 'guest' };
    saveAll();
    updateHeaderUI();
    overlay.classList.remove('open');
    toast('Session de gestion fermée.');
  });

  overlay.querySelectorAll<HTMLButtonElement>('[data-shp-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      adminTab = btn.dataset.shpNav as typeof adminTab;
      adminSelectedOrderId = null;
      adminEditingProductIndex = null;
      adminAddingProduct = false;
      adminSelectedCustomerId = null;
      renderShopifyAdmin();
    });
  });

  const topSearch = overlay.querySelector<HTMLInputElement>('#shpAdminSearchInput');
  topSearch?.addEventListener('input', () => {
    adminSearchQuery = topSearch.value;
    const sq = adminSearchQuery.trim().toLowerCase();
    if (adminTab === 'home' && sq.length > 0) {
      if (sq.startsWith('#') || sq.includes('dav-') || orders.some(o => `${o.id} ${o.recipient}`.toLowerCase().includes(sq))) {
        adminTab = 'orders';
      } else if (products.some(p => `${p.name} ${p.badge} ${p.category || ''}`.toLowerCase().includes(sq))) {
        adminTab = 'products';
      } else if (users.some(u => `${u.fullName} ${u.email}`.toLowerCase().includes(sq))) {
        adminTab = 'customers';
      } else {
        adminTab = 'products';
      }
      overlay.querySelectorAll<HTMLButtonElement>('[data-shp-nav]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.shpNav === adminTab);
      });
    }
    renderAdminMainSection(overlay);
  });

  overlay.querySelector('#shpMainSection')?.addEventListener('click', () => {
    overlay.querySelector('#shpSidebar')?.classList.remove('open');
  });

  renderAdminMainSection(overlay);
}

function renderAdminMainSection(overlay: HTMLElement): void {
  const mainEl = overlay.querySelector<HTMLElement>('#shpMainSection');
  if (!mainEl) return;

  const q = adminSearchQuery.trim().toLowerCase();
  const totalSales = orders.reduce((acc, o) => acc + o.total, 0);
  const avgOrder = orders.length ? totalSales / orders.length : 0;
  const pendingCount = orders.filter(o => o.status === 'En préparation' || o.status === 'Expédiée').length;
  const totalInventoryValue = products.reduce((s, p) => s + (p.stock ?? 25) * p.numVal, 0);
  const lowStockItems = products.map((p, idx) => ({ p, idx })).filter(({ p }) => (p.stock ?? 25) <= 15);
  const todayLabel = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  const mobileSearchBar = `
    <div class="shp-mobile-search-bar">
      <div class="shp-top-search" style="display:flex;max-width:none;background:#ffffff;border-color:#eadad6;">
        <span style="color:#8f6369;display:inline-flex;">${ICONS.search}</span>
        <input id="shpMobileSearchInput" type="search" value="${esc(adminSearchQuery)}" placeholder="Rechercher soin, commande ou client..." style="color:#2c2024;">
      </div>
    </div>
  `;

  let mainHtml = '';

  if (adminTab === 'home') {
    const periodMap: Record<'7d' | '30d' | '90d', { title: string; labels: string[]; yTop: string; yMid: string; path: string; pts: Array<[number, number]> }> = {
      '7d': {
        title: 'Ventes brutes — 7 derniers jours',
        labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
        yTop: '$940',
        yMid: '$620',
        path: 'M40 120 C88 112, 102 92, 134 95 C170 98, 194 106, 228 96 C266 85, 290 66, 324 68 C362 70, 386 76, 420 66 C456 55, 480 42, 514 40 C550 38, 578 30, 608 24',
        pts: [[40, 120], [134, 95], [228, 96], [324, 68], [420, 66], [514, 40], [608, 24]]
      },
      '30d': {
        title: 'Ventes brutes — 30 derniers jours',
        labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Fin'],
        yTop: '$3.8k',
        yMid: '$2.1k',
        path: 'M40 110 C88 104, 102 88, 134 84 C170 80, 194 90, 228 76 C266 64, 290 52, 324 58 C362 62, 386 48, 420 44 C456 40, 480 34, 514 32 C550 28, 578 24, 608 20',
        pts: [[40, 110], [134, 84], [228, 76], [324, 58], [420, 44], [514, 32], [608, 20]]
      },
      '90d': {
        title: 'Croissance trimestrielle (USD)',
        labels: ['Oct 1', 'Oct 15', 'Nov 1', 'Nov 15', 'Déc 1', 'Déc 15', 'Fin'],
        yTop: '$9.6k',
        yMid: '$5.2k',
        path: 'M40 124 C88 118, 102 108, 134 100 C170 92, 194 84, 228 78 C266 70, 290 62, 324 54 C362 46, 386 42, 420 36 C456 32, 480 28, 514 25 C550 22, 578 19, 608 16',
        pts: [[40, 124], [134, 100], [228, 78], [324, 54], [420, 36], [514, 25], [608, 16]]
      }
    };
    const chartData = periodMap[adminHomePeriod];

    mainHtml = `
      <div class="shp-overview-head">
        <div class="shp-overview-brand">
          <div class="shp-overview-crest">
            <img src="/assets/aistudio/IMG_2027_853c9289.jpeg" alt="DÁV Haute Skincare">
          </div>
          <div>
            <div class="shp-overview-date">${esc(todayLabel)}</div>
            <h1 class="shp-overview-title">${esc(settings.storeName)}</h1>
            <p class="shp-overview-sub">${pendingCount} commande(s) à expédier · ${products.length} soins actifs · Devise USD</p>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="dav-btn-outline" id="shpExportCsvBtn" style="height:38px;border-radius:11px;border-color:#eadad6;background:#ffffff;">
            <span style="width:14px;height:14px;display:inline-flex;stroke:currentColor;fill:none;stroke-width:2;">${ICONS.download}</span>
            <span>Exporter CSV</span>
          </button>
          <button type="button" class="shp-btn-green" id="shpQuickAddProdBtn">+ Nouveau soin</button>
        </div>
      </div>

      <div class="shp-kpi-grid">
        <div class="shp-kpi-card">
          <div class="shp-kpi-top">
            <div class="shp-kpi-icon rose">${ICONS.card}</div>
            ${buildSparklineSvg([12, 16, 14, 21, 20, 26, 31], '#c97378')}
          </div>
          <div class="shp-kpi-label">Chiffre d'affaires (USD)</div>
          <div class="shp-kpi-val">$${totalSales.toFixed(2)}</div>
          <div class="shp-kpi-delta">+18,4% sur la période</div>
        </div>

        <div class="shp-kpi-card">
          <div class="shp-kpi-top">
            <div class="shp-kpi-icon gold">${ICONS.box}</div>
            ${buildSparklineSvg([4, 6, 5, 8, 7, 10, 12], '#b68938')}
          </div>
          <div class="shp-kpi-label">Commandes</div>
          <div class="shp-kpi-val">${orders.length}</div>
          <div class="shp-kpi-delta" style="color:#9c7732;">${pendingCount} à expédier</div>
        </div>

        <div class="shp-kpi-card">
          <div class="shp-kpi-top">
            <div class="shp-kpi-icon sage">${ICONS.tag}</div>
            ${buildSparklineSvg([68, 74, 72, 85, 92, 96, 102], '#2f6b53')}
          </div>
          <div class="shp-kpi-label">Panier moyen</div>
          <div class="shp-kpi-val">$${avgOrder.toFixed(2)}</div>
          <div class="shp-kpi-delta">${promos.filter(p => p.active).length} codes promo actifs</div>
        </div>

        <div class="shp-kpi-card">
          <div class="shp-kpi-top">
            <div class="shp-kpi-icon lav">${ICONS.layers}</div>
            ${buildSparklineSvg([18, 22, 20, 25, 24, 28, 30], '#7c62a6')}
          </div>
          <div class="shp-kpi-label">Valeur du stock</div>
          <div class="shp-kpi-val">$${totalInventoryValue.toFixed(0)}</div>
          <div class="shp-kpi-delta" style="color:${lowStockItems.length > 0 ? '#b4594a' : '#2f6b53'};">${lowStockItems.length} alerte(s) stock bas</div>
        </div>
      </div>

      <div class="shp-analytics-grid">
        <div class="shp-card" style="margin-bottom:0;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
            <div>
              <h3 style="font-size:15px;font-weight:700;color:#2c2024;">${esc(chartData.title)}</h3>
              <span style="font-size:11.5px;color:#8e797e;">Montants nets consolidés en USD</span>
            </div>
            <div class="shp-view-toggle" role="group" aria-label="Période du graphique">
              <button type="button" class="shp-view-btn ${adminHomePeriod === '7d' ? 'active' : ''}" data-period="7d">7j</button>
              <button type="button" class="shp-view-btn ${adminHomePeriod === '30d' ? 'active' : ''}" data-period="30d">30j</button>
              <button type="button" class="shp-view-btn ${adminHomePeriod === '90d' ? 'active' : ''}" data-period="90d">90j</button>
            </div>
          </div>
          <svg viewBox="0 0 640 170" style="width:100%;height:165px;display:block;">
            <defs>
              <linearGradient id="shpRoseArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#d8858a" stop-opacity="0.28"/>
                <stop offset="100%" stop-color="#f8eedb" stop-opacity="0.02"/>
              </linearGradient>
            </defs>
            <line x1="28" y1="138" x2="616" y2="138" stroke="#efe3df" stroke-width="1"/>
            <line x1="28" y1="88" x2="616" y2="88" stroke="#f7efec" stroke-width="1" stroke-dasharray="4 4"/>
            <line x1="28" y1="38" x2="616" y2="38" stroke="#f7efec" stroke-width="1" stroke-dasharray="4 4"/>
            <text x="6" y="42" font-size="10" fill="#9b8388">${esc(chartData.yTop)}</text>
            <text x="6" y="92" font-size="10" fill="#9b8388">${esc(chartData.yMid)}</text>
            <path d="${chartData.path} L608 138 L40 138 Z" fill="url(#shpRoseArea)"/>
            <path d="${chartData.path}" fill="none" stroke="#c97378" stroke-width="2.6" stroke-linecap="round"/>
            ${chartData.pts.map(([cx, cy], idx) => `
              <circle cx="${cx}" cy="${cy}" r="4.2" fill="#ffffff" stroke="#c97378" stroke-width="2.4"/>
              <text x="${cx}" y="157" text-anchor="middle" font-size="11" fill="#7a686d">${esc(chartData.labels[idx])}</text>
            `).join('')}
          </svg>
        </div>

        <div class="shp-card" style="margin-bottom:0;">
          <div style="margin-bottom:14px;">
            <h3 style="font-size:15px;font-weight:700;color:#2c2024;">Répartition des rituels</h3>
            <span style="font-size:11.5px;color:#8e797e;">Collections actives en vitrine</span>
          </div>
          ${buildRitualDonutHtml()}
        </div>
      </div>

      <div class="shp-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;flex-wrap:wrap;">
          <div>
            <h3 style="font-size:15px;font-weight:700;color:#2c2024;">Soins phares &amp; réassort rapide</h3>
            <span style="font-size:11.5px;color:#8e797e;">Ajustez les prix ou ajoutez du stock en un geste</span>
          </div>
          <button type="button" class="dav-btn-outline" id="shpHomeGoProductsBtn" style="height:32px;border-radius:10px;border-color:#eadad6;">Tout le catalogue</button>
        </div>
        <div class="shp-mini-strip">
          ${products.slice(0, 4).map((p, idx) => `
            <div class="shp-mini-item">
              <div class="shp-mini-shot"><img src="${safeUrl(p.img)}" alt="${esc(p.name)}"></div>
              <div style="font-size:12.5px;font-weight:700;color:#2c2024;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(p.name)}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;">
                <strong style="color:#9d4f58;">$${p.numVal.toFixed(2)}</strong>
                <span class="shp-status-text ${(p.stock ?? 25) > 15 ? 'ok' : 'warn'}">${p.stock ?? 25} unités</span>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="dav-btn-outline shp-home-edit-prod" data-idx="${idx}" style="flex:1;height:30px;font-size:11px;border-radius:9px;border-color:#eadad6;">Modifier</button>
                <button type="button" class="dav-btn-outline shp-quick-restock" data-idx="${idx}" style="height:30px;font-size:11px;border-radius:9px;border-color:#eadad6;">+10</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="shp-card" style="margin-bottom:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
          <h3 style="font-size:15px;font-weight:700;color:#2c2024;">Commandes récentes à traiter</h3>
          <button type="button" class="dav-btn-outline" id="shpHomeGoOrdersBtn" style="height:32px;border-radius:10px;border-color:#eadad6;">Tout voir</button>
        </div>
        <div class="shp-table-wrap">
          <table class="shp-table">
            <thead><tr><th>Commande</th><th>Date</th><th>Client</th><th>Statut</th><th>Total USD</th><th>Action</th></tr></thead>
            <tbody>
              ${orders.slice(0, 4).map(o => `
                <tr>
                  <td><strong>${esc(o.id)}</strong></td>
                  <td>${esc(o.dateLabel)}</td>
                  <td>${esc(o.recipient)}</td>
                  <td><span class="shp-status-text ${o.status === 'Livré' ? 'ok' : 'warn'}">${esc(o.status)}</span></td>
                  <td><strong>$${o.total.toFixed(2)}</strong></td>
                  <td><button type="button" class="dav-btn-outline shp-home-inspect-order" data-id="${esc(o.id)}" style="height:30px;font-size:11px;border-radius:9px;border-color:#eadad6;">Gérer</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (adminTab === 'orders') {
    const byStatus = adminOrderFilter === 'all'
      ? orders
      : orders.filter(o => o.status === adminOrderFilter);
    const filtered = !q
      ? byStatus
      : byStatus.filter(o =>
        `${o.id} ${o.recipient} ${o.email} ${o.city} ${o.zip} ${o.status}`.toLowerCase().includes(q)
      );
    const selectedOrder = adminSelectedOrderId ? orders.find(o => o.id === adminSelectedOrderId) : null;
    const stepMap: Record<OrderStatus, number> = {
      'En préparation': 1,
      'Expédiée': 2,
      'En cours de livraison': 3,
      'Livré': 4
    };

    mainHtml = `
      <div class="shp-page-head">
        <div>
          <h1 class="shp-page-title">Commandes (${filtered.length})</h1>
          <div style="font-size:12px;color:#8e797e;">Suivi des colis, transporteur et bordereaux en USD</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="dav-btn-outline" id="shpOrdersExportBtn" style="height:33px;border-radius:10px;border-color:#eadad6;background:#ffffff;">
            <span style="width:13px;height:13px;display:inline-flex;stroke:currentColor;fill:none;stroke-width:2;">${ICONS.download}</span>
            <span>Exporter CSV</span>
          </button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${['all', 'En préparation', 'Expédiée', 'En cours de livraison', 'Livré'].map(st => `
              <button type="button" class="dav-btn-outline shp-order-filter" data-filter="${esc(st)}" style="border-radius:10px;height:33px;font-size:11.5px;${adminOrderFilter === st ? 'border-color:#c97378;color:#9d4f58;background:#fbeae9;' : 'border-color:#eadad6;background:#ffffff;'}">
                ${st === 'all' ? 'Toutes' : esc(st)}
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      ${selectedOrder ? `
        <div class="shp-card" style="border-color:#dfb4ae;background:#fffdfb;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;">
            <div>
              <span class="shp-tag-label">Suivi synchronisé client</span>
              <h3 style="font-size:17px;font-weight:800;margin-top:2px;color:#2c2024;">Commande ${esc(selectedOrder.id)} · $${selectedOrder.total.toFixed(2)} USD</h3>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="dav-btn-outline" id="shpDownloadReceiptBtn" data-id="${esc(selectedOrder.id)}" style="height:32px;border-radius:9px;border-color:#eadad6;">
                <span style="width:13px;height:13px;display:inline-flex;stroke:currentColor;fill:none;stroke-width:2;">${ICONS.download}</span>
                <span>Bon de commande</span>
              </button>
              <button type="button" class="dav-btn-outline" id="closeShpOrderDetail" style="height:32px;border-radius:9px;border-color:#eadad6;">Fermer</button>
            </div>
          </div>

          <div class="track-steps" style="margin:14px 0 16px;">
            <div class="track-step ${stepMap[selectedOrder.status] >= 1 ? 'done' : ''}">En préparation</div>
            <div class="track-step ${stepMap[selectedOrder.status] >= 2 ? 'done' : ''}">Expédiée</div>
            <div class="track-step ${stepMap[selectedOrder.status] >= 3 ? 'done' : ''}">En livraison</div>
            <div class="track-step ${stepMap[selectedOrder.status] >= 4 ? 'done' : ''}">Livré</div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;font-size:12.5px;margin-bottom:14px;padding:12px;border-radius:12px;background:#fcf7f5;border:1px solid #f0e3df;">
            <div><strong>Client :</strong> ${esc(selectedOrder.recipient)}<br>${esc(selectedOrder.email)}</div>
            <div><strong>Livraison :</strong> ${esc(selectedOrder.addressLine)}, ${esc(selectedOrder.city)} ${esc(selectedOrder.zip)} (${esc(selectedOrder.country)})</div>
            <div><strong>Articles :</strong> ${selectedOrder.items.map(it => `${it.qty}x ${esc(it.name)}`).join(', ')}</div>
          </div>

          <form id="shpTrackingUpdateForm" data-id="${esc(selectedOrder.id)}" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:14px;padding-bottom:14px;border-bottom:1px solid #f2e8e4;">
            <div class="dav-field" style="margin:0;flex:1;min-width:160px;">
              <label>Transporteur</label>
              <input class="dav-input" id="ordCarrierInput" value="${esc(selectedOrder.carrier)}" required style="height:36px;font-size:12.5px;">
            </div>
            <div class="dav-field" style="margin:0;flex:1;min-width:160px;">
              <label>Numéro de suivi</label>
              <input class="dav-input" id="ordTrackingInput" value="${esc(selectedOrder.trackingNumber)}" required style="height:36px;font-size:12.5px;">
            </div>
            <button type="submit" class="dav-btn-outline" style="height:36px;border-radius:9px;border-color:#d8bcb5;">Enregistrer suivi</button>
          </form>

          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span style="font-size:12px;font-weight:700;color:#5a484c;">Statut d'expédition :</span>
            ${(['En préparation', 'Expédiée', 'En cours de livraison', 'Livré'] as OrderStatus[]).map(st => `
              <button type="button" class="${selectedOrder.status === st ? 'shp-btn-green' : 'dav-btn-outline'} shp-set-status" data-id="${esc(selectedOrder.id)}" data-status="${esc(st)}" style="height:32px;font-size:11.5px;border-radius:9px;">
                ${esc(st)}
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="shp-card" style="margin-bottom:0;">
        <div class="shp-table-wrap">
          <table class="shp-table">
            <thead><tr><th>Commande</th><th>Date</th><th>Client</th><th>Destination</th><th>Articles</th><th>Statut livraison</th><th>Total</th><th>Action</th></tr></thead>
            <tbody>
              ${filtered.length === 0 ? `<tr><td colspan="8" style="text-align:center;color:#8e797e;padding:28px;">Aucune commande ne correspond à votre recherche.</td></tr>` : filtered.map(o => `
                <tr>
                  <td><strong>${esc(o.id)}</strong></td>
                  <td>${esc(o.dateLabel)}</td>
                  <td>${esc(o.recipient)}</td>
                  <td>${esc(o.city)} ${esc(o.zip)}</td>
                  <td>${o.items.reduce((s, it) => s + it.qty, 0)} article(s)</td>
                  <td><span class="shp-status-text ${o.status === 'Livré' ? 'ok' : 'warn'}">${esc(o.status)}</span></td>
                  <td><strong>$${o.total.toFixed(2)} USD</strong></td>
                  <td><button type="button" class="dav-btn-outline shp-inspect-order-btn" data-id="${esc(o.id)}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#eadad6;">Gérer</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (adminTab === 'products') {
    const editingItem = adminEditingProductIndex !== null ? products[adminEditingProductIndex] : null;
    const filteredProducts = products
      .map((p, idx) => ({ p, idx }))
      .filter(({ p }) => {
        const matchCat = adminProdCategory === 'all' || (p.category || 'lait') === adminProdCategory;
        const matchQ = !q || `${p.name} ${p.badge} ${p.hook} ${p.category || ''}`.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

    mainHtml = `
      <div class="shp-page-head">
        <div>
          <h1 class="shp-page-title">Catalogue Soins (${filteredProducts.length})</h1>
          <div style="font-size:12px;color:#8e797e;">Synchronisé en direct avec le carrousel et la vitrine USD</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <div class="shp-view-toggle" role="group" aria-label="Mode d'affichage du catalogue">
            <button type="button" class="shp-view-btn ${adminProductView === 'grid' ? 'active' : ''}" data-prod-view="grid">
              <span style="width:13px;height:13px;display:inline-flex;stroke:currentColor;fill:none;stroke-width:2;">${ICONS.grid}</span>
              <span>Grille</span>
            </button>
            <button type="button" class="shp-view-btn ${adminProductView === 'table' ? 'active' : ''}" data-prod-view="table">
              <span style="width:13px;height:13px;display:inline-flex;stroke:currentColor;fill:none;stroke-width:2;">${ICONS.list}</span>
              <span>Tableau</span>
            </button>
          </div>
          <button type="button" class="shp-btn-green" id="shpNewProdToggle">+ Ajouter un soin</button>
        </div>
      </div>

      <div class="shp-cat-tabs" role="tablist" aria-label="Filtrer par catégorie">
        ${[
          ['all', 'Tous les soins'],
          ['coffret', 'Coffrets & Duos'],
          ['lait', 'Laits & Crèmes'],
          ['huile', 'Huiles & Sérums'],
          ['savon', 'Savons Bio'],
          ['accessoire', 'Accessoires']
        ].map(([key, label]) => `
          <button type="button" class="shp-cat-tab ${adminProdCategory === key ? 'active' : ''}" data-cat-filter="${key}">${label}</button>
        `).join('')}
      </div>

      ${adminAddingProduct ? `
        <div class="shp-card" style="border-color:#dfb4ae;">
          <h3 style="font-size:15px;font-weight:800;margin-bottom:12px;">Nouveau soin sur la boutique</h3>
          <form id="shpCreateProductForm">
            <div class="dav-grid-2">
              <div class="dav-field"><label>Nom du produit</label><input class="dav-input" id="npName" required placeholder="Ex: Crème Nuit Collagène Or"></div>
              <div class="dav-field"><label>Prix (USD)</label><input class="dav-input" id="npPrice" type="number" step="0.01" min="1" required value="48"></div>
            </div>
            <div class="dav-grid-2">
              <div class="dav-field">
                <label>Catégorie</label>
                <select class="dav-select" id="npCategory">
                  <option value="coffret">Coffret / Duo</option>
                  <option value="lait" selected>Lait / Crème</option>
                  <option value="huile">Huile / Sérum</option>
                  <option value="savon">Savon Bio</option>
                  <option value="accessoire">Accessoire</option>
                </select>
              </div>
              <div class="dav-field"><label>Stock initial</label><input class="dav-input" id="npStock" type="number" min="0" required value="35"></div>
            </div>
            <div class="dav-grid-2">
              <div class="dav-field"><label>Mention courte</label><input class="dav-input" id="npBadge" required value="NOUVEAUTÉ"></div>
              <div class="dav-field">
                <label>Visuel produit</label>
                <select class="dav-select" id="npImg">
                  <option value="/images/dav-trio-hero.jpg">Trio Éclat</option>
                  <option value="/images/dav-lotion.jpg">Flacon Double Glutathione</option>
                  <option value="/images/dav-oil.jpg">Huile Papaya Gold</option>
                  <option value="/images/dav-soap.jpg">Savon Honey Bi-Phase</option>
                  <option value="/images/dav-texture.jpg">Texture Émulsion</option>
                  <option value="/images/dav-glow.jpg">Sérum Radiance</option>
                </select>
              </div>
            </div>
            <div class="dav-field"><label>Accroche / Description</label><input class="dav-input" id="npHook" required placeholder="Bénéfice dermatologique principal"></div>
            <div style="display:flex;gap:8px;">
              <button type="submit" class="shp-btn-green">Publier sur la boutique</button>
              <button type="button" class="dav-btn-outline" id="cancelNewProdBtn">Annuler</button>
            </div>
          </form>
        </div>
      ` : ''}

      ${editingItem ? `
        <div class="shp-card" style="border-color:#dfb4ae;">
          <h3 style="font-size:15px;font-weight:800;margin-bottom:12px;">Modifier : ${esc(editingItem.name)}</h3>
          <form id="shpEditProductForm">
            <div class="dav-grid-2">
              <div class="dav-field"><label>Titre</label><input class="dav-input" id="epName" required value="${esc(editingItem.name)}"></div>
              <div class="dav-field"><label>Prix USD</label><input class="dav-input" id="epPrice" type="number" step="0.01" min="1" required value="${editingItem.numVal}"></div>
            </div>
            <div class="dav-grid-2">
              <div class="dav-field">
                <label>Catégorie</label>
                <select class="dav-select" id="epCategory">
                  ${[
                    ['coffret', 'Coffret / Duo'],
                    ['lait', 'Lait / Crème'],
                    ['huile', 'Huile / Sérum'],
                    ['savon', 'Savon Bio'],
                    ['accessoire', 'Accessoire']
                  ].map(([k, l]) => `<option value="${k}" ${(editingItem.category || 'lait') === k ? 'selected' : ''}>${l}</option>`).join('')}
                </select>
              </div>
              <div class="dav-field"><label>Stock</label><input class="dav-input" id="epStock" type="number" min="0" required value="${editingItem.stock ?? 30}"></div>
            </div>
            <div class="dav-grid-2">
              <div class="dav-field"><label>Mention</label><input class="dav-input" id="epBadge" required value="${esc(editingItem.badge)}"></div>
              <div class="dav-field"><label>Note client (ex: 4.9)</label><input class="dav-input" id="epRating" value="${esc(editingItem.rating || '5.0')}"></div>
            </div>
            <div class="dav-field"><label>Description</label><input class="dav-input" id="epHook" required value="${esc(editingItem.hook)}"></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="submit" class="shp-btn-green">Enregistrer en direct</button>
              <button type="button" class="dav-btn-outline" id="shpDupProdBtn">Dupliquer ce soin</button>
              <button type="button" class="dav-btn-outline" id="cancelEditProdBtn">Annuler</button>
            </div>
          </form>
        </div>
      ` : ''}

      ${adminProductView === 'grid' ? `
        <div class="shp-prod-grid">
          ${filteredProducts.length === 0 ? `<div class="shp-card" style="grid-column:1/-1;text-align:center;color:#8e797e;">Aucun soin ne correspond à votre filtre.</div>` : filteredProducts.map(({ p, idx }) => {
            const st = p.stock ?? 25;
            const stockPct = Math.min(100, Math.max(8, Math.round((st / 60) * 100)));
            return `
              <article class="shp-prod-card">
                <div class="shp-prod-shot"><img src="${safeUrl(p.img)}" alt="${esc(p.name)}"></div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="shp-tag-label">${esc(p.badge)}</span>
                  <span style="font-size:11px;color:#8e797e;text-transform:capitalize;">${esc(p.category || 'soin')}</span>
                </div>
                <div>
                  <div style="font-size:13px;font-weight:700;color:#2c2024;line-height:1.25;">${esc(p.name)}</div>
                  <div style="font-size:11.5px;color:#7a686d;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(p.hook)}</div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;margin-bottom:4px;gap:4px;">
                    <div class="shp-stock-stepper" aria-label="Ajuster stock">
                      <button type="button" class="shp-step-stock" data-idx="${idx}" data-delta="-1">-</button>
                      <span>${st}</span>
                      <button type="button" class="shp-step-stock" data-idx="${idx}" data-delta="1">+</button>
                    </div>
                    <strong style="font-size:13.5px;color:#2c2024;">$${p.numVal.toFixed(2)}</strong>
                  </div>
                  <div class="shp-stock-track"><div class="shp-stock-fill" style="width:${stockPct}%;"></div></div>
                </div>
                <div style="display:flex;gap:6px;margin-top:auto;">
                  <button type="button" class="dav-btn-outline shp-edit-prod-btn" data-idx="${idx}" style="flex:1;height:31px;font-size:11.5px;border-radius:9px;border-color:#eadad6;">Modifier</button>
                  ${products.length > 6 ? `<button type="button" class="dav-btn-outline shp-del-prod-btn" data-idx="${idx}" style="height:31px;font-size:11px;padding:0 9px;border-radius:9px;border-color:#f2d2d2;color:#b91c1c;">Retirer</button>` : ''}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="shp-card" style="margin-bottom:0;">
          <div class="shp-table-wrap">
            <table class="shp-table">
              <thead><tr><th>Produit</th><th>Catégorie</th><th>Stock</th><th>Prix USD</th><th>Actions</th></tr></thead>
              <tbody>
                ${filteredProducts.map(({ p, idx }) => `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;">
                        <img src="${safeUrl(p.img)}" alt="${esc(p.name)}" style="width:40px;height:40px;object-fit:contain;border-radius:9px;background:#fcf4ea;border:1px solid #efe3df;">
                        <div><strong>${esc(p.name)}</strong><div style="font-size:11px;color:#8e797e;">${esc(p.badge)}</div></div>
                      </div>
                    </td>
                    <td style="text-transform:capitalize;">${esc(p.category || 'soin')}</td>
                    <td>
                      <div class="shp-stock-stepper">
                        <button type="button" class="shp-step-stock" data-idx="${idx}" data-delta="-1">-</button>
                        <span>${p.stock ?? 25}</span>
                        <button type="button" class="shp-step-stock" data-idx="${idx}" data-delta="1">+</button>
                      </div>
                    </td>
                    <td><strong>$${p.numVal.toFixed(2)}</strong></td>
                    <td>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="dav-btn-outline shp-edit-prod-btn" data-idx="${idx}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#eadad6;">Modifier</button>
                        ${products.length > 6 ? `<button type="button" class="dav-btn-outline shp-del-prod-btn" data-idx="${idx}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#f2d2d2;color:#b91c1c;">Retirer</button>` : ''}
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `}
    `;
  } else if (adminTab === 'inventory') {
    const totalUnits = products.reduce((s, p) => s + (p.stock ?? 25), 0);
    mainHtml = `
      <div class="shp-page-head">
        <div>
          <h1 class="shp-page-title">Stocks &amp; Réassort</h1>
          <div style="font-size:12px;color:#8e797e;">${totalUnits} unités en réserve · Valeur marchande $${totalInventoryValue.toFixed(2)} USD</div>
        </div>
        <button type="button" class="shp-btn-green" id="shpBulkRestockBtn">Réapprovisionner stocks bas (+20)</button>
      </div>
      <div class="shp-card" style="margin-bottom:0;">
        <div class="shp-table-wrap">
          <table class="shp-table">
            <thead><tr><th>Soin</th><th>Catégorie</th><th>Stock actuel</th><th>État</th><th>Valeur (USD)</th><th>Réassort</th></tr></thead>
            <tbody>
              ${products.map((p, idx) => {
                const st = p.stock ?? 25;
                const val = st * p.numVal;
                return `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;">
                        <img src="${safeUrl(p.img)}" alt="${esc(p.name)}" style="width:36px;height:36px;object-fit:contain;border-radius:8px;background:#fcf4ea;border:1px solid #efe3df;">
                        <strong>${esc(p.name)}</strong>
                      </div>
                    </td>
                    <td style="text-transform:capitalize;">${esc(p.category || 'soin')}</td>
                    <td><strong>${st}</strong> unités</td>
                    <td><span class="shp-status-text ${st > 15 ? 'ok' : 'warn'}">${st > 15 ? 'Disponible' : 'Stock faible'}</span></td>
                    <td>$${val.toFixed(2)}</td>
                    <td>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="dav-btn-outline shp-step-stock" data-idx="${idx}" data-delta="5" style="height:29px;font-size:11px;border-radius:8px;border-color:#eadad6;">+5</button>
                        <button type="button" class="dav-btn-outline shp-step-stock" data-idx="${idx}" data-delta="15" style="height:29px;font-size:11px;border-radius:8px;border-color:#eadad6;">+15</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (adminTab === 'customers') {
    const filteredUsers = !q
      ? users
      : users.filter(u => `${u.fullName} ${u.email} ${u.phone} ${u.addresses[0]?.city || ''}`.toLowerCase().includes(q));
    const inspectedCustomer = adminSelectedCustomerId ? users.find(u => u.id === adminSelectedCustomerId) : null;

    mainHtml = `
      <div class="shp-page-head">
        <div>
          <h1 class="shp-page-title">Clientèle (${filteredUsers.length})</h1>
          <div style="font-size:12px;color:#8e797e;">Fiches membres, adresses de livraison et historique USD</div>
        </div>
      </div>

      ${inspectedCustomer ? (() => {
        const custOrders = userOrders(inspectedCustomer);
        const custSpent = custOrders.reduce((s, o) => s + o.total, 0);
        return `
          <div class="shp-card" style="border-color:#dfb4ae;background:#fffdfb;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;">
              <div>
                <span class="shp-tag-label">Fiche client · Compte ${esc(inspectedCustomer.provider)}</span>
                <h3 style="font-size:17px;font-weight:800;color:#2c2024;margin-top:2px;">${esc(inspectedCustomer.fullName)}</h3>
              </div>
              <button type="button" class="dav-btn-outline" id="closeCustomerInspectBtn" style="height:32px;border-radius:9px;border-color:#eadad6;">Fermer</button>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;font-size:12.5px;padding:12px;border-radius:12px;background:#fcf7f5;border:1px solid #f0e3df;">
              <div><strong>Contact :</strong> ${esc(inspectedCustomer.email)}<br>${esc(inspectedCustomer.phone)}</div>
              <div><strong>Commandes :</strong> ${custOrders.length} · <strong>Total :</strong> $${custSpent.toFixed(2)} USD</div>
              <div><strong>Favoris :</strong> ${inspectedCustomer.favorites.length ? esc(inspectedCustomer.favorites.join(', ')) : 'Aucun'}</div>
            </div>
          </div>
        `;
      })() : ''}

      <div class="shp-card" style="margin-bottom:16px;">
        <div class="shp-table-wrap">
          <table class="shp-table">
            <thead><tr><th>Membre</th><th>E-mail</th><th>Téléphone</th><th>Localisation</th><th>Commandes</th><th>Total dépensé</th><th>Action</th></tr></thead>
            <tbody>
              ${filteredUsers.length === 0 ? `<tr><td colspan="7" style="text-align:center;color:#8e797e;padding:28px;">Aucun client trouvé.</td></tr>` : filteredUsers.map(u => {
                const uOrds = userOrders(u);
                const spent = uOrds.reduce((s, o) => s + o.total, 0);
                const addr = u.addresses[0];
                const initials = u.fullName.split(' ').map(w => w[0] || '').join('').slice(0, 2).toUpperCase() || 'DV';
                return `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:10px;">
                        <span class="shp-admin-avatar" style="width:32px;height:32px;font-size:11.5px;border-radius:9px;">${esc(initials)}</span>
                        <div>
                          <strong>${esc(u.fullName)}</strong>
                          <div style="font-size:10.5px;color:#8e797e;text-transform:uppercase;">${esc(u.provider)}</div>
                        </div>
                      </div>
                    </td>
                    <td>${esc(u.email)}</td>
                    <td>${esc(u.phone)}</td>
                    <td>${addr ? `${esc(addr.city)} ${esc(addr.zip)} (${esc(addr.country)})` : '—'}</td>
                    <td>${uOrds.length}</td>
                    <td><strong>$${spent.toFixed(2)} USD</strong></td>
                    <td><button type="button" class="dav-btn-outline shp-inspect-cust-btn" data-id="${esc(u.id)}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#eadad6;">Fiche</button></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="shp-card" style="margin-bottom:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px;">
          <div>
            <h3 style="font-size:15px;font-weight:700;color:#2c2024;">Messages reçus — Centre d'aide (${inquiries.length})</h3>
            <div style="font-size:11.5px;color:#8e797e;">Demandes envoyées via le formulaire de contact vitrine</div>
          </div>
        </div>
        ${inquiries.length === 0 ? `<div style="font-size:12.5px;color:#8e797e;padding:12px 0;">Aucune demande client reçue pour le moment.</div>` : `
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${inquiries.map((inq, iIdx) => `
              <div style="padding:12px 14px;border-radius:12px;border:1px solid #f0e3df;background:#fcf9f7;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
                <div style="flex:1;min-width:220px;">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                    <strong>${esc(inq.name)}</strong>
                    <span class="shp-tag-label">${esc(inq.subject)}</span>
                    ${inq.orderRef ? `<span style="font-size:11px;color:#6b585d;">Commande ${esc(inq.orderRef)}</span>` : ''}
                    <span class="shp-status-text ${inq.status === 'Traité' ? 'ok' : 'warn'}">${esc(inq.status)}</span>
                  </div>
                  <div style="font-size:11.5px;color:#8e797e;margin-bottom:6px;">${esc(inq.email)}${inq.phone ? ` · ${esc(inq.phone)}` : ''} · ${esc(inq.dateLabel)}</div>
                  <div style="font-size:12.5px;color:#2c2024;line-height:1.45;">${esc(inq.message)}</div>
                </div>
                <button type="button" class="dav-btn-outline shp-toggle-inquiry" data-idx="${iIdx}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#eadad6;flex-shrink:0;">
                  ${inq.status === 'Traité' ? 'Rouvrir' : 'Marquer traité'}
                </button>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  } else if (adminTab === 'discounts') {
    mainHtml = `
      <div class="shp-page-head">
        <div>
          <h1 class="shp-page-title">Codes Privilèges (${promos.length})</h1>
          <div style="font-size:12px;color:#8e797e;">Remises instantanées applicables dans le panier</div>
        </div>
      </div>
      <div class="shp-card">
        <form id="shpAddPromoForm" style="display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;">
          <div class="dav-field" style="margin:0;flex:1;min-width:160px;">
            <label>Nouveau code promo</label>
            <input class="dav-input" id="newPromoCode" required placeholder="Ex: ROSE20">
          </div>
          <div class="dav-field" style="margin:0;width:130px;">
            <label>Remise (%)</label>
            <input class="dav-input" id="newPromoPct" type="number" min="5" max="60" required value="20">
          </div>
          <button type="submit" class="shp-btn-green" style="height:42px;">Créer le code</button>
        </form>
      </div>
      <div class="shp-card" style="margin-bottom:0;">
        <div class="shp-table-wrap">
          <table class="shp-table">
            <thead><tr><th>Code</th><th>Réduction</th><th>Utilisations</th><th>Statut</th><th>Actions</th></tr></thead>
            <tbody>
              ${promos.map((pr, idx) => `
                <tr>
                  <td><strong style="letter-spacing:.06em;color:#9d4f58;">${esc(pr.code)}</strong></td>
                  <td><strong>-${pr.percent}%</strong></td>
                  <td>${pr.uses}</td>
                  <td><span class="shp-status-text ${pr.active ? 'ok' : 'warn'}">${pr.active ? 'Actif' : 'Désactivé'}</span></td>
                  <td>
                    <div style="display:flex;gap:6px;">
                      <button type="button" class="dav-btn-outline shp-toggle-promo" data-idx="${idx}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#eadad6;">${pr.active ? 'Désactiver' : 'Activer'}</button>
                      <button type="button" class="dav-btn-outline shp-copy-promo" data-code="${esc(pr.code)}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#eadad6;">Copier</button>
                      ${promos.length > 1 ? `<button type="button" class="dav-btn-outline shp-del-promo" data-idx="${idx}" style="height:30px;font-size:11.5px;border-radius:9px;border-color:#f2d2d2;color:#b91c1c;">Supprimer</button>` : ''}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else {
    mainHtml = `
      <div class="shp-page-head">
        <div>
          <h1 class="shp-page-title">Boutique en ligne &amp; Popups</h1>
          <div style="font-size:12px;color:#8e797e;">Identité de la maison, livraison offerte USD et consentement</div>
        </div>
        <button type="button" class="shp-btn-green" id="shpOpenStorefrontBtn">Voir la boutique en direct</button>
      </div>
      <div class="shp-analytics-grid" style="grid-template-columns:1.2fr 0.8fr;">
        <div class="shp-card" style="margin-bottom:0;">
          <form id="shpStoreSettingsForm">
            <div class="dav-field"><label>Nom de la boutique</label><input class="dav-input" id="stName" value="${esc(settings.storeName)}" required></div>
            <div class="dav-field"><label>Slogan Preloader &amp; Marque</label><input class="dav-input" id="stTagline" value="${esc(settings.tagline)}" required></div>
            <div class="dav-grid-2">
              <div class="dav-field"><label>Seuil livraison offerte (USD)</label><input class="dav-input" id="stShipGoal" type="number" min="10" value="${settings.freeShippingGoal}" required></div>
              <div class="dav-field"><label>Remise Newsletter (%)</label><input class="dav-input" id="stNlDiscount" type="number" min="5" max="50" value="${settings.newsletterDiscount}" required></div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;font-size:12.5px;">
              <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
                <span>Afficher le popup Newsletter Cercle Privé</span>
                <input type="checkbox" id="stEnableNl" ${settings.enableNewsletter ? 'checked' : ''}>
              </label>
              <label style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">
                <span>Afficher la bannière de consentement Cookies</span>
                <input type="checkbox" id="stEnableCookies" ${settings.enableCookies ? 'checked' : ''}>
              </label>
            </div>
            <button type="submit" class="shp-btn-green">Enregistrer la configuration</button>
          </form>
        </div>

        <div class="shp-card" style="margin-bottom:0;background:#fcf8f5;">
          <div class="shp-tag-label">Aperçu &amp; Vérification</div>
          <h3 style="font-size:16px;font-weight:700;margin:6px 0 8px;color:#2c2024;">Tester les fenêtres vitrine</h3>
          <p style="font-size:12.5px;color:#6b585d;line-height:1.5;margin-bottom:16px;">
            Prévisualisez immédiatement le popup Newsletter (-${settings.newsletterDiscount}%) ou la bannière Cookies de la vitrine.
          </p>
          <div style="display:flex;flex-direction:column;gap:9px;">
            <button type="button" class="dav-btn-outline" id="shpTestNewsletterBtn" style="border-color:#dfbdb8;background:#ffffff;border-radius:11px;">Tester le Popup Newsletter</button>
            <button type="button" class="dav-btn-outline" id="shpTestCookieBtn" style="border-color:#dfbdb8;background:#ffffff;border-radius:11px;">Tester le Popup Cookies</button>
          </div>
        </div>
      </div>
    `;
  }

  mainEl.innerHTML = mobileSearchBar + mainHtml;

  const mobSearch = mainEl.querySelector<HTMLInputElement>('#shpMobileSearchInput');
  mobSearch?.addEventListener('input', () => {
    adminSearchQuery = mobSearch.value;
    const topInput = overlay.querySelector<HTMLInputElement>('#shpAdminSearchInput');
    if (topInput) topInput.value = adminSearchQuery;
    renderAdminMainSection(overlay);
    const nextMob = overlay.querySelector<HTMLInputElement>('#shpMobileSearchInput');
    if (nextMob) {
      nextMob.focus();
      const len = nextMob.value.length;
      nextMob.setSelectionRange(len, len);
    }
  });

  mainEl.querySelector('#shpExportCsvBtn')?.addEventListener('click', downloadOrdersCsv);
  mainEl.querySelector('#shpOrdersExportBtn')?.addEventListener('click', downloadOrdersCsv);

  mainEl.querySelectorAll<HTMLButtonElement>('[data-period]').forEach(btn => {
    btn.addEventListener('click', () => {
      adminHomePeriod = (btn.dataset.period as '7d' | '30d' | '90d') || '7d';
      renderAdminMainSection(overlay);
    });
  });

  mainEl.querySelector('#shpQuickAddProdBtn')?.addEventListener('click', () => {
    adminTab = 'products';
    adminAddingProduct = true;
    renderShopifyAdmin();
  });
  mainEl.querySelector('#shpHomeGoProductsBtn')?.addEventListener('click', () => {
    adminTab = 'products';
    renderShopifyAdmin();
  });
  mainEl.querySelector('#shpHomeGoOrdersBtn')?.addEventListener('click', () => {
    adminTab = 'orders';
    renderShopifyAdmin();
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-home-edit-prod').forEach(btn => {
    btn.addEventListener('click', () => {
      adminTab = 'products';
      adminEditingProductIndex = parseInt(btn.dataset.idx || '0', 10);
      adminAddingProduct = false;
      renderShopifyAdmin();
    });
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-quick-restock').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '-1', 10);
      if (products[idx]) {
        products[idx].stock = (products[idx].stock ?? 25) + 10;
        saveAll();
        renderAdminMainSection(overlay);
        toast(`+10 unités ajoutées pour ${products[idx].name}.`);
      }
    });
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-home-inspect-order').forEach(btn => {
    btn.addEventListener('click', () => {
      adminTab = 'orders';
      adminSelectedOrderId = btn.dataset.id || null;
      renderShopifyAdmin();
    });
  });

  mainEl.querySelectorAll<HTMLButtonElement>('.shp-order-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      adminOrderFilter = btn.dataset.filter || 'all';
      renderAdminMainSection(overlay);
    });
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-inspect-order-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      adminSelectedOrderId = btn.dataset.id || null;
      renderAdminMainSection(overlay);
    });
  });
  mainEl.querySelector('#closeShpOrderDetail')?.addEventListener('click', () => {
    adminSelectedOrderId = null;
    renderAdminMainSection(overlay);
  });
  mainEl.querySelector('#shpDownloadReceiptBtn')?.addEventListener('click', e => {
    const id = (e.currentTarget as HTMLButtonElement).dataset.id;
    const ord = orders.find(o => o.id === id);
    if (ord) downloadOrderReceipt(ord);
  });
  mainEl.querySelector('#shpTrackingUpdateForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const id = (e.currentTarget as HTMLFormElement).dataset.id;
    const ord = orders.find(o => o.id === id);
    if (ord) {
      ord.carrier = (document.getElementById('ordCarrierInput') as HTMLInputElement).value.trim() || ord.carrier;
      ord.trackingNumber = (document.getElementById('ordTrackingInput') as HTMLInputElement).value.trim() || ord.trackingNumber;
      saveAll();
      renderAdminMainSection(overlay);
      toast(`Informations de suivi mises à jour pour ${ord.id}.`);
    }
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-set-status').forEach(btn => {
    btn.addEventListener('click', () => {
      const ord = orders.find(o => o.id === btn.dataset.id);
      if (ord && btn.dataset.status) {
        ord.status = btn.dataset.status as OrderStatus;
        ord.estimatedDelivery = ord.status === 'Livré'
          ? 'Livré au destinataire'
          : ord.status === 'En cours de livraison'
            ? 'Livraison en tournée aujourd\'hui'
            : ord.status === 'Expédiée'
              ? 'Colis pris en charge par DÁV Express'
              : 'En préparation';
        saveAll();
        renderShopifyAdmin();
        toast(`Statut ${ord.id} mis à jour : ${ord.status}`);
      }
    });
  });

  mainEl.querySelectorAll<HTMLButtonElement>('[data-cat-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      adminProdCategory = btn.dataset.catFilter || 'all';
      renderAdminMainSection(overlay);
    });
  });
  mainEl.querySelectorAll<HTMLButtonElement>('[data-prod-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      adminProductView = (btn.dataset.prodView as 'grid' | 'table') || 'grid';
      renderAdminMainSection(overlay);
    });
  });

  mainEl.querySelectorAll<HTMLButtonElement>('.shp-step-stock').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '-1', 10);
      const delta = parseInt(btn.dataset.delta || '0', 10);
      if (products[idx]) {
        products[idx].stock = Math.max(0, (products[idx].stock ?? 25) + delta);
        saveAll();
        renderShopifyAdmin();
      }
    });
  });
  mainEl.querySelector('#shpBulkRestockBtn')?.addEventListener('click', () => {
    let touched = 0;
    products.forEach(p => {
      if ((p.stock ?? 25) <= 15) {
        p.stock = (p.stock ?? 25) + 20;
        touched += 1;
      }
    });
    saveAll();
    renderShopifyAdmin();
    toast(touched > 0 ? `${touched} référence(s) réapprovisionnées (+20 unités).` : 'Tous les stocks sont déjà au-dessus de 15 unités.');
  });

  mainEl.querySelector('#shpNewProdToggle')?.addEventListener('click', () => {
    adminAddingProduct = !adminAddingProduct;
    adminEditingProductIndex = null;
    renderAdminMainSection(overlay);
  });
  mainEl.querySelector('#cancelNewProdBtn')?.addEventListener('click', () => {
    adminAddingProduct = false;
    renderAdminMainSection(overlay);
  });
  mainEl.querySelector('#shpCreateProductForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const name = (document.getElementById('npName') as HTMLInputElement).value.trim();
    const numVal = parseFloat((document.getElementById('npPrice') as HTMLInputElement).value) || 45;
    const badge = (document.getElementById('npBadge') as HTMLInputElement).value.trim() || 'EXCLUSIF';
    const stock = parseInt((document.getElementById('npStock') as HTMLInputElement).value, 10) || 25;
    const category = (document.getElementById('npCategory') as HTMLSelectElement)?.value || inferCategory(name);
    const hook = (document.getElementById('npHook') as HTMLInputElement).value.trim() || 'Soin haute performance DÁV';
    const img = (document.getElementById('npImg') as HTMLSelectElement).value;
    const oldNum = Math.round(numVal * 1.22);
    products.unshift({
      name,
      badge: badge.toUpperCase(),
      hook,
      oldPrice: `$${oldNum.toFixed(2)}`,
      price: `$${numVal.toFixed(2)}`,
      saving: '-18%',
      numVal,
      img,
      tag: 'NOUVEAUTÉ BOUTIQUE',
      rating: '5.0',
      reviews: 12,
      stock,
      category
    });
    adminAddingProduct = false;
    saveAll();
    syncStorefrontCatalog();
    renderShopifyAdmin();
    toast(`Produit "${name}" ajouté au catalogue en direct.`);
  });

  mainEl.querySelectorAll<HTMLButtonElement>('.shp-edit-prod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      adminEditingProductIndex = parseInt(btn.dataset.idx || '0', 10);
      adminAddingProduct = false;
      renderAdminMainSection(overlay);
    });
  });
  mainEl.querySelector('#cancelEditProdBtn')?.addEventListener('click', () => {
    adminEditingProductIndex = null;
    renderAdminMainSection(overlay);
  });
  mainEl.querySelector('#shpDupProdBtn')?.addEventListener('click', () => {
    if (adminEditingProductIndex === null || !products[adminEditingProductIndex]) return;
    const orig = products[adminEditingProductIndex];
    products.splice(adminEditingProductIndex + 1, 0, { ...orig, name: `${orig.name} (Édition)` });
    adminEditingProductIndex = null;
    saveAll();
    syncStorefrontCatalog();
    renderShopifyAdmin();
    toast(`Soin "${orig.name}" dupliqué.`);
  });
  mainEl.querySelector('#shpEditProductForm')?.addEventListener('submit', e => {
    e.preventDefault();
    if (adminEditingProductIndex === null || !products[adminEditingProductIndex]) return;
    const p = products[adminEditingProductIndex];
    p.name = (document.getElementById('epName') as HTMLInputElement).value.trim() || p.name;
    const price = parseFloat((document.getElementById('epPrice') as HTMLInputElement).value);
    if (!isNaN(price) && price > 0) {
      p.numVal = price;
      p.price = `$${price.toFixed(2)}`;
    }
    p.badge = (document.getElementById('epBadge') as HTMLInputElement).value.trim().toUpperCase() || p.badge;
    p.stock = Math.max(0, parseInt((document.getElementById('epStock') as HTMLInputElement).value, 10) || 0);
    p.category = (document.getElementById('epCategory') as HTMLSelectElement)?.value || p.category;
    p.rating = (document.getElementById('epRating') as HTMLInputElement)?.value.trim() || p.rating;
    p.hook = (document.getElementById('epHook') as HTMLInputElement).value.trim() || p.hook;
    adminEditingProductIndex = null;
    saveAll();
    syncStorefrontCatalog();
    renderShopifyAdmin();
    toast('Produit mis à jour sur la boutique.');
  });

  mainEl.querySelectorAll<HTMLButtonElement>('.shp-del-prod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '-1', 10);
      if (idx >= 0 && products.length > 6) {
        const removed = products.splice(idx, 1)[0];
        saveAll();
        syncStorefrontCatalog();
        renderShopifyAdmin();
        toast(`"${removed?.name || 'Produit'}" retiré du catalogue.`);
      }
    });
  });

  mainEl.querySelectorAll<HTMLButtonElement>('.shp-inspect-cust-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      adminSelectedCustomerId = btn.dataset.id || null;
      renderAdminMainSection(overlay);
    });
  });
  mainEl.querySelector('#closeCustomerInspectBtn')?.addEventListener('click', () => {
    adminSelectedCustomerId = null;
    renderAdminMainSection(overlay);
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-toggle-inquiry').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '-1', 10);
      if (idx >= 0 && inquiries[idx]) {
        inquiries[idx].status = inquiries[idx].status === 'Traité' ? 'Nouveau' : 'Traité';
        saveAll();
        renderAdminMainSection(overlay);
        toast('Statut du message mis à jour.');
      }
    });
  });

  mainEl.querySelector('#shpAddPromoForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const code = (document.getElementById('newPromoCode') as HTMLInputElement).value.trim().toUpperCase();
    const pct = parseInt((document.getElementById('newPromoPct') as HTMLInputElement).value, 10) || 15;
    if (!code) return;
    const existing = promos.find(pr => pr.code === code);
    if (existing) {
      existing.percent = pct;
      existing.active = true;
    } else {
      promos.unshift({ code, percent: pct, active: true, uses: 0 });
    }
    saveAll();
    renderAdminMainSection(overlay);
    toast(`Code promo ${code} (-${pct}%) créé et actif dans le panier.`);
  });

  mainEl.querySelectorAll<HTMLButtonElement>('.shp-toggle-promo').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '-1', 10);
      if (promos[idx]) {
        promos[idx].active = !promos[idx].active;
        saveAll();
        renderAdminMainSection(overlay);
      }
    });
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-copy-promo').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.code || '';
      if (code) {
        navigator.clipboard?.writeText(code).catch(() => {});
        toast(`Code "${code}" prêt à coller.`);
      }
    });
  });
  mainEl.querySelectorAll<HTMLButtonElement>('.shp-del-promo').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx || '-1', 10);
      if (idx >= 0 && promos.length > 1) {
        const rem = promos.splice(idx, 1)[0];
        saveAll();
        renderAdminMainSection(overlay);
        toast(`Code "${rem?.code || ''}" supprimé.`);
      }
    });
  });

  mainEl.querySelector('#shpOpenStorefrontBtn')?.addEventListener('click', () => overlay.classList.remove('open'));
  mainEl.querySelector('#shpStoreSettingsForm')?.addEventListener('submit', e => {
    e.preventDefault();
    settings.storeName = (document.getElementById('stName') as HTMLInputElement).value.trim() || settings.storeName;
    settings.tagline = (document.getElementById('stTagline') as HTMLInputElement).value.trim() || settings.tagline;
    settings.freeShippingGoal = Math.max(10, parseInt((document.getElementById('stShipGoal') as HTMLInputElement).value, 10) || 65);
    settings.newsletterDiscount = Math.max(5, parseInt((document.getElementById('stNlDiscount') as HTMLInputElement).value, 10) || 15);
    settings.enableNewsletter = (document.getElementById('stEnableNl') as HTMLInputElement)?.checked ?? true;
    settings.enableCookies = (document.getElementById('stEnableCookies') as HTMLInputElement)?.checked ?? true;
    saveAll();
    window.DAVStore?.renderCart();
    toast('Paramètres boutique enregistrés.');
  });

  mainEl.querySelector('#shpTestNewsletterBtn')?.addEventListener('click', () => {
    overlay.classList.remove('open');
    openNewsletterModal(true);
  });
  mainEl.querySelector('#shpTestCookieBtn')?.addEventListener('click', () => {
    overlay.classList.remove('open');
    document.getElementById('cookieBanner')?.classList.add('open');
  });
}

/* =========================================================
   CENTRE D'AIDE — FORMULAIRE DE CONTACT (FOOTER)
   ========================================================= */
function openHelpCenterModal(): void {
  const modal = document.getElementById('helpCenterModal');
  const body = document.getElementById('helpCenterBody');
  if (!modal || !body) return;

  const user = currentUser();

  const renderContactForm = () => {
    body.innerHTML = `
      <p style="font-size:12.5px;color:var(--mid);margin-bottom:14px;line-height:1.5;">
        Une question sur votre commande, nos soins ou une livraison en USD ? Écrivez-nous directement via ce formulaire, notre équipe vous répond sous 2h ouvrées.
      </p>
      <form id="helpContactForm">
        <div class="dav-field">
          <label for="hcName">Nom complet *</label>
          <input class="dav-input" id="hcName" required value="${esc(user?.fullName || '')}" placeholder="Prénom et Nom">
        </div>
        <div class="dav-grid-2">
          <div class="dav-field">
            <label for="hcEmail">Adresse e-mail *</label>
            <input class="dav-input" id="hcEmail" type="email" required value="${esc(user?.email || '')}" placeholder="nom@exemple.com">
          </div>
          <div class="dav-field">
            <label for="hcPhone">Téléphone / WhatsApp</label>
            <input class="dav-input" id="hcPhone" type="tel" value="${esc(user?.phone || '')}" placeholder="+1 555 234 5678">
          </div>
        </div>
        <div class="dav-grid-2">
          <div class="dav-field">
            <label for="hcSubject">Sujet de votre demande *</label>
            <select class="dav-select" id="hcSubject" required>
              <option value="Suivi de commande & livraison">Suivi de commande &amp; livraison</option>
              <option value="Conseil soin dermatologique">Conseil soin dermatologique</option>
              <option value="Modification ou retour">Modification ou retour</option>
              <option value="Paiement & facturation USD">Paiement &amp; facturation USD</option>
              <option value="Autre demande">Autre demande</option>
            </select>
          </div>
          <div class="dav-field">
            <label for="hcOrderRef">N° de commande (optionnel)</label>
            <input class="dav-input" id="hcOrderRef" placeholder="Ex: #DAV-84920">
          </div>
        </div>
        <div class="dav-field">
          <label for="hcMessage">Votre message *</label>
          <textarea class="dav-input" id="hcMessage" rows="4" required style="height:auto;padding:10px 12px;resize:vertical;" placeholder="Décrivez votre demande avec précision..."></textarea>
        </div>
        <button type="submit" class="dav-btn-primary">Envoyer ma demande</button>
      </form>
      <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12px;color:var(--mid);">
        <span>Besoin d'une réponse immédiate ?</span>
        <a href="https://wa.me/42000315" target="_blank" rel="noopener noreferrer" style="font-weight:700;color:var(--gold-dark);text-decoration:underline;">
          Écrire sur WhatsApp (42000315)
        </a>
      </div>
    `;

    body.querySelector('#helpContactForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const name = (document.getElementById('hcName') as HTMLInputElement).value.trim();
      const email = (document.getElementById('hcEmail') as HTMLInputElement).value.trim();
      const phone = (document.getElementById('hcPhone') as HTMLInputElement).value.trim();
      const subject = (document.getElementById('hcSubject') as HTMLSelectElement).value;
      const orderRef = (document.getElementById('hcOrderRef') as HTMLInputElement).value.trim();
      const message = (document.getElementById('hcMessage') as HTMLTextAreaElement).value.trim();
      if (!name || !email || !message) return;

      const refId = '#MSG-' + Math.floor(1000 + Math.random() * 8999);
      inquiries.unshift({
        id: refId,
        name,
        email,
        phone,
        subject,
        orderRef,
        message,
        dateLabel: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
        status: 'Nouveau'
      });
      saveAll();
      toast('Votre message a bien été envoyé.');

      body.innerHTML = `
        <div class="dav-success-box" style="text-align:left;padding:18px;margin-bottom:14px;">
          <div style="font-weight:800;font-size:15px;margin-bottom:6px;">Message transmis avec succès (${esc(refId)})</div>
          <div style="font-size:12.5px;line-height:1.5;color:var(--ink);">
            Merci <strong>${esc(name)}</strong>. Votre demande concernant « <strong>${esc(subject)}</strong> » a été enregistrée. Notre service client vous répondra à <strong>${esc(email)}</strong>.
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="dav-btn-outline" id="hcNewMsgBtn" style="flex:1;min-width:160px;">Envoyer un autre message</button>
          <button type="button" class="dav-btn-primary" id="hcDoneCloseBtn" style="flex:1;min-width:140px;">Fermer</button>
        </div>
      `;
      body.querySelector('#hcNewMsgBtn')?.addEventListener('click', renderContactForm);
      body.querySelector('#hcDoneCloseBtn')?.addEventListener('click', () => modal.classList.remove('open'));
    });
  };

  renderContactForm();
  modal.classList.add('open');
}

/* =========================================================
   NEWSLETTER & COOKIE POPUPS
   ========================================================= */
function openNewsletterModal(force = false): void {
  if (!force && newsletterDismissed) return;
  if (!force && document.querySelector('.dav-modal-backdrop.open, .shopify-overlay.open')) return;
  const modal = document.getElementById('newsletterModal');
  const body = document.getElementById('newsletterModalBody');
  if (!modal || !body) return;

  body.innerHTML = `
    <div class="nl-visual">
      <img src="/images/dav-trio-hero.jpg" alt="Coffret DÁV Haute Skincare">
    </div>
    <div class="nl-content">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <span style="font-size:10.5px;font-weight:700;letter-spacing:.14em;color:var(--gold-dark);text-transform:uppercase;">Le Cercle Privé DÁV</span>
        <button type="button" class="close-drawer" id="closeNewsletterBtn" aria-label="Fermer">&times;</button>
      </div>
      <h3 class="serif" style="font-size:26px;font-weight:700;line-height:1.15;margin-bottom:8px;">
        Recevez -${settings.newsletterDiscount}% sur votre premier rituel
      </h3>
      <p style="font-size:12.5px;color:var(--mid);line-height:1.5;margin-bottom:16px;">
        Inscrivez-vous à notre newsletter beauté pour obtenir votre code privilège immédiat et nos avant-premières dermatologiques.
      </p>
      <div id="nlFormZone">
        <form id="newsletterForm">
          <div class="dav-field"><input class="dav-input" id="nlFirstName" placeholder="Votre prénom (optionnel)"></div>
          <div class="dav-field"><input class="dav-input" id="nlEmail" type="email" required placeholder="Votre adresse e-mail"></div>
          <button type="submit" class="dav-btn-primary">Obtenir mes -${settings.newsletterDiscount}% maintenant</button>
        </form>
        <button type="button" id="nlLaterBtn" style="width:100%;margin-top:10px;font-size:11.5px;color:var(--dim);text-decoration:underline;">Non merci, continuer sans remise</button>
      </div>
    </div>
  `;

  const dismiss = () => {
    newsletterDismissed = true;
    writeJson(STORAGE_KEYS.NEWSLETTER, true);
    modal.classList.remove('open');
  };

  body.querySelector('#closeNewsletterBtn')?.addEventListener('click', dismiss);
  body.querySelector('#nlLaterBtn')?.addEventListener('click', dismiss);

  body.querySelector('#newsletterForm')?.addEventListener('submit', e => {
    e.preventDefault();
    const email = (document.getElementById('nlEmail') as HTMLInputElement).value.trim();
    if (!email) return;
    newsletterDismissed = true;
    writeJson(STORAGE_KEYS.NEWSLETTER, true);
    const zone = body.querySelector('#nlFormZone');
    if (zone) {
      zone.innerHTML = `
        <div class="dav-success-box" style="text-align:left;">
          <div style="font-weight:800;font-size:14px;margin-bottom:4px;">Inscription confirmée</div>
          <div style="font-size:12.5px;margin-bottom:10px;">Voici votre code exclusif (-${settings.newsletterDiscount}%) : <strong>BIENVENUE15</strong></div>
          <button type="button" class="dav-btn-primary" id="nlApplyPromoBtn">Appliquer au panier et continuer</button>
        </div>
      `;
      zone.querySelector('#nlApplyPromoBtn')?.addEventListener('click', () => {
        window.DAVStore?.applyPromo('BIENVENUE15');
        modal.classList.remove('open');
        window.DAVStore?.openCart();
      });
    }
  });

  modal.classList.add('open');
}

function setupCookieBanner(): void {
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;

  const saveCookies = (personalization: boolean, analytics: boolean, msg: string) => {
    cookiePrefs = { saved: true, essential: true, personalization, analytics };
    writeJson(STORAGE_KEYS.COOKIES, cookiePrefs);
    banner.classList.remove('open');
    toast(msg);
  };

  document.getElementById('cookieAcceptAllBtn')?.addEventListener('click', () => {
    saveCookies(true, true, 'Préférences cookies enregistrées.');
  });
  document.getElementById('cookieRejectBtn')?.addEventListener('click', () => {
    saveCookies(false, false, 'Seuls les cookies essentiels sont activés.');
  });
  document.getElementById('cookieCustomizeBtn')?.addEventListener('click', () => {
    document.getElementById('cookiePrefsPanel')?.classList.toggle('open');
  });
  document.getElementById('cookieSavePrefsBtn')?.addEventListener('click', () => {
    const pers = (document.getElementById('cookiePrefPersonal') as HTMLInputElement)?.checked ?? true;
    const ana = (document.getElementById('cookiePrefAnalytics') as HTMLInputElement)?.checked ?? true;
    saveCookies(pers, ana, 'Vos préférences cookies personnalisées ont été sauvegardées.');
  });

  if (!cookiePrefs.saved && settings.enableCookies) {
    setTimeout(() => {
      banner.classList.add('open');
    }, 2400);
  }
}

/* =========================================================
   BRIDGE & EVENT WIRING
   ========================================================= */
window.DAVPortalBridge = {
  toggleFav(item, isPressed) {
    const user = currentUser();
    if (!user) {
      toast('Connectez-vous via Compte & Listes pour sauvegarder vos favoris.');
      return;
    }
    if (isPressed && !user.favorites.includes(item.name)) {
      user.favorites.push(item.name);
      toast(`${item.name} ajouté à votre liste d'envies.`);
    } else if (!isPressed) {
      user.favorites = user.favorites.filter(n => n !== item.name);
    }
    saveAll();
  },
  resolvePromo(code) {
    const found = promos.find(p => p.code.toUpperCase() === code.toUpperCase() && p.active);
    if (found) {
      found.uses += 1;
      saveAll();
      return found.percent / 100;
    }
    if (code === 'BIENVENUE15') return settings.newsletterDiscount / 100;
    return 0;
  },
  getFreeShipGoal() {
    return settings.freeShippingGoal || 65;
  },
  prefillCheckout() {
    const user = currentUser();
    const def = user?.addresses.find(a => a.isDefault) || user?.addresses[0];
    const nameEl = document.getElementById('chkName') as HTMLInputElement | null;
    const addrEl = document.getElementById('chkAddress') as HTMLInputElement | null;
    const zipEl = document.getElementById('chkZip') as HTMLInputElement | null;
    const cityEl = document.getElementById('chkCity') as HTMLInputElement | null;
    const subEl = document.getElementById('checkoutSubtitle');

    if (nameEl && user) nameEl.value = user.fullName;
    if (addrEl && def) addrEl.value = def.street;
    if (zipEl) zipEl.value = def ? def.zip : locationState.zip;
    if (cityEl) cityEl.value = def ? def.city : locationState.city;
    if (subEl) subEl.textContent = `Livraison express offerte dès $${settings.freeShippingGoal} USD.`;
  },
  recordOrder(payload) {
    const user = currentUser();
    const orderId = '#DAV-' + Math.floor(10000 + Math.random() * 89999);
    const now = new Date();
    const newOrder: CustomerOrder = {
      id: orderId,
      dateLabel: now.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      timestamp: now.getTime(),
      status: 'En préparation',
      trackingNumber: 'TRK-DAV-' + Math.floor(100000 + Math.random() * 899999),
      carrier: 'DÁV Express Priority',
      estimatedDelivery: 'Expédition sous 24h · Arrivée estimée sous 2 à 3 jours',
      recipient: payload.recipient,
      email: user ? user.email : 'client@davskincare.com',
      addressLine: payload.address,
      city: payload.city,
      zip: payload.zip,
      country: locationState.country,
      cardMask: payload.cardMask,
      items: payload.items,
      subtotal: payload.subtotal,
      discountAmt: payload.discountAmt,
      promoCode: payload.promoCode,
      shippingFee: payload.shippingFee,
      total: payload.total
    };
    orders.unshift(newOrder);
    saveAll();
    return orderId;
  },
  closeAllModals() {
    document.querySelectorAll('.dav-modal-backdrop.open, .shopify-overlay.open').forEach(el => el.classList.remove('open'));
    closeMobileNavDrawer();
  }
};

function closeMobileNavDrawer(): void {
  document.getElementById('mobileNavBackdrop')?.classList.remove('open');
  document.getElementById('mobileNavDrawer')?.classList.remove('open');
}

function openMobileNavDrawer(): void {
  const backdrop = document.getElementById('mobileNavBackdrop');
  const drawer = document.getElementById('mobileNavDrawer');
  const body = document.getElementById('mobileNavBody');
  const greetEl = document.getElementById('mobNavGreeting');
  if (!backdrop || !drawer || !body) return;

  const user = currentUser();
  if (greetEl) {
    greetEl.textContent = session.role === 'admin'
      ? 'Direction DÁV'
      : user
        ? `Bonjour, ${user.fullName.split(' ')[0] || user.fullName}`
        : 'Bonjour, Identifiez-vous';
  }

  const looks = window.DAVStore?.getLooks() || [];
  body.innerHTML = `
    <div>
      <div class="mob-nav-section-label">Compte &amp; Livraison</div>
      <div class="mob-nav-list">
        <button type="button" class="mob-nav-item" id="mobNavAccountBtn">
          ${ICONS.users}
          <span>${user ? 'Mon Compte &amp; Listes' : 'Se connecter / Créer un compte'}</span>
          <span class="mob-nav-item-sub">${user ? 'Actif' : 'Accès'}</span>
        </button>
        <button type="button" class="mob-nav-item" id="mobNavZipBtn">
          ${ICONS.pin}
          <span>Livraison &amp; Code Postal</span>
          <span class="mob-nav-item-sub">${esc(locationState.city)} ${esc(locationState.zip)}</span>
        </button>
        <button type="button" class="mob-nav-item" id="mobNavOrdersBtn">
          ${ICONS.box}
          <span>Retours &amp; Commandes</span>
          <span class="mob-nav-item-sub">${orders.length}</span>
        </button>
        <button type="button" class="mob-nav-item" id="mobNavTrackingBtn">
          ${ICONS.truck}
          <span>Suivi de livraison</span>
        </button>
      </div>
    </div>

    <div>
      <div class="mob-nav-section-label">Collections Soins</div>
      <div class="mob-nav-list">
        ${looks.map((lk, idx) => `
          <button type="button" class="mob-nav-item mob-nav-look" data-look="${idx}">
            ${ICONS.tag}
            <span>${esc(lk.name)}</span>
            <span class="mob-nav-item-sub">$${lk.price.toFixed(2)}</span>
          </button>
        `).join('')}
      </div>
    </div>

    <div>
      <div class="mob-nav-section-label">Avantages &amp; Boutique</div>
      <div class="mob-nav-list">
        <button type="button" class="mob-nav-item" id="mobNavNewsletterBtn">
          ${ICONS.percent}
          <span>Offre Privilège -${settings.newsletterDiscount}%</span>
        </button>
        <button type="button" class="mob-nav-item" id="mobNavAdminBtn">
          ${ICONS.store}
          <span>Gestion Boutique</span>
        </button>
        <button type="button" class="mob-nav-item" id="mobNavHelpBtn">
          ${ICONS.mail}
          <span>Centre d'aide · Contact</span>
        </button>
        <a class="mob-nav-item" href="https://wa.me/42000315" target="_blank" rel="noopener noreferrer">
          ${ICONS.shield}
          <span>Crédits · WhatsApp</span>
          <span class="mob-nav-item-sub">42000315</span>
        </a>
      </div>
    </div>
  `;

  body.querySelector('#mobNavAccountBtn')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    if (session.role === 'admin') openShopifyAdmin('home');
    else if (currentUser()) openAccountPortal('hub');
    else openAuthModal('signin');
  });
  body.querySelector('#mobNavZipBtn')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    openZipModal();
  });
  body.querySelector('#mobNavOrdersBtn')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    if (currentUser()) openAccountPortal('orders');
    else openAuthModal('signin');
  });
  body.querySelector('#mobNavTrackingBtn')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    if (currentUser()) openAccountPortal('tracking');
    else openAuthModal('signin');
  });
  body.querySelectorAll<HTMLButtonElement>('.mob-nav-look').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.look || '0', 10);
      window.DAVStore?.jumpTo(idx);
      closeMobileNavDrawer();
    });
  });
  body.querySelector('#mobNavNewsletterBtn')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    openNewsletterModal(true);
  });
  body.querySelector('#mobNavAdminBtn')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    if (session.role === 'admin') openShopifyAdmin('home');
    else openAuthModal('admin');
  });
  body.querySelector('#mobNavHelpBtn')?.addEventListener('click', () => {
    closeMobileNavDrawer();
    openHelpCenterModal();
  });

  backdrop.classList.add('open');
  drawer.classList.add('open');
}

document.getElementById('mobileMenuBtn')?.addEventListener('click', openMobileNavDrawer);
document.getElementById('closeMobileNavBtn')?.addEventListener('click', closeMobileNavDrawer);
document.getElementById('mobileNavBackdrop')?.addEventListener('click', closeMobileNavDrawer);

document.getElementById('zipPickerBtn')?.addEventListener('click', openZipModal);
document.getElementById('mobileZipSubBtn')?.addEventListener('click', openZipModal);
document.getElementById('closeZipModalBtn')?.addEventListener('click', () => document.getElementById('zipModal')?.classList.remove('open'));
document.getElementById('closeAuthModalBtn')?.addEventListener('click', () => document.getElementById('authModal')?.classList.remove('open'));

document.getElementById('userAccountBtn')?.addEventListener('click', () => {
  if (session.role === 'admin') {
    openShopifyAdmin('home');
  } else if (currentUser()) {
    openAccountPortal('hub');
  } else {
    openAuthModal('signin');
  }
});

document.getElementById('headerOrdersBtn')?.addEventListener('click', () => {
  if (currentUser()) {
    openAccountPortal('orders');
  } else {
    openAuthModal('signin');
  }
});

document.getElementById('subnavTrackingBtn')?.addEventListener('click', () => {
  if (currentUser()) {
    openAccountPortal('tracking');
  } else {
    openAuthModal('signin');
  }
});

document.getElementById('subnavNewsletterBtn')?.addEventListener('click', () => openNewsletterModal(true));
document.getElementById('subnavAdminBtn')?.addEventListener('click', () => {
  if (session.role === 'admin') openShopifyAdmin('home');
  else openAuthModal('admin');
});
document.getElementById('footerHelpBtn')?.addEventListener('click', openHelpCenterModal);
document.getElementById('closeHelpModalBtn')?.addEventListener('click', () => document.getElementById('helpCenterModal')?.classList.remove('open'));

/* BACKDROP CLICK TO DISMISS */
['zipModal', 'authModal', 'accountPortalModal', 'newsletterModal', 'helpCenterModal'].forEach(id => {
  const el = document.getElementById(id);
  el?.addEventListener('click', e => {
    if (e.target === el) el.classList.remove('open');
  });
});

/* INITIALIZE */
setupSearchBar();
setupCookieBanner();
updateHeaderUI();
syncStorefrontCatalog();

if (settings.enableNewsletter && !newsletterDismissed) {
  setTimeout(() => {
    openNewsletterModal(false);
  }, 11500);
}
