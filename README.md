# A Chat Room — website

The site at https://achatroom.interesting-projects.com: the home page with the scroll
story, How it works, Support, Security, the legal notice, and the privacy policy, terms and
law-enforcement statement. Built with Eleventy into plain files; no server, no framework
in the browser, no cookies, no analytics.

| Path | What |
|---|---|
| `src/` | Pages (`.njk`, `.md`), shared parts in `_includes/`, styles, scripts and images in `assets/` |
| `src/_data/facts.js` | Every fact the pages share: release status, price, contact, limits, the legal blanks. Change it here and each page follows |
| `legal/` | The privacy policy, terms and law-enforcement statement, in Markdown. The pages are generated from these files; edit the text here only |
| `src/CNAME` | The custom domain for GitHub Pages |
| `.github/workflows/pages.yml` | Builds and publishes `_site` on every push to `main` |

```
npm ci
npm run build     # writes _site/, and prints which legal blanks are still open
npm run dev       # serves it locally and rebuilds on change
```

## Publishing

GitHub Pages, from this repository. In the repository settings, Pages → Source: GitHub
Actions; Custom domain: `achatroom.interesting-projects.com`; Enforce HTTPS once the
certificate is issued. In DNS (Route 53), a CNAME record for `achatroom` pointing at
`antekonjevic.github.io`.

Before the site goes public: fill the legal blanks in `src/_data/facts.js` (the build names
the ones still open), and set `status` there when the app reaches TestFlight and the App
Store.

## Text that lives elsewhere

The app's own wording is in the app repository. The protocol, threat model and the
server's design are in [achatroom-server](https://github.com/antekonjevic/achatroom-server),
which the security page links to.
