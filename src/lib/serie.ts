import type { MaterialItem } from "./schemas";

export type Serie = {
  nombre: string;
  /** Número de la parte actual (1, 2, 3…). */
  parte: number;
  partes: MaterialItem[];
  anterior?: MaterialItem;
  siguiente?: MaterialItem;
};

/** Publicaciones que continúan: mismo `curso` y mismo `serie`, ordenadas por `parte`. */
export function buscarSerie(items: MaterialItem[], id: string): Serie | null {
  const actual = items.find((i) => i.id === id);
  if (!actual?.serie) return null;
  const partes = items.filter((i) => i.curso === actual.curso && i.serie === actual.serie);
  const vistos = new Set<number>();
  for (const p of partes) {
    if (p.parte === undefined) throw new Error(`"${p.titulo}" tiene serie pero le falta el número de parte.`);
    if (vistos.has(p.parte)) throw new Error(`Parte ${p.parte} repetida en la serie "${actual.serie}".`);
    vistos.add(p.parte);
  }
  partes.sort((a, b) => a.parte! - b.parte!);
  const i = partes.findIndex((p) => p.id === id);
  return { nombre: actual.serie, parte: actual.parte!, partes, anterior: partes[i - 1], siguiente: partes[i + 1] };
}
