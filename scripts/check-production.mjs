// Bloquea la compilación de producción mientras falten datos reales (ver src/config/site.ts).
// Node ejecuta los .ts importados directamente (type stripping).
import { SITE } from "../src/config/site.ts";
import { assertProductionReady } from "../src/lib/placeholders.ts";

try {
  assertProductionReady(SITE);
  console.log("Config lista para producción.");
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
