# SEO playbook: what this site does, and how to reuse it

Written December 2026 from the code and a full build of this site. It covers what is in place, what to copy to a second site, and what to leave behind.

It assumes the second site has public web pages. A mobile app with no website cannot use most of this: it needs app store optimisation, plus a small website built this way.

## The short version

- **Copy the structure:** pre-rendered pages, one facts file, one SEO component, one keyword per page, redirects, tests.
- **Rewrite the content:** never reuse the text, FAQs or articles. Two sites with the same words compete with each other, and Google normally shows only one.
- **Leave behind the problems** in the "Do not copy" section. Some are live on this site today.

## What this site has

| Area | What is in place | Where | Rating |
|---|---|---|---|
| Rendering | 131 pages built as full HTML, so crawlers do not depend on JavaScript | `vite.config.ts`, `vite-react-ssg` | Strong |
| Titles and descriptions | Exactly one of each on every page, trimmed to search length | `src/components/SEO.tsx`, `src/lib/seoText.ts` | Strong |
| Canonicals | One on every page | `SEO.tsx` | Strong |
| Business facts | One file holds phone, address, clients, numbers and awards | `src/data/company.ts` | Strong idea, not used everywhere |
| Business markup | One Organization, business and website graph on every page | `index.html` | Strong |
| Page markup | Service, FAQ, breadcrumb, article, project and video types | Pages, `src/lib/schema.ts`, `src/lib/articleSeo.ts` | Good |
| Keyword plan | One main keyword per URL | `SEO_KEYWORD_MAP.md` | Strong |
| Local pages | City and service pages; four are generated from project records | `src/data/localServicePages.ts` | Good, older ones are weaker |
| Project pages | 15 real projects with client, scope and status | `src/data/projects.ts` | Strong: competitors cannot copy these |
| Articles | 62 articles; 15 have been edited with sources and checklists | `src/data/blog.ts`, `articleEnhancements.json` | Mixed |
| Redirects | About 616 thin city pages retired with permanent redirects | `vercel.json`, `legacyLocationRedirects.ts` | Strong |
| Sitemap | 126 URLs with dates, images and one video; articles are added at build | `public/sitemap.xml`, `src/lib/articleSitemap.ts` | Strong |
| AI search | `llms.txt`, and AI crawlers allowed | `public/llms.txt`, `public/robots.txt` | Good, low effort |
| Measurement | GA4 events for calls, WhatsApp, email and forms; Clarity recordings | `src/lib/analytics.ts`, `index.html` | Strong |
| Tests | SEO rules checked by automated tests | `src/lib/*.test.ts` | Strong, rare on sites this size |

## What to copy

### Copy with only the name and domain changed

| File | Change |
|---|---|
| `src/components/SEO.tsx` | Default share image, site name, locale |
| `src/lib/seoText.ts` | The two brand constants at the top |
| `src/lib/schema.ts` | Nothing. It reads the domain from `company.ts` |
| `src/lib/articleSitemap.ts` | The domain |
| `src/lib/articleSeo.ts` | Domain, name and logo |
| `src/lib/analytics.ts` | Nothing, but check the event names suit the new business |
| `public/robots.txt` | Domain and the private paths |
| `src/components/RelatedProjects.tsx` | Styling only |

### Copy the shape, write new content

| File | What to write |
|---|---|
| `src/data/company.ts` | The new business's verified facts. **Do this first**: everything reads from it |
| `index.html` | New business graph, new GA4 ID, new Clarity ID, new location tags |
| `SEO_KEYWORD_MAP.md` | New keyword for every page |
| `src/data/localServicePages.ts` | One entry per service and city with real proof |
| `src/data/projects.ts` | Its own projects |
| `public/llms.txt`, `public/sitemap.xml` | Its own pages |

If the second site uses Next.js or another framework, keep the data files and the rules. Replace `SEO.tsx` and the sitemap code with the framework's own metadata and sitemap features.

### Order of work

1. Fill in `company.ts` with facts someone can prove.
2. Write the keyword map: one main keyword per page, no repeats.
3. Set up pre-rendering, then view the page source. The text must be there without JavaScript.
4. Add `SEO.tsx`, the business graph, `robots.txt` and the sitemap.
5. Build the core pages: home, services, one page per service, about, contact.
6. Add projects or case studies. These are the strongest pages for a small business.
7. Add city pages only where there is work to show.
8. Copy the tests, so later edits cannot break the basics.
9. Turn on GA4 key events and Search Console, and submit the sitemap.
10. Publish articles last, one good one at a time, each linking to a service page.

## Do not copy: problems on this site

These were left as they are, because the request was to add and not change. Numbers 1 and 3 matter most. Those marked as fixed are kept here so the second site does not repeat them.

1. **An admin password was in the public code.** The five pages that used it have been removed, but the old password is still in the GitHub history, so never use it again anywhere. Check that Supabase storage rejects uploads from visitors who are not logged in: removing the pages does not change that setting. On a second site, use a real login from day one.
2. **Fixed December 2026: wrong addresses returned the homepage as if it were a real page.** A catch-all rule in `vercel.json` did this, and Google calls it a soft 404. The rule is gone and the build now makes `dist/404.html`. If you add a page that is not pre-rendered, list it in the `rewrites` in `vercel.json`, or it will show as not found.
3. **Prices are public although they are marked as not approved.** `docs/PRICING_FOR_APPROVAL.md` says prices are hidden, but 62 built pages show rupee figures. Approve them or remove them.
4. **"Free site visit" is promised in the markup or text of 86 pages,** while the growth plan lists it as an open decision.
5. **Fixed December 2026: the business was described twice on 36 pages.** Every page now points to the one record in `index.html` with `BUSINESS_REF` or `ORG_REF` from `schema.ts`. A test stops new copies.
6. **Partly fixed: several articles chased the same search.** Seven pairs were merged in December 2026 with permanent redirects. The two structural glazing cost articles are still separate, because merging them means choosing prices.
7. **Mostly fixed: many articles had few links to them.** Service pages now list their guides from `src/data/serviceGuides.ts`. Articles with three or fewer links fell from 33 to 10.
8. **The footer logo path is relative** (`Logofg.webp`, not `/Logofg.webp`), so it breaks when someone lands directly on a nested page such as a project or an article.
9. **A stray file blocks type checking.** `src/pages/gemini-code-1778211886009.ts` causes hundreds of errors that hide real ones. Two other leftovers sit in the root folder: `fineglaze.tsx.txt` and the file whose name starts with `file%3A`.

## What to expect from the markup

- Breadcrumbs, articles and video can change how a result looks. FAQ markup rarely does now for ordinary businesses. Keep the FAQs because they help readers.
- `llms.txt` is cheap, but search engines have not promised to use it.
- The `keywords` tag is ignored by Google. The second site can skip it.
- For a local business, a complete Google Business Profile and steady genuine reviews usually matter more than anything in this file.

## Check before launch

- [ ] Every page has one title, one description, one H1 and one canonical on the new domain
- [ ] No "Fine Glaze", `fineglaze.com`, old phone number, GST number, GA4 ID or Clarity ID left: search the whole project
- [ ] A made-up URL returns 404
- [ ] Every page in the sitemap opens, and private pages are not in it
- [ ] Every claim and number can be traced to `company.ts`
- [ ] No password or secret key in the code
- [ ] Search Console and Google Business Profile are verified
