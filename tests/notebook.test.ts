import { describe, expect, it } from "vitest";
import { leerNotebook } from "../src/lib/notebook";

const nb = (...cells: unknown[]) => JSON.stringify({ cells });
const md = (source: string | string[]) => ({ cell_type: "markdown", source });
const code = (source: string, outputs: unknown[] = [], execution_count = 1) => ({
  cell_type: "code",
  source,
  outputs,
  execution_count,
});

describe("leerNotebook", () => {
  it("convierte el texto Markdown en HTML, con tablas y fórmulas", () => {
    const [titulo, formula] = leerNotebook(nb(md(["## Título\n", "|a|\n|-|\n|1|"]), md("$$y_i=\\beta x_i$$")));
    expect(titulo).toMatchObject({ tipo: "texto" });
    expect((titulo as { html: string }).html).toContain("<h2");
    expect((titulo as { html: string }).html).toContain("<table>");
    expect((formula as { html: string }).html).toContain("katex");
  });

  it("conserva el código, su número de ejecución y la salida de consola", () => {
    const [c] = leerNotebook(nb(code("print(1)", [{ output_type: "stream", name: "stdout", text: ["1\n"] }], 7)));
    expect(c).toEqual({ tipo: "codigo", numero: 7, codigo: "print(1)", salidas: [{ tipo: "texto", contenido: "1\n" }] });
  });

  it("prefiere la tabla HTML al texto plano y quita estilos y scripts", () => {
    const [c] = leerNotebook(
      nb(
        code("df", [
          {
            output_type: "execute_result",
            data: { "text/html": "<style>p{}</style><script>x()</script><table></table>", "text/plain": "plano" },
          },
        ]),
      ),
    );
    expect((c as { salidas: unknown[] }).salidas).toEqual([{ tipo: "html", contenido: "<table></table>" }]);
  });

  it("muestra los gráficos como imagen", () => {
    const [c] = leerNotebook(
      nb(code("plot()", [{ output_type: "display_data", data: { "image/png": "QUJD\n", "text/plain": "<Figure>" } }])),
    );
    expect((c as { salidas: unknown[] }).salidas).toEqual([{ tipo: "imagen", contenido: "data:image/png;base64,QUJD" }]);
  });

  it("muestra los errores sin códigos de color", () => {
    const [c] = leerNotebook(nb(code("x", [{ output_type: "error", traceback: ["\u001b[31mNameError\u001b[0m: x"] }])));
    expect((c as { salidas: unknown[] }).salidas).toEqual([{ tipo: "error", contenido: "NameError: x" }]);
  });

  it("omite las celdas vacías", () => {
    expect(leerNotebook(nb(code("  "), md("")))).toEqual([]);
  });

  it("falla con un mensaje claro si el archivo no es un notebook", () => {
    expect(() => leerNotebook("{}")).toThrow(/notebook/);
    expect(() => leerNotebook("no es json")).toThrow(/notebook/);
  });
});

describe("etiquetas de celda", () => {
  const celda = (tags: string[]) => ({
    cell_type: "code", execution_count: 1, source: "secreto()", metadata: { tags },
    outputs: [{ output_type: "stream", text: "visible" }],
  });
  it("remove-input deja solo el resultado", () => {
    const [c] = leerNotebook(JSON.stringify({ cells: [celda(["remove-input"])] }));
    expect(c).toMatchObject({ tipo: "codigo", codigo: "", salidas: [{ tipo: "texto", contenido: "visible" }] });
  });
  it("remove-cell omite la celda completa", () => {
    expect(leerNotebook(JSON.stringify({ cells: [celda(["remove-cell"])] }))).toEqual([]);
  });
});
