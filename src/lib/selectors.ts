export type Item = {
  titulo: string;
  href: string;
  tipo: "servicio" | "clase" | "script" | "dashboard" | "aviso";
  fecha: Date;
  destacado: boolean;
  resumen?: string;
};

/** Más reciente primero; a igual fecha, por título ascendente (orden estable). */
function porRecienciaYTitulo(a: Item, b: Item): number {
  return b.fecha.getTime() - a.fecha.getTime() || a.titulo.localeCompare(b.titulo, "es");
}

export function novedades(items: Item[], n = 5): Item[] {
  return [...items].sort(porRecienciaYTitulo).slice(0, n);
}

export function destacados(items: Item[], n = 5): Item[] {
  return items.filter((i) => i.destacado).sort(porRecienciaYTitulo).slice(0, n);
}
