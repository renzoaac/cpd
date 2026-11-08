/** Años de experiencia desde el año de inicio; null si aún no se conoce. */
export function aniosExperiencia(anioInicio: number | null, ahora: Date): number | null {
  if (anioInicio === null) return null;
  return Math.max(0, ahora.getFullYear() - anioInicio);
}
