import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { traducir } from "../src/lib/idioma";
import { textosVisibles } from "./textos";
import { CURSOS } from "../src/config/cursos";
import { PENDIENTE, SITE } from "../src/config/site";

const RAIZ = process.cwd();
const DIST = join(RAIZ, "dist");

/** Lee una página compilada, p. ej. leerPagina("404.html") o leerPagina("contacto/index.html"). */
export function leerPagina(ruta: string): string {
  return readFileSync(join(DIST, ruta), "utf8");
}

function archivos(dir: string, ext: string): string[] {
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = join(dir, nombre);
    return statSync(ruta).isDirectory() ? archivos(ruta, ext) : ruta.endsWith(ext) ? [ruta] : [];
  });
}

/** ¿Hay al menos un archivo de contenido publicado en esta colección? (ignora archivos ocultos) */
function hayContenido(coleccion: "servicios" | "material" | "investigacion"): boolean {
  const dir = join(RAIZ, "src", "content", coleccion);
  return archivos(dir, ".mdx").concat(archivos(dir, ".md")).length > 0;
}

/** Cadenas que delatan un dato faltante renderizado por error. */
const FALTANTES = /\bundefined\b|>\s*null\s*</;

function enlacesDelMenu(html: string): string[] {
  const nav = html.match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? "";
  return [...nav.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
}

beforeAll(() => {
  execSync("npm run build", { cwd: RAIZ, stdio: "pipe" });
});

describe("Inicio", () => {
  const html = () => leerPagina("index.html");

  it("muestra Novedades y Destacados, con 'Próximamente' solo si no hay contenido", () => {
    expect(html()).toContain("Novedades");
    expect(html()).toContain("Destacados");
    if (!hayContenido("servicios") && !hayContenido("material") && !hayContenido("investigacion")) {
      expect(html()).toContain("Próximamente");
    }
  });

  it("nunca muestra un dato faltante ('undefined' o 'null')", () => {
    expect(html()).not.toMatch(FALTANTES);
  });

  it("tiene un botón de WhatsApp en el cuerpo, además del flotante", () => {
    expect(html()).toMatch(/class="btn btn-wa"/);
    expect(html()).toContain('id="whatsapp-flotante"');
  });

  it("la línea de confianza no inventa años de experiencia", () => {
    expect(html()).toContain("Docente universitario");
    if (SITE.anioInicio === null) {
      expect(html()).not.toContain("años de experiencia");
    } else {
      const anios = new Date().getFullYear() - SITE.anioInicio;
      expect(html()).toContain(`${anios} años de experiencia`);
    }
  });

  it("separa con espacios la línea de confianza y el enlace a YouTube", () => {
    expect(html()).toMatch(/(universitario|experiencia)\s·\s<a[^>]*youtube/);
  });

  it("usa el título del héroe, o uno neutro mientras esté pendiente, sin mostrar 'PENDIENTE'", () => {
    const esperado = SITE.heroTitulo === PENDIENTE ? SITE.nombre : SITE.heroTitulo;
    expect(html()).toMatch(new RegExp(`<h1[^>]*>\\s*${esperado}`));
    expect(html()).not.toContain("PENDIENTE");
  });
});

describe("versión en inglés", () => {
  it("todo texto publicado tiene su traducción en public/en.json", () => {
    const dic = JSON.parse(leerPagina("en.json"));
    expect(textosVisibles(DIST).filter((t) => traducir(t, dic) === null)).toEqual([]);
  });
});

describe("Cursos", () => {
  it("el Inicio muestra los cursos antes que las publicaciones", () => {
    const html = leerPagina("index.html");
    const cursos = html.indexOf('id="cursos"');
    expect(cursos).toBeGreaterThan(-1);
    expect(html.indexOf("<h2>Explorar")).toBeGreaterThan(cursos);
    expect(html.indexOf("<h2>Novedades")).toBeGreaterThan(cursos);
  });

  it("cada curso tiene su propia página, sin datos faltantes", () => {
    for (const c of CURSOS) {
      const html = leerPagina(`cursos/${c.slug}/index.html`);
      expect(html).toContain(c.nombre);
      expect(html).not.toMatch(FALTANTES);
    }
  });
});

describe("Servicios (sin contenido publicado)", () => {
  const html = () => leerPagina("servicios/index.html");

  it("lista los tres servicios en orden de importancia", () => {
    const h = html();
    const a = h.indexOf("Asesoría en modelado y estimación econométrica");
    const b = h.indexOf("Procesamiento y análisis de datos");
    const c = h.indexOf("Cursos de software econométrico");
    expect(a).toBeGreaterThan(-1);
    expect(b).toBeGreaterThan(a);
    expect(c).toBeGreaterThan(b);
  });

  it("incluye la presentación del docente con foto y biografía", () => {
    expect(html()).toContain("Renzo Alvarez");
    expect(html()).toContain("Microeconometría Aplicada");
    expect(html()).toMatch(/<img[^>]*foto-renzo\.png/);
  });

  it("indica 'Próximamente' solo si no hay temas, y nunca muestra un dato faltante", () => {
    if (!hayContenido("servicios")) expect(html()).toContain("Próximamente");
    expect(html()).not.toMatch(FALTANTES);
  });
});

describe("Investigación y panel Explorar", () => {
  it("la página de Investigación existe, dice 'Próximamente' solo sin contenido y no muestra datos faltantes", () => {
    const html = leerPagina("investigacion/index.html");
    expect(html).toContain("Investigación");
    if (!hayContenido("investigacion")) expect(html).toContain("Próximamente");
    expect(html).not.toMatch(FALTANTES);
  });

  it("el Inicio incluye el panel Explorar", () => {
    expect(leerPagina("index.html")).toContain("Explorar");
  });
});

describe("Material", () => {
  it("indica 'Próximamente' solo si no hay material, y nunca muestra un dato faltante", () => {
    const html = leerPagina("material/index.html");
    expect(html).toContain("Material");
    if (!hayContenido("material")) expect(html).toContain("Próximamente");
    expect(html).not.toMatch(FALTANTES);
  });
});

describe("Contacto y metadatos", () => {
  const contacto = () => leerPagina("contacto/index.html");

  it("enlaza a YouTube, LinkedIn y WhatsApp", () => {
    expect(contacto()).toContain("https://www.youtube.com/@cpdperu");
    expect(contacto()).toContain("https://www.linkedin.com/in/renzoaac/");
    expect(contacto()).toMatch(/class="btn btn-wa"[^>]*>|href="https:\/\/wa\.me\/51946109523/);
    expect(contacto()).toContain("+51946109523");
  });

  it("declara el idioma, el canonical y las etiquetas Open Graph", () => {
    const html = contacto();
    expect(html).toMatch(/<html[^>]*lang="es"/);
    // La URL canónica incluye la ruta base (p. ej. https://usuario.github.io/repo/contacto/).
    const raiz = new URL(SITE.basePath.replace(/\/?$/, "/"), SITE.siteUrl.replace(/\/?$/, "/"));
    expect(html).toContain(`<link rel="canonical" href="${new URL("contacto/", raiz).href}"`);
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:description"');
  });

  it("genera el mapa del sitio", () => {
    expect(existsSync(join(DIST, "sitemap-index.xml"))).toBe(true);
  });
});

describe("estructura común de todas las páginas", () => {
  it("la página 404 existe", () => {
    expect(existsSync(join(DIST, "404.html"))).toBe(true);
  });

  it("el menú tiene exactamente 5 enlaces en el orden del diseño", () => {
    expect(enlacesDelMenu(leerPagina("404.html"))).toEqual(["Inicio", "Servicios", "Investigación", "Material", "Contacto"]);
  });

  it("incluye el botón flotante de WhatsApp con un enlace válido", () => {
    const html = leerPagina("404.html");
    const etiqueta = html.match(/<a\b[^>]*id="whatsapp-flotante"[^>]*>/)?.[0] ?? "";
    expect(etiqueta).not.toBe("");
    const href = etiqueta.match(/href="([^"]*)"/)?.[1] ?? "";
    expect(href.startsWith("https://wa.me/51946109523?text=")).toBe(true);
  });

  it("no usa animaciones ni transiciones", () => {
    const textos = [...archivos(DIST, ".css"), ...archivos(DIST, ".html")].map((f) => readFileSync(f, "utf8"));
    for (const texto of textos) {
      expect(texto).not.toMatch(/@keyframes/);
      expect(texto).not.toMatch(/transition\s*:/);
    }
  });
});

describe("fichas de investigación con bloque de acceso", () => {
  it("si una ficha tiene el bloque de solicitud, aparece antes del resumen y enlaza a WhatsApp", () => {
    const dir = join(DIST, "investigacion");
    const paginas = existsSync(dir) ? archivos(dir, "index.html").filter((p) => !p.endsWith(join("investigacion", "index.html"))) : [];
    for (const pagina of paginas) {
      const html = readFileSync(pagina, "utf8");
      if (!html.includes('class="solicitud"')) continue;
      expect(html.indexOf('class="solicitud"'), pagina).toBeLessThan(html.indexOf('class="lead'));
      expect(html, pagina).toMatch(/class="solicitud"[\s\S]*href="https:\/\/wa\.me\/\d+\?text=/);
    }
  });
});
