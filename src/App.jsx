import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import PrivacyNotice from "./PrivacyNotice";
import AboutPage from "./AboutPage";
import ContactPage from "./ContactPage";
import OliviaChat from "./OliviaChat";
import { categoriesByLocale, fallbackProducts, localePath, parseLocalePath, productTranslations } from "./i18n";

const STORE_API_URL = import.meta.env.VITE_WP_STORE_API_URL
  || "/api/products";

const PRODUCT_IMAGE_WIDTHS = [480, 800];
const PRODUCT_IMAGE_QUALITY = 72;

function optimizedProductImageUrl(src, width) {
  if (!src || import.meta.env.DEV) return src;
  return `/_vercel/image?url=${encodeURIComponent(src)}&w=${width}&q=${PRODUCT_IMAGE_QUALITY}`;
}

const IconArrow = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

const IconSearch = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.6-3.6" />
  </svg>
);

const IconBag = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.3 8.3h11.4l-1 11.3H7.3L6.3 8.3Z" />
    <path d="M9.1 8.3a2.9 2.9 0 0 1 5.8 0" />
  </svg>
);

const categoryCopy = {
  en: {
    Necklaces: "Pearls, knots and sculptural lines worn close to the skin.",
    Bracelets: "Small rituals of ties, textures and light.",
    "Jewelry Sets": "Coordinated pieces for a complete silhouette.",
  },
  es: {
    Collares: "Perlas, nudos y líneas escultóricas llevadas cerca de la piel.",
    Pulseras: "Pequeños rituales de lazos, texturas y luz.",
    Conjuntos: "Piezas coordinadas para una silueta completa.",
  },
};

const pageTitles = {
  en: { "/": "NODÉ Jewelry", "/shop": "Shop | NODÉ Jewelry", "/collections": "Collections | NODÉ Jewelry", "/about": "About | NODÉ Jewelry", "/contact": "Contact Us | NODÉ Jewelry", "/privacy": "Privacy Notice | NODÉ Jewelry" },
  es: { "/": "Joyería NODÉ", "/shop": "Tienda | Joyería NODÉ", "/collections": "Colecciones | Joyería NODÉ", "/about": "Nosotros | Joyería NODÉ", "/contact": "Contacto | Joyería NODÉ", "/privacy": "Aviso de Privacidad | Joyería NODÉ" },
};

