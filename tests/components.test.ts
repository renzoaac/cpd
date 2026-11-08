import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import CodeTabs from "../src/components/CodeTabs.astro";
import LookerEmbed from "../src/components/LookerEmbed.astro";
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
