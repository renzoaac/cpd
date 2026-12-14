import { describe, expect, it } from "vitest";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import SerieNav from "../src/components/SerieNav.astro";
import { buscarSerie } from "../src/lib/serie";
import type { MaterialItem } from "../src/lib/schemas";

const mat = (id: string, parte?: number, serie: string | null = "Regresión", curso = "Python"): MaterialItem => ({
  id, curso, serie: serie ?? undefined, parte, tema: "T", titulo: `Título ${id}`, tipo: "clase",
  fecha: new Date("2026-12-01"), destacado: false, programas: [],
});

const items = [mat("python/b", 2), mat("python/c", 3), mat("python/a", 1), mat("r/x", 1, "Regresión", "R")];

describe("buscarSerie", () => {
  it("ordena las partes de la serie dentro del mismo curso y ubica la actual", () => {
    const s = buscarSerie(items, "python/b")!;
    expect(s.partes.map((p) => p.id)).toEqual(["python/a", "python/b", "python/c"]);
    expect([s.parte, s.anterior?.id, s.siguiente?.id]).toEqual([2, "python/a", "python/c"]);
  });
  it("la primera parte no tiene anterior y la última no tiene siguiente", () => {
    expect(buscarSerie(items, "python/a")!.anterior).toBeUndefined();
    expect(buscarSerie(items, "python/c")!.siguiente).toBeUndefined();
  });
  it("devuelve null si el material no es parte de una serie", () => {
    expect(buscarSerie([mat("python/suelto", undefined, null)], "python/suelto")).toBeNull();
  });
  it("falla si falta el número de parte o está repetido", () => {
    expect(() => buscarSerie([mat("python/a")], "python/a")).toThrow(/parte/);
    expect(() => buscarSerie([mat("python/a", 1), mat("python/b", 1)], "python/a")).toThrow(/repetida/);
  });
});

describe("SerieNav", () => {
  const render = async (id: string, posicion: "inicio" | "final") =>
    (await AstroContainer.create()).renderToString(SerieNav, { props: { serie: buscarSerie(items, id), curso: "Python", posicion } });

  it("arriba señala el curso, la serie, la parte y lista todas las partes", async () => {
    const html = await render("python/b", "inicio");
    expect(html).toContain("Python");
    expect(html).toContain("Parte 2 de 3");
    expect(html).toContain("Título python/c");
    expect(html).toContain('aria-current="page"');
  });
  it("abajo ofrece regresar y continuar", async () => {
    const html = await render("python/b", "final");
    expect(html).toContain("Regresar a la Parte 1");
    expect(html).toContain("Continuar con la Parte 3");
  });
  it("en la última parte no ofrece continuar", async () => {
    expect(await render("python/c", "final")).not.toContain("Continuar con");
  });
});
