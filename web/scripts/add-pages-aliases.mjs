import { copyFile } from "node:fs/promises";

const output = new URL("../out/", import.meta.url);
for (const route of ["privacy", "support"]) {
  await copyFile(
    new URL(`${route}/index.html`, output),
    new URL(`${route}.html`, output),
  );
}
