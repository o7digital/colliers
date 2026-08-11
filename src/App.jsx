import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

const STORE_API_URL = import.meta.env.VITE_WP_STORE_API_URL
  || "/api/products";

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
  Colliers: "Perles, nœuds et lignes sculpturales portés près de la peau.",
  Bracelets: "Petits rituels de liens, de textures et de lumière.",
  Parures: "Des pièces coordonnées pour une silhouette complète.",
};

function textFromHtml(html = "") {
  const documentNode = new DOMParser().parseFromString(html, "text/html");
  return documentNode.body.textContent?.trim() || "Pièce artisanale NODÉ.";
}

function formatPrice(prices) {
  if (!prices?.price || Number(prices.price) <= 0) return "Prix sur demande";

  const divisor = 10 ** Number(prices.currency_minor_unit || 0);
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: prices.currency_code || "USD",
  }).format(Number(prices.price) / divisor);
}

function normalizeProduct(product, index) {
  return {
    id: product.id,
    no: String(index + 1).padStart(2, "0"),
    name: product.name,
    desc: textFromHtml(product.short_description || product.description),
    family: product.categories?.[0]?.name || "Collection",
    image: product.images?.[0]?.src || "",
    imageAlt: product.images?.[0]?.alt || product.name,
    price: formatPrice(product.prices),
    permalink: product.permalink,
  };
}

