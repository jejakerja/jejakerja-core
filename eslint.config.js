import js from "@eslint/js";
import tseslint from "typescript-eslint";
import security from "eslint-plugin-security";

export default tseslint.config(
  { ignores: ["dist", "coverage", "node_modules"] },
  js.configs.recommended,
  ...tseslint.configs.strict,
  security.configs.recommended,
  {
    rules: {
      // jejakerja-core adalah modul murni: tidak boleh membaca environment, DOM extension, atau jaringan.
      "no-restricted-globals": ["error",
        { name: "process", message: "Core tidak boleh membaca process atau environment." },
        { name: "chrome", message: "Core tidak boleh memakai API extension." },
        { name: "fetch", message: "Core tidak boleh melakukan I/O jaringan." },
        { name: "localStorage", message: "Core tidak boleh mengakses penyimpanan." }
      ],
      "no-restricted-properties": ["error",
        { object: "import", property: "meta", message: "Core tidak boleh membaca import.meta (env)." }
      ],
      "@typescript-eslint/no-explicit-any": "error"
    }
  }
);
