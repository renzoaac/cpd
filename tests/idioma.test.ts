import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { traducir } from "../src/lib/idioma";

const dic = { Inicio: "Home", "Elige un curso": "Pick a course" };

describe("traducir", () => {
  it("busca el texto exacto sin importar los espacios y conserva los de los extremos", () => {
    expect(traducir("Inicio", dic)).toBe("Home");
    expect(traducir("\n   Elige un\n curso ", dic)).toBe(" Pick a course ");
  });

  it("traduce fechas, duraciones y contadores", () => {
    expect(traducir("13 de diciembre de 2026", dic)).toBe("December 13, 2026");
    expect(traducir("20 horas · 7 temas", dic)).toBe("20 hours · 7 topics");
    expect(traducir("Según tu avance · 6 temas", dic)).toBe("Based on your progress · 6 topics");
    expect(traducir("1 resultado", dic)).toBe("1 result");
    expect(traducir("5 resultados", dic)).toBe("5 results");
  });

  it("devuelve null si no hay traducción, para dejar el texto original", () => {
    expect(traducir("Texto nuevo", dic)).toBeNull();
    expect(traducir("constructor", dic)).toBeNull();
  });
});

describe("diccionario publicado", () => {
  it("no tiene traducciones vacías", () => {
    const en = JSON.parse(readFileSync("public/en.json", "utf8"));
    for (const [es, texto] of Object.entries(en)) expect(texto, es).toBeTruthy();
  });
});
