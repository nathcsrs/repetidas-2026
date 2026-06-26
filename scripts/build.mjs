import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const dist = path.join(root, "dist");
const requiredFiles = [
  "index.html",
  "app.js",
  "styles.css",
  "manifest.webmanifest",
  "service-worker.js",
];

for (const file of requiredFiles) {
  await readFile(path.join(root, file), "utf8");
}

const appSource = await readFile(path.join(root, "app.js"), "utf8");
const indexSource = await readFile(path.join(root, "index.html"), "utf8");
const teamCount = appSource.match(/\{ name: /g)?.length || 0;

new Function(appSource);

if (teamCount !== 49) {
  throw new Error(`Esperava 49 categorias, mas encontrei ${teamCount}.`);
}

if (!appSource.includes("Repetidas\\n\\n")) {
  throw new Error("Formato de exportação não encontrado.");
}

if (!appSource.includes("figurinhas-repetidas-copa-2026.txt")) {
  throw new Error("Nome do arquivo .txt não encontrado.");
}

if (!indexSource.includes("Figurinhas Repetidas")) {
  throw new Error("Título principal não encontrado no HTML.");
}

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

for (const file of requiredFiles) {
  await cp(path.join(root, file), path.join(dist, file));
}

await cp(path.join(root, "icons"), path.join(dist, "icons"), { recursive: true });
await writeFile(
  path.join(dist, "README.txt"),
  "Build estático gerado para Figurinhas Repetidas - Copa 2026.\n",
  "utf8",
);

console.log("Build concluído em dist/");