const siteText = {
  en: {
    nav: ["Shop", "Collections", "About", "Contact Us"], cart: "Cart", heroEyebrow: "NODÉ Jewelry · Private Catalog 2026", heroTitle: "Pearls in shadow. Knots in light.", heroCopy: "A darker, more intimate boutique for hand-knotted pearl jewelry: linen, bronze, smoke, warm skin tones and editorial silence.", enter: "Enter collection", privateOrder: "Book private order", discover: "Discover", viewProduct: "View product", priceOnRequest: "Price on request", best: "Best sellers", treasures: "Treasures for low light", crafted: "Crafted by hand. Cherished always.", knot: "The knot is the signature.", editorial: "The catalog is warm, shadowed and intimate. Dark linen, bronze highlights, pearl reflections and a quieter luxury rhythm.", pieces: "Pieces", price: "Price", families: "Families", catalog: "Full catalog", explore: "Explore the collection", search: "Search necklaces, bracelets…", noResults: "No products match this search.", loading: "Loading products…", loadError: "Unable to load the products:", shopEyebrow: "The shop", shopTitle: "Jewelry made to be lived in.", shopCopy: "Explore every available NODÉ piece, from close-fitting pearl lines to long, expressive compositions.", collectionsEyebrow: "Collections", collectionsTitle: "Different gestures. One signature.", collectionsCopy: "Discover necklaces, bracelets and coordinated sets united by organic pearls, tactile knots and a quiet sense of movement.", familiesEyebrow: "The families", familiesTitle: "A collection for every rhythm.", shopBy: "Shop by collection", footerCopy: "Jewelry made by hand. Timeless by nature. Designed for shadow, skin and linen.", footerShop: "Shop", allJewelry: "All jewelry", privateOrders: "Private orders", care: "Discover", craftsmanship: "Craftsmanship", privacy: "Privacy Notice", terms: "Terms of Service", privateList: "Private list", join: "Join for early pieces and exclusive updates.", email: "Your email", rights: "© 2026 NODÉ Jewelry · LIC International Inc.", collectionFallback: "Discover the pieces in this collection.", no: "No.", surDemande: "On request" },
  es: {
    nav: ["Tienda", "Colecciones", "Nosotros", "Contacto"], cart: "Bolsa", heroEyebrow: "Joyería NODÉ · Catálogo privado 2026", heroTitle: "Perlas en la sombra. Nudos en la luz.", heroCopy: "Una boutique íntima de joyería de perlas anudadas a mano: lino, bronce, humo, tonos cálidos de piel y silencio editorial.", enter: "Entrar a la colección", privateOrder: "Pedido privado", discover: "Descubrir", viewProduct: "Ver producto", priceOnRequest: "Precio a consultar", best: "Más vendidos", treasures: "Tesoros para la luz tenue", crafted: "Hecho a mano. Atesorado siempre.", knot: "El nudo es la firma.", editorial: "El catálogo es cálido, íntimo y lleno de sombras. Lino oscuro, reflejos de bronce, luz de perlas y un lujo más sereno.", pieces: "Piezas", price: "Precio", families: "Familias", catalog: "Catálogo completo", explore: "Explora la colección", search: "Buscar collares, pulseras…", noResults: "Ningún producto coincide con tu búsqueda.", loading: "Cargando productos…", loadError: "No se pudieron cargar los productos:", shopEyebrow: "La tienda", shopTitle: "Joyería hecha para vivirla.", shopCopy: "Descubre todas las piezas NODÉ, desde líneas de perlas cercanas a la piel hasta composiciones largas y expresivas.", collectionsEyebrow: "Colecciones", collectionsTitle: "Gestos distintos. Una sola firma.", collectionsCopy: "Descubre collares, pulseras y conjuntos unidos por perlas orgánicas, nudos táctiles y un movimiento sereno.", familiesEyebrow: "Las familias", familiesTitle: "Una colección para cada ritmo.", shopBy: "Comprar por colección", footerCopy: "Joyería hecha a mano. Atemporal por naturaleza. Diseñada para la sombra, la piel y el lino.", footerShop: "Tienda", allJewelry: "Toda la joyería", privateOrders: "Pedidos privados", care: "Descubrir", craftsmanship: "Artesanía", privacy: "Aviso de Privacidad", terms: "Términos del Servicio", privateList: "Lista privada", join: "Únete para descubrir nuevas piezas y novedades exclusivas.", email: "Tu email", rights: "© 2026 Joyería NODÉ · LIC International Inc.", collectionFallback: "Descubre las piezas de esta colección.", no: "N.º", surDemande: "A consultar" },
};

function textFromHtml(html = "", fallback = "NODÉ handcrafted piece.") {
  const documentNode = new DOMParser().parseFromString(html, "text/html");
  return documentNode.body.textContent?.trim() || fallback;
}

function formatPrice(prices, locale) {
  if (!prices?.price || Number(prices.price) <= 0) return siteText[locale].priceOnRequest;

  const divisor = 10 ** Number(prices.currency_minor_unit || 0);
  return new Intl.NumberFormat(locale === "es" ? "es-MX" : "en-US", {
    style: "currency",
    currency: prices.currency_code || "USD",
  }).format(Number(prices.price) / divisor);
}

function normalizeProduct(product, index, locale) {
  const translated = productTranslations[locale][product.id];
  const family = categoriesByLocale[locale][product.categories?.[0]?.name] || categoriesByLocale[locale].Collection;
  return {
    id: product.id,
    no: String(index + 1).padStart(2, "0"),
    name: translated?.[0] || product.name,
    desc: translated?.[1] || textFromHtml(product.short_description || product.description, locale === "es" ? "Pieza artesanal NODÉ." : "NODÉ handcrafted piece."),
    family,
    image: product.images?.[0]?.src || "",
    imageAlt: product.images?.[0]?.alt || product.name,
    price: formatPrice(product.prices, locale),
    permalink: product.permalink,
  };
}

