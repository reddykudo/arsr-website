import { readFile, writeFile } from "node:fs/promises";

const output = process.argv[2] || "dist";
for (const section of ["about", "how-it-works", "faq"]) {
  await writeFile(
    output + "/" + section + ".html",
    `<!doctype html><html lang="en"><meta charset="utf-8">
    <title>ARSR</title><meta http-equiv="refresh" content="0;url=/#${section}">
    <link rel="canonical" href="https://www.arsr.shop/"><a href="/#${section}">Continue to ARSR</a></html>`,
  );
}

import * as site from "./.render/main.js";
import { renderPage } from "./render-page.mjs";

if (site.pages.length) {
  const home = await readFile(output + "/index.html", "utf8");
  const template = home.replace(/<body>[^]*<\/body>/, "<body><!--homepage--></body>");
  const sitemap = await readFile("public/sitemap.xml", "utf8");
  const urls = [];
  for (const page of site.pages) {
    await writeFile(output + "/" + page.path + ".html", renderPage(template, site, page));
    urls.push("<url><loc>https://www.arsr.shop/" + page.path + "</loc></url>");
  }
  await writeFile(output + "/sitemap.xml", sitemap.replace("</urlset>", urls.join("") + "</urlset>"));
}
