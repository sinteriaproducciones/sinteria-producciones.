import type { Media, SiteContent } from "./content.ts";
import { packagePrice } from "./content.ts";
import { homeMedia, catalogMedia } from "./media-content.ts";
import { celebrationPages, rubiasVideoId } from "./celebration-pages.ts";
import { SITE_BASE, SITE_ORIGIN, SITE_URL } from "./site-address.ts";
import videoRoutes from "../public-page/video-routes.json" with { type: "json" };

export { SITE_BASE, SITE_ORIGIN, SITE_URL };

const builtVideoRoutes: { id: string; url: string }[] = videoRoutes;
export const pages = [
  { id: "inicio", path: "", label: "Inicio", title: "Sinteria Producciones | Hora loca y eventos en Lima", description: "Sinteria Producciones organiza shows de hora loca, personajes y baile para matrimonios, cumpleaños y quinceañeros en Lima. Mira los videos y cotiza." },
  { id: "servicios", path: "servicios/", label: "Servicios", title: "Shows y animación para eventos en Lima | Sinteria", description: "Explora los servicios de Sinteria en Lima. Hora loca, personajes, shows de baile y coordinación con DJ para fiestas y eventos de empresa." },
  { id: "catalogo", path: "catalogo/", label: "Catálogos", title: "Planes y precios de hora loca en Lima | Sinteria", description: "Explora paquetes de hora loca, personajes y combos de Sinteria Producciones. Compara los planes de uno, dos y tres personajes para tu celebración." },
  { id: "galeria", path: "galeria/", label: "Galería", title: "Videos y fotos de hora loca | Sinteria Producciones", description: "Mira videos y fotos de shows de hora loca, personajes y celebraciones. Conoce el trabajo de Sinteria Producciones antes de cotizar." },
  { id: "nosotros", path: "nosotros/", label: "Nosotros", title: "Conoce a Sinteria Producciones | Shows en Lima", description: "Conoce Sinteria Producciones, parte de Sinteria Group. Hora loca, personajes y coordinación directa para tu celebración en Lima." },
  { id: "contacto", path: "contacto/", label: "Contacto", title: "Cotiza tu hora loca o evento en Lima | Sinteria", description: "Consulta disponibilidad para tu hora loca o show. Cuéntanos tu fecha, distrito y personajes favoritos y cotiza con Sinteria Producciones." },
  { id: "condiciones", path: "condiciones/", label: "Condiciones", title: "Condiciones de reserva | Sinteria Producciones", description: "Condiciones de cotización, adelantos, cancelación, reprogramación y atención de Sinteria Producciones." },
  { id: "privacidad", path: "privacidad/", label: "Privacidad", title: "Política de privacidad | Sinteria Producciones", description: "Cómo se utilizan los datos de las consultas de Sinteria Producciones y cómo solicitar atención sobre tu información." },
  ...celebrationPages,
] as const;

export type PageId = typeof pages[number]["id"] | "video";
export const getCelebrationPage = (id: PageId) => celebrationPages.find(page => page.id === id);

export function pageHref(page: PageId) {
  return SITE_BASE + (page === "video" ? "videos/" : pages.find(p => p.id === page)!.path);
}

function publicVideos(content: SiteContent) {
  return [...content.gallery, ...content.packages.filter(p => p.published).flatMap(catalogMedia)]
    .filter(media => media.published && media.kind !== "image");
}

export function allPublicVideos(content: SiteContent): Media[] {
  const seen = new Set<string>();
  return publicVideos(content).filter(media => {
    if (seen.has(media.url)) return false;
    seen.add(media.url);
    return true;
  });
}

export function findPublicVideo(content: SiteContent, id?: string) {
  return publicVideos(content).find(media => media.id === id);
}

export function videoHref(media: Media) {
  const built = builtVideoRoutes.find(route => route.id === media.id || route.url === media.url);
  return pageHref("video") + (built ? encodeURIComponent(built.id) + "/" : "?video=" + encodeURIComponent(media.id));
}

export function videoTitle(media: Media) {
  return media.id === rubiasVideoId ? "¿Y dónde están las rubias? Baile de hora loca" : media.title.trim();
}

export function videoDescription(media: Media) {
  if (media.id === rubiasVideoId) {
    return "Mira el baile de las rubias de Sinteria Producciones y cómo participan los invitados. Consulta por este show de hora loca para tu evento en Lima.";
  }
  return `${videoTitle(media)}. Video de ${media.category.toLocaleLowerCase("es")} de Sinteria Producciones. Consulta personajes y disponibilidad para tu celebración.`;
}

