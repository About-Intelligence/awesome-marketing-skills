import matter from "gray-matter";
import fs from "fs";
import path from "path";

const SKILLS_DIR = path.resolve(__dirname, "../skills");

// --- relatedSlugs for Huryn skills (currently empty) ---
const RELATED_SLUGS: Record<string, string[]> = {
  "gtm-strategy": ["launch-strategy", "gtm-motions", "ideal-customer-profile", "beachhead-segment", "positioning-ideas"],
  "gtm-motions": ["gtm-strategy", "ideal-customer-profile", "pricing-strategy", "growth-loops"],
  "ideal-customer-profile": ["beachhead-segment", "product-marketing-context", "gtm-strategy", "positioning-ideas"],
  "competitive-battlecard": ["competitor-alternatives", "sales-enablement", "positioning-ideas", "gtm-strategy"],
  "growth-loops": ["referral-program", "gtm-motions", "north-star-metric", "free-tool-strategy"],
  "beachhead-segment": ["ideal-customer-profile", "gtm-strategy", "positioning-ideas", "product-marketing-context"],
  "positioning-ideas": ["value-prop-statements", "product-marketing-context", "competitive-battlecard", "copywriting"],
  "value-prop-statements": ["positioning-ideas", "value-proposition", "copywriting", "product-marketing-context"],
  "product-name": ["positioning-ideas", "value-prop-statements", "product-marketing-context"],
  "north-star-metric": ["analytics-tracking", "ab-test-analysis", "cohort-analysis", "growth-loops"],
  "ab-test-analysis": ["ab-test-setup", "cohort-analysis", "analytics-tracking", "north-star-metric"],
  "cohort-analysis": ["ab-test-analysis", "churn-prevention", "north-star-metric", "analytics-tracking"],
  "value-proposition": ["value-prop-statements", "positioning-ideas", "ideal-customer-profile", "product-marketing-context"],
};

// --- iconEmoji + iconBgColor for ALL skills ---
const ICON_MAP: Record<string, { iconEmoji: string; iconBgColor: string }> = {
  // SEO & Strategy
  "seo-audit": { iconEmoji: "🔍", iconBgColor: "bg-blue-100" },
  "ai-seo": { iconEmoji: "🤖", iconBgColor: "bg-purple-100" },
  "schema-markup": { iconEmoji: "🏷️", iconBgColor: "bg-blue-100" },
  "site-architecture": { iconEmoji: "🏗️", iconBgColor: "bg-slate-100" },
  "programmatic-seo": { iconEmoji: "⚙️", iconBgColor: "bg-blue-100" },
  "content-strategy": { iconEmoji: "📋", iconBgColor: "bg-emerald-100" },
  "product-marketing-context": { iconEmoji: "🎯", iconBgColor: "bg-orange-100" },
  "marketing-ideas": { iconEmoji: "💡", iconBgColor: "bg-yellow-100" },
  "ideal-customer-profile": { iconEmoji: "👤", iconBgColor: "bg-indigo-100" },
  "beachhead-segment": { iconEmoji: "🏖️", iconBgColor: "bg-cyan-100" },
  "value-proposition": { iconEmoji: "💎", iconBgColor: "bg-violet-100" },

  // CRO
  "page-cro": { iconEmoji: "📊", iconBgColor: "bg-green-100" },
  "signup-flow-cro": { iconEmoji: "📝", iconBgColor: "bg-green-100" },
  "onboarding-cro": { iconEmoji: "🚀", iconBgColor: "bg-green-100" },
  "form-cro": { iconEmoji: "📄", iconBgColor: "bg-green-100" },
  "popup-cro": { iconEmoji: "🪟", iconBgColor: "bg-green-100" },
  "paywall-upgrade-cro": { iconEmoji: "💳", iconBgColor: "bg-green-100" },
  "ab-test-setup": { iconEmoji: "🧪", iconBgColor: "bg-teal-100" },
  "ab-test-analysis": { iconEmoji: "📈", iconBgColor: "bg-teal-100" },

  // Content & Copy
  "copywriting": { iconEmoji: "✍️", iconBgColor: "bg-amber-100" },
  "copy-editing": { iconEmoji: "✂️", iconBgColor: "bg-amber-100" },
  "social-content": { iconEmoji: "📱", iconBgColor: "bg-pink-100" },
  "marketing-psychology": { iconEmoji: "🧠", iconBgColor: "bg-rose-100" },
  "positioning-ideas": { iconEmoji: "🎯", iconBgColor: "bg-amber-100" },
  "value-prop-statements": { iconEmoji: "💬", iconBgColor: "bg-amber-100" },
  "product-name": { iconEmoji: "🏷️", iconBgColor: "bg-amber-100" },

  // Paid & Measurement
  "paid-ads": { iconEmoji: "📣", iconBgColor: "bg-red-100" },
  "ad-creative": { iconEmoji: "🎨", iconBgColor: "bg-red-100" },
  "analytics-tracking": { iconEmoji: "📉", iconBgColor: "bg-sky-100" },
  "north-star-metric": { iconEmoji: "⭐", iconBgColor: "bg-sky-100" },
  "cohort-analysis": { iconEmoji: "📊", iconBgColor: "bg-sky-100" },

  // Growth & Retention
  "email-sequence": { iconEmoji: "📧", iconBgColor: "bg-lime-100" },
  "churn-prevention": { iconEmoji: "🛡️", iconBgColor: "bg-lime-100" },
  "referral-program": { iconEmoji: "🤝", iconBgColor: "bg-lime-100" },
  "lead-magnets": { iconEmoji: "🧲", iconBgColor: "bg-lime-100" },
  "free-tool-strategy": { iconEmoji: "🔧", iconBgColor: "bg-lime-100" },
  "launch-strategy": { iconEmoji: "🚀", iconBgColor: "bg-orange-100" },
  "pricing-strategy": { iconEmoji: "💰", iconBgColor: "bg-yellow-100" },
  "growth-loops": { iconEmoji: "🔄", iconBgColor: "bg-lime-100" },

  // Sales GTM
  "cold-email": { iconEmoji: "📨", iconBgColor: "bg-fuchsia-100" },
  "sales-enablement": { iconEmoji: "🎯", iconBgColor: "bg-fuchsia-100" },
  "competitor-alternatives": { iconEmoji: "⚔️", iconBgColor: "bg-fuchsia-100" },
  "revops": { iconEmoji: "🔗", iconBgColor: "bg-fuchsia-100" },
  "gtm-strategy": { iconEmoji: "🗺️", iconBgColor: "bg-fuchsia-100" },
  "gtm-motions": { iconEmoji: "🎬", iconBgColor: "bg-fuchsia-100" },
  "competitive-battlecard": { iconEmoji: "🃏", iconBgColor: "bg-fuchsia-100" },
};

