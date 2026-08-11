import { readFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";

const baseUrl = process.env.WP_BASE_URL;
const username = process.env.WP_USERNAME;
const appPassword = process.env.WP_APP_PASSWORD;

if (!baseUrl || !username || !appPassword) {
  throw new Error("WP_BASE_URL, WP_USERNAME and WP_APP_PASSWORD are required.");
}

const auth = `Basic ${Buffer.from(`${username}:${appPassword}`).toString("base64")}`;
const itemsDirectory = join(process.cwd(), "public", "items");

const products = [
  { file: "0A4175DD-4052-4A69-9A35-96FEDA1B4C1C.PNG", name: "Collier long perles ivoire", category: "Colliers", description: "Collier long aux perles ivoire, présenté porté en double longueur." },
  { file: "9B40317E-A21A-43FF-ABB3-48E8A9412B80.PNG", name: "Collier triple rang perles ivoire", category: "Colliers", description: "Collier statement à trois rangs de perles aux nuances ivoire." },
  { file: "IMG_2536.jpg", name: "Collier pendentif grappe nacrée", category: "Colliers", description: "Collier noué terminé par un pendentif en grappe de perles nacrées." },
  { file: "IMG_2537.jpg", name: "Parure tressée argentée", category: "Parures", description: "Ensemble coordonné composé d'un collier et d'un bracelet à finition tressée argentée." },
  { file: "IMG_2538.jpg", name: "Bracelet multirang beige et bronze", category: "Bracelets", description: "Bracelet multirang en cordon beige ponctué de détails aux tons bronze." },
  { file: "IMG_2539.jpg", name: "Bracelet multirang perlé", category: "Bracelets", description: "Bracelet multirang aux tons naturels, composé de perles et de liens noués." },
  { file: "IMG_2540.jpg", name: "Collier ras-du-cou perles baroques", category: "Colliers", description: "Ras-du-cou composé de perles baroques claires nouées sur un lien naturel." },
  { file: "IMG_2541.jpg", name: "Collier ras-du-cou perles sombres", category: "Colliers", description: "Ras-du-cou noué rehaussé de perles sombres aux reflets profonds." },
  { file: "IMG_2542.jpg", name: "Collier ras-du-cou grappes ivoire", category: "Colliers", description: "Ras-du-cou tressé orné de petites grappes de perles ivoire." },
  { file: "IMG_2543.jpg", name: "Bracelet cordon perles bronze", category: "Bracelets", description: "Bracelet en cordon naturel avec perles aux tons bronze et nœud de fermeture." },
  { file: "IMG_2549.PNG", name: "Collier long double rang nacré", category: "Colliers", description: "Collier long à double rang, rythmé par des perles claires de formes variées." },
  { file: "IMG_2551.PNG", name: "Collier long perlé naturel", category: "Colliers", description: "Collier long en perles claires, conçu pour être porté simple ou superposé." },
  { file: "IMG_2553.PNG", name: "Collier baroque ivoire", category: "Colliers", description: "Collier court composé de perles baroques ivoire aux volumes irréguliers." },
  { file: "IMG_2555.jpg", name: "Collier court perles organiques", category: "Colliers", description: "Collier court aux perles claires de formes organiques, présenté porté près du cou." },
  { file: "IMG_2588.PNG", name: "Collier long pendentif perlé", category: "Colliers", description: "Collier long noué avec un pendentif central en cascade de perles." },
  { file: "IMG_2653.jpg", name: "Parure fine dorée et nacrée", category: "Parures", description: "Ensemble coordonné aux liens dorés fins et aux détails nacrés." },
  { file: "IMG_2654 (1).jpg", name: "Collier fin perles nacrées", category: "Colliers", description: "Collier fin aux tons dorés, ponctué d'une ligne de perles nacrées." },
  { file: "IMG_2654.jpg", name: "Collier fin perles nacrées — modèle 2", category: "Colliers", description: "Collier fin aux tons dorés, ponctué d'une ligne de perles nacrées." },
  { file: "IMG_2655.jpg", name: "Collier modulable double longueur", category: "Colliers", description: "Collier modulable associant un rang court perlé et une longue ligne nouée." },
  { file: "IMG_2656.jpg", name: "Bracelet maille dorée trois perles", category: "Bracelets", description: "Bracelet en maille dorée ajourée, orné de trois grandes perles claires." },
  { file: "IMG_2804.jpg", name: "Collier tressé perles argentées", category: "Colliers", description: "Collier court au tressage dense, ponctué de perles claires et argentées." },
  { file: "IMG_2806.jpg", name: "Collier cravate doré", category: "Colliers", description: "Collier noué façon cravate, aux liens dorés et aux finitions perlées." },
  { file: "IMG_2807.jpg", name: "Collier cravate perles baroques", category: "Colliers", description: "Collier cravate aux liens tressés, terminé par deux perles baroques." },
  { file: "IMG_2809.PNG", name: "Collier sautoir pendentifs nacrés", category: "Colliers", description: "Sautoir noué aux tons naturels, terminé par deux pendentifs nacrés." },
  { file: "IMG_2810.PNG", name: "Collier multirang perles argentées", category: "Colliers", description: "Collier multirang composé de perles claires et argentées, présenté porté près du cou." },
  { file: "image0 (1).jpeg", name: "Collier corail orange", category: "Colliers", description: "Collier court composé de branches aux nuances corail orange." },
];

const mimeTypes = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
};

