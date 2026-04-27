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
  { no: "01", name: "Pearl Knot Choker", price: 175, family: "Chokers", tone: "linen", desc: "Metallic brown cord with large white baroque pearls, hand knotted", hero: true },
  { no: "02", name: "Long Tie Necklace", price: 210, family: "Long Necklaces", tone: "cord", desc: "Metallic brown cord with baroque pendant pearls and adjustable tie closure" },
  { no: "04", name: "Pearl Knot Choker", price: 175, family: "Chokers", tone: "earth", desc: "Metallic brown cord with hand-knotted mixed freshwater pearls" },
  { no: "05", name: "Knotted Pearl Bracelet", price: 95, family: "Bracelets", tone: "smoke", desc: "Three-pearl knotted bracelet in metallic grey cord" },
  { no: "10", name: "Three-Layer Pearl Necklace", price: 350, family: "Statement", tone: "smoke", desc: "Three-strand silk beige cord with hand-set grey freshwater pearls", hero: true },
  { no: "11", name: "Tassel Pearl Necklace", price: 260, family: "Statement", tone: "jute", desc: "Hand-braided natural jute cord with silver freshwater pearls and cascading tassel" },
  { no: "17", name: "Multi-Layer Pearl Necklace", price: 150, family: "Layering", tone: "gold", desc: "Extra-long golden leatherette cord with white pearls, worn in up to four layers" },
  { no: "19", name: "Gold Mesh Pearl Choker", price: 240, family: "Gold Mesh", tone: "gold", desc: "Gold metallic mesh cord hand-knotted with large white freshwater pearls", hero: true },
  { no: "21", name: "Baroque Extra Long Necklace", price: 280, family: "Long Necklaces", tone: "linen", desc: "Natural beige cord with mixed baroque white freshwater pearls, worn in two or three layers", hero: true },
];

const categories = [
  { name: "Chokers", copy: "Close to the skin. Sculptural. Quietly sensual.", tone: "linen" },
  { name: "Long Necklaces", copy: "Soft movement, layered on linen and bare skin.", tone: "earth" },
  { name: "Bracelets", copy: "Small rituals of knots, pearls and touch.", tone: "smoke" },
  { name: "Gold Mesh", copy: "Warm metallic light against natural textures.", tone: "gold" },
];

const filters = ["All", "Chokers", "Long Necklaces", "Bracelets", "Statement", "Gold Mesh"];

