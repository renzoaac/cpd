import { describe, expect, it } from "vitest";
import { aniosExperiencia } from "../src/lib/experience";

const hoy = new Date("2026-11-07T12:00:00");

describe("aniosExperiencia", () => {
  it("calcula los años desde el año de inicio", () => {
    expect(aniosExperiencia(2010, hoy)).toBe(16);
  });

  it("nunca devuelve un número negativo", () => {
    expect(aniosExperiencia(2030, hoy)).toBe(0);
  });

  it("devuelve null si el año de inicio aún no está definido", () => {
    expect(aniosExperiencia(null, hoy)).toBeNull();
  });
});
