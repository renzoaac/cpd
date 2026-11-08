import { PENDIENTE } from "../config/site";

/**
 * Enlace wa.me con mensaje precargado. Con el número pendiente devuelve un ancla de desarrollo.
 * El número debe incluir el código de país (+51…, 0051… o 51…): uno local de 9 dígitos daría un enlace roto.
 */
export function whatsappHref(numero: string, mensaje: string): string {
  if (numero === PENDIENTE) return "#whatsapp-pendiente";
  const texto = numero.trim();
  let digitos = texto.replace(/\D/g, "");
  const conPrefijo = /^\(?\+/.test(texto) || digitos.startsWith("00");
  if (digitos.startsWith("00")) digitos = digitos.slice(2);

  if (digitos.length < 8 || digitos.length > 15) {
    throw new Error(`Número de WhatsApp inválido: "${numero}"`);
  }
  if (!conPrefijo && digitos.length <= 9) {
    throw new Error(`Número de WhatsApp inválido: "${numero}" — incluye el código de país, p. ej. +51946109523`);
  }
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`;
}
