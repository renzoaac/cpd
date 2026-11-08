import { PENDIENTE } from "../config/site";

/** Enlace wa.me con mensaje precargado. Con el número pendiente devuelve un ancla de desarrollo. */
export function whatsappHref(numero: string, mensaje: string): string {
  if (numero === PENDIENTE) return "#whatsapp-pendiente";
  const digitos = numero.replace(/\D/g, "");
  if (digitos.length < 8 || digitos.length > 15) {
    throw new Error(`Número de WhatsApp inválido: "${numero}"`);
  }
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensaje)}`;
}
