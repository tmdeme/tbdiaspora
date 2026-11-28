# The Black Diaspora

The archive of The Black Diaspora: thirteen long-form interviews by Thierno Deme, 2018 to 2020, with illustrations by Olivia Brown.

## Editing

Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open this repository. You can edit:

- **Interviews**: the text, subtitle, opening quote, cover artwork and credits of each interview. Questions are the paragraphs set in bold.
- **Other writing**: Valerie Ntinu's essay.
- **About page**
- **Front page and site settings**: the headline and introduction.

Each save is a commit. The site rebuilds and goes live about a minute later.

To add cover artwork for an interview that has none yet, open it, upload an image under *Cover artwork* and describe it under *Cover description*.

## How it is built

[Eleventy](https://www.11ty.dev) turns the Markdown files in `src/` into the site in `_site/`. GitHub Actions builds and publishes it to GitHub Pages on every change to `main` (see `.github/workflows/deploy.yml`).

To work on it locally: `npm install`, then `npm start` and open http://localhost:8080.

## Domain

Set the custom domain `tbdiaspora.com` under Settings, Pages. At the registrar, point the domain at GitHub Pages:

- Four `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- One `CNAME` record for `www`: `<github-username>.github.io`

GitHub recommends verifying the domain first (Settings, Pages, Add a domain) so no one else can claim it. Then tick *Enforce HTTPS* once GitHub offers it.
