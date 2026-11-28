const path = require("node:path");
const sizeOf = require("image-size");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  // Interviews in archive order (by their three-digit number)
  eleventyConfig.addCollection("archive", (api) =>
    api.getFilteredByGlob("src/interviews/*.md")
      .sort((a, b) => String(a.data.number).localeCompare(String(b.data.number))));
  eleventyConfig.addCollection("writing", (api) =>
    api.getFilteredByGlob("src/writing/*.md").sort((a, b) => a.date - b.date));

  eleventyConfig.addFilter("monthYear", (d) =>
    new Date(d).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }));
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));

  // Width / height of an image in src/assets, for the contact sheet
  eleventyConfig.addFilter("ratio", (url) => {
    if (!url) return 0.42;
    try {
      const d = sizeOf(path.join("src", decodeURI(url)));
      const turned = [5, 6, 7, 8].includes(d.orientation);
      const r = turned ? d.height / d.width : d.width / d.height;
      return Math.round(r * 1000) / 1000;
    } catch (e) {
      return 0.75;
    }
  });

  // Paragraphs that open in bold are the interviewer speaking
  eleventyConfig.addFilter("questions", (html) =>
    String(html).replace(/<p><strong>/g, '<p class="q"><strong>'));

  // Relative links, so the site works on tbdiaspora.com, on a github.io sub-path and as a preview
  eleventyConfig.addTransform("relative-urls", function (content) {
    const out = this.page.outputPath || "";
    if (!out.endsWith(".html") || this.page.url === "/404.html") return content;
    const parts = this.page.url.split("/").filter(Boolean);
    const depth = parts.length - (this.page.url.endsWith(".html") ? 1 : 0);
    const prefix = depth > 0 ? "../".repeat(depth) : "./";
    let html = content.replace(/(\s(?:href|src)=")\/(?!\/)([^"]*)"/g, (m, attr, p) => `${attr}${prefix}${p}"`);
    if (process.env.PREVIEW) {
      html = html.replace(/(\shref=")([^"#:?]*\/)(#[^"]*)?"/g, (m, attr, p, hash) => `${attr}${p}index.html${hash || ""}"`);
    }
    return html;
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
  };
};
