import type { Item, Recurso } from "./selectors";

export type Filtros = { texto: string; tipos: string[]; herramientas: string[]; recursos: string[] };

/** Lo mínimo que necesita el panel de cada entrada (el navegador no recibe fechas ni enlaces). */
export type Buscable = Pick<Item, "titulo" | "resumen" | "etiquetas" | "tipo" | "herramientas" | "recursos">;

/** Minúsculas, sin acentos y sin espacios sobrantes, para buscar sin distinguir. */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Dentro de un grupo los valores se suman (O); entre grupos se combinan (Y). Un grupo vacío no filtra. */
const cumple = (elegidos: string[], tiene: string[]) => elegidos.length === 0 || elegidos.some((e) => tiene.includes(e));

export function coincide(item: Buscable, f: Filtros): boolean {
  const pajar = normalizar([item.titulo, item.resumen ?? "", ...(item.etiquetas ?? [])].join(" "));
  const palabras = normalizar(f.texto).split(" ").filter(Boolean);
  return (
    palabras.every((p) => pajar.includes(p)) &&
    cumple(f.tipos, [item.tipo]) &&
    cumple(f.herramientas, item.herramientas ?? []) &&
    cumple(f.recursos, item.recursos ?? [])
  );
}

const unicos = <T>(valores: T[]) => [...new Set(valores)];

/** Solo los valores que existen en el contenido publicado, para no mostrar filtros vacíos. */
export function opcionesDisponibles(items: Buscable[]) {
  return {
    tipos: unicos(items.map((i) => i.tipo)),
    herramientas: unicos(items.flatMap((i) => i.herramientas ?? [])),
    recursos: unicos(items.flatMap((i) => i.recursos ?? [])),
  };
}

type Entrada = { programas: { programa: string }[]; looker?: unknown; presentacion?: unknown; datos?: unknown[] };

/** Deduce qué herramientas y recursos lleva una entrada, para el panel Explorar. */
export function derivarRecursos(e: Entrada): { herramientas: string[]; recursos: Recurso[] } {
  const herramientas = unicos(e.programas.map((p) => p.programa));
  if (e.looker && !herramientas.includes("Looker Studio")) herramientas.push("Looker Studio");
  const recursos: Recurso[] = [];
  if (e.programas.length > 0) recursos.push("codigo");
  if (e.presentacion) recursos.push("presentacion");
  if (e.looker) recursos.push("dashboard");
  if (e.datos && e.datos.length > 0) recursos.push("datos");
  return { herramientas, recursos };
}
