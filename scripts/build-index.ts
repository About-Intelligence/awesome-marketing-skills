import matter from "gray-matter";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const SKILLS_DIR = path.resolve(__dirname, "../skills");
const OUTPUT_FILE = path.resolve(__dirname, "../skills.json");
const REPO = "About-Intelligence/awesome-marketing-skills";

interface SkillIndex {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  compatibleModels: string[];
  author: {
    name: string;
    url?: string;
    avatarUrl?: string;
  };
  relatedSlugs: string[];
  i18nTriggers?: string[];
  // System-generated fields
  publishedAt: string;
  updatedAt: string;
  version: string;
  installCommand: string;
  sourceUrl: string;
}

function getGitDate(filePath: string, flag: string): string {
  try {
    const date = execSync(`git log -1 --format=%aI ${flag} -- "${filePath}"`, {
      encoding: "utf-8",
    }).trim();
    return date ? date.split("T")[0] : new Date().toISOString().split("T")[0];
  } catch {
    return new Date().toISOString().split("T")[0];
  }
}

function getAuthorAvatar(authorUrl?: string): string | undefined {
  if (!authorUrl) return undefined;
  const match = authorUrl.match(/github\.com\/([^/]+)/);
  return match ? `https://github.com/${match[1]}.png` : undefined;
}

function buildIndex(): SkillIndex[] {
  const skills: SkillIndex[] = [];

  const dirs = fs
    .readdirSync(SKILLS_DIR)
    .filter((d) => fs.statSync(path.join(SKILLS_DIR, d)).isDirectory());

  for (const slug of dirs) {
    const skillFile = path.join(SKILLS_DIR, slug, "SKILL.md");
    if (!fs.existsSync(skillFile)) continue;

    const raw = fs.readFileSync(skillFile, "utf-8");
    const { data } = matter(raw);

    // Validate required fields
    const required = [
      "title",
      "description",
      "category",
      "tags",
      "compatibleModels",
    ];
    const missing = required.filter((f) => !data[f]);
    if (missing.length > 0) {
      console.warn(
        `Skipping ${slug}: missing required fields: ${missing.join(", ")}`,
      );
      continue;
    }

    const skill: SkillIndex = {
      slug,
      title: data.title,
      description: data.description,
      category: data.category,
      tags: data.tags || [],
      compatibleModels: data.compatibleModels || [],
      author: {
        name: data.author?.name || "Unknown",
        url: data.author?.url,
        avatarUrl: data.author?.avatarUrl || getAuthorAvatar(data.author?.url),
      },
      relatedSlugs: data.relatedSlugs || [],
      ...(data.i18nTriggers?.length ? { i18nTriggers: data.i18nTriggers } : {}),
      publishedAt: data.publishedAt || getGitDate(skillFile, "--diff-filter=A"),
      updatedAt: data.updatedAt || getGitDate(skillFile, ""),
      version: data.version || "1.0.0",
      installCommand: `npx skills install ${slug}`,
      sourceUrl: `https://github.com/${REPO}/tree/main/skills/${slug}`,
    };

    skills.push(skill);
  }

  return skills.sort((a, b) => a.slug.localeCompare(b.slug));
}

const skills = buildIndex();
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(skills, null, 2) + "\n", "utf-8");
console.log(`Generated skills.json with ${skills.length} skill(s)`);
