import { useMemo, useState } from "react";
import { motion } from "framer-motion";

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

const products = [
  { no: "01", name: "Pearl Knot Choker", price: 175, family: "Chokers", desc: "Metallic brown cord with large white baroque pearls, hand knotted", image: "/products/01.jpg", hero: true },
  { no: "02", name: "Long Tie Necklace", price: 210, family: "Long Necklaces", desc: "Metallic brown cord with large baroque pendant pearls, adjustable tie closure", image: "/products/02.jpg" },
  { no: "03", name: "Long Knotted Necklace", price: 240, family: "Long Necklaces", desc: "Metallic brown cord with hand-knotted white freshwater pearls", image: "/products/03.jpg" },
  { no: "04", name: "Pearl Knot Choker", price: 175, family: "Chokers", desc: "Metallic brown cord with hand-knotted mixed freshwater pearls, also available as bracelet", image: "/products/04.jpg" },
  { no: "05", name: "Knotted Pearl Bracelet", price: 95, family: "Bracelets", desc: "Three-pearl knotted bracelet in metallic grey cord", image: "/products/05.jpg" },
  { no: "06", name: "Long Knotted Necklace", price: 220, family: "Long Necklaces", desc: "Metallic grey cord with hand-knotted dark grey and black freshwater pearls", image: "/products/06.jpg" },
  { no: "07", name: "Black Pearl Choker", price: 150, family: "Chokers", desc: "Metallic black cord with hand-knotted rectangular cultured black pearls", image: "/products/07.jpg" },
  { no: "08", name: "Long Black Pearl Necklace", price: 220, family: "Long Necklaces", desc: "Metallic black cord with hand-knotted cultured black pearls", image: "/products/08.jpg" },
  { no: "09", name: "Pearl Knot Choker", price: 230, family: "Chokers", desc: "Double-knotted silk cord with large freshwater pearls in ivory", image: "/products/09.jpg" },
  { no: "10", name: "Three-Layer Pearl Necklace", price: 350, family: "Statement", desc: "Three-strand silk beige cord with hand-set grey freshwater pearls", image: "/products/10.jpg", hero: true },
  { no: "11", name: "Tassel Pearl Necklace", price: 260, family: "Statement", desc: "Hand-braided natural jute cord with silver freshwater pearls and cascading tassel pendant", image: "/products/11.jpg" },
  { no: "12", name: "Triple Wrap Pearl Bracelet", price: 110, family: "Bracelets", desc: "Beige cord with golden freshwater pearls, triple-wrap adjustable closure", image: "/products/12.jpg" },
  { no: "13", name: "Pearl Knot Necklace", price: 200, family: "Statement", desc: "Freshwater and sea pearls hand knotted", image: "/products/13.jpg" },
  { no: "14", name: "Long Pearl Strand", price: 350, family: "Statement", desc: "Freshwater and sea pearls hand knotted, warm beiges and white tones", image: "/products/14.jpg" },
  { no: "15", name: "Long Pearl Strand", price: 350, family: "Statement", desc: "Freshwater and sea pearls hand knotted, ivory white tones", image: "/products/15.jpg" },
  { no: "16", name: "Long Pearl Strand", price: 350, family: "Statement", desc: "Freshwater and sea pearls hand knotted, soft greys and white tones", image: "/products/16.jpg" },
  { no: "17", name: "Multi-Layer Pearl Necklace", price: 150, family: "Statement", desc: "Extra-long golden leatherette cord with white pearls, worn in up to 4 layers", image: "/products/17.jpg" },
  { no: "18", name: "Gold Mesh Knotted Necklace", price: 240, family: "Gold Mesh", desc: "Gold metallic mesh cord with hand-knotted white freshwater pearls", image: "/products/18.jpg" },
  { no: "19", name: "Gold Mesh Pearl Choker", price: 240, family: "Gold Mesh", desc: "Gold metallic mesh cord hand-knotted with large white freshwater pearls", image: "/products/19.jpg", hero: true },
  { no: "20", name: "Gold Mesh Long Necklace", price: 290, family: "Gold Mesh", desc: "Gold metallic mesh cord with white freshwater pearls, worn long or doubled", image: "/products/20.jpg" },
  { no: "21", name: "Baroque Extra Long Necklace", price: 280, family: "Long Necklaces", desc: "Natural beige cord with mixed baroque white freshwater pearls, worn in 2 or 3 layers", image: "/products/21.jpg", hero: true },
];

const categories = [
  { name: "Chokers", copy: "Close to the skin. Sculptural. Quietly sensual.", image: "/products/01.jpg" },
  { name: "Long Necklaces", copy: "Soft movement, layered on linen and bare skin.", image: "/products/02.jpg" },
  { name: "Bracelets", copy: "Small rituals of knots, pearls and touch.", image: "/products/05.jpg" },
  { name: "Gold Mesh", copy: "Warm metallic light against natural textures.", image: "/products/19.jpg" },
];

const filters = ["All", "Chokers", "Long Necklaces", "Bracelets", "Statement", "Gold Mesh"];