function PearlScene({ tone = "linen", variant = 0, compact = false, vertical = false }) {
  const count = compact ? 10 : vertical ? 20 : variant === 2 ? 18 : 14;
  const palette = {
    linen: ["#fff8ea", "#d5c2a8", "#8a735b"],
    cord: ["#f5e4cf", "#9b7659", "#4b382e"],
    earth: ["#ead6bb", "#9b744d", "#4f392b"],
    smoke: ["#f1ede4", "#9a9b98", "#3c3b3a"],
    gold: ["#fff2cf", "#d5a957", "#7a552b"],
    jute: ["#ead7bd", "#b9905d", "#5d4128"],
  }[tone] || ["#fff8ea", "#d5c2a8", "#8a735b"];

  return (
    <div className={`relative h-full w-full overflow-hidden ${compact ? "rounded-[1.25rem]" : "rounded-none"} bg-[#1d1713]`}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 30% 18%, rgba(255,246,223,.22), transparent 28%), radial-gradient(circle at 80% 78%, rgba(159,113,67,.18), transparent 28%), linear-gradient(135deg,#110d0b,#2a201a 47%,#0f0c0a)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[.32]"
        style={{
          backgroundImage:
            "linear-gradient(100deg, rgba(255,235,199,.13) 1px, transparent 1px), linear-gradient(rgba(255,235,199,.07) 1px, transparent 1px)",
          backgroundSize: "17px 17px",
          transform: "rotate(-4deg) scale(1.25)",
        }}
      />
      <div className="absolute left-[-24%] top-[14%] h-[82%] w-[148%] rounded-[50%] border border-[#a88861]/30 rotate-[-12deg]" />
      <div className="absolute left-[3%] top-[25%] h-[56%] w-[94%] rounded-[50%] border border-[#d7bb8a]/15 rotate-[8deg]" />
      <div className={`${vertical ? "absolute left-[38%] top-[8%] flex h-[86%] w-[24%] flex-col items-center justify-center gap-1" : "absolute inset-x-0 bottom-[24%] flex justify-center gap-1.5 px-7"}`}>
        {Array.from({ length: count }).map((_, i) => {
          const big = i % 7 === 0;
          const oval = i % 4 === 0;
          return (
            <span
              key={i}
              className={`block rounded-full ${big ? "h-8 w-9" : oval ? "h-6 w-8" : "h-5 w-5"}`}
              style={{
                transform: vertical
                  ? `translateX(${Math.sin(i * 0.6 + variant) * 30}px) rotate(${i * 14}deg)`
                  : `translateY(${Math.sin(i * 0.62 + variant) * (compact ? 8 : 18)}px) rotate(${i * 15}deg)`,
                background: `radial-gradient(circle at 32% 27%, #fff 0 8%, ${palette[0]} 19%, ${palette[1]} 62%, ${palette[2]} 100%)`,
                boxShadow:
                  "inset -5px -6px 12px rgba(57,38,24,.38), inset 5px 5px 9px rgba(255,255,255,.62), 0 12px 26px rgba(0,0,0,.42)",
              }}
            />
          );
        })}
      </div>
      {!compact && (
        <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between border-t border-[#c29c64]/30 pt-4 text-[10px] uppercase tracking-[.34em] text-[#d9c2a4]">
          <span>Hand knotted</span>
          <span>Freshwater pearls</span>
        </div>
      )}
    </div>
  );
}

function DarkEditorialHero() {
  return (
    <section className="relative min-h-[calc(100vh-82px)] overflow-hidden border-b border-[#3a2d24] bg-[#120e0c]">
      <div className="absolute inset-0">
        <PearlScene tone="linen" variant={2} />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_38%,rgba(217,184,132,.13),transparent_28%),linear-gradient(90deg,rgba(12,9,7,.95),rgba(18,13,10,.76)_42%,rgba(18,13,10,.28)_78%,rgba(12,9,7,.9))]" />
      <div className="absolute left-1/2 top-10 hidden h-[78%] w-px bg-gradient-to-b from-transparent via-[#b8935c]/35 to-transparent lg:block" />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-82px)] max-w-[1500px] items-center px-6 py-20 lg:grid-cols-[.9fr_1.1fr] lg:px-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75 }} className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#c7a26c]">NODE Jewelry - Private Catalog 2026</p>
          <h1 className="mt-8 font-serif text-6xl leading-[.88] tracking-[-.055em] text-[#f8efe2] md:text-8xl lg:text-[118px]">
            Pearls in shadow. Knots in light.
          </h1>
          <div className="my-9 h-px w-24 bg-[#c7a26c]" />
          <p className="max-w-md text-[17px] leading-8 text-[#d5c5b2]">
            A darker, more intimate boutique for hand-knotted pearl jewelry: linen, bronze, smoke, warm skin tones and editorial silence.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="inline-flex items-center justify-center gap-3 bg-[#d8b174] px-8 py-4 text-[11px] uppercase tracking-[.28em] text-[#17100c] shadow-[0_24px_70px_rgba(216,177,116,.18)]">
              Enter collection <IconArrow />
            </button>
            <button className="border border-[#94724a] px-8 py-4 text-[11px] uppercase tracking-[.28em] text-[#f3e4cf] transition hover:border-[#d8b174]">
              Book private order
            </button>
          </div>
        </motion.div>
        <div className="hidden lg:block" />
      </div>
      <div className="absolute bottom-8 right-8 hidden max-w-[320px] border-l border-[#b8935c]/35 pl-6 text-sm leading-7 text-[#bfae9c] lg:block">
        Metallic brown cord, baroque freshwater pearls, natural texture and low light - the visual language comes directly from the catalog mood.
      </div>
    </section>
  );
}

function CategoryCard({ category, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.06 }}
      className="group border border-[#3b2d23] bg-[#18120f] p-3"
    >
      <div className="aspect-[1.12] overflow-hidden">
        <PearlScene tone={category.tone} variant={index} compact />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <h2 className="font-serif text-2xl tracking-[-.02em] text-[#f5eadc]">{category.name}</h2>
        <p className="mx-auto mt-2 max-w-[240px] text-xs leading-6 text-[#a99888]">{category.copy}</p>
        <button className="mx-auto mt-5 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.3em] text-[#d2ae77]">
          Discover <IconArrow size={13} />
        </button>
      </div>
    </motion.article>
  );
}

