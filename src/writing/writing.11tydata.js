module.exports = {
  layout: "layouts/essay.njk",
  permalink: (data) => `/writing/${data.page.fileSlug}/`,
};
