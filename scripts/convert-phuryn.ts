import matter from "gray-matter";
import fs from "fs";
import path from "path";

// --- Config ---
const SOURCE_ROOT = "/tmp/pm-skills";
const OUTPUT_DIR = path.resolve(__dirname, "../skills");

// Skills to convert: slug → source path (relative to SOURCE_ROOT)
const SKILLS: Record<string, string> = {
  "gtm-strategy": "pm-go-to-market/skills/gtm-strategy",
  "gtm-motions": "pm-go-to-market/skills/gtm-motions",
  "ideal-customer-profile": "pm-go-to-market/skills/ideal-customer-profile",
  "competitive-battlecard": "pm-go-to-market/skills/competitive-battlecard",
  "growth-loops": "pm-go-to-market/skills/growth-loops",
  "beachhead-segment": "pm-go-to-market/skills/beachhead-segment",
  "positioning-ideas": "pm-marketing-growth/skills/positioning-ideas",
  "value-prop-statements": "pm-marketing-growth/skills/value-prop-statements",
  "product-name": "pm-marketing-growth/skills/product-name",
  "north-star-metric": "pm-marketing-growth/skills/north-star-metric",
  "ab-test-analysis": "pm-data-analytics/skills/ab-test-analysis",
  "cohort-analysis": "pm-data-analytics/skills/cohort-analysis",
  "value-proposition": "pm-product-strategy/skills/value-proposition",
  // Skipped: marketing-ideas (duplicate slug with Corey Haines)
};

// Category mapping for phuryn skills
const CATEGORY_MAP: Record<string, string> = {
  "gtm-strategy": "Sales GTM",
  "gtm-motions": "Sales GTM",
  "ideal-customer-profile": "SEO & Strategy",
  "competitive-battlecard": "Sales GTM",
  "growth-loops": "Growth & Retention",
  "beachhead-segment": "SEO & Strategy",
  "positioning-ideas": "Content & Copy",
  "value-prop-statements": "Content & Copy",
  "product-name": "Content & Copy",
  "north-star-metric": "Paid & Measurement",
  "ab-test-analysis": "CRO",
  "cohort-analysis": "Paid & Measurement",
  "value-proposition": "SEO & Strategy",
};

/** Convert slug to title */
function slugToTitle(slug: string): string {
  const acronyms = new Set(["seo", "cro", "ai", "ab", "utm", "gtm", "icp"]);
  return slug
    .split("-")
    .map((w) => (acronyms.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

/** Clean description — take first sentence from phuryn's description */
function cleanDescription(desc: string): string {
  const firstSentence = desc.split(/\.\s/)[0];
  return firstSentence.endsWith(".") ? firstSentence : firstSentence + ".";
}

/** Extract tags from slug and body headings */
function extractTags(slug: string, body: string): string[] {
  const parts = slug.split("-").filter((p) => p.length > 2);
  const tags = new Set(parts);

  const headings = body.matchAll(/^##+ (.+)$/gm);
  for (const h of headings) {
    const words = h[1]
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim();
    if (words.length > 2 && words.length < 30) {
      tags.add(words.replace(/\s+/g, "-"));
    }
  }

  return Array.from(tags).slice(0, 6);
}

function convertSkill(slug: string): string {
  const filePath = path.join(SOURCE_ROOT, SKILLS[slug], "SKILL.md");
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const title = slugToTitle(slug);
  const description = cleanDescription(data.description || "");
  const category = CATEGORY_MAP[slug] || "SEO & Strategy";
  const tags = extractTags(slug, content);

  const newFrontmatter = [
    `title: "${title}"`,
    `description: "${description.replace(/"/g, '\\"')}"`,
    `category: "${category}"`,
    `tags: ${JSON.stringify(tags)}`,
    `compatibleModels: ["Claude", "ChatGPT", "Cursor"]`,
    `author:`,
    `  name: "Pawel Huryn"`,
    `  url: "https://github.com/phuryn"`,
    `relatedSlugs: []`,
  ].join("\n");

  return `---\n${newFrontmatter}\n---\n${content}`;
}

function main() {
  const slugs = Object.keys(SKILLS);
  let converted = 0;

  for (const slug of slugs) {
    try {
      const result = convertSkill(slug);
      const dir = path.join(OUTPUT_DIR, slug);
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "SKILL.md"), result, "utf-8");
      console.log(`Done: skills/${slug}/SKILL.md`);
      converted++;
    } catch (err) {
      console.error(`Failed: ${slug}`, err);
    }
  }

  console.log(`\nConverted ${converted}/${slugs.length} skill(s)`);
}

main();
