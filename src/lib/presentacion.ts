/** Convierte un enlace de Google Slides (publicado o de edición) en el de incrustación. */
export function urlEmbebidaSlides(url: string): string {
  const u = new URL(url);
  if (u.hostname !== "docs.google.com" || !u.pathname.startsWith("/presentation/")) {
    throw new Error(`El enlace no es de Google Slides: ${url}`);
  }
  const [, base, ultimo] = u.pathname.match(/^(.*)\/([^/]+)$/) ?? [];
  if (ultimo === "embed") return url;
  // Solo el enlace publicado (/pub) trae parámetros útiles (start, loop, delayms).
  return `${u.origin}${base}/embed${ultimo === "pub" ? u.search : ""}`;
}
