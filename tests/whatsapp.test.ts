import { describe, expect, it } from "vitest";
import { PENDIENTE } from "../src/config/site";
import { whatsappHref } from "../src/lib/whatsapp";

const m = "Hola, vengo de la página de CDP y quiero una asesoría";

describe("whatsappHref", () => {
  it("genera el mismo enlace con +, espacios o solo dígitos", () => {
    const esperado = `https://wa.me/51987654321?text=${encodeURIComponent(m)}`;
    expect(whatsappHref("+51 987 654 321", m)).toBe(esperado);
    expect(whatsappHref("51987654321", m)).toBe(esperado);
  });

  it("codifica acentos, signos de apertura y &", () => {
    const href = whatsappHref("51987654321", "¿Asesoría para tesis? & datos");
    const texto = href.split("?text=")[1];
    expect(texto).toBe(encodeURIComponent("¿Asesoría para tesis? & datos"));
    expect(texto).not.toMatch(/[ &?¿]/);
  });

  it("devuelve un ancla de desarrollo si el número está pendiente", () => {
    expect(whatsappHref(PENDIENTE, m)).toBe("#whatsapp-pendiente");
  });

  it("acepta paréntesis, guiones y el prefijo internacional 00", () => {
    const esperado = `https://wa.me/51946109523?text=${encodeURIComponent(m)}`;
    expect(whatsappHref("(+51) 946-109-523", m)).toBe(esperado);
    expect(whatsappHref("0051946109523", m)).toBe(esperado);
  });

  it("rechaza un número local sin código de país, que generaría un enlace roto", () => {
    expect(() => whatsappHref("946 109 523", m)).toThrow(/código de país/);
    expect(() => whatsappHref("946109523", m)).toThrow(/inválido/);
  });

  it("falla con un mensaje claro si el número es inválido", () => {
    expect(() => whatsappHref("abc", m)).toThrow(/inválido/);
    expect(() => whatsappHref("123", m)).toThrow(/inválido/);
  });
});
