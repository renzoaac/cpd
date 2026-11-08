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

/** Todos los archivos de src/code/ (contenido en texto). */
export const ARCHIVOS_CODIGO = import.meta.glob("/src/code/**/*", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const loadCode = crearCargadorCodigo(ARCHIVOS_CODIGO);

/** Rutas estáticas para servir cada archivo de código como descarga (ignora archivos ocultos). */
export function rutasEstaticas(archivos: Record<string, string>) {
  return Object.entries(archivos)
    .map(([clave, contenido]) => ({ ruta: clave.replace(/^\/?src\/code\//, ""), contenido }))
    .filter(({ ruta }) => !ruta.split("/").some((parte) => parte.startsWith(".")))
    .map(({ ruta, contenido }) => ({ params: { ruta }, props: { contenido } }));
}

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
