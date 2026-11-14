import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import CodeTabs from "../src/components/CodeTabs.astro";
import LookerEmbed from "../src/components/LookerEmbed.astro";
import Datos from "../src/components/Datos.astro";
import Explorador from "../src/components/Explorador.astro";
import Presentacion from "../src/components/Presentacion.astro";
import type { Item } from "../src/lib/selectors";
import { crearCargadorCodigo } from "../src/lib/code";

const cargar = crearCargadorCodigo({
  "/src/code/t/a.R": "x <- 1",
  "/src/code/t/a.do": "reg y x",
});

async function render(componente: any, props: Record<string, unknown>) {
  const contenedor = await AstroContainer.create();
  return contenedor.renderToString(componente, { props });
}

const contar = (html: string, patron: RegExp) => (html.match(patron) ?? []).length;

/** Texto visible: sin etiquetas y con las entidades más comunes decodificadas. */
const soloTexto = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&#x3C;|&lt;/g, "<")
    .replace(/&#x3E;|&gt;/g, ">")
    .replace(/&amp;/g, "&");

describe("CodeTabs", () => {
  it("con dos programas muestra dos pestañas y dos paneles", async () => {
    const html = await render(CodeTabs, {
      archivos: [
        { programa: "R", archivo: "t/a.R" },
        { programa: "Stata", archivo: "t/a.do" },
      ],
      cargar,
    });
    expect(contar(html, /role="tab"/g)).toBe(2);
    expect(contar(html, /role="tabpanel"/g)).toBe(2);
    expect(soloTexto(html)).toContain("x <- 1");
    expect(soloTexto(html)).toContain("reg y x");
  });

  it("con un solo programa no muestra barra de pestañas", async () => {
    const html = await render(CodeTabs, { archivos: [{ programa: "R", archivo: "t/a.R" }], cargar });
    expect(contar(html, /role="tab"/g)).toBe(0);
    expect(contar(html, /role="tabpanel"/g)).toBe(1);
  });

  it("incluye un enlace de descarga por archivo", async () => {
    const html = await render(CodeTabs, { archivos: [{ programa: "R", archivo: "t/a.R" }], cargar });
    expect(html).toMatch(/href="[^"]*\/codigo\/t\/a\.R"/);
  });

  it("falla con un mensaje claro si falta el archivo de código", async () => {
    await expect(
      render(CodeTabs, { archivos: [{ programa: "R", archivo: "falta.R" }], cargar }),
    ).rejects.toThrow(/no encontrado: falta\.R/);
  });
});

describe("LookerEmbed", () => {
  const url = "https://lookerstudio.google.com/embed/reporting/abc";

  it("incrusta el iframe de carga diferida y un enlace de respaldo", async () => {
    const html = await render(LookerEmbed, { url, titulo: "Panel de precios" });
    expect(html).toMatch(/<iframe[^>]*loading="lazy"/);
    expect(html).toContain(`href="${url}"`);
    expect(html).toContain("Abrir el dashboard en una pestaña nueva");
  });

  it("muestra la captura si existe", async () => {
    const html = await render(LookerEmbed, { url, titulo: "Panel", captura: "/capturas/panel.png" });
    expect(html).toContain("/capturas/panel.png");
  });
});

describe("Presentacion", () => {
  const tamano = () => 2048;

  it("incrusta Google Slides con el enlace de incrustación y uno de respaldo", async () => {
    const html = await render(Presentacion, {
      presentacion: { formato: "slides", url: "https://docs.google.com/presentation/d/e/ABC/pub?start=false" },
      titulo: "Charla",
    });
    expect(html).toMatch(/<iframe[^>]*src="https:\/\/docs\.google\.com\/presentation\/d\/e\/ABC\/embed\?start=false"/);
    expect(html).toContain("Abrir la presentación en una pestaña nueva");
  });

  it("incrusta un PDF y ofrece descargarlo con su tamaño", async () => {
    const html = await render(Presentacion, { presentacion: { formato: "pdf", archivo: "charla.pdf" }, titulo: "Charla", tamano });
    expect(html).toMatch(/<iframe[^>]*src="[^"]*\/presentaciones\/charla\.pdf"/);
    expect(html).toMatch(/href="[^"]*\/presentaciones\/charla\.pdf"[^>]*download/);
    expect(html).toContain("2 KB");
  });

  it("un PowerPoint solo se ofrece para descargar, sin iframe", async () => {
    const html = await render(Presentacion, { presentacion: { formato: "pptx", archivo: "charla.pptx" }, titulo: "Charla", tamano });
    expect(html).not.toContain("<iframe");
    expect(html).toMatch(/href="[^"]*\/presentaciones\/charla\.pptx"/);
  });

  it("falla con un mensaje claro si falta el archivo", async () => {
    await expect(
      render(Presentacion, { presentacion: { formato: "pdf", archivo: "no-existe.pdf" }, titulo: "Charla" }),
    ).rejects.toThrow(/Archivo no encontrado: public\/presentaciones\/no-existe\.pdf/);
  });
});

describe("Datos", () => {
  const tamano = () => 1536;

  it("lista cada archivo con título, tipo, tamaño, fuente y enlace de descarga", async () => {
    const html = await render(Datos, {
      datos: [
        { archivo: "t/base.csv", titulo: "Base de salarios", fuente: "INEI" },
        { archivo: "t/tabla.xlsx", titulo: "Tabla resumen" },
      ],
      tamano,
    });
    expect(html).toContain("Base de salarios");
    expect(html).toContain("CSV");
    expect(html).toContain("Excel");
    expect(html).toContain("1,5 KB");
    expect(html).toContain("INEI");
    expect(html).toMatch(/href="[^"]*\/datos\/t\/base\.csv"[^>]*download/);
    expect(html).not.toMatch(/\bundefined\b/);
  });

  it("falla con un mensaje claro si falta el archivo", async () => {
    await expect(render(Datos, { datos: [{ archivo: "falta.csv", titulo: "X" }] })).rejects.toThrow(
      /Archivo no encontrado: public\/datos\/falta\.csv/,
    );
  });
});

describe("Explorador", () => {
  const entrada = (extra: Partial<Item>): Item => ({
    titulo: "Regresión con panel",
    href: "/investigacion/x/",
    tipo: "investigacion",
    fecha: new Date("2026-11-01"),
    destacado: false,
    etiquetas: [],
    herramientas: ["R"],
    recursos: ["codigo"],
    ...extra,
  });

  it("sin contenido dice 'Próximamente' y no muestra filtros", async () => {
    const html = await render(Explorador, { items: [] });
    expect(html).toContain("Próximamente");
    expect(html).not.toContain("data-buscar");
  });

  it("genera una tarjeta por entrada y solo los filtros que existen", async () => {
    const html = await render(Explorador, {
      items: [entrada({}), entrada({ titulo: "Clase de Stata", tipo: "clase", herramientas: ["Stata"], recursos: ["datos"] })],
    });
    expect(contar(html, /class="celda"/g)).toBe(2);
    expect(html).toContain("Regresión con panel");
    expect(html).toContain("Clase de Stata");
    expect(html).toContain('data-valor="R"');
    expect(html).toContain('data-valor="Stata"');
    expect(html).not.toContain('data-valor="Python"');
    expect(html).toContain('data-valor="datos"');
    expect(html).not.toContain('data-valor="presentacion"');
    expect(html).toContain('data-buscar');
  });

  it("incluye el índice con los datos que el script necesita para filtrar", async () => {
    const html = await render(Explorador, { items: [entrada({ etiquetas: ["salarios"] })] });
    const json = html.match(/<script[^>]*data-indice[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? "";
    const indice = JSON.parse(json.replace(/&quot;/g, '"'));
    expect(indice).toHaveLength(1);
    expect(indice[0]).toMatchObject({ tipo: "investigacion", herramientas: ["R"], etiquetas: ["salarios"] });
  });
});
