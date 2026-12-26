export function renderPage(html, site, policy) {
  if (policy) {
    const title = policy.title + " — ARSR";
    const url = "https://www.arsr.shop/" + policy.path;
    html = html
      .replace(/<title>.*?<\/title>/, "<title>" + title + "</title>")
      .replace(/(property="og:title" content=")[^"]+"/, '$1' + title + '"')
      .replace(/((?:name="description"|property="og:description") content=")[^"]+"/g, '$1' + policy.description + '"')
      .replace(/(rel="canonical" href="|property="og:url" content=")https:\/\/www.arsr.shop\//g, '$1' + url);
  }
  return html.replace("<!--homepage-->", () => site.render(policy));
}
