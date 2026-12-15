import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { ELEMENT_NODE, parse, TEXT_NODE } from "ultrahtml";
import { ATRIBUTOS, clave, NO_TRADUCIR } from "../src/lib/idioma";

function paginas(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const ruta = join(dir, n);
    return statSync(ruta).isDirectory() ? paginas(ruta) : ruta.endsWith(".html") ? [ruta] : [];
  });
}

const decodificar = (t: string) =>
  t
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

/** Todos los textos con letras que un visitante ve (o escucha) en el sitio compilado, sin repetir. */
export function textosVisibles(dist: string): string[] {
  const vistos = new Set<string>();
  const anotar = (t: string) => {
    const k = clave(decodificar(t));
    if (/\p{L}/u.test(k)) vistos.add(k);
  };
  const recorrer = (nodo: any) => {
    if (nodo.type === TEXT_NODE) return anotar(nodo.value);
    if (nodo.type === ELEMENT_NODE) {
      const clases = (nodo.attributes.class ?? "").split(" ");
      if (NO_TRADUCIR.etiquetas.includes(nodo.name) || NO_TRADUCIR.clases.some((c) => clases.includes(c))) return;
      for (const a of ATRIBUTOS) if (nodo.attributes[a]) anotar(nodo.attributes[a]);
      const href = nodo.attributes.href ?? "";
      if (href.startsWith("https://wa.me/")) anotar(decodeURIComponent(href.split("?text=")[1] ?? ""));
    }
    (nodo.children ?? []).forEach(recorrer);
  };
  for (const p of paginas(dist)) {
    const html = readFileSync(p, "utf8");
    anotar((html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "").replace(/ · Comunidad para el Desarrollo$/, ""));
    recorrer(parse(html.slice(html.indexOf("<body"))));
  }
  return [...vistos];
}
