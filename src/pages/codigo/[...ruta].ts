import type { APIRoute } from "astro";
import { ARCHIVOS_CODIGO, rutasEstaticas } from "../../lib/code";

export function getStaticPaths() {
  return rutasEstaticas(ARCHIVOS_CODIGO);
}

export const GET: APIRoute = ({ props }) =>
  new Response(props.contenido as string, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
