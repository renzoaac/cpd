// Bloquea la compilación de producción mientras falten datos reales (src/config/site.ts)
// o la configuración de despliegue (SITE_URL y BASE_PATH).
// Node ejecuta los .ts importados directamente (type stripping, Node ≥ 22.18).
import { SITE } from "../src/config/site.ts";
import { assertProductionReady, findDeployProblems } from "../src/lib/placeholders.ts";

const problemas = [];
try {
  assertProductionReady(SITE);
} catch (error) {
  problemas.push(error.message);
}
problemas.push(...findDeployProblems(process.env).map((p) => `No se puede publicar: ${p}`));

if (problemas.length > 0) {
  console.error(problemas.join("\n"));
  process.exit(1);
}
console.log("Config lista para producción.");
