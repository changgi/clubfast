import { describe, expect, it } from "vitest";
import manifest from "@/app/manifest";
import { GUIDE_CHECKLIST, GUIDE_POSTS, GUIDE_TEMPLATES } from "@/lib/guide-content";

describe("host guide content", () => {
  it("ships two four-session templates with bilingual copy", () => {
    expect(GUIDE_TEMPLATES).toHaveLength(2);
    for (const tpl of GUIDE_TEMPLATES) {
      expect(tpl.sessions).toHaveLength(4);
      expect(tpl.label.ko.length).toBeGreaterThan(0);
      expect(tpl.label.en.length).toBeGreaterThan(0);
      expect(tpl.title.ko.length).toBeGreaterThan(0);
      expect(tpl.title.en.length).toBeGreaterThan(0);
      expect(tpl.summary.ko.length).toBeGreaterThan(0);
      expect(tpl.summary.en.length).toBeGreaterThan(0);
      expect(tpl.bestFor.ko.length).toBeGreaterThan(0);
      expect(tpl.bestFor.en.length).toBeGreaterThan(0);
      expect(tpl.materials.length).toBeGreaterThanOrEqual(2);
      for (const session of tpl.sessions) {
        expect(session.week.ko.length).toBeGreaterThan(0);
        expect(session.week.en.length).toBeGreaterThan(0);
        expect(session.title.ko.length).toBeGreaterThan(0);
        expect(session.title.en.length).toBeGreaterThan(0);
        expect(session.detail.ko.length).toBeGreaterThan(0);
        expect(session.detail.en.length).toBeGreaterThan(0);
      }
    }
  });

  it("ships two example posts with placeholders and tips", () => {
    expect(GUIDE_POSTS).toHaveLength(2);
    for (const post of GUIDE_POSTS) {
      expect(post.stage.ko.length).toBeGreaterThan(0);
      expect(post.stage.en.length).toBeGreaterThan(0);
      expect(post.title.ko).toContain("[");
      expect(post.title.en).toContain("[");
      expect(post.body.ko).toContain("→");
      expect(post.body.en).toContain("→");
      expect(post.body.ko.length).toBeGreaterThan(120);
      expect(post.body.en.length).toBeGreaterThan(120);
      expect(post.tip.ko.length).toBeGreaterThan(0);
      expect(post.tip.en.length).toBeGreaterThan(0);
    }
  });

  it("ships three checklist groups with items in both languages", () => {
    expect(GUIDE_CHECKLIST).toHaveLength(3);
    for (const group of GUIDE_CHECKLIST) {
      expect(group.title.ko.length).toBeGreaterThan(0);
      expect(group.title.en.length).toBeGreaterThan(0);
      expect(group.items.length).toBeGreaterThanOrEqual(3);
      for (const item of group.items) {
        expect(item.ko.length).toBeGreaterThan(0);
        expect(item.en.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("web app manifest", () => {
  const m = manifest();

  it("is installable as a standalone app on the paper theme", () => {
    expect(m.short_name).toBe("clubfast");
    expect(m.display).toBe("standalone");
    expect(m.start_url).toBe("/");
    expect(m.scope).toBe("/");
    expect(m.theme_color).toBe("#F4EFE5");
    expect(m.background_color).toBe("#F4EFE5");
    expect(m.lang).toBe("ko");
  });

  it("lists 192, 512 and a maskable icon", () => {
    const icons = m.icons ?? [];
    const sizes = icons.map((icon) => `${icon.sizes}:${icon.purpose ?? "any"}`);
    expect(sizes).toContain("192x192:any");
    expect(sizes).toContain("512x512:any");
    expect(sizes).toContain("512x512:maskable");
    expect(icons.every((icon) => icon.src?.startsWith("/icons/"))).toBe(true);
  });
});
