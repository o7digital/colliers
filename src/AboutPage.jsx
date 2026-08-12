import { motion } from "framer-motion";
import { localePath } from "./i18n";

const aboutText = {
  en: { eyebrow: "About NODÉ", title: "Jewelry with a human rhythm.", intro: "A quiet language of pearls and knots—made for women who value character over perfection and permanence over noise.", point: "Our point of view", belief: "We believe luxury should still show the hand that made it.", story1: "NODÉ was born from an attraction to imperfect pearls, tactile materials and the simple intelligence of a knot. Rather than hide the construction, we make it part of the beauty: every connection remains visible, every irregularity gives the piece its pulse.", story2: "Our collections move between restraint and expression. Some pieces sit quietly against the skin; others layer, fall and transform a silhouette. All share the same intention—to feel personal from the first wear and more meaningful with time.", signature: "The signature", knot: "The knot is not a detail. It is the design.", knot1: "It holds, separates and frames every pearl. It gives softness a structure and precious materials a relaxed, modern presence. The result is jewelry that feels considered without feeling formal.", knot2: "Small-batch work also leaves room for dialogue. Length, layering and composition can be considered around the person who will wear the piece.", discuss: "Discuss a private order", guides: "What guides us", principles: "Quiet principles, visible in every piece.", continue: "Continue the story", find: "Find the piece that feels like yours.", shop: "Explore the shop", collections: "View collections", no: "No.", values: [["Made slowly", "Each composition begins by hand. Rhythm, tension and balance are adjusted knot by knot until the piece feels effortless on the body."], ["Naturally individual", "We embrace baroque pearls, organic silhouettes and subtle variations. No two pieces carry light in exactly the same way."], ["Designed to endure", "Our jewelry is conceived beyond seasons: intimate objects to wear often, care for, and eventually pass from one person to another."]] },
  es: { eyebrow: "Sobre NODÉ", title: "Joyería con ritmo humano.", intro: "Un lenguaje sereno de perlas y nudos, creado para mujeres que prefieren el carácter a la perfección y la permanencia al ruido.", point: "Nuestro punto de vista", belief: "Creemos que el lujo todavía debe mostrar la mano que lo creó.", story1: "NODÉ nació de la atracción por las perlas imperfectas, los materiales táctiles y la inteligencia sencilla de un nudo. En lugar de ocultar la construcción, la convertimos en parte de la belleza: cada unión permanece visible y cada irregularidad da pulso a la pieza.", story2: "Nuestras colecciones se mueven entre la contención y la expresión. Algunas piezas descansan suavemente sobre la piel; otras se superponen, caen y transforman la silueta. Todas comparten una intención: sentirse personales desde el primer uso y adquirir más significado con el tiempo.", signature: "La firma", knot: "El nudo no es un detalle. Es el diseño.", knot1: "Sostiene, separa y enmarca cada perla. Da estructura a la suavidad y una presencia relajada y moderna a los materiales preciosos. El resultado es una joya pensada sin sentirse formal.", knot2: "El trabajo en pequeñas series también deja espacio para el diálogo. El largo, las capas y la composición pueden pensarse alrededor de quien llevará la pieza.", discuss: "Hablar de un pedido privado", guides: "Lo que nos guía", principles: "Principios serenos, visibles en cada pieza.", continue: "Continúa la historia", find: "Encuentra la pieza que se siente tuya.", shop: "Explorar la tienda", collections: "Ver colecciones", no: "N.º", values: [["Hecho despacio", "Cada composición comienza a mano. El ritmo, la tensión y el equilibrio se ajustan nudo a nudo hasta que la pieza se siente natural sobre el cuerpo."], ["Naturalmente individual", "Celebramos las perlas barrocas, las siluetas orgánicas y las variaciones sutiles. Ninguna pieza recibe la luz exactamente igual."], ["Diseñado para perdurar", "Nuestra joyería se concibe más allá de las temporadas: objetos íntimos para usar, cuidar y, con el tiempo, transmitir."]] },
};