function EditorialImage({ src, alt, className = "", overlay = true, fit = "cover", optimize = false }) {
  const shouldOptimize = optimize && Boolean(src);
  const optimizedSrc = shouldOptimize ? optimizedProductImageUrl(src, PRODUCT_IMAGE_WIDTHS.at(-1)) : src;
  const optimizedSrcSet = shouldOptimize && !import.meta.env.DEV
    ? PRODUCT_IMAGE_WIDTHS.map((width) => `${optimizedProductImageUrl(src, width)} ${width}w`).join(", ")
    : undefined;

  function restoreOriginal(event) {
    if (!shouldOptimize || event.currentTarget.src === src) return;
    event.currentTarget.srcset = "";
    event.currentTarget.src = src;
  }

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <img
        src={optimizedSrc}
        srcSet={optimizedSrcSet}
        sizes={shouldOptimize ? "(min-width: 1280px) 410px, (min-width: 768px) 50vw, 100vw" : undefined}
        alt={alt}
        className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`}
        loading="lazy"
        decoding="async"
        onError={restoreOriginal}
      />
      {overlay && <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,6,.08),rgba(10,7,6,.56))]" />}
    </div>
  );
}

function DarkEditorialHero({ locale }) {
  const t = siteText[locale];
  return (
    <section className="relative min-h-[calc(100vh-82px)] overflow-hidden border-b border-[#3a2d24] bg-[#120e0c]">
      <div className="absolute inset-0">
        <EditorialImage src="/WhatsApp%20Image%202026-08-11%20at%2009.16.04.jpeg" alt={locale === "es" ? "Collar y pulsera NODÉ sobre lino" : "NODÉ necklace and bracelet on linen"} className="scale-[1.03]" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(217,184,132,.16),transparent_30%),linear-gradient(90deg,rgba(12,9,7,.96),rgba(18,13,10,.78)_45%,rgba(18,13,10,.38)_74%,rgba(12,9,7,.94))]" />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-82px)] max-w-[1500px] items-center px-6 py-20 lg:grid-cols-[.9fr_1.1fr] lg:px-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#c7a26c]">{t.heroEyebrow}</p>
          <h1 className="mt-8 font-serif text-5xl leading-[.9] tracking-[-.05em] text-[#f8efe2] md:text-7xl lg:text-[108px]">{t.heroTitle}</h1>
          <div className="my-9 h-px w-24 bg-[#c7a26c]" />
          <p className="max-w-md text-[17px] leading-8 text-[#d5c5b2]">{t.heroCopy}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href={localePath(locale, "/shop")} className="inline-flex items-center justify-center gap-3 bg-[#d8b174] px-8 py-4 text-[11px] uppercase tracking-[.28em] text-[#17100c] shadow-[0_24px_70px_rgba(216,177,116,.18)]">{t.enter} <IconArrow /></a>
            <a href={localePath(locale, "/contact")} className="border border-[#94724a] px-8 py-4 text-center text-[11px] uppercase tracking-[.28em] text-[#f3e4cf] transition hover:border-[#d8b174]">{t.privateOrder}</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SiteHeader({ locale, path }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const t = siteText[locale];
  const navigation = [
    ["/shop", t.nav[0]],
    ["/collections", t.nav[1]],
    ["/about", t.nav[2]],
    ["/contact", t.nav[3]],
  ];
  const otherLocale = locale === "en" ? "es" : "en";
  const languageHref = localePath(otherLocale, path);

  return (
    <header className="sticky top-0 z-50 border-b border-[#34271f] bg-[#100c0a]/92 backdrop-blur-xl">
      <div className="mx-auto grid h-[82px] max-w-[1500px] grid-cols-3 items-center px-6 lg:px-12">
        <button onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={locale === "es" ? "Abrir navegación" : "Toggle navigation"} className="flex w-8 flex-col gap-1.5 md:hidden">
          <span className="h-px w-6 bg-[#d8c5b0]" />
          <span className="h-px w-6 bg-[#d8c5b0]" />
        </button>
        <nav className="hidden items-center gap-9 text-[11px] uppercase tracking-[.25em] text-[#c4b09c] md:flex" aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>
          {navigation.map(([href, label]) => <a key={href} href={localePath(locale, href)} aria-current={path === href ? "page" : undefined} className={`cursor-pointer border-b py-1 transition hover:text-[#d8b174] ${path === href ? "border-[#b8935c] text-[#e9d5bc]" : "border-transparent"}`}>{label}</a>)}
        </nav>
        <a href={localePath(locale, "/")} aria-label={locale === "es" ? "Inicio de Joyería NODÉ" : "NODÉ Jewelry home"} className="col-start-2 text-center">
          <div className="font-serif text-[42px] leading-none tracking-[.18em] text-[#f6eadb]">NODÉ</div>
          <div className="mt-1 text-[8px] uppercase tracking-[.58em] text-[#b8935c]">Jewelry</div>
        </a>
        <div className="flex items-center justify-end gap-4 text-[#e7d6c4]">
          <div className="relative">
            <button type="button" onClick={() => setLanguageOpen((open) => !open)} aria-expanded={languageOpen} aria-haspopup="true" className="inline-flex items-center gap-1 px-1 py-2 text-[11px] font-medium tracking-[.14em] text-[#e7d6c4]">
              {locale.toUpperCase()}
              <svg className={`h-4 w-4 transition ${languageOpen ? "rotate-180" : ""}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" d="M5.3 7.3a1 1 0 0 1 1.4 0l3.3 3.3 3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" clipRule="evenodd" /></svg>
            </button>
            {languageOpen && <div className="absolute right-0 top-full min-w-12 border-l border-[#5a4434] bg-[#100c0a]/95 py-1 shadow-xl"><a href={languageHref} className="block px-3 py-2 text-[11px] font-medium tracking-[.14em] text-[#e7d6c4] transition hover:border-l hover:border-[#d8b174] hover:text-[#d8b174]">{otherLocale.toUpperCase()}</a></div>}
          </div>
          <a href={`${localePath(locale, "/shop")}#catalogue`} aria-label={locale === "es" ? "Buscar en el catálogo" : "Search catalog"}><IconSearch /></a>
          <button className="hidden items-center gap-2 text-[11px] uppercase tracking-[.2em] md:flex"><IconBag /> {t.cart} (0)</button>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label={locale === "es" ? "Navegación móvil" : "Mobile navigation"} className="border-t border-[#34271f] bg-[#100c0a] px-6 py-5 md:hidden">
          {navigation.map(([href, label]) => <a key={href} href={localePath(locale, href)} className={`block border-b border-[#2b211b] py-4 text-[11px] uppercase tracking-[.25em] ${path === href ? "text-[#d8b174]" : "text-[#c4b09c]"}`}>{label}</a>)}
        </nav>
      )}
    </header>
  );
}