function ProductCard({ product, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.045, 0.22) }}
      className="group relative border border-[#3a2b22] bg-[#17110e] p-3 transition duration-500 hover:-translate-y-1 hover:border-[#8a6945] hover:bg-[#1e1713]"
    >
      <div className="aspect-[4/3] overflow-hidden bg-[#211812]">
        <PearlScene tone={product.tone} variant={index % 3} compact />
      </div>
      <div className="px-2 pb-4 pt-6 text-center">
        <p className="text-[10px] uppercase tracking-[.36em] text-[#b48b57]">No. {product.no}</p>
        <h3 className="mt-3 font-serif text-[24px] leading-tight text-[#f3e7d8]">{product.name}</h3>
        <p className="mx-auto mt-3 min-h-[54px] max-w-[310px] text-[13px] leading-6 text-[#a99a8d]">{product.desc}</p>
        <div className="mx-auto mt-5 h-px w-12 bg-[#8c6941]" />
        <p className="mt-4 text-sm tracking-[.16em] text-[#e0c294]">$ {product.price} USD</p>
      </div>
      <button className="absolute left-1/2 top-[36%] -translate-x-1/2 translate-y-3 border border-[#d9b67d] bg-[#120e0c]/90 px-6 py-3 text-[10px] uppercase tracking-[.28em] text-[#f4e6d4] opacity-0 shadow-2xl transition group-hover:translate-y-0 group-hover:opacity-100">
        Quick view
      </button>
    </motion.article>
  );
}

