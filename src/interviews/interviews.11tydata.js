module.exports = {
  layout: "layouts/interview.njk",
  permalink: (data) => `/interviews/${data.page.fileSlug}/`,
};
