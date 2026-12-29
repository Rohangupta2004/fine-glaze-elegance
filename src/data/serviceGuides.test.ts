import { describe, expect, it } from "vitest";
import { blogPosts, blogPostsList } from "./blog";
import { articleServiceLinks, serviceGuides } from "./serviceGuides";

describe("service page guides", () => {
  const listed = Object.values(serviceGuides).flatMap((group) => group.guides.map((guide) => guide.slug));

  it("only links to articles that exist, once per page", () => {
    expect(listed.filter((slug) => !blogPosts[slug])).toEqual([]);
    for (const group of Object.values(serviceGuides)) expect(new Set(group.guides.map((guide) => guide.slug)).size).toBe(group.guides.length);
  });

  it("links to every article from at least one service page", () => {
    expect(blogPostsList.map((post) => post.slug).filter((slug) => !listed.includes(slug))).toEqual([]);
  });

  it("sends each article's readers to the service it is about", () => {
    expect(articleServiceLinks("glass-railing-cost-india-2026")[0].href).toBe("/glass-railings");
    expect(articleServiceLinks("facade-access-systems-bmu-india")[0].href).toBe("/maintenance-services");
  });
});
