import { describe, expect, it } from "vitest";
import { destacados, novedades, type Item } from "../src/lib/selectors";

const item = (titulo: string, dia: number, destacado = false): Item => ({
  titulo,
  href: `/x/${titulo}`,
  tipo: "clase",
  fecha: new Date(2026, 0, dia),
  destacado,
});

describe("novedades", () => {
  it("devuelve lista vacía sin entradas", () => {
    expect(novedades([], 5)).toEqual([]);
  });

  it("devuelve las 5 más recientes, de la más nueva a la más antigua", () => {
    const items = Array.from({ length: 8 }, (_, i) => item(`t${i}`, i + 1));
    expect(novedades(items, 5).map((i) => i.titulo)).toEqual(["t7", "t6", "t5", "t4", "t3"]);
  });

  it("devuelve menos si hay menos de 5, sin rellenar", () => {
    const items = [item("a", 1), item("b", 2), item("c", 3)];
    expect(novedades(items)).toHaveLength(3);
  });

  it("ordena por título cuando la fecha coincide", () => {
    const items = [item("zeta", 5), item("alfa", 5), item("media", 5)];
    expect(novedades(items).map((i) => i.titulo)).toEqual(["alfa", "media", "zeta"]);
  });

  it("no modifica el arreglo recibido", () => {
    const items = [item("a", 1), item("b", 2)];
    novedades(items);
    expect(items.map((i) => i.titulo)).toEqual(["a", "b"]);
  });
});

describe("destacados", () => {
  it("ignora las entradas no marcadas", () => {
    const items = [item("a", 1, true), item("b", 2, false), item("c", 3, true)];
    expect(destacados(items).map((i) => i.titulo)).toEqual(["c", "a"]);
  });

  it("respeta el máximo de 5", () => {
    const items = Array.from({ length: 7 }, (_, i) => item(`t${i}`, i + 1, true));
    expect(destacados(items)).toHaveLength(5);
  });

  it("devuelve lista vacía si ninguna está marcada", () => {
    expect(destacados([item("a", 1), item("b", 2)])).toEqual([]);
  });
});
