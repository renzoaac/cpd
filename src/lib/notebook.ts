import { Marked } from "marked";
import markedKatex from "marked-katex-extension";

export type Salida = { tipo: "texto" | "html" | "imagen" | "error"; contenido: string };
export type Celda =
  | { tipo: "texto"; html: string }
  | { tipo: "codigo"; numero: number | null; codigo: string; salidas: Salida[] };

const markdown = new Marked(markedKatex({ throwOnError: false }));
const unir = (texto: string | string[] | undefined) => (Array.isArray(texto) ? texto.join("") : (texto ?? ""));
// eslint-disable-next-line no-control-regex
const ANSI = /\u001b\[[0-9;]*m/g;

/** Las salidas se muestran sin ejecutar nada: se quitan scripts y los estilos propios de pandas. */
const limpiar = (html: string) => html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, "").trim();

function leerSalida(o: any): Salida | null {
  if (o.output_type === "stream") return { tipo: "texto", contenido: unir(o.text) };
  if (o.output_type === "error") return { tipo: "error", contenido: (o.traceback ?? []).join("\n").replace(ANSI, "") };
  const datos = o.data ?? {};
  if (datos["image/png"]) {
    return { tipo: "imagen", contenido: `data:image/png;base64,${unir(datos["image/png"]).trim()}` };
  }
  if (datos["text/html"]) return { tipo: "html", contenido: limpiar(unir(datos["text/html"])) };
  if (datos["text/plain"]) return { tipo: "texto", contenido: unir(datos["text/plain"]) };
  return null;
}

/** Convierte el contenido de un archivo .ipynb ya ejecutado en celdas listas para mostrar. */
export function leerNotebook(json: string): Celda[] {
  let celdas: any[];
  try {
    celdas = JSON.parse(json).cells;
    if (!Array.isArray(celdas)) throw new Error("sin celdas");
  } catch {
    throw new Error("El archivo no es un notebook válido (.ipynb)");
  }

  return celdas.flatMap((c): Celda[] => {
    const fuente = unir(c.source);
    const etiquetas: string[] = c.metadata?.tags ?? [];
    // Etiquetas estándar de Jupyter: ocultar la celda entera o solo su código.
    if (!fuente.trim() || etiquetas.includes("remove-cell")) return [];
    if (c.cell_type === "markdown") return [{ tipo: "texto", html: markdown.parse(fuente) as string }];
    if (c.cell_type !== "code") return [];
    const salidas = (c.outputs ?? []).map(leerSalida).filter((s: Salida | null): s is Salida => s !== null);
    return [{ tipo: "codigo", numero: c.execution_count ?? null, codigo: etiquetas.includes("remove-input") ? "" : fuente, salidas }];
  });
}
