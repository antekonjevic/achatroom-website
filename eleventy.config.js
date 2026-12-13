// Builds the website from src/ into _site/ as plain files: no server, no client framework.
//   npm run build   writes _site/
//   npm run dev     serves it locally and rebuilds on change
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import markdownIt from 'markdown-it';
import facts from './src/_data/facts.js';

const here = path.dirname(fileURLToPath(import.meta.url));
// The privacy policy, terms and law-enforcement statement have one source: legal/ in this
// repository. The pages are generated from those files; edit the text there.
const LEGAL_DIR = path.join(here, 'legal');

// The bracketed blanks in legal/, and the fact that fills each.
const BLANKS = {
  date: facts.legal.effectiveDate,
  'legal entity name': facts.legal.entity,
  'legal entity': facts.legal.entity,
};

const md = markdownIt({ html: true, linkify: true });
// Wide tables scroll sideways inside their own box on a small screen.
md.renderer.rules.table_open = () => '<div class="scroll"><table>\n';
md.renderer.rules.table_close = () => '</table></div>\n';

// Fills every [blank] it has a fact for and marks the rest, so that none is missed.
function fillBlanks(text, file) {
  const missing = new Set();
  const out = text.replace(/\[([a-z ]+)\](?!\()/g, (whole, name) => {
    if (BLANKS[name]) return BLANKS[name];
    missing.add(whole);
    return `<span class="fill">${whole}</span>`;
  });
  if (missing.size) console.warn(`[website] ${file}: still blank: ${[...missing].join(', ')}`);
  return out;
}

export default function (eleventyConfig) {
  eleventyConfig.setLibrary('md', md);
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });
  // GitHub Pages reads the custom domain from this file.
  eleventyConfig.addPassthroughCopy({ 'src/CNAME': 'CNAME' });
  eleventyConfig.addWatchTarget(LEGAL_DIR);

  // {% legal "terms.md" %}: a document from legal/ as HTML, without its own title
  // line and its note to the reviewer (the page layout prints the title).
  eleventyConfig.addShortcode('legal', (file) => {
    const text = fs.readFileSync(path.join(LEGAL_DIR, file), 'utf8')
      .replace(/^# .*\n/, '')
      .replace(/^_Draft for legal review.*_\n/m, '');
    return md.render(fillBlanks(text, file));
  });

  // {% faq "Question?" %}answer{% endfaq %}: one question that opens on a click.
  eleventyConfig.addPairedShortcode('faq', (answer, question) =>
    `<details class="qa"><summary>${question}</summary><div class="qa-a">${answer.trim()}</div></details>`);
}

export const config = {
  dir: { input: 'src', output: '_site' },
  markdownTemplateEngine: 'njk',
  htmlTemplateEngine: 'njk',
};