export default function AboutPage({ locale }) {
  const t = aboutText[locale];
  return (
    <>
      <section className="relative min-h-[680px] overflow-hidden border-b border-[#34271f] bg-[#120e0c]">
        <img src="/catalog-pages/page-08.webp" alt={locale === "es" ? "Composición editorial de joyería NODÉ" : "NODÉ jewelry editorial composition"} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,7,6,.96),rgba(12,9,7,.73)_50%,rgba(12,9,7,.36)),linear-gradient(0deg,rgba(10,7,6,.72),transparent_55%)]" />
        <div className="relative mx-auto flex min-h-[680px] max-w-[1500px] items-end px-6 py-20 lg:px-12 lg:py-28">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <p className="text-[11px] uppercase tracking-[.42em] text-[#c7a26c]">{t.eyebrow}</p><h1 className="mt-7 font-serif text-6xl leading-[.9] tracking-[-.05em] text-[#f7ecdd] md:text-8xl lg:text-[112px]">{t.title}</h1><p className="mt-8 max-w-xl text-base leading-8 text-[#d2c2af] md:text-lg">{t.intro}</p>
          </motion.div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-[1320px] gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[10px] uppercase tracking-[.4em] text-[#b8935c]">{t.point}</p>
            <div className="mt-8 h-px w-20 bg-[#8c6941]" />
          </div>
          <div>
            <h2 className="font-serif text-5xl leading-[1.02] tracking-[-.04em] text-[#f5eadc] md:text-7xl">{t.belief}</h2>
            <div className="mt-9 grid gap-8 text-[15px] leading-8 text-[#ad9d8e] md:grid-cols-2">
              <p>{t.story1}</p><p>{t.story2}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#34271f] bg-[#18120f]">
        <div className="mx-auto grid max-w-[1500px] lg:grid-cols-2">
          <div className="min-h-[560px] overflow-hidden lg:min-h-[760px]">
            <img src="/catalog-pages/page-10.webp" alt={locale === "es" ? "Artesanía NODÉ de perlas anudadas a mano" : "NODÉ hand-knotted pearl craftsmanship"} className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div className="flex items-center px-8 py-20 lg:px-20">
            <div className="max-w-xl">
              <p className="text-[10px] uppercase tracking-[.4em] text-[#b8935c]">{t.signature}</p><h2 className="mt-6 font-serif text-5xl leading-[1.02] tracking-[-.04em] text-[#f5eadc] md:text-7xl">{t.knot}</h2>
              <div className="my-8 h-px w-20 bg-[#8c6941]" />
              <p className="text-[15px] leading-8 text-[#b7a697]">{t.knot1}</p><p className="mt-6 text-[15px] leading-8 text-[#b7a697]">{t.knot2}</p><a href={localePath(locale, "/contact")} className="mt-10 inline-flex items-center border border-[#8a6945] px-7 py-4 text-[10px] uppercase tracking-[.3em] text-[#ead8c3] transition hover:bg-[#d8b174] hover:text-[#130e0b]">{t.discuss}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-2xl">
            <p className="text-[10px] uppercase tracking-[.4em] text-[#b8935c]">{t.guides}</p><h2 className="mt-5 font-serif text-5xl tracking-[-.04em] text-[#f5eadc] md:text-7xl">{t.principles}</h2>
          </div>
          <div className="mt-16 grid gap-px border border-[#3b2d23] bg-[#3b2d23] md:grid-cols-3">
            {t.values.map(([title, copy], index) => (
              <article key={title} className="bg-[#130f0d] p-8 md:p-10 lg:p-12">
                <p className="text-[10px] uppercase tracking-[.36em] text-[#b48b57]">{t.no} {String(index + 1).padStart(2, "0")}</p><h3 className="mt-8 font-serif text-4xl text-[#f1e2d0]">{title}</h3><p className="mt-5 text-sm leading-7 text-[#a99a8d]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#34271f] bg-[#17110e] px-6 py-24 text-center lg:px-12">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] uppercase tracking-[.4em] text-[#b8935c]">{t.continue}</p><h2 className="mt-5 font-serif text-5xl leading-tight text-[#f5eadc] md:text-7xl">{t.find}</h2>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a href={localePath(locale, "/shop")} className="bg-[#d8b174] px-8 py-4 text-[10px] uppercase tracking-[.3em] text-[#130e0b]">{t.shop}</a><a href={localePath(locale, "/collections")} className="border border-[#8a6945] px-8 py-4 text-[10px] uppercase tracking-[.3em] text-[#ead8c3]">{t.collections}</a>
          </div>
        </div>
      </section>
    </>
  );
}