export function pageSEO(content: SiteContent, page: PageId, videoId?: string) {
  const video = page === "video" ? findPublicVideo(content, videoId) : undefined;
  const landing = getCelebrationPage(page);
  const meta = pages.find(p => p.id === page) || {
    title: "Videos de hora loca | Sinteria Producciones",
    description: "Mira los videos de los personajes y shows de Sinteria Producciones.",
  };
  const cover = homeMedia(content)[0];
  const defaultImage = (cover?.kind === "image" ? cover.url : cover?.poster) || content.brand.hero;
  return {
    title: video ? `${videoTitle(video)} | Sinteria` : meta.title,
    description: video ? videoDescription(video) : meta.description,
    url: SITE_ORIGIN + (video ? videoHref(video) : pageHref(page)),
    image: landing ? SITE_URL + landing.image : video?.poster || defaultImage,
    imageAlt: landing?.alt || (video ? videoTitle(video) : cover?.title || "Hora loca y personajes de Sinteria Producciones"),
    noindex: page === "video" && !video,
  };
}

export function structuredData(content: SiteContent, page: PageId, videoId?: string) {
  const meta = pageSEO(content, page, videoId);
  const landing = getCelebrationPage(page);
  const organization = SITE_URL + "#organization";
  const website = SITE_URL + "#website";
  const service = meta.url + "#service";
  const provider = { "@id": organization };
  const areaServed = { "@type": "AdministrativeArea", name: "Lima" };
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization", "@id": organization, name: "Sinteria Producciones", url: SITE_URL,
      logo: SITE_URL + "assets/sinteria-logo.png", image: SITE_URL + "media/portada-fiesta-768.webp",
      taxID: content.brand.ruc, telephone: "+" + content.brand.whatsapp, email: content.brand.email, areaServed,
      parentOrganization: { "@type": "Organization", name: content.brand.group },
      sameAs: Object.values(content.socials).filter(Boolean),
    },
    {
      "@type": "WebSite", "@id": website, url: SITE_URL, name: "Sinteria Producciones",
      inLanguage: "es-PE", publisher: provider,
    },
    {
      "@type": page === "video" ? "ItemPage" : ["galeria", "catalogo", "servicios"].includes(page) ? "CollectionPage" : "WebPage",
      "@id": meta.url + "#page", url: meta.url, name: meta.title, description: meta.description,
      inLanguage: "es-PE", isPartOf: { "@id": website }, about: provider,
      primaryImageOfPage: { "@type": "ImageObject", contentUrl: meta.image },
      ...(landing ? { mainEntity: { "@id": service } } : {}),
    },
  ];

  if (page !== "inicio") {
    const breadcrumbs = [{ name: "Inicio", item: SITE_URL }];
    if (landing) breadcrumbs.push({ name: "Servicios", item: SITE_URL + "servicios/" });
    if (page === "video") breadcrumbs.push({ name: "Galería", item: SITE_URL + "galeria/" });
    const video = findPublicVideo(content, videoId);
    const label = video ? videoTitle(video) : pages.find(p => p.id === page)?.label || "Videos";
    breadcrumbs.push({ name: label, item: meta.url });
    graph.push({
      "@type": "BreadcrumbList", "@id": meta.url + "#breadcrumbs",
      itemListElement: breadcrumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
    });
  }

  if (page === "inicio" || page === "catalogo") {
    const offers = content.packages.filter(p => p.published).map(p => ({
      "@type": "Offer",
      ...(p.price === null ? {} : { price: packagePrice(p, content), priceCurrency: "PEN" }),
      url: SITE_URL + "catalogo/",
      itemOffered: { "@type": "Service", name: p.name, description: p.description, serviceType: p.category, provider },
    }));
    graph.push({ "@type": "OfferCatalog", name: "Catálogos de hora loca de Sinteria Producciones", itemListElement: offers });
  }

  if (page === "servicios") {
    const items = content.services?.filter(s => s.published) || [];
    for (const s of items) {
      graph.push({
        "@type": "Service", name: s.name, description: s.text, serviceType: s.name, areaServed, provider, image: s.image,
        ...(s.price === null ? {} : { offers: { "@type": "Offer", price: s.price, priceCurrency: "PEN", url: SITE_URL + "contacto/" } }),
      });
    }
  }

  if (landing) {
    graph.push({
      "@type": "Service", "@id": service, url: meta.url, name: `${landing.heading} ${landing.accent}`,
      serviceType: landing.label, description: landing.intro, areaServed, provider, image: meta.image,
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
