import { statSync } from "node:fs";

/** 2048 → "2 KB", 1536 → "1,5 KB", 1572864 → "1,5 MB". */
export function formatoTamano(bytes: number): string {
  const redondeado = (n: number) => Number(n.toFixed(1)).toString().replace(".", ",");
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${redondeado(bytes / 1024)} KB`;
  return `${redondeado(bytes / (1024 * 1024))} MB`;
}

/** Tamaño de un archivo de public/datos o public/presentaciones; falla con un mensaje claro si falta. */
export function tamanoDeArchivo(
  carpeta: "datos" | "presentaciones",
  ruta: string,
  { stat = statSync as (r: string) => { size: number } } = {},
): number {
  const completa = `public/${carpeta}/${ruta}`;
  try {
    return stat(completa).size;
  } catch {
    throw new Error(`Archivo no encontrado: ${completa}`);
  }
}
