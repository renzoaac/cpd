import type { Programa } from "./schemas";

/** Crea un cargador que busca archivos por ruta relativa a src/code/ y falla con un error claro. */
export function crearCargadorCodigo(archivos: Record<string, string>): (ruta: string) => string {
  const porRuta = new Map(
    Object.entries(archivos).map(([clave, contenido]) => [clave.replace(/^\/?src\/code\//, ""), contenido]),
  );
  return (ruta) => {
    const contenido = porRuta.get(ruta);
    if (contenido === undefined) throw new Error(`Archivo de código no encontrado: ${ruta}`);
    return contenido;
  };
}

export const loadCode = crearCargadorCodigo(
  import.meta.glob("/src/code/**/*", { query: "?raw", import: "default", eager: true }) as Record<string, string>,
);

/** Lenguaje de resaltado (Shiki) para cada programa; texto plano si no hay gramática propia. */
export function lenguajeShiki(programa: Programa): string {
  switch (programa) {
    case "R":
      return "r";
    case "Stata":
      return "stata";
    case "Python":
      return "python";
    default:
      return "text";
  }
}
