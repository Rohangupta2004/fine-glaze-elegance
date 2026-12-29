# Article playbook

How new articles are chosen, written and published. The weekly scheduled task follows this file.

One useful article a week is the ceiling. Google treats large numbers of thin, similar pages as spam, and this site has already had to retire about 616 of them and merge seven repeated articles. If there is nothing useful to add this week, improve an existing article instead.

## Topic queue

Take the first unticked topic. Before writing, search `src/data/blog.ts` and `src/pages` for the same subject. If an article already answers the question, improve that one and tick the topic.

- [ ] Facade sealant replacement: how to tell when a building needs re-caulking (`/maintenance-services`)
- [ ] Replacing a broken glass panel on an occupied building: steps and safety (`/maintenance-services`)
- [ ] What to include in a facade BOQ so quotations can be compared (`/services`)
- [ ] Why toughened glass sometimes breaks by itself, and what heat soaking does (`/structural-glazing`)
- [ ] Foggy double glazed units: causes, and repair or replace (`/aluminium-windows-doors`)
- [ ] Facade mock-ups and testing for air, water and wind (`/curtain-wall-systems`)
- [ ] Loose or stained ACP panels: how they are inspected and repaired (`/acp-aluminium-cladding`)
- [ ] Facade repair for housing societies: planning, access and approvals (`/maintenance-services`)
- [ ] Protecting aluminium facades from coastal air in Mumbai (`/aluminium-windows-doors`)
- [ ] Checking facade shop drawings before approval (`/curtain-wall-systems`)
- [ ] Glass entrance doors: patch fittings, floor springs and common faults (`/glass-partitions`)
- [ ] Documents to collect at facade handover (`/services`)
- [ ] Glass balcony railing inspection for older buildings (`/glass-railings`)
- [ ] Fixed or operable louvers: choosing for plant rooms and shading (`/aluminium-louvers`)

Each April, update the monsoon and leakage articles instead of adding a new one, because those searches peak in May and June.

When fewer than four topics are left, add more: real questions from building owners, facility managers and architects in Pune and Mumbai that no existing page answers.

## What makes an article worth publishing

- Answers one real question. The first section gives the answer in two or three sentences.
- 800 to 1,400 words, in short, plain English. No filler introduction.
- Something a reader can use: a checklist, a comparison table or clear steps.
- Technical facts checked against a source that was opened while writing. Prefer BIS, NBC, AAMA/FGIA, ASTM, BEE, or a glass, sealant or aluminium manufacturer. If a figure or standard number cannot be confirmed, leave it out.

## Never

- No prices, rates or rupee figures. The price list is waiting for the owner's decision.
- No invented projects, clients, quotes, ratings, numbers, certificates or warranties. Facts about Fine Glaze come only from `src/data/company.ts` and `src/data/projects.ts`.
- No reply or quotation times other than `company.promises`.
- No free offers, and no claim to be the best, the cheapest or number one.
- No text copied from other websites.
- No stock or generated picture described as a Fine Glaze project.

## Files to change

| File | What to add |
|---|---|
| `src/data/blog.ts` | The article: slug, title (under 60 characters), description (under 155), `date` as `YYYY-MM-DD`, sections. Link to one or two of our pages in the text with `[label](/path)`. |
| `src/data/articleEnhancements.json` | Question and short answer, three takeaways, three checklist items, three questions, service links, three related articles, and at least one source. |
| `src/data/serviceGuides.ts` | A line under the matching service page, so the page links to the article. |
| `docs/ARTICLE_PLAYBOOK.md` | Tick the topic and add the date and address. |

For the picture, reuse an existing file from `public/` that fits the subject and is not already the newest article's picture. The sitemap, structured data and article list update themselves.

## Checks before publishing

Run `npx vitest run` and `npm run build`. Both must pass. Then open the built article at phone and desktop width: no sideways scrolling, picture loads, links work, date shows correctly.

After publishing, open the live address and confirm it loads and appears in `https://fineglaze.com/sitemap.xml`.