function EditorialImage({ src, alt, className = "", overlay = true }) {
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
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
            <button className="inline-flex items-center justify-center gap-3 bg-[#d8b174] px-8 py-4 text-[11px] uppercase tracking-[.28em] text-[#17100c] shadow-[0_24px_70px_rgba(216,177,116,.18)]">Enter collection <IconArrow /></button>
            <button className="border border-[#94724a] px-8 py-4 text-[11px] uppercase tracking-[.28em] text-[#f3e4cf] transition hover:border-[#d8b174]">Book private order</button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CategoryCard({ category, index }) {
  return (
    <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.06 }} className="group border border-[#3b2d23] bg-[#18120f] p-3">
      <div className="aspect-[1.08] overflow-hidden border border-[#2d221b]">
        <EditorialImage src={category.image} alt={category.name} />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <h2 className="font-serif text-2xl tracking-[-.02em] text-[#f5eadc]">{category.name}</h2>
        <p className="mx-auto mt-2 max-w-[240px] text-xs leading-6 text-[#a99888]">{category.copy}</p>
        <button className="mx-auto mt-5 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.3em] text-[#d2ae77]">Discover <IconArrow size={13} /></button>
      </div>
    </motion.article>
  );
}

function ProductCard({ product, index }) {
  return (
    <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: Math.min(index * 0.03, 0.18) }} className="group relative border border-[#3a2b22] bg-[#17110e] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#8a6945] hover:bg-[#1e1713]">
      <div className="aspect-[4/3] overflow-hidden bg-[#211812]">
        <EditorialImage src={product.image} alt={product.name} className="transition duration-500 group-hover:scale-[1.02]" />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <p className="text-[10px] uppercase tracking-[.36em] text-[#b48b57]">No. {product.no}</p>
        <h3 className="mt-3 font-serif text-[24px] leading-tight text-[#f3e7d8]">{product.name}</h3>
        <p className="mx-auto mt-3 min-h-[54px] max-w-[310px] text-[13px] leading-6 text-[#a99a8d]">{product.desc}</p>
        <div className="mx-auto mt-5 h-px w-12 bg-[#8c6941]" />
        <p className="mt-4 text-sm tracking-[.16em] text-[#e0c294]">$ {product.price} USD</p>
      </div>
      <button className="absolute left-1/2 top-[36%] -translate-x-1/2 translate-y-3 border border-[#d9b67d] bg-[#120e0c]/90 px-6 py-3 text-[10px] uppercase tracking-[.28em] text-[#f4e6d4] opacity-0 shadow-2xl transition group-hover:translate-y-0 group-hover:opacity-100">Quick view</button>
    </motion.article>
  );
}

export default function App() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const byFilter = active === "All" || product.family === active;
      const byQuery = `${product.no} ${product.name} ${product.desc} ${product.family}`.toLowerCase().includes(query.toLowerCase());
      return byFilter && byQuery;
    });
  }, [active, query]);

  const bestSellers = products.filter((product) => ["01", "10", "19", "21"].includes(product.no));
  const featured = products.find((product) => product.no === "21");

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
        <div className="mx-auto grid max-w-[1320px] gap-6 md:grid-cols-4">{categories.map((category, index) => <CategoryCard key={category.name} category={category} index={index} />)}</div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12">
        <div className="mb-14 text-center">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">Best sellers</p>
          <h2 className="mt-4 font-serif text-5xl tracking-[-.045em] text-[#f5eadc] md:text-6xl">Treasures for low light</h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[#b8935c]" />
        </div>
        <div className="grid gap-7 md:grid-cols-4">{bestSellers.map((product, index) => <ProductCard key={product.no} product={product} index={index} />)}</div>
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
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">21</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">Pieces</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">$95</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">From</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">4</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">Families</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] border-b border-[#34271f] lg:grid-cols-2">
        <div className="relative min-h-[520px] overflow-hidden bg-[#221812]">
          <EditorialImage src="/products/21.jpg" alt="Featured necklace visual" className="h-full" />
          <div className="absolute bottom-14 left-10 max-w-md text-[#f5eadc] lg:left-16">
            <p className="font-serif text-4xl leading-tight tracking-[-.03em]">“Beauty is in the details. Elegance is in the knots.”</p>
            <div className="mt-8 flex items-center gap-4"><span className="font-serif text-2xl tracking-[.22em]">NODÉ</span><span className="h-px w-24 bg-[#d8b174]" /></div>
          </div>
        </div>
        <div className="grid min-h-[520px] items-center gap-10 bg-[#130f0d] p-8 md:grid-cols-[.85fr_1fr] lg:p-16">
          <div>
            <p className="text-[11px] uppercase tracking-[.38em] text-[#b8935c]">Featured piece</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight tracking-[-.045em] text-[#f5eadc]">{featured?.name}</h2>
            <p className="mt-6 text-[15px] leading-8 text-[#aa9a8c]">Natural beige cord with mixed baroque white freshwater pearls. Worn in two or three layers.</p>
            <p className="mt-7 text-lg tracking-[.12em] text-[#e2c08a]">$ {featured?.price} USD</p>
            <button className="mt-8 border border-[#8a6945] px-7 py-3 text-[11px] uppercase tracking-[.28em] text-[#f1dfc9] transition hover:bg-[#d8b174] hover:text-[#140f0c]">Shop now</button>
          </div>
          <div className="aspect-square overflow-hidden border border-[#3a2b22] bg-[#211812] p-3">
            <EditorialImage src={featured?.image || "/products/21.jpg"} alt={featured?.name || "Featured piece"} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12">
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
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pearls, mesh, choker..." className="w-full bg-transparent outline-none placeholder:text-[#7f6d5e]" />
            </label>
          </div>
        </div>
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">{visibleProducts.map((product, index) => <ProductCard key={product.no} product={product} index={index} />)}</div>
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
