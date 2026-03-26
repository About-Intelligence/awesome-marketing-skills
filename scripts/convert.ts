import matter from "gray-matter";
import fs from "fs";
import path from "path";

// --- Config ---
const SOURCE_DIR = "/tmp/marketingskills/skills";
const OUTPUT_DIR = path.resolve(__dirname, "../skills");

// Category mapping from category-mapping.md
const CATEGORY_MAP: Record<string, string> = {
  "seo-audit": "SEO & Strategy",
  "ai-seo": "SEO & Strategy",
  "schema-markup": "SEO & Strategy",
  "site-architecture": "SEO & Strategy",
  "programmatic-seo": "SEO & Strategy",
  "content-strategy": "SEO & Strategy",
  "product-marketing-context": "SEO & Strategy",
  "marketing-ideas": "SEO & Strategy",
  "page-cro": "CRO",
  "signup-flow-cro": "CRO",
  "onboarding-cro": "CRO",
  "form-cro": "CRO",
  "popup-cro": "CRO",
  "paywall-upgrade-cro": "CRO",
  "ab-test-setup": "CRO",
  copywriting: "Content & Copy",
  "copy-editing": "Content & Copy",
  "social-content": "Content & Copy",
  "marketing-psychology": "Content & Copy",
  "paid-ads": "Paid & Measurement",
  "ad-creative": "Paid & Measurement",
  "analytics-tracking": "Paid & Measurement",
  "email-sequence": "Growth & Retention",
  "churn-prevention": "Growth & Retention",
  "referral-program": "Growth & Retention",
  "lead-magnets": "Growth & Retention",
  "free-tool-strategy": "Growth & Retention",
  "launch-strategy": "Growth & Retention",
  "pricing-strategy": "Growth & Retention",
  "cold-email": "Sales GTM",
  "sales-enablement": "Sales GTM",
  "competitor-alternatives": "Sales GTM",
  revops: "Sales GTM",
};

/** Convert slug to title: "seo-audit" → "SEO Audit" */
function slugToTitle(slug: string): string {
  const acronyms = new Set(["seo", "cro", "ai", "ab", "utm", "gtm"]);
  return slug
    .split("-")
    .map((w) => (acronyms.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

/** Extract first sentence from description (strip agent routing text) */
function cleanDescription(desc: string): string {
  // Corey's descriptions start with "When the user wants to..." (routing text)
  // Extract the core action from it
  const match = desc.match(/^When the user wants to (.+?)(?:\.|Also use)/);
  if (match) {
    let core = match[1].trim().replace(/\.$/, "");
    return core.charAt(0).toUpperCase() + core.slice(1) + ".";
  }
  // Fallback: take first sentence
  const firstSentence = desc.split(/\.\s/)[0];
  return firstSentence.endsWith(".") ? firstSentence : firstSentence + ".";
}

/** Extract related slugs from body's "Related Skills" section */
function extractRelatedSlugs(body: string): string[] {
  const slugs: string[] = [];
  const relatedSection = body.match(/## Related Skills\s*\n([\s\S]*?)(?:\n---|\n##|$)/);
  if (relatedSection) {
    const matches = relatedSection[1].matchAll(/\*\*(\S+)\*\*/g);
    for (const m of matches) {
      slugs.push(m[1]);
    }
  }
  return slugs;
}

/** Extract tags from body content */
function extractTags(slug: string, body: string): string[] {
  // Start with slug parts
  const parts = slug.split("-").filter((p) => p.length > 2);
  const tags = new Set(parts);

  // Add some from section headings
  const headings = body.matchAll(/^##+ (.+)$/gm);
  for (const h of headings) {
    const words = h[1].toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim();
    if (words.length > 2 && words.length < 30) {
      tags.add(words.replace(/\s+/g, "-"));
    }
  }

  return Array.from(tags).slice(0, 6);
}

function convertSkill(slug: string): string {
  const filePath = path.join(SOURCE_DIR, slug, "SKILL.md");
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  const title = slugToTitle(slug);
  const description = cleanDescription(data.description || "");
  const category = CATEGORY_MAP[slug] || "SEO & Strategy";
  const tags = extractTags(slug, content);
  const relatedSlugs = extractRelatedSlugs(content);

  // Build new frontmatter
  const newFrontmatter = [
    `title: "${title}"`,
    `description: "${description.replace(/"/g, '\\"')}"`,
    `category: "${category}"`,
    `tags: ${JSON.stringify(tags)}`,
    `compatibleModels: ["Claude", "ChatGPT", "Cursor"]`,
    `author:`,
    `  name: "Corey Haines"`,
    `  url: "https://github.com/coreyhaines31"`,
    `relatedSlugs: ${JSON.stringify(relatedSlugs)}`,
  ].join("\n");

  return `---\n${newFrontmatter}\n---\n${content}`;
}

function writeSkill(slug: string, output: string): void {
  const dir = path.join(OUTPUT_DIR, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "SKILL.md"), output, "utf-8");
  console.log(`Done: skills/${slug}/SKILL.md`);
}

function main() {
  const slugs = process.argv.slice(2);

  if (slugs.length === 0) {
    console.log("Usage: npx tsx scripts/convert.ts <slug> [slug2] ...");
    console.log("       npx tsx scripts/convert.ts --all");
    process.exit(1);
  }

  const toConvert =
    slugs[0] === "--all"
      ? fs.readdirSync(SOURCE_DIR).filter((d) => fs.statSync(path.join(SOURCE_DIR, d)).isDirectory())
      : slugs;

  for (const slug of toConvert) {
    try {
      const result = convertSkill(slug);
      writeSkill(slug, result);
    } catch (err) {
      console.error(`Failed: ${slug}`, err);
    }
  }

  console.log(`\nConverted ${toConvert.length} skill(s)`);
}

main();
