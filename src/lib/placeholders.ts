// Con extensión .ts: este módulo también lo ejecuta Node directamente desde scripts/check-production.mjs.
import { PENDIENTE, type SiteConfig } from "../config/site.ts";

/** Problemas de la configuración de despliegue (SITE_URL y BASE_PATH); lista vacía si todo está bien. */
export function findDeployProblems(env: Record<string, string | undefined>): string[] {
  const problemas: string[] = [];
  const url = env.SITE_URL?.trim();
  if (!url) {
    problemas.push("SITE_URL no está definida (p. ej. https://usuario.github.io)");
  } else if (/localhost|127\.0\.0\.1/.test(url)) {
    problemas.push(`SITE_URL apunta a un servidor local (${url})`);
  } else if (!url.startsWith("https://")) {
    problemas.push(`SITE_URL debe empezar por https:// (actual: ${url})`);
  }
  const base = env.BASE_PATH?.trim();
  if (!base) {
    problemas.push("BASE_PATH no está definida (usa / con dominio propio o /nombre-del-repositorio)");
  } else if (!base.startsWith("/")) {
    problemas.push(`BASE_PATH debe empezar por / (actual: ${base})`);
  }
  return problemas;
}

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