function skuFor(file) {
  return `NODE-ITEM-${file
    .replace(extname(file), "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .toUpperCase()}`;
}

async function api(path, options = {}) {
  const response = await fetch(`${baseUrl.replace(/\/$/, "")}/wp-json${path}`, {
    ...options,
    headers: {
      Authorization: auth,
      ...(options.headers || {}),
    },
  });

  const body = await response.text();
  const data = body ? JSON.parse(body) : null;

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: ${data?.message || body}`);
  }

  return data;
}

async function ensureCategories() {
  const existing = await api("/wc/v3/products/categories?per_page=100");
  const byName = new Map(existing.map((category) => [category.name, category.id]));

  for (const name of new Set(products.map((product) => product.category))) {
    if (!byName.has(name)) {
      const created = await api("/wc/v3/products/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      byName.set(name, created.id);
      console.log(`Category created: ${name}`);
    }
  }

  return byName;
}

async function uploadImage(product) {
  const filePath = join(itemsDirectory, product.file);
  const media = await api("/wp/v2/media", {
    method: "POST",
    headers: {
      "Content-Type": mimeTypes[extname(product.file).toLowerCase()],
      "Content-Disposition": `attachment; filename="${basename(product.file).replace(/[^ -~]/g, "-")}"`,
    },
    body: await readFile(filePath),
  });

  await api(`/wp/v2/media/${media.id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: product.name,
      alt_text: product.name,
      caption: product.description,
    }),
  });

  return media.id;
}

async function run() {
  const categoryIds = await ensureCategories();

  for (const [index, product] of products.entries()) {
    const sku = skuFor(product.file);
    const existing = await api(`/wc/v3/products?sku=${encodeURIComponent(sku)}&status=any`);

    if (existing.length > 0) {
      console.log(`[${index + 1}/${products.length}] Already exists: ${product.name}`);
      continue;
    }

    const mediaId = await uploadImage(product);
    const created = await api("/wc/v3/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: product.name,
        type: "simple",
        status: "draft",
        catalog_visibility: "visible",
        sku,
        description: `<p>${product.description}</p><p>Pièce artisanale NODÉ. Prix et disponibilité à confirmer.</p>`,
        short_description: `<p>${product.description}</p>`,
        categories: [{ id: categoryIds.get(product.category) }],
        images: [{ id: mediaId }],
      }),
    });

    console.log(`[${index + 1}/${products.length}] Created draft #${created.id}: ${product.name}`);
  }
}

await run();
