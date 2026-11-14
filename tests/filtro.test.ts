import { describe, expect, it } from "vitest";
import { coincide, derivarRecursos, normalizar, opcionesDisponibles } from "../src/lib/filtro";
import type { Item } from "../src/lib/selectors";

const item = (extra: Partial<Item> = {}): Item => ({
  titulo: "Regresión lineal con datos de panel",
  href: "/x/",
  tipo: "investigacion",
  fecha: new Date("2026-11-01"),
  destacado: false,
  resumen: "Un ejemplo con efectos fijos",
  etiquetas: ["econometría", "salarios"],
  herramientas: ["R"],
  recursos: ["codigo", "datos"],
  ...extra,
});
const sin = { texto: "", tipos: [], herramientas: [], recursos: [] };

describe("normalizar", () => {
  it("quita acentos, mayúsculas y espacios sobrantes", () => {
    expect(normalizar("  Regresión  Lineal ")).toBe("regresion lineal");
  });
});

describe("coincide", () => {
  it("sin filtros acepta todo", () => {
    expect(coincide(item(), sin)).toBe(true);
  });

  it("busca sin distinguir acentos ni mayúsculas, en título, resumen y etiquetas", () => {
    expect(coincide(item(), { ...sin, texto: "REGRESION" })).toBe(true);
    expect(coincide(item(), { ...sin, texto: "efectos fijos" })).toBe(true);
    expect(coincide(item(), { ...sin, texto: "econometria" })).toBe(true);
  });

  it("exige todas las palabras, en cualquier orden", () => {
    expect(coincide(item(), { ...sin, texto: "lineal regresion" })).toBe(true);
    expect(coincide(item(), { ...sin, texto: "regresion logistica" })).toBe(false);
  });

  it("dentro de un grupo, los filtros se suman (O)", () => {
    expect(coincide(item({ tipo: "clase" }), { ...sin, tipos: ["script", "clase"] })).toBe(true);
    expect(coincide(item({ tipo: "dashboard" }), { ...sin, tipos: ["script", "clase"] })).toBe(false);
  });

  it("entre grupos, se combinan (Y)", () => {
    const f = { ...sin, tipos: ["clase"], herramientas: ["R"] };
    expect(coincide(item({ tipo: "clase", herramientas: ["Stata"] }), f)).toBe(false);
    expect(coincide(item({ tipo: "clase", herramientas: ["R"] }), f)).toBe(true);
  });

  it("filtra por recurso y trata las listas ausentes como vacías", () => {
    expect(coincide(item(), { ...sin, recursos: ["datos"] })).toBe(true);
    expect(coincide(item(), { ...sin, recursos: ["presentacion"] })).toBe(false);
    const sinListas = item({ etiquetas: undefined, herramientas: undefined, recursos: undefined });
    expect(coincide(sinListas, { ...sin, herramientas: ["R"] })).toBe(false);
    expect(coincide(sinListas, sin)).toBe(true);
  });
});

describe("opcionesDisponibles", () => {
  it("devuelve solo los valores que existen, sin repetir", () => {
    const o = opcionesDisponibles([
      item({ tipo: "clase", herramientas: ["R"], recursos: ["codigo"] }),
      item({ tipo: "clase", herramientas: ["R", "Stata"], recursos: ["datos"] }),
    ]);
    expect(o.tipos).toEqual(["clase"]);
    expect(o.herramientas).toEqual(["R", "Stata"]);
    expect(o.recursos).toEqual(["codigo", "datos"]);
  });

  it("con lista vacía no ofrece ninguna opción", () => {
    expect(opcionesDisponibles([])).toEqual({ tipos: [], herramientas: [], recursos: [] });
  });
});

describe("derivarRecursos", () => {
  it("deduce herramientas y recursos de lo que lleva la entrada", () => {
    const r = derivarRecursos({
      programas: [{ programa: "R", archivo: "a.R" }, { programa: "Stata", archivo: "a.do" }],
      looker: { url: "https://lookerstudio.google.com/embed/reporting/x" },
      presentacion: { formato: "slides", url: "https://docs.google.com/presentation/d/e/X/pub" },
      datos: [{ archivo: "t/a.csv", titulo: "Datos" }],
    });
    expect(r.herramientas).toEqual(["R", "Stata", "Looker Studio"]);
    expect(r.recursos).toEqual(["codigo", "presentacion", "dashboard", "datos"]);
  });

  it("una entrada sin recursos devuelve listas vacías", () => {
    expect(derivarRecursos({ programas: [] })).toEqual({ herramientas: [], recursos: [] });
  });
});
