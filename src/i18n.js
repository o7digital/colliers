export const productTranslations = {
  en: {
    15: ["Long ivory pearl necklace", "Long necklace with ivory pearls, shown worn at double length."],
    17: ["Triple-strand ivory pearl necklace", "Statement necklace with three strands of pearls in ivory tones."],
    19: ["Nacre cluster pendant necklace", "Knotted necklace finished with a pendant of clustered nacre pearls."],
    21: ["Silver woven jewelry set", "Coordinated necklace and bracelet set with a silver woven finish."],
    23: ["Beige and bronze multi-wrap bracelet", "Multi-wrap beige cord bracelet accented with bronze-toned details."],
    25: ["Beaded multi-wrap bracelet", "Multi-wrap bracelet in natural tones, composed of pearls and knotted ties."],
    27: ["Baroque pearl choker", "Choker made with pale baroque pearls knotted on a natural tie."],
    29: ["Dark pearl choker", "Knotted choker highlighted with dark pearls and deep reflections."],
    31: ["Ivory cluster choker", "Woven choker adorned with small clusters of ivory pearls."],
    33: ["Bronze pearl cord bracelet", "Natural cord bracelet with bronze-toned pearls and a knotted closure."],
    35: ["Long double-strand nacre necklace", "Long double-strand necklace punctuated by pale pearls in varied shapes."],
    37: ["Long natural pearl necklace", "Long necklace of pale pearls, designed to be worn alone or layered."],
    39: ["Ivory baroque necklace", "Short necklace composed of irregular ivory baroque pearls."],
    41: ["Short organic pearl necklace", "Short necklace of pale organic-shaped pearls, worn close to the neck."],
    43: ["Long beaded pendant necklace", "Long knotted necklace with a central cascading pearl pendant."],
    45: ["Fine gold and nacre set", "Coordinated set with fine gold ties and nacre details."],
    47: ["Fine nacre pearl necklace", "Fine gold-toned necklace punctuated by a line of nacre pearls."],
    49: ["Fine nacre pearl necklace — No. 2", "Fine gold-toned necklace punctuated by a line of nacre pearls."],
    51: ["Convertible double-length necklace", "Convertible necklace pairing a short beaded strand with a long knotted line."],
    53: ["Gold mesh three-pearl bracelet", "Openwork gold mesh bracelet adorned with three large pale pearls."],
    55: ["Woven silver pearl necklace", "Densely woven short necklace punctuated by pale and silver pearls."],
    57: ["Gold tie necklace", "Tie-style knotted necklace with gold ties and pearl finishes."],
    59: ["Baroque pearl tie necklace", "Woven tie necklace finished with two baroque pearls."],
    61: ["Long nacre pendant necklace", "Long natural-toned knotted necklace finished with two nacre pendants."],
    63: ["Multi-strand silver pearl necklace", "Multi-strand pale and silver pearl necklace worn close to the neck."],
    65: ["Orange coral necklace", "Short necklace composed of branches in orange coral tones."],
  },
  es: {
    15: ["Collar largo de perlas marfil", "Collar largo con perlas marfil, presentado a doble vuelta."],
    17: ["Collar triple de perlas marfil", "Collar protagonista de tres hileras de perlas en tonos marfil."],
    19: ["Collar con colgante de nácar", "Collar anudado terminado en un racimo de perlas nacaradas."],
    21: ["Conjunto trenzado plateado", "Conjunto coordinado de collar y pulsera con acabado trenzado plateado."],
    23: ["Pulsera multivuelta beige y bronce", "Pulsera multivuelta de cordón beige con detalles en tonos bronce."],
    25: ["Pulsera multivuelta con perlas", "Pulsera multivuelta en tonos naturales, con perlas y lazos anudados."],
    27: ["Gargantilla de perlas barrocas", "Gargantilla de perlas barrocas claras anudadas sobre un lazo natural."],
    29: ["Gargantilla de perlas oscuras", "Gargantilla anudada con perlas oscuras de reflejos profundos."],
    31: ["Gargantilla con racimos marfil", "Gargantilla trenzada adornada con pequeños racimos de perlas marfil."],
    33: ["Pulsera de cordón y perlas bronce", "Pulsera de cordón natural con perlas en tonos bronce y cierre anudado."],
    35: ["Collar largo doble de nácar", "Collar largo de dos hileras, ritmado por perlas claras de formas variadas."],
    37: ["Collar largo de perlas naturales", "Collar largo de perlas claras para llevar solo o superpuesto."],
    39: ["Collar barroco marfil", "Collar corto compuesto por perlas barrocas marfil de formas irregulares."],
    41: ["Collar corto de perlas orgánicas", "Collar corto de perlas claras orgánicas, llevado cerca del cuello."],
    43: ["Collar largo con colgante de perlas", "Collar largo anudado con un colgante central en cascada de perlas."],
    45: ["Conjunto fino dorado y nacarado", "Conjunto coordinado con finos lazos dorados y detalles nacarados."],
    47: ["Collar fino de perlas nacaradas", "Collar fino dorado puntuado por una línea de perlas nacaradas."],
    49: ["Collar fino de perlas nacaradas — N.º 2", "Collar fino dorado puntuado por una línea de perlas nacaradas."],
    51: ["Collar convertible de doble largo", "Collar convertible que combina una vuelta corta y una larga línea anudada."],
    53: ["Pulsera de malla dorada y tres perlas", "Pulsera de malla dorada calada adornada con tres grandes perlas claras."],
    55: ["Collar trenzado de perlas plateadas", "Collar corto de trenzado denso con perlas claras y plateadas."],
    57: ["Collar corbata dorado", "Collar anudado estilo corbata con lazos dorados y acabados de perlas."],
    59: ["Collar corbata de perlas barrocas", "Collar corbata de lazos trenzados terminado en dos perlas barrocas."],
    61: ["Collar largo con colgantes nacarados", "Collar largo anudado en tonos naturales con dos colgantes nacarados."],
    63: ["Collar multihilo de perlas plateadas", "Collar multihilo de perlas claras y plateadas llevado cerca del cuello."],
    65: ["Collar de coral naranja", "Collar corto compuesto por ramas en tonos coral naranja."],
  },
};

export const categoriesByLocale = {
  en: { Colliers: "Necklaces", Bracelets: "Bracelets", Parures: "Jewelry Sets", Collection: "Collection" },
  es: { Colliers: "Collares", Bracelets: "Pulseras", Parures: "Conjuntos", Collection: "Colección" },
};

export function localePath(locale, path = "/") {
  if (locale === "es") return path === "/" ? "/es" : `/es${path}`;
  return path;
}

export function parseLocalePath(pathname) {
  const clean = pathname.replace(/\/$/, "") || "/";
  const isSpanish = clean === "/es" || clean.startsWith("/es/");
  const path = isSpanish ? clean.slice(3) || "/" : clean;
  return { locale: isSpanish ? "es" : "en", path };
}