function main() {
  const dirs = fs.readdirSync(SKILLS_DIR).filter((d) =>
    fs.statSync(path.join(SKILLS_DIR, d)).isDirectory()
  );

  let updated = 0;

  for (const slug of dirs) {
    const filePath = path.join(SKILLS_DIR, slug, "SKILL.md");
    if (!fs.existsSync(filePath)) continue;

    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    let changed = false;

    // Update relatedSlugs if empty and we have mapping
    if (RELATED_SLUGS[slug] && (!data.relatedSlugs || data.relatedSlugs.length === 0)) {
      data.relatedSlugs = RELATED_SLUGS[slug];
      changed = true;
    }

    // Add iconEmoji + iconBgColor
    if (ICON_MAP[slug]) {
      if (!data.iconEmoji) {
        data.iconEmoji = ICON_MAP[slug].iconEmoji;
        changed = true;
      }
      if (!data.iconBgColor) {
        data.iconBgColor = ICON_MAP[slug].iconBgColor;
        changed = true;
      }
    }

    // Set tier and securityRating
    if (!data.tier) {
      data.tier = "community";
      changed = true;
    }
    if (!data.securityRating) {
      data.securityRating = "CLEAN";
      changed = true;
    }

    if (changed) {
      // Rebuild frontmatter manually to preserve formatting
      const lines = [
        `title: "${data.title}"`,
        `description: "${(data.description || "").replace(/"/g, '\\"')}"`,
        `category: "${data.category}"`,
        `tags: ${JSON.stringify(data.tags)}`,
        `compatibleModels: ${JSON.stringify(data.compatibleModels)}`,
        `author:`,
        `  name: "${data.author?.name || ""}"`,
        ...(data.author?.url ? [`  url: "${data.author.url}"`] : []),
        `relatedSlugs: ${JSON.stringify(data.relatedSlugs || [])}`,
        `iconEmoji: "${data.iconEmoji || ""}"`,
        `iconBgColor: "${data.iconBgColor || ""}"`,
        `tier: "${data.tier}"`,
        `securityRating: "${data.securityRating}"`,
      ];

      const output = `---\n${lines.join("\n")}\n---\n${content}`;
      fs.writeFileSync(filePath, output, "utf-8");
      console.log(`Updated: ${slug}`);
      updated++;
    } else {
      console.log(`Skipped: ${slug} (no changes)`);
    }
  }

  console.log(`\nDone: ${updated}/${dirs.length} updated`);
}

main();
