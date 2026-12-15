/**
 * Versión en inglés: el sitio se escribe en español y public/en.json guarda la traducción de cada texto.
 * Una prueba falla si se publica un texto nuevo sin su traducción.
 */
export type Diccionario = Record<string, string>;

/** Código y referencias bibliográficas se dejan tal cual. */
export const NO_TRADUCIR = { etiquetas: ["script", "style", "pre", "code"], clases: ["refs", "boton-idioma"] };
export const ATRIBUTOS = ["placeholder", "aria-label", "alt", "title"];

export const clave = (texto: string) => texto.replace(/\s+/g, " ").trim();

const MESES: Record<string, string> = {
  enero: "January", febrero: "February", marzo: "March", abril: "April", mayo: "May", junio: "June",
  julio: "July", agosto: "August", septiembre: "September", setiembre: "September", octubre: "October",
  noviembre: "November", diciembre: "December",
};

/** Textos que cambian solos: fechas, duraciones y contadores. */
const REGLAS: [RegExp, (m: RegExpMatchArray) => string | null][] = [
  [/^(\d+) de (\p{L}+) de (\d{4})$/u, (m) => (MESES[m[2]] ? `${MESES[m[2]]} ${m[1]}, ${m[3]}` : null)],
  [/^(\d+) horas · (\d+) temas$/, (m) => `${m[1]} hours · ${m[2]} topics`],
  [/^Según tu avance · (\d+) temas$/, (m) => `Based on your progress · ${m[1]} topics`],
  [/^(\d+) resultados?$/, (m) => `${m[1]} ${m[1] === "1" ? "result" : "results"}`],
  [/^(\d+) h$/, (m) => `${m[1]} h`],
  [/^Docente universitario · (\d+) años de experiencia ·$/, (m) => `University lecturer · ${m[1]} years of experience ·`],
  [/^© (\d{4}) Comunidad para el Desarrollo$/, (m) => `© ${m[1]} Comunidad para el Desarrollo`],
];

/** Traducción del texto, o null si no hay (el llamador deja el original). */
export function traducir(texto: string, dic: Diccionario): string | null {
  const k = clave(texto);
  let en: string | null = Object.hasOwn(dic, k) ? dic[k] : null;
  for (const [patron, hacer] of en === null ? REGLAS : []) {
    const m = k.match(patron);
    if (m) en = hacer(m);
  }
  if (en === null) return null;
  return (/^\s/.test(texto) ? " " : "") + en + (/\s$/.test(texto) ? " " : "");
}

/** Va en el <head>: si la persona ya eligió inglés, oculta la página hasta traducirla (máximo 2,5 s). */
export const SCRIPT_IDIOMA = `
(function () {
  var raiz = document.documentElement;
  try { if (localStorage.getItem("idioma") !== "en") return; } catch (e) { return; }
  raiz.dataset.idioma = "en";
  raiz.dataset.traduciendo = "";
  setTimeout(function () { delete raiz.dataset.traduciendo; }, 2500);
})();
`;

/** Traduce un elemento y todo lo que contiene. Se usa en el navegador. */
export function traducirNodo(raiz: Node, dic: Diccionario): void {
  const omitir = [...NO_TRADUCIR.etiquetas, ...NO_TRADUCIR.clases.map((c) => `.${c}`)].join(",");
  const padre = raiz instanceof Element ? raiz : raiz.parentElement;
  if (!padre || padre.closest(omitir)) return;

  if (raiz instanceof Element) {
    for (const e of [raiz, ...raiz.querySelectorAll("*")]) {
      if (e.closest(omitir)) continue;
      for (const a of ATRIBUTOS) {
        const en = e.hasAttribute(a) ? traducir(e.getAttribute(a)!, dic) : null;
        if (en !== null) e.setAttribute(a, en);
      }
      if (e instanceof HTMLAnchorElement && e.hostname === "wa.me") {
        const [base, mensaje = ""] = e.href.split("?text=");
        const en = traducir(decodeURIComponent(mensaje), dic);
        if (en !== null) e.href = `${base}?text=${encodeURIComponent(en)}`;
      }
    }
  }

  const textos: Node[] = raiz.nodeType === Node.TEXT_NODE ? [raiz] : [];
  const paseo = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
  while (paseo.nextNode()) textos.push(paseo.currentNode);
  for (const t of textos) {
    if (t.parentElement?.closest(omitir)) continue;
    const en = traducir(t.nodeValue ?? "", dic);
    if (en !== null && en !== t.nodeValue) t.nodeValue = en;
  }
}
