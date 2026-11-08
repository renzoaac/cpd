/** Antepone la ruta base del sitio (GitHub Pages usa un subdirectorio). `ruta("/contacto/")` → "/repo/contacto/". */
export function ruta(destino: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base + (destino.startsWith("/") ? destino : `/${destino}`);
}
