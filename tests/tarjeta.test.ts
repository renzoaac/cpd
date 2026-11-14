import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it } from "vitest";
import Tarjeta from "../src/components/Tarjeta.astro";
import type { Item } from "../src/lib/selectors";

const base: Item = {
  titulo: "Nuevo curso de Stata",
  href: "/material/x/",
  tipo: "aviso",
  fecha: new Date("2026-11-15"),
  destacado: false,
};

async function render(item: Item, grande = false) {
  const contenedor = await AstroContainer.create();
  return contenedor.renderToString(Tarjeta, { props: { item, grande } });
}

describe("Tarjeta", () => {
  it("muestra la etiqueta, el título, el enlace y la fecha en español", async () => {
    const html = await render(base);
    expect(html).toContain("Aviso");
    expect(html).toContain("Nuevo curso de Stata");
    expect(html).toContain('href="/material/x/"');
    expect(html).toContain("noviembre");
  });

  it("muestra el resumen solo si existe y nunca un dato faltante", async () => {
    const sin = await render(base);
    expect(sin).not.toMatch(/\bundefined\b|\bnull\b/);
    const con = await render({ ...base, resumen: "Inscripciones abiertas" });
    expect(con).toContain("Inscripciones abiertas");
  });

  it("marca la tarjeta grande", async () => {
    expect(await render(base, true)).toContain("tarjeta-grande");
    expect(await render(base, false)).not.toContain("tarjeta-grande");
  });

  it("etiqueta cada tipo de entrada", async () => {
    for (const [tipo, etiqueta] of [
      ["servicio", "Servicio"],
      ["clase", "Clase"],
      ["script", "Script"],
      ["dashboard", "Dashboard"],
      ["reflexion", "Reflexión"],
      ["investigacion", "Investigación"],
    ] as const) {
      expect(await render({ ...base, tipo })).toContain(etiqueta);
    }
  });
});
