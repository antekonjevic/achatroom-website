# A Chat Room — website

The site at https://achatroom.interesting-projects.com: the home page with the doorway and the
scroll story, How it works, Support, Security, the legal notice, and the privacy policy, terms and
law-enforcement statement. Built with Eleventy into plain files; no server, no framework
in the browser, no cookies, no analytics.

| Path | What |
|---|---|
| `src/` | Pages (`.njk`, `.md`), shared parts in `_includes/`, styles, scripts, images and the headline font (Newsreader, SIL Open Font License, `assets/fonts/OFL.txt`) in `assets/` |
| `src/_data/facts.js` | Every fact the pages share: name and tagline, release status, price, contact, limits, the legal blanks. Change it here and each page follows |
| `src/assets/og-card.png` | The picture in link previews: the home page's first screen at 1200 × 630, with the menu, the messages in the door and the two texts at the bottom hidden. Retake it when that screen or the tagline changes |
| `legal/` | The privacy policy, terms and law-enforcement statement, in Markdown. The pages are generated from these files; edit the text here only |
| `.github/workflows/deploy.yml` | Builds `_site` and publishes it to the web server on every push to `main` |

```
npm ci
npm run build     # writes _site/, and prints which legal blanks are still open
npm run dev       # serves it locally and rebuilds on change
```

## Text that lives elsewhere

The app's own wording is in the app repository. The protocol, threat model and the
server's design are in [achatroom-server](https://github.com/antekonjevic/achatroom-server),
which the security page links to.

## Licence

Copyright © 2026 Ante Konjevic. All rights reserved (`LICENSE`), except the Newsreader font,
which is under the SIL Open Font License.
