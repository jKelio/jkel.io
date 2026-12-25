---
name: copy-sync
description: Compare the site copy in COPY.md and COPY.de.md with the built English and German pages, and report where they have drifted apart. Use after changing copy, page text, titles or meta descriptions, when adding a page, or when asked whether the copy or the translations are in sync.
argument-hint: "[page, e.g. contact]"
---

# Copy sync

Check that the copy documents and the pages say the same thing, in both languages. Report first; change files only when the user asks for it.

Scope: $ARGUMENTS (if empty, all pages).

## Sources

- `COPY.md` holds the English copy, `COPY.de.md` the German copy. Each has one section per page, headed with its route.
- `lib/i18n.ts` (`ROUTES`) pairs the English and German routes. English pages are in `app/(en)/`, German pages in `app/(de)/de/`.
- Some copy sits outside the pages: the default title and description in the two `layout.tsx` files, shared text in `components/`, and social card text in the two `opengraph-image.tsx` files.

## What to compare

1. **Document against page, per language:** title, meta description, headings, body text, button labels, and data such as project entries, dates and figures.
2. **English against German:** facts, figures, dates, names, links and sections must match. The wording may differ: the German copy is written for German readers (address form "du"), not translated line by line.

These are not drift:

- JSX escapes (`&apos;`, `{" "}`), line breaks, Markdown markup, and arrows or other decoration around labels.
- Target searches, status notes and build notes in the copy documents. They are not page text.
- A difference that a note in the copy documents or `DESIGN.md` records as intended.

## Report

One table row per difference, facts and figures before wording: page, language, the text in the document, the text on the page (with `file:line`), and which side looks current. Use `git log` on both files to judge that, and say when it stays unclear. Name the pages that match in one line.

When the user asks for fixes, update the side that is out of date. If it is unclear which side is right, ask instead of choosing, most of all for facts about Leon's work.
