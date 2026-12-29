import { readFileSync, readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blog";

const vercel = JSON.parse(readFileSync("vercel.json", "utf8")) as {
  redirects: { source: string; destination: string; permanent: boolean }[];
  rewrites: { source: string; destination: string }[];
};

describe("site routing", () => {
  it("has no catch-all rewrite, so unknown addresses return a real 404", () => {
    expect(vercel.rewrites.map((rule) => rule.source)).toEqual(["/:page(admin|portal|projects-qr|dev|inspection)", "/inspection/:id"]);
  });

  it("sends every merged article permanently to one that exists", () => {
    const merged = vercel.redirects.filter((rule) => rule.source.startsWith("/blog/"));
    expect(merged).toHaveLength(7);
    for (const rule of merged) {
      expect(rule.permanent).toBe(true);
      expect(blogPosts[rule.source.replace("/blog/", "")]).toBeUndefined();
      expect(blogPosts[rule.destination.replace("/blog/", "")]).toBeDefined();
    }
  });
});

describe("business details", () => {
  it("are described once, in index.html, and referenced everywhere else", () => {
    expect(readFileSync("index.html", "utf8").match(/"@id": "https:\/\/fineglaze\.com\/#localbusiness",\s*"name"/g)).toHaveLength(1);
    const copies = readdirSync("src/pages").filter((file) => file.endsWith(".tsx") && /"@type":\s*"LocalBusiness"/.test(readFileSync(`src/pages/${file}`, "utf8")));
    expect(copies).toEqual([]);
  });
});
