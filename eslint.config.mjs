import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  globalIgnores([
    ".agents/**",
    ".ezy/**",
    ".claude/**",
    ".cursor/**",
    ".next/**",
    "node_modules/**",
    "public/**",
  ]),
  {
    extends: [...nextCoreWebVitals],
  },
]);