function EditorialImage({ src, alt, className = "", overlay = true, fit = "cover" }) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <img src={src} alt={alt} className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`} loading="lazy" />
      {overlay && <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,7,6,.08),rgba(10,7,6,.56))]" />}
    </div>
  );
}

function DarkEditorialHero() {
  return (
    <section className="relative min-h-[calc(100vh-82px)] overflow-hidden border-b border-[#3a2d24] bg-[#120e0c]">
      <div className="absolute inset-0">
        <EditorialImage src="/catalog-pages/page-00.jpg" alt="NODÉ editorial hero" className="scale-[1.03]" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(217,184,132,.16),transparent_30%),linear-gradient(90deg,rgba(12,9,7,.96),rgba(18,13,10,.78)_45%,rgba(18,13,10,.38)_74%,rgba(12,9,7,.94))]" />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-82px)] max-w-[1500px] items-center px-6 py-20 lg:grid-cols-[.9fr_1.1fr] lg:px-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#c7a26c]">NODÉ Jewelry · Private Catalog 2026</p>
          <h1 className="mt-8 font-serif text-5xl leading-[.9] tracking-[-.05em] text-[#f8efe2] md:text-7xl lg:text-[108px]">Pearls in shadow. Knots in light.</h1>
          <div className="my-9 h-px w-24 bg-[#c7a26c]" />
          <p className="max-w-md text-[17px] leading-8 text-[#d5c5b2]">A darker, more intimate boutique for hand-knotted pearl jewelry: linen, bronze, smoke, warm skin tones and editorial silence.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#catalogue" className="inline-flex items-center justify-center gap-3 bg-[#d8b174] px-8 py-4 text-[11px] uppercase tracking-[.28em] text-[#17100c] shadow-[0_24px_70px_rgba(216,177,116,.18)]">Enter collection <IconArrow /></a>
            <button className="border border-[#94724a] px-8 py-4 text-[11px] uppercase tracking-[.28em] text-[#f3e4cf] transition hover:border-[#d8b174]">Book private order</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CategoryCard({ category, index, onSelect }) {
  return (
    <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.06 }} className="group border border-[#3b2d23] bg-[#18120f] p-3">
      <div className="aspect-[1.08] overflow-hidden border border-[#2d221b]">
        <EditorialImage src={category.image} alt={category.name} />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <h2 className="font-serif text-2xl tracking-[-.02em] text-[#f5eadc]">{category.name}</h2>
        <p className="mx-auto mt-2 max-w-[240px] text-xs leading-6 text-[#a99888]">{category.copy}</p>
        <button onClick={onSelect} className="mx-auto mt-5 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.3em] text-[#d2ae77]">Discover <IconArrow size={13} /></button>
      </div>
    </motion.article>
  );
}

function ProductCard({ product, index }) {
  return (
    <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: Math.min(index * 0.03, 0.18) }} className="group relative border border-[#3a2b22] bg-[#17110e] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#8a6945] hover:bg-[#1e1713]">
      <div className="aspect-[4/3] overflow-hidden bg-[#211812]">
        <EditorialImage src={product.image} alt={product.imageAlt} className="bg-[#e8e0d5] p-2 transition duration-500 group-hover:scale-[1.02]" overlay={false} fit="contain" />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <p className="text-[10px] uppercase tracking-[.36em] text-[#b48b57]">No. {product.no}</p>
        <h3 className="mt-3 font-serif text-[24px] leading-tight text-[#f3e7d8]">{product.name}</h3>
        <p className="mx-auto mt-3 min-h-[54px] max-w-[310px] text-[13px] leading-6 text-[#a99a8d]">{product.desc}</p>
        <div className="mx-auto mt-5 h-px w-12 bg-[#8c6941]" />
        <p className="mt-4 text-sm tracking-[.12em] text-[#e0c294]">{product.price}</p>
      </div>
      <a href={product.permalink} className="absolute left-1/2 top-[36%] -translate-x-1/2 translate-y-3 whitespace-nowrap border border-[#d9b67d] bg-[#120e0c]/90 px-6 py-3 text-[10px] uppercase tracking-[.28em] text-[#f4e6d4] opacity-0 shadow-2xl transition group-hover:translate-y-0 group-hover:opacity-100">Voir le produit</a>
    </motion.article>
  );
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const response = await fetch(STORE_API_URL, { signal: controller.signal });
        if (!response.ok) throw new Error(`WooCommerce a répondu ${response.status}`);
        const data = await response.json();
        setProducts(data.map(normalizeProduct));
      } catch (requestError) {
        if (requestError.name !== "AbortError") setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  const categories = useMemo(() => {
    const byName = new Map();
    products.forEach((product) => {
      if (!byName.has(product.family)) {
        byName.set(product.family, {
          name: product.family,
          copy: categoryCopy[product.family] || "Découvrez les pièces de cette collection.",
          image: product.image,
        });
      }
    });
    return [...byName.values()];
  }, [products]);

  const filters = useMemo(() => ["All", ...categories.map((category) => category.name)], [categories]);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const byFilter = active === "All" || product.family === active;
      const byQuery = `${product.no} ${product.name} ${product.desc} ${product.family}`.toLowerCase().includes(query.toLowerCase());
      return byFilter && byQuery;
    });
  }, [active, products, query]);

  const bestSellers = products.slice(0, 4);
  const featured = products.at(-1);

  return (
    <main className="min-h-screen bg-[#100c0a] text-[#f4e8d8] antialiased" style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}>
      <header className="sticky top-0 z-50 border-b border-[#34271f] bg-[#100c0a]/92 backdrop-blur-xl">
        <div className="mx-auto grid h-[82px] max-w-[1500px] grid-cols-3 items-center px-6 lg:px-12">
          <nav className="hidden items-center gap-9 text-[11px] uppercase tracking-[.25em] text-[#c4b09c] md:flex">
            <a className="cursor-pointer transition hover:text-[#d8b174]">Shop</a>
            <a className="cursor-pointer transition hover:text-[#d8b174]">Collections</a>
            <a className="cursor-pointer transition hover:text-[#d8b174]">About</a>
            <a className="cursor-pointer transition hover:text-[#d8b174]">Journal</a>
          </nav>
          <div className="col-start-2 text-center">
            <div className="font-serif text-[42px] leading-none tracking-[.18em] text-[#f6eadb]">NODÉ</div>
            <div className="mt-1 text-[8px] uppercase tracking-[.58em] text-[#b8935c]">Jewelry</div>
          </div>
          <div className="flex items-center justify-end gap-5 text-[#e7d6c4]">
            <button aria-label="Search"><IconSearch /></button>
            <button className="hidden items-center gap-2 text-[11px] uppercase tracking-[.2em] md:flex"><IconBag /> Cart (0)</button>
          </div>
        </div>
      </header>

      <DarkEditorialHero />

      <section className="border-b border-[#31251e] bg-[#130f0d] px-6 py-12 lg:px-12">
        <div className="mx-auto grid max-w-[1320px] gap-6 md:grid-cols-3">{categories.map((category, index) => <CategoryCard key={category.name} category={category} index={index} onSelect={() => { setActive(category.name); document.querySelector("#catalogue")?.scrollIntoView({ behavior: "smooth" }); }} />)}</div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12">
        <div className="mb-14 text-center">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">Best sellers</p>
          <h2 className="mt-4 font-serif text-5xl tracking-[-.045em] text-[#f5eadc] md:text-6xl">Treasures for low light</h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[#b8935c]" />
        </div>
        {loading ? <p className="text-center text-sm text-[#a99888]">Chargement des produits WooCommerce…</p> : <div className="grid gap-7 md:grid-cols-4">{bestSellers.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>}
      </section>

      <section className="border-y border-[#34271f] bg-[#18120f]">
        <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[1.05fr_.95fr]">
          <div className="min-h-[560px] overflow-hidden">
            <EditorialImage src="/catalog-pages/page-10.jpg" alt="NODÉ craft visual" className="h-full" />
          </div>
          <div className="flex items-center px-8 py-20 lg:px-20">
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[.4em] text-[#b8935c]">Crafted by hand. Cherished always.</p>
              <h2 className="mt-6 font-serif text-5xl leading-tight tracking-[-.045em] text-[#f6eadb] md:text-7xl">The knot is the signature.</h2>
              <div className="my-8 h-px w-20 bg-[#b8935c]" />
              <p className="text-[15px] leading-8 text-[#bba998]">The catalog is warm, shadowed and intimate. This version follows that language: dark linen, bronze highlights, pearl reflections and a quieter luxury rhythm.</p>
              <div className="mt-11 grid gap-5 sm:grid-cols-3">
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">{products.length || "—"}</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">Pieces</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-3xl text-[#f2dfc5]">Sur demande</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">Prix</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">{categories.length || "—"}</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">Families</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {featured && <section className="mx-auto grid max-w-[1500px] border-b border-[#34271f] lg:grid-cols-2">
        <div className="relative min-h-[520px] overflow-hidden bg-[#221812]">
          <EditorialImage src={featured.image} alt={featured.imageAlt} className="h-full bg-[#e8e0d5]" overlay={false} fit="contain" />
          <div className="absolute bottom-14 left-10 max-w-md text-[#f5eadc] lg:left-16">
            <p className="font-serif text-4xl leading-tight tracking-[-.03em]">“Beauty is in the details. Elegance is in the knots.”</p>
            <div className="mt-8 flex items-center gap-4"><span className="font-serif text-2xl tracking-[.22em]">NODÉ</span><span className="h-px w-24 bg-[#d8b174]" /></div>
          </div>
        </div>
        <div className="grid min-h-[520px] items-center gap-10 bg-[#130f0d] p-8 md:grid-cols-[.85fr_1fr] lg:p-16">
          <div>
            <p className="text-[11px] uppercase tracking-[.38em] text-[#b8935c]">Featured piece</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight tracking-[-.045em] text-[#f5eadc]">{featured.name}</h2>
            <p className="mt-6 text-[15px] leading-8 text-[#aa9a8c]">{featured.desc}</p>
            <p className="mt-7 text-lg tracking-[.12em] text-[#e2c08a]">{featured.price}</p>
            <a href={featured.permalink} className="mt-8 inline-flex border border-[#8a6945] px-7 py-3 text-[11px] uppercase tracking-[.28em] text-[#f1dfc9] transition hover:bg-[#d8b174] hover:text-[#140f0c]">Shop now</a>
          </div>
          <div className="aspect-square overflow-hidden border border-[#3a2b22] bg-[#211812] p-3">
            <EditorialImage src={featured.image} alt={featured.imageAlt} overlay={false} fit="contain" />
          </div>
        </div>
      </section>}

      <section id="catalogue" className="mx-auto max-w-[1320px] scroll-mt-24 px-6 py-24 lg:px-12">
        <div className="mb-11 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">Full catalog</p>
            <h2 className="mt-4 font-serif text-5xl tracking-[-.045em] text-[#f5eadc] md:text-6xl">Explore the collection</h2>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button key={filter} onClick={() => setActive(filter)} className={`border px-4 py-2 text-[10px] uppercase tracking-[.24em] transition ${active === filter ? "border-[#d8b174] bg-[#d8b174] text-[#130e0b]" : "border-[#4a382b] text-[#b8a796] hover:border-[#8a6945]"}`}>{filter}</button>
              ))}
            </div>
            <label className="flex w-full items-center gap-3 border border-[#4a382b] px-4 py-3 text-sm text-[#b8a796] md:w-[360px]">
              <IconSearch size={15} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Rechercher un collier, bracelet…" className="w-full bg-transparent outline-none placeholder:text-[#7f6d5e]" />
            </label>
          </div>
        </div>
        {error && <div className="border border-[#8a4d45] bg-[#2a1714] p-6 text-center text-sm text-[#efc4bc]">Impossible de charger les produits WordPress : {error}</div>}
        {!error && !loading && visibleProducts.length === 0 && <p className="text-center text-sm text-[#a99888]">Aucun produit ne correspond à cette recherche.</p>}
        {!error && <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">{visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>}
      </section>

      <footer className="border-t border-[#34271f] bg-[#0d0908] px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[1.2fr_.8fr_.8fr_1fr]">
          <div>
            <div className="font-serif text-4xl tracking-[.18em] text-[#f6eadb]">NODÉ</div>
            <p className="mt-5 max-w-xs text-sm leading-7 text-[#a99888]">Jewelry made by hand. Timeless by nature. Designed for shadow, skin and linen.</p>
            <div className="mt-7 flex gap-4 text-xs uppercase tracking-[.25em] text-[#d8b174]"><a>Instagram</a><a>Pinterest</a></div>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[.3em] text-[#f1dfc9]">Shop</h4>
            <div className="mt-5 space-y-3 text-sm text-[#a99888]"><p>All jewelry</p><p>Chokers</p><p>Long necklaces</p><p>Bracelets</p></div>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[.3em] text-[#f1dfc9]">Care</h4>
            <div className="mt-5 space-y-3 text-sm text-[#a99888]"><p>About</p><p>Craftsmanship</p><p>Shipping</p><p>FAQ</p></div>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[.3em] text-[#f1dfc9]">Private list</h4>
            <p className="mt-5 text-sm leading-7 text-[#a99888]">Join for early pieces and exclusive updates.</p>
            <div className="mt-5 flex border border-[#4a382b]"><input placeholder="Your email" className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-[#f5eadc] outline-none placeholder:text-[#725f50]" /><button className="bg-[#d8b174] px-4 text-[#130e0b]"><IconArrow /></button></div>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-[1320px] flex-col justify-between gap-2 border-t border-[#2b211b] pt-6 text-[11px] text-[#7f6d5e] md:flex-row"><span>© 2026 NODÉ Jewelry.</span><span>Privacy Policy · Terms of Service</span></div>
      </footer>
    </main>
  );
}