function SiteFooter({ locale }) {
  const t = siteText[locale];
  return (
    <footer className="border-t border-[#34271f] bg-[#0d0908] px-6 py-16 lg:px-12">
      <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[1.2fr_.8fr_.8fr_1fr]">
        <div>
          <div className="font-serif text-4xl tracking-[.18em] text-[#f6eadb]">NODÉ</div>
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#a99888]">{t.footerCopy}</p>
          <div className="mt-7 flex gap-4 text-xs uppercase tracking-[.25em] text-[#d8b174]"><a>Instagram</a><a>Pinterest</a></div>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-[.3em] text-[#f1dfc9]">{t.footerShop}</h4>
          <div className="mt-5 space-y-3 text-sm text-[#a99888]"><a href={localePath(locale, "/shop")} className="block hover:text-[#d8b174]">{t.allJewelry}</a><a href={localePath(locale, "/collections")} className="block hover:text-[#d8b174]">{t.nav[1]}</a><a href={localePath(locale, "/contact")} className="block hover:text-[#d8b174]">{t.privateOrders}</a></div>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-[.3em] text-[#f1dfc9]">{t.care}</h4>
          <div className="mt-5 space-y-3 text-sm text-[#a99888]"><a href={localePath(locale, "/about")} className="block hover:text-[#d8b174]">{t.nav[2]}</a><a href={localePath(locale, "/about")} className="block hover:text-[#d8b174]">{t.craftsmanship}</a><a href={localePath(locale, "/contact")} className="block hover:text-[#d8b174]">{t.nav[3]}</a><a href={localePath(locale, "/privacy")} className="block hover:text-[#d8b174]">{t.privacy}</a></div>
        </div>
        <div>
          <h4 className="text-[11px] uppercase tracking-[.3em] text-[#f1dfc9]">{t.privateList}</h4>
          <p className="mt-5 text-sm leading-7 text-[#a99888]">{t.join}</p>
          <div className="mt-5 flex border border-[#4a382b]"><input type="email" aria-label={locale === "es" ? "Correo electrónico" : "Email address"} placeholder={t.email} className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-[#f5eadc] outline-none placeholder:text-[#725f50]" /><button aria-label={t.privateList} className="bg-[#d8b174] px-4 text-[#130e0b]"><IconArrow /></button></div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1320px] flex-col justify-between gap-3 border-t border-[#2b211b] pt-6 text-[11px] text-[#7f6d5e] md:flex-row">
        <span>{t.rights}</span>
        <span className="flex flex-wrap items-center gap-x-3"><a href={localePath(locale, "/privacy")} className="transition hover:text-[#d8b174]">{t.privacy}</a><span aria-hidden="true">·</span><a className="transition hover:text-[#d8b174]">{t.terms}</a><span aria-hidden="true">·</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="inline-flex items-center gap-2 uppercase tracking-[.2em] text-[#b8935c] transition hover:text-[#e6c693]">{locale === "es" ? "Volver arriba" : "Back to top"} <span aria-hidden="true">↑</span></button></span>
      </div>
    </footer>
  );
}

function CategoryCard({ category, index, onSelect, locale }) {
  return (
    <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.06 }} className="group border border-[#3b2d23] bg-[#18120f] p-3">
      <div className="aspect-[1.08] overflow-hidden border border-[#2d221b]">
        <EditorialImage src={category.image} alt={category.name} optimize />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <h2 className="font-serif text-2xl tracking-[-.02em] text-[#f5eadc]">{category.name}</h2>
        <p className="mx-auto mt-2 max-w-[240px] text-xs leading-6 text-[#a99888]">{category.copy}</p>
        <button onClick={onSelect} className="mx-auto mt-5 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.3em] text-[#d2ae77]">{siteText[locale].discover} <IconArrow size={13} /></button>
      </div>
    </motion.article>
  );
}

function ProductCard({ product, index, locale }) {
  return (
    <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: Math.min(index * 0.03, 0.18) }} className="group relative border border-[#3a2b22] bg-[#17110e] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#8a6945] hover:bg-[#1e1713]">
      <div className="aspect-[4/3] overflow-hidden bg-[#211812]">
        <EditorialImage src={product.image} alt={product.imageAlt} className="bg-[#211812] p-2 transition duration-500 group-hover:scale-[1.02]" overlay={false} fit="contain" optimize />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <p className="text-[10px] uppercase tracking-[.36em] text-[#b48b57]">{siteText[locale].no} {product.no}</p>
        <h3 className="mt-3 font-serif text-[24px] leading-tight text-[#f3e7d8]">{product.name}</h3>
        <p className="mx-auto mt-3 min-h-[54px] max-w-[310px] text-[13px] leading-6 text-[#a99a8d]">{product.desc}</p>
        <div className="mx-auto mt-5 h-px w-12 bg-[#8c6941]" />
        <p className="mt-4 text-sm tracking-[.12em] text-[#e0c294]">{product.price}</p>
      </div>
      <a href={product.permalink} className="absolute left-1/2 top-[36%] -translate-x-1/2 translate-y-3 whitespace-nowrap border border-[#d9b67d] bg-[#120e0c]/90 px-6 py-3 text-[10px] uppercase tracking-[.28em] text-[#f4e6d4] opacity-0 shadow-2xl transition group-hover:translate-y-0 group-hover:opacity-100">{siteText[locale].viewProduct}</a>
    </motion.article>
  );
}

