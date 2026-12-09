export const SITE_ORIGIN = "https://sinteriaproducciones.com";
export const SITE_BASE = "/";
export const SITE_URL = SITE_ORIGIN + SITE_BASE;

const legacyProjectURL = "https://sinteriaproducciones.github.io/sinteria-producciones./";

export function migratedPublicURL(url: string) {
  return url.startsWith(legacyProjectURL) ? SITE_URL + url.slice(legacyProjectURL.length) : url;
}