export default function App() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const byFilter = active === "All" || product.family === active;
      const byQuery = `${product.name} ${product.desc} ${product.family}`.toLowerCase().includes(query.toLowerCase());
      return byFilter && byQuery;
    });
  }, [active, query]);

  const bestSellers = products.filter((product) => product.hero).slice(0, 4);

  return (
    <main className="min-h-screen bg-[#100c0a] text-[#f4e8d8] antialiased" style={{ fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif" }}>
      <header className="sticky top-0 z-50 border-b border-[#34271f] bg-[#100c0a]/92 backdrop-blur-xl">
        <div className="mx-auto grid h-[82px] max-w-[1500px] grid-cols-3 items-center px-6 lg:px-12">
          <nav className="hidden items-center gap-9 text-[11px] uppercase tracking-[.25em] text-[#c4b09c] md:flex">
            <a className="cursor-pointer transition hover:text-[#d8b174]">Shop</a>
            <a className="cursor-pointer transition hover:text-[#d8b174]">Collections</a>
            <a className="cursor-pointer transition hover:text-[#d8b174]">About</a>
            <a className="cursor-pointer transition hover:text-[#d8b174]">Journal</a>
          </nav>
          <div className="col-start-2 text-center">
            <div className="font-serif text-[42px] leading-none tracking-[.18em] text-[#f6eadb]">NODE</div>
            <div className="mt-1 text-[8px] uppercase tracking-[.58em] text-[#b8935c]">Jewelry</div>
          </div>
          <div className="flex items-center justify-end gap-5 text-[#e7d6c4]">
            <button><IconSearch /></button>
            <button className="hidden items-center gap-2 text-[11px] uppercase tracking-[.2em] md:flex"><IconBag /> Cart (0)</button>
          </div>
        </div>
      </header>

      <DarkEditorialHero />

      <section className="border-b border-[#31251e] bg-[#130f0d] px-6 py-12 lg:px-12">
        <div className="mx-auto grid max-w-[1320px] gap-6 md:grid-cols-4">
          {categories.map((category, index) => <CategoryCard key={category.name} category={category} index={index} />)}
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-24 lg:px-12">
        <div className="mb-14 text-center">
          <p className="text-[11px] uppercase tracking-[.42em] text-[#b8935c]">Best sellers</p>
          <h2 className="mt-4 font-serif text-5xl tracking-[-.045em] text-[#f5eadc] md:text-6xl">Treasures for low light</h2>
          <div className="mx-auto mt-6 h-px w-16 bg-[#b8935c]" />
        </div>
        <div className="grid gap-7 md:grid-cols-4">
          {bestSellers.map((product, index) => <ProductCard key={product.no} product={product} index={index} />)}
        </div>
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[.32em] text-[#d8b174]">
            View all jewelry <IconArrow size={14} />
          </button>
        </div>
      </section>

      <section className="border-y border-[#34271f] bg-[#18120f]">
        <div className="mx-auto grid max-w-[1500px] lg:grid-cols-[1.05fr_.95fr]">
          <div className="min-h-[580px] overflow-hidden">
            <PearlScene tone="jute" variant={2} vertical />
          </div>
          <div className="flex items-center px-8 py-20 lg:px-20">
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[.4em] text-[#b8935c]">Crafted by hand. Cherished always.</p>
              <h2 className="mt-6 font-serif text-5xl leading-tight tracking-[-.045em] text-[#f6eadb] md:text-7xl">The knot is the signature.</h2>
              <div className="my-8 h-px w-20 bg-[#b8935c]" />
              <p className="text-[15px] leading-8 text-[#bba998]">
                The catalog is not white, clean and commercial. It is warm, shadowed and intimate. This version follows that language: dark linen, bronze highlights, pearl reflections and a quieter luxury rhythm.
              </p>
              <div className="mt-11 grid gap-5 sm:grid-cols-3">
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">21</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">Pieces</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">$95</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">From</span></div>
                <div className="border-t border-[#5a4434] pt-5"><strong className="font-serif text-4xl text-[#f2dfc5]">4</strong><span className="block text-[10px] uppercase tracking-[.25em] text-[#9f8977]">Families</span></div>
              </div>
              <button className="mt-12 inline-flex items-center gap-3 border border-[#8a6945] px-7 py-4 text-[11px] uppercase tracking-[.28em] text-[#f0ddc5] transition hover:bg-[#d8b174] hover:text-[#140f0c]">Brand story <IconArrow size={14} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] border-b border-[#34271f] lg:grid-cols-2">
        <div className="relative min-h-[520px] overflow-hidden bg-[#221812]">
          <PearlScene tone="linen" variant={1} vertical />
          <div className="absolute inset-0 bg-[#100c0a]/35" />
          <div className="absolute bottom-14 left-10 max-w-md text-[#f5eadc] lg:left-16">
            <p className="font-serif text-4xl leading-tight tracking-[-.03em]">"Beauty is in the details. Elegance is in the knots."</p>
            <div className="mt-8 flex items-center gap-4"><span className="font-serif text-2xl tracking-[.22em]">NODE</span><span className="h-px w-24 bg-[#d8b174]" /></div>
          </div>
        </div>
        <div className="grid min-h-[520px] items-center gap-10 bg-[#130f0d] p-8 md:grid-cols-[.85fr_1fr] lg:p-16">
          <div>
            <p className="text-[11px] uppercase tracking-[.38em] text-[#b8935c]">Featured piece</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight tracking-[-.045em] text-[#f5eadc]">Baroque Extra Long Necklace</h2>
            <p className="mt-6 text-[15px] leading-8 text-[#aa9a8c]">Natural beige cord with mixed baroque white freshwater pearls. Worn in two or three layers.</p>
            <p className="mt-7 text-lg tracking-[.12em] text-[#e2c08a]">$ 280 USD</p>
            <button className="mt-8 border border-[#8a6945] px-7 py-3 text-[11px] uppercase tracking-[.28em] text-[#f1dfc9] transition hover:bg-[#d8b174] hover:text-[#140f0c]">Shop now</button>
          </div>
          <div className="aspect-square overflow-hidden border border-[#3a2b22] bg-[#211812] p-3">
            <PearlScene tone="linen" variant={2} compact />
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
            <label className="flex w-full items-center gap-3 border border-[#4a382b] px-4 py-3 text-sm text-[#b8a796] md:w-[340px]">
              <IconSearch size={15} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pearls, gold, choker..." className="w-full bg-transparent outline-none placeholder:text-[#7f6d5e]" />
            </label>
          </div>
        </div>
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
          {visibleProducts.map((product, index) => <ProductCard key={product.no} product={product} index={index} />)}
        </div>
      </section>

      <footer className="border-t border-[#34271f] bg-[#0d0908] px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-[1320px] gap-12 md:grid-cols-[1.2fr_.8fr_.8fr_1fr]">
          <div>
            <div className="font-serif text-4xl tracking-[.18em] text-[#f6eadb]">NODE</div>
            <p className="mt-5 max-w-xs text-sm leading-7 text-[#a99888]">Jewelry made by hand. Timeless by nature. Designed for shadow, skin and linen.</p>
            <div className="mt-7 flex gap-4 text-xs uppercase tracking-[.25em] text-[#d8b174]"><a>Instagram</a><a>Pinterest</a></div>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[.3em] text-[#f1dfc9]">Shop</h4>
            <div className="mt-5 space-y-3 text-sm text-[#a99888]"><p>All jewelry</p><p>Chokers</p><p>Necklaces</p><p>Bracelets</p></div>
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
        <div className="mx-auto mt-12 flex max-w-[1320px] justify-between border-t border-[#2b211b] pt-6 text-[11px] text-[#7f6d5e]"><span>© 2026 NODE Jewelry.</span><span>Privacy Policy - Terms of Service</span></div>
      </footer>
    </main>
  );
}