function InteriorHero({ eyebrow, title, copy, image, imageAlt }) {
  return (
    <section className="relative overflow-hidden border-b border-[#34271f] bg-[#130f0d] px-6 py-20 lg:px-12 lg:py-28">
      <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,9,7,.98),rgba(12,9,7,.78)_62%,rgba(12,9,7,.45))]" />
      <div className="relative mx-auto max-w-[1320px]">
        <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">{eyebrow}</p>
        <h1 className="mt-6 max-w-4xl font-serif text-6xl leading-[.92] tracking-[-.045em] text-[#f6eadb] md:text-8xl">{title}</h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-[#b8a797]">{copy}</p>
      </div>
    </section>
  );
}

function CollectionsSection({ categories, onSelect, spacious = false, locale }) {
  const t = siteText[locale];
  return (
    <section className={`border-b border-[#31251e] bg-[#130f0d] px-6 lg:px-12 ${spacious ? "py-20 lg:py-28" : "py-12"}`}>
      <div className="mx-auto max-w-[1320px]">
        {spacious && <div className="mb-12"><p className="text-[10px] uppercase tracking-[.4em] text-[#b8935c]">{t.familiesEyebrow}</p><h2 className="mt-4 font-serif text-5xl text-[#f5eadc] md:text-6xl">{t.familiesTitle}</h2></div>}
        <div className="grid gap-6 md:grid-cols-3">{categories.map((category, index) => <CategoryCard key={category.name} category={category} index={index} onSelect={() => onSelect(category.name)} locale={locale} />)}</div>
      </div>
    </section>
  );
}

