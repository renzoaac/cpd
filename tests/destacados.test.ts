import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Destacados from "../src/components/Destacados.astro";
import Tarjeta from "../src/components/Tarjeta.astro";
import type { Item } from "../src/lib/selectors";

const item = (extra: Partial<Item> = {}): Item => ({
  titulo: "Análisis de precios",
  href: "/servicios/precios/",
  tipo: "servicio",
  fecha: new Date("2026-11-01"),
  destacado: true,
  ...extra,
});

async function render(componente: any, props: Record<string, unknown>) {
  return (await AstroContainer.create()).renderToString(componente, { props });
}

describe("Destacados", () => {
  it("muestra el título con su enlace y, debajo, el gancho", async () => {
    const html = await render(Destacados, { items: [item({ gancho: "Código y datos para replicarlo paso a paso." })] });
    expect(html).toContain('href="/servicios/precios/"');
    expect(html).toContain("Análisis de precios");
    expect(html).toContain("Código y datos para replicarlo paso a paso.");
  });

  it("sin gancho no deja huecos ni muestra datos faltantes", async () => {
    const html = await render(Destacados, { items: [item()] });
    expect(html).toContain("Análisis de precios");
    expect(html).not.toMatch(/\bundefined\b|\bnull\b/);
    expect(html).not.toContain('class="gancho"');
  });

  it("conserva el orden recibido", async () => {
    const html = await render(Destacados, { items: [item({ titulo: "Primero" }), item({ titulo: "Segundo" })] });
    expect(html.indexOf("Primero")).toBeLessThan(html.indexOf("Segundo"));
  });
});

describe("el gancho solo se ve en Destacados", () => {
  it("la tarjeta (Novedades, Explorar, listas) no muestra el gancho", async () => {
    const html = await render(Tarjeta, { item: item({ gancho: "Texto solo para Destacados" }) });
    expect(html).not.toContain("Texto solo para Destacados");
  });
});
