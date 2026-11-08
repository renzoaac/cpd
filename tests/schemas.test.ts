import { describe, expect, it } from "vitest";
import { materialSchema, servicioSchema } from "../src/lib/schemas";

const servicioBase = { titulo: "Tema", resumen: "Resumen", fecha: "2026-11-01" };
const materialBase = { titulo: "Clase 1", curso: "Econometría I", tema: "Regresión", tipo: "clase", fecha: "2026-11-01" };

describe("servicioSchema", () => {
  it("acepta un servicio válido y rellena los valores por defecto", () => {
    const r = servicioSchema.parse(servicioBase);
    expect(r.destacado).toBe(false);
    expect(r.programas).toEqual([]);
    expect(r.fecha).toBeInstanceOf(Date);
  });

  it("rechaza un servicio sin título", () => {
    expect(servicioSchema.safeParse({ resumen: "x", fecha: "2026-11-01" }).success).toBe(false);
  });

  it("rechaza un programa fuera de la lista", () => {
    const r = servicioSchema.safeParse({ ...servicioBase, programas: [{ programa: "Excel", archivo: "a.R" }] });
    expect(r.success).toBe(false);
  });

  it("acepta los cinco programas permitidos", () => {
    for (const programa of ["R", "Stata", "Python", "Looker Studio", "Otro"]) {
      const r = servicioSchema.safeParse({ ...servicioBase, programas: [{ programa, archivo: "a/b.txt" }] });
      expect(r.success, programa).toBe(true);
    }
  });

  it("rechaza un looker.url que no es una URL", () => {
    const r = servicioSchema.safeParse({ ...servicioBase, looker: { url: "no-es-url" } });
    expect(r.success).toBe(false);
  });

  it("acepta un looker con URL y captura opcional", () => {
    const r = servicioSchema.safeParse({ ...servicioBase, looker: { url: "https://lookerstudio.google.com/embed/reporting/abc" } });
    expect(r.success).toBe(true);
  });
});

describe("materialSchema", () => {
  it("acepta clase, script, dashboard y aviso de curso", () => {
    for (const tipo of ["clase", "script", "dashboard", "aviso"]) {
      expect(materialSchema.safeParse({ ...materialBase, tipo }).success, tipo).toBe(true);
    }
  });

  it("rechaza un tipo desconocido", () => {
    expect(materialSchema.safeParse({ ...materialBase, tipo: "video" }).success).toBe(false);
  });

  it("exige curso y tema", () => {
    const { curso, ...sinCurso } = materialBase;
    expect(materialSchema.safeParse(sinCurso).success).toBe(false);
  });
});
