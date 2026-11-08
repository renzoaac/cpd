import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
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

function enlacesDelMenu(html: string): string[] {
  const nav = html.match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? "";
  return [...nav.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
}

beforeAll(() => {
  execSync("npm run build", { cwd: RAIZ, stdio: "pipe" });
});

describe("Inicio (sin contenido publicado)", () => {
  const html = () => leerPagina("index.html");

  it("muestra Novedades y Destacados con 'Próximamente'", () => {
    expect(html()).toContain("Novedades");
    expect(html()).toContain("Destacados");
    expect(html()).toContain("Próximamente");
  });

  it("nunca muestra la cadena 'undefined' ni 'null'", () => {
    expect(html()).not.toMatch(/undefined|null/);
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

  it("indica 'Próximamente' mientras no haya temas y no muestra 'undefined'", () => {
    expect(html()).toContain("Próximamente");
    expect(html()).not.toMatch(/undefined|null/);
  });
});

describe("Material (sin contenido publicado)", () => {
  it("indica 'Próximamente' y no muestra 'undefined'", () => {
    const html = leerPagina("material/index.html");
    expect(html).toContain("Material");
    expect(html).toContain("Próximamente");
    expect(html).not.toMatch(/undefined|null/);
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
    expect(html).toContain(`<link rel="canonical" href="${SITE.siteUrl}/contacto/"`);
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

  it("el menú tiene exactamente 4 enlaces en el orden del spec", () => {
    expect(enlacesDelMenu(leerPagina("404.html"))).toEqual(["Inicio", "Servicios", "Material", "Contacto"]);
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
