/**
 * Va incrustado en el <head> para aplicar el tema antes de dibujar la página (sin destello blanco).
 * Primera visita: sigue al sistema. Después manda lo que la persona elija con el botón.
 */
export const SCRIPT_TEMA = `
(function () {
  var guardado = null;
  try { guardado = localStorage.getItem("tema"); } catch (e) {}
  var raiz = document.documentElement;
  raiz.dataset.tema = guardado || (matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro");
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-cambiar-tema]")) return;
    raiz.dataset.tema = raiz.dataset.tema === "oscuro" ? "claro" : "oscuro";
    try { localStorage.setItem("tema", raiz.dataset.tema); } catch (err) {}
  });
})();
`;
