import { describe, expect, it } from "vitest";
import { agruparMaterial, slugCurso } from "../src/lib/material";
import type { MaterialItem } from "../src/lib/schemas";

const mat = (id: string, curso: string, tema: string, titulo: string, orden?: number): MaterialItem => ({
  id,
  curso,
  tema,
  titulo,
  tipo: "clase",
  fecha: new Date("2026-11-01"),
  destacado: false,
  programas: [],
  orden,
});

describe("slugCurso", () => {
  it("quita acentos y pasa a minúsculas con guiones", () => {
    expect(slugCurso("Econometría I")).toBe("econometria-i");
    expect(slugCurso("  Micro  Econometría II! ")).toBe("micro-econometria-ii");
  });
});

describe("agruparMaterial", () => {
  it("devuelve lista vacía sin material", () => {
    expect(agruparMaterial([])).toEqual([]);
  });

  it("agrupa Curso → Tema → ítems y ordena los ítems por orden y luego por título", () => {
    const cursos = agruparMaterial([
      mat("econometria-i/clase-2", "Econometría I", "Regresión", "Clase 2", 2),
      mat("microeconometria/script", "Microeconometría", "Panel", "Script"),
      mat("econometria-i/clase-1", "Econometría I", "Regresión", "Clase 1", 1),
    ]);
    expect(cursos.map((c) => c.nombre)).toEqual(["Econometría I", "Microeconometría"]);
    expect(cursos[0].slug).toBe("econometria-i");
    expect(cursos[0].temas).toHaveLength(1);
    expect(cursos[0].temas[0].items.map((i) => i.titulo)).toEqual(["Clase 1", "Clase 2"]);
  });

  it("ordena los temas según su primer ítem", () => {
    const cursos = agruparMaterial([
      mat("econometria-i/inferencia", "Econometría I", "Inferencia", "Inferencia", 3),
      mat("econometria-i/regresion", "Econometría I", "Regresión", "Regresión", 1),
    ]);
    expect(cursos[0].temas.map((t) => t.nombre)).toEqual(["Regresión", "Inferencia"]);
  });

  it("falla con un mensaje claro si la carpeta no coincide con el curso", () => {
    expect(() => agruparMaterial([mat("otra-carpeta/clase", "Econometría I", "T", "C")])).toThrow(/carpeta.*econometria-i/);
  });

  it("falla si el archivo no está dentro de una carpeta de curso", () => {
    expect(() => agruparMaterial([mat("suelto", "Econometría I", "T", "C")])).toThrow(/carpeta/);
  });
});