function CatalogSection({ filters, active, setActive, query, setQuery, error, loading, visibleProducts, title, eyebrow, locale }) {
  const t = siteText[locale];
  return (
    <section id="catalogue" className="mx-auto max-w-[1320px] scroll-mt-24 px-6 py-24 lg:px-12">
      <div className="mb-11 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">{eyebrow}</p>
          <h2 className="mt-4 font-serif text-5xl tracking-[-.045em] text-[#f5eadc] md:text-6xl">{title}</h2>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button key={filter} onClick={() => setActive(filter)} className={`border px-4 py-2 text-[10px] uppercase tracking-[.24em] transition ${active === filter ? "border-[#d8b174] bg-[#d8b174] text-[#130e0b]" : "border-[#4a382b] text-[#b8a796] hover:border-[#8a6945]"}`}>{filter}</button>
            ))}
          </div>
          <label className="flex w-full items-center gap-3 border border-[#4a382b] px-4 py-3 text-sm text-[#b8a796] md:w-[360px]">
            <IconSearch size={15} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} className="w-full bg-transparent outline-none placeholder:text-[#7f6d5e]" />
          </label>
        </div>
      </div>
      {error && <div className="border border-[#8a4d45] bg-[#2a1714] p-6 text-center text-sm text-[#efc4bc]">{t.loadError} {error}</div>}
      {!error && loading && <p className="text-center text-sm text-[#a99888]">{t.loading}</p>}
      {!error && !loading && visibleProducts.length === 0 && <p className="text-center text-sm text-[#a99888]">{t.noResults}</p>}
      {!error && !loading && <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} locale={locale} />)}</div>}
    </section>
  );
}

