import type { MaterialItem } from "./schemas";

export type Tema = { nombre: string; items: MaterialItem[] };
export type Curso = { nombre: string; slug: string; temas: Tema[] };

/** "Econometría I" → "econometria-i". La carpeta de cada curso en src/content/material debe llamarse así. */
export function slugCurso(nombre: string): string {
  return nombre
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function verificarUbicacion(item: MaterialItem): void {
  const partes = item.id.split("/");
  const esperado = slugCurso(item.curso);
  if (partes.length !== 2 || partes[0] !== esperado) {
    throw new Error(
      `El material "${item.titulo}" debe estar en una carpeta llamada "${esperado}" (curso "${item.curso}"): ` +
        `src/content/material/${esperado}/<archivo>.mdx — encontrado: ${item.id}`,
    );
  }
}

const porOrdenYTitulo = (a: MaterialItem, b: MaterialItem) =>
  (a.orden ?? a.parte ?? Number.MAX_SAFE_INTEGER) - (b.orden ?? b.parte ?? Number.MAX_SAFE_INTEGER) || a.titulo.localeCompare(b.titulo, "es");

/** Agrupa Curso → Tema → ítems. Cursos por nombre; temas por su primer ítem; ítems por orden y título. */
export function agruparMaterial(items: MaterialItem[]): Curso[] {
  items.forEach(verificarUbicacion);
  const ordenados = [...items].sort(porOrdenYTitulo);

  const cursos = new Map<string, Curso>();
  for (const item of ordenados) {
    let curso = cursos.get(item.curso);
    if (!curso) {
      curso = { nombre: item.curso, slug: slugCurso(item.curso), temas: [] };
      cursos.set(item.curso, curso);
    }
    let tema = curso.temas.find((t) => t.nombre === item.tema);
    if (!tema) {
      tema = { nombre: item.tema, items: [] };
      curso.temas.push(tema);
    }
    tema.items.push(item);
  }
  return [...cursos.values()].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
}
