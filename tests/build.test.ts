import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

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
    expect(html()).not.toContain("años de experiencia");
  });

  it("usa un título neutro mientras el héroe esté pendiente", () => {
    expect(html()).toMatch(/<h1[^>]*>\s*Comunidad para el Desarrollo/);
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