function Storefront({ mode = "home", locale }) {
  const t = siteText[locale];
  const [products, setProducts] = useState(() => fallbackProducts.map((product, index) => normalizeProduct(product, index, locale)));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState(locale === "es" ? "Todo" : "All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(STORE_API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(locale === "es" ? `WooCommerce respondió con el estado ${response.status}` : `WooCommerce returned status ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Invalid product catalog response");
        setProducts(data.map((product, index) => normalizeProduct(product, index, locale)));
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setProducts(fallbackProducts.map((product, index) => normalizeProduct(product, index, locale)));
          setError("");
        }
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [locale]);

  const categories = useMemo(() => {
    const byName = new Map();
    products.forEach((product) => {
      if (!byName.has(product.family)) {
        byName.set(product.family, {
          name: product.family,
          copy: categoryCopy[locale][product.family] || t.collectionFallback,
          image: product.image,
        });
      }
    });
    return [...byName.values()];
  }, [locale, products, t.collectionFallback]);

  const allLabel = locale === "es" ? "Todo" : "All";
  const filters = useMemo(() => [allLabel, ...categories.map((category) => category.name)], [allLabel, categories]);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const byFilter = active === "All" || active === "Todo" || product.family === active;
      const byQuery = `${product.no} ${product.name} ${product.desc} ${product.family}`.toLowerCase().includes(query.toLowerCase());
      return byFilter && byQuery;
    });
  }, [active, products, query]);

  const bestSellers = products.slice(0, 4);

  function selectCollection(categoryName) {
    setActive(categoryName);
    window.setTimeout(() => document.querySelector("#catalogue")?.scrollIntoView({ behavior: "smooth" }), 0);
  }

  const catalog = <CatalogSection filters={filters} active={active} setActive={setActive} query={query} setQuery={setQuery} error={error} loading={loading} visibleProducts={visibleProducts} title={mode === "collections" && active !== "All" && active !== "Todo" ? active : t.explore} eyebrow={mode === "collections" ? t.shopBy : t.catalog} locale={locale} />;

  if (mode === "shop") {
    return (
      <>
        <InteriorHero eyebrow={t.shopEyebrow} title={t.shopTitle} copy={t.shopCopy} image="/catalog-pages/page-04.webp" imageAlt="NODÉ jewelry shop" />
        {catalog}
      </>
    );
  }

  if (mode === "collections") {
    return (
      <>
        <InteriorHero eyebrow={t.collectionsEyebrow} title={t.collectionsTitle} copy={t.collectionsCopy} image="/catalog-pages/page-05.webp" imageAlt="NODÉ jewelry collections" />
        <CollectionsSection categories={categories} onSelect={selectCollection} spacious locale={locale} />
        {catalog}
      </>
    );
  }

  return (
    <>
      <DarkEditorialHero locale={locale} />

      <CollectionsSection categories={categories} onSelect={selectCollection} locale={locale} />

      <section className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12">
        <div className="mb-14 text-center">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">{t.best}</p>
          <h2 className="mt-4 font-serif text-5xl tracking-[-.045em] text-[#f5eadc] md:text-6xl">{t.treasures}</h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[#b8935c]" />
        </div>
        {loading ? <p className="text-center text-sm text-[#a99888]">{t.loading}</p> : <div className="grid gap-7 md:grid-cols-4">{bestSellers.map((product, index) => <ProductCard key={product.id} product={product} index={index} locale={locale} />)}</div>}
      </section>

      <section className="border-y border-[#34271f] bg-[#18120f]">
        <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[1.05fr_.95fr]">
          <div className="min-h-[560px] overflow-hidden">
            <EditorialImage src="/catalog-pages/page-10.webp" alt="NODÉ craft visual" className="h-full" />
          </div>
          <div className="flex items-center px-8 py-20 lg:px-20">
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[.4em] text-[#b8935c]">{t.crafted}</p>
              <h2 className="mt-6 font-serif text-5xl leading-tight tracking-[-.045em] text-[#f6eadb] md:text-7xl">{t.knot}</h2>
              <div className="my-8 h-px w-20 bg-[#b8935c]" />
              <p className="text-[15px] leading-8 text-[#bba998]">{t.editorial}</p>
              <div className="mt-11 grid gap-5 sm:grid-cols-3">
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">{products.length || "—"}</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">{t.pieces}</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-3xl text-[#f2dfc5]">{t.surDemande}</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">{t.price}</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">{categories.length || "—"}</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">{t.families}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {catalog}

    </>
  );
}

export default function App() {
  const { locale, path } = parseLocalePath(window.location.pathname);
  const pages = {
    "/": <Storefront locale={locale} />,
    "/shop": <Storefront mode="shop" locale={locale} />,
    "/collections": <Storefront mode="collections" locale={locale} />,
    "/about": <AboutPage locale={locale} />,
    "/contact": <ContactPage locale={locale} />,
    "/privacy": <PrivacyNotice locale={locale} />,
  };

  useEffect(() => {
    document.title = pageTitles[locale][path] || "NODÉ Jewelry";
    document.documentElement.lang = locale;
    const origin = window.location.origin;
    const alternates = { en: `${origin}${localePath("en", path)}`, es: `${origin}${localePath("es", path)}`, "x-default": `${origin}${localePath("en", path)}` };
    Object.entries(alternates).forEach(([hrefLang, href]) => {
      let link = document.head.querySelector(`link[rel="alternate"][hreflang="${hrefLang}"]`);
      if (!link) {
        link = document.createElement("link");
        link.rel = "alternate";
        link.hreflang = hrefLang;
        document.head.appendChild(link);
      }
      link.href = href;
    });
    window.scrollTo(0, 0);
  }, [locale, path]);

  return (
    <main className="min-h-screen bg-[#100c0a] text-[#f4e8d8] antialiased" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
      <SiteHeader locale={locale} path={path} />
      {pages[path] || <Storefront locale={locale} />}
      <SiteFooter locale={locale} />
      <OliviaChat locale={locale} />
    </main>
  );
}
