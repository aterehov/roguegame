import es from "eslint-plugin-es";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    ignores: ["eslint.config.mjs"],
    plugins: { es },
    languageOptions: {
      ecmaVersion: 5,
      globals: globals.browser,
      sourceType: "script",
    },
  },
]);
