// Nastavitve za Eleventy (generator statične strani).
// Iz datotek v mapi src/ naredi navadne HTML strani v mapi _site/.

module.exports = function (eleventyConfig) {
  // Datoteke, ki se samo prekopirajo (slike, pisave, CSS, JS, domena)
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/CNAME");

  // Vse objave v bloga, najnovejše na vrhu
  eleventyConfig.addCollection("objave", (api) =>
    api.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date)
  );

  // Datum v slovenski obliki: 27. 9. 2026
  eleventyConfig.addFilter("datum", (d) => {
    const x = new Date(d);
    return `${x.getUTCDate()}. ${x.getUTCMonth() + 1}. ${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("isoDatum", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addGlobalData("leto", () => new Date().getFullYear());
  eleventyConfig.addFilter("prvih", (arr, n) => (arr || []).slice(0, n));

  // Video v objavi: {% youtube "ID_VIDEA" %}
  // Uporablja youtube-nocookie.com, ki ne nastavlja piškotkov, dokler ne pritisneš predvajaj.
  eleventyConfig.addShortcode("youtube", (id) => {
    const varen = String(id).replace(/[^A-Za-z0-9_-]/g, "");
    return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${varen}" title="Video" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};
