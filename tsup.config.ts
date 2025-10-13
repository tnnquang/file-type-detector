import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs", "esm"], // CommonJS + ES Modules
  dts: true, // Generate .d.ts
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: true, // ✅ Minify code
  treeshake: true, // ✅ Remove unused code
  target: "es2020",
  outDir: "dist",
});
