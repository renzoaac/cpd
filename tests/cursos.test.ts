import { describe, expect, it } from "vitest";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import CursoDetalle from "../src/components/CursoDetalle.astro";
import SelectorCursos from "../src/components/SelectorCursos.astro";
import { CURSOS, INTERESES } from "../src/config/cursos";

const render = async (c: any, props: Record<string, unknown>) => (await AstroContainer.create()).renderToString(c, { props });

describe("catálogo de cursos", () => {
  it("ofrece los siete cursos pedidos, en orden", () => {
    expect(CURSOS.map((c) => c.slug)).toEqual([
      "microeconomia",
      "teoria-de-juegos",
      "economia-de-la-incertidumbre",
      "econometria-aplicada",
      "asesoria-de-tesis",
      "finanzas",
      "econometria-con-ia",
    ]);
  });

  it("cada curso dura entre 15 y 24 horas y sus módulos suman exactamente esa duración", () => {
    for (const c of CURSOS.filter((c) => c.horas !== undefined)) {
      expect(c.horas, c.slug).toBeGreaterThanOrEqual(15);
      expect(c.horas, c.slug).toBeLessThanOrEqual(24);
      expect(c.modulos.reduce((s, m) => s + (m.horas ?? 0), 0), c.slug).toBe(c.horas);
    }
  });

  it("la asesoría de tesis no promete horas fijas: va según el avance", async () => {
    expect(CURSOS.filter((c) => c.horas === undefined).map((c) => c.slug)).toEqual(["asesoria-de-tesis"]);
    const html = await render(CursoDetalle, { curso: CURSOS.find((c) => c.slug === "asesoria-de-tesis") });
    expect(html).toContain("Según tu avance");
    expect(html).not.toMatch(/\d+ (h|horas)\b/);
  });

  it("cada interés del filtro lleva al menos a un curso y ningún curso queda fuera", () => {
    for (const i of INTERESES) expect(CURSOS.some((c) => c.intereses.includes(i.id)), i.id).toBe(true);
    for (const c of CURSOS) expect(c.intereses.length, c.slug).toBeGreaterThan(0);
  });
});

describe("CursoDetalle", () => {
  it("muestra objetivo, todos los temas con su resumen y un WhatsApp que nombra el curso", async () => {
    const c = CURSOS[1];
    const html = await render(CursoDetalle, { curso: c });
    expect(html).toContain(c.objetivo);
    for (const m of c.modulos) {
      expect(html).toContain(m.titulo);
      expect(html).toContain(m.resumen);
    }
    expect(html).toContain("https://wa.me/51946109523?text=");
    expect(html).toContain(encodeURIComponent(c.nombre));
  });
});

describe("SelectorCursos", () => {
  it("cada opción enlaza a la página del curso y solo el primer panel está visible", async () => {
    const html = await render(SelectorCursos, {});
    for (const c of CURSOS) expect(html).toContain(`href="/cursos/${c.slug}/"`);
    const paneles = html.match(/<div[^>]*data-panel-curso[^>]*>/g) ?? [];
    expect(paneles).toHaveLength(CURSOS.length);
    expect(paneles.filter((p) => !/\shidden/.test(p))).toHaveLength(1);
  });
});
