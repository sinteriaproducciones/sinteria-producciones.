export const API_ORIGIN = "https://sinteria-producciones.genrrytm16.chatgpt.site";
import type { SiteContent } from "./content.ts";
import { migratedPublicURL, SITE_URL } from "./site-address.ts";

export function publicResourceURL(path: string, origin = "") {
  return origin && path.startsWith("/") && !path.startsWith("//")
    ? new URL(path, origin).href : path;
}

export function publicContentWithOrigin(content: SiteContent, origin = ""): SiteContent {
  if (!origin) return content;
  return mapPublicAssets(content, path => publicResourceURL(path, origin));
}

// Published assets can be older GitHub URLs, local site assets, or D1/R2 media.
// Resolve them for the public frontend without changing the stored panel data.
export function publicSiteContent(content: SiteContent): SiteContent {
  return mapPublicAssets(content, path => {
    if (!path) return path;
    const url = migratedPublicURL(path);
    const isUploadedMedia = /^\/media\/[a-f\d-]{36}(?:[?#]|$)/i.test(url);
    return new URL(url, isUploadedMedia ? API_ORIGIN : SITE_URL).href;
  });
}

function mapPublicAssets(content: SiteContent, resource: (path: string) => string): SiteContent {
  return {
    ...content,
    brand: { ...content.brand, hero: resource(content.brand.hero) },
    services: content.services?.map(s => ({ ...s, image: resource(s.image) })),
    images: content.images ? Object.fromEntries(Object.entries(content.images).map(([key,value]) => [key, resource(value)])) : undefined,
    packages: content.packages.map(p => ({ ...p, ...(p.image ? { image: resource(p.image) } : {}), media: p.media?.map(mediaResource) })),
    gallery: content.gallery.map(mediaResource),
  };

  function mediaResource(m: SiteContent["gallery"][number]) {
    return {
      ...m, url: resource(m.url),
      ...(m.poster ? { poster: resource(m.poster) } : {}),
    };
  }
}
