import { writeFile } from "node:fs/promises";

const output = process.argv[2] || "dist";
for (const section of ["about", "how-it-works", "faq"]) {
  await writeFile(
    output + "/" + section + ".html",
    `<!doctype html><html lang="en"><meta charset="utf-8">
    <title>ARSR</title><meta http-equiv="refresh" content="0;url=/#${section}">
    <link rel="canonical" href="https://www.arsr.shop/"><a href="/#${section}">Continue to ARSR</a></html>`,
  );
}
