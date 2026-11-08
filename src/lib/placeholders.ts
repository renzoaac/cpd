// Con extensión .ts: este módulo también lo ejecuta Node directamente desde scripts/check-production.mjs.
import { PENDIENTE, type SiteConfig } from "../config/site.ts";

/** Claves de la config con valor "PENDIENTE" o null, en el orden de la interfaz. */
export function findPlaceholders(cfg: SiteConfig): string[] {
  return Object.entries(cfg)
    .filter(([, valor]) => valor === PENDIENTE || valor === null)
    .map(([clave]) => clave);
}

/** Lanza un error si queda algún dato pendiente; se usa antes de compilar para producción. */
export function assertProductionReady(cfg: SiteConfig): void {
  const pendientes = findPlaceholders(cfg);
  if (pendientes.length > 0) {
    throw new Error(
      `No se puede publicar: faltan datos en src/config/site.ts → ${pendientes.join(", ")}`,
    );
  }
}
