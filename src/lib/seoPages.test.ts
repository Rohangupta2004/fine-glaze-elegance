import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { localServicePages } from "@/data/localServicePages";
import { projectsData } from "@/data/projects";
import { blogPosts } from "@/data/blog";
import { unitizedFilm, unitizedFilmSchema } from "@/data/films";
import { DESCRIPTION_MAX, TITLE_MAX } from "@/lib/seoText";
import { breadcrumbSchema } from "@/lib/schema";
import { buildArticleSitemap } from "@/lib/articleSitemap";

const read = (path: string) => readFileSync(path, "utf8");
const sitemap = read("public/sitemap.xml");
const app = read("src/App.tsx");
const vite = read("vite.config.ts");
const pages = Object.entries(localServicePages);
const newPaths = [unitizedFilm.path, ...pages.map(([slug]) => `/${slug}`)];

describe("new SEO pages", () => {
  it.each(newPaths)("%s is routed, pre-rendered and in the sitemap once", (path) => {
    expect(app).toContain(`path: "${path.slice(1)}"`);
    expect(vite).toContain(`"${path}"`);
    expect(sitemap.split(`<loc>https://fineglaze.com${path}</loc>`)).toHaveLength(2);
  });

  it.each(pages)("%s has search-length copy and real proof in its city", (slug, page) => {
    expect(page.slug).toBe(slug);
    expect(page.title.length).toBeLessThanOrEqual(TITLE_MAX);
    expect(page.description.length).toBeLessThanOrEqual(DESCRIPTION_MAX);
    expect(page.proof.length).toBeGreaterThanOrEqual(2);
    for (const { slug: project } of page.proof) expect(projectsData[project]?.location).toContain(page.city);
    for (const { path } of page.related) {
      if (path.startsWith("/blog/")) expect(blogPosts[path.slice(6)], path).toBeDefined();
      else expect(app, path).toContain(`path: "${path.slice(1)}"`);
    }
  });
});

describe("video markup", () => {
  it("has gapless chapters inside the film", () => {
    const { chapters } = unitizedFilm;
    chapters.forEach((c, i) => expect(c.start).toBe(i ? chapters[i - 1].end : 0));
    expect(chapters[chapters.length - 1].end).toBeLessThanOrEqual(54);
    expect(unitizedFilmSchema.hasPart).toHaveLength(chapters.length);
  });

  it("keeps the video entry and its namespace in the generated sitemap", () => {
    const xml = buildArticleSitemap(sitemap, [], {}, {});
    expect(xml).toContain("sitemap-video/1.1");
    expect(xml).toContain(`<video:content_loc>https://fineglaze.com${unitizedFilm.src}</video:content_loc>`);
  });
});

it("numbers breadcrumbs from Home", () => {
  const items = breadcrumbSchema({ name: "About", path: "/about" }).itemListElement;
  expect(items.map((i) => [i.position, i.item])).toEqual([[1, "https://fineglaze.com/"], [2, "https://fineglaze.com/about"]]);
});
