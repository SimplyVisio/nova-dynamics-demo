const js = require("@eslint/js");
const tseslint = require("typescript-eslint");

module.exports = tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.ts"],
    rules: {
      "no-unused-vars": "off", // usa la versión de TS
      "@typescript-eslint/no-unused-vars": "warn",
      "no-console": "off"
    }
  }
);