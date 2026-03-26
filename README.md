# Awesome Marketing Skills

Open-source AI marketing skills for Claude, ChatGPT, Cursor, and Manus. Browse them at [soku.ai/skills](https://soku.ai/skills).

## What is a Skill?

A skill is a structured prompt (in `SKILL.md` format) that teaches an AI agent how to perform a specific marketing task — SEO audits, ad copy generation, cold email sequences, and more. Each skill file contains:

- **Frontmatter** — metadata (title, description, category, tags, author, etc.)
- **Body** — the actual agent instructions: role definition, frameworks, checklists, output formats, and related skills

## Quick Start

```bash
# Browse all skills
https://soku.ai/skills

# Install a skill (coming soon)
npx skills install seo-audit
```

## Repository Structure

```
skills/
  seo-audit/
    SKILL.md           # Frontmatter + markdown content (required)
    PROMPT.md          # Copy-paste-ready prompt text (optional)
  cold-email-generator/
    SKILL.md
    PROMPT.md
  ...
skills.json              # Auto-generated index (do not edit manually)
templates/
  SKILL-TEMPLATE.md      # Template for new skills
  PROMPT-TEMPLATE.md     # Template for prompts (optional)
.github/
  workflows/
    build-index.yml      # Auto-generate skills.json on merge
    notify-web.yml       # Trigger soku.ai rebuild on update
```

## Contributing a Skill

### Step 1: Fork & Create

1. Fork this repo
2. Create a new directory under `skills/` with your skill's slug (lowercase, hyphens):
   ```
   skills/your-skill-name/SKILL.md
   ```

### Step 2: Write your SKILL.md

Use the template at `templates/SKILL-TEMPLATE.md`. Your frontmatter only needs these fields:

```yaml
---
title: "Your Skill Name"
description: "One-sentence description of what this skill does."
category: "SEO & Strategy"    # See categories below
tags: ["keyword1", "keyword2"]
compatibleModels: ["Claude", "ChatGPT", "Cursor"]
author:
  name: "Your Name"
  url: "https://github.com/your-username"   # Optional
relatedSlugs: ["other-skill-slug"]
---

# Your Skill Name

You are an expert in [domain]. Your goal is to [what the agent does].

## Context Gathering

Before starting, understand:
1. [What context does the agent need?]
2. [What constraints apply?]

## Framework / Methodology

[The core principles, checklists, or frameworks the agent should follow]

## Output Format

[How the agent should structure its response]

## Related Skills

- **other-skill**: For [related task]
```

The body is the **actual agent instruction** — what the AI reads when the skill is installed. Write it as if you're briefing an expert consultant.

That's it. Everything else is handled automatically — see [Schema Reference](#schema-reference) for details.

### Step 2b (Optional): Add a PROMPT.md

If your skill can be used as a standalone prompt (copy-paste into Claude/ChatGPT), add a `PROMPT.md` in the same directory:

```
skills/your-skill-name/
  SKILL.md      # Required: agent instructions
  PROMPT.md     # Optional: copy-paste-ready prompt
```

`PROMPT.md` is plain text — the exact prompt a user would paste into an AI chat. No frontmatter, no markdown formatting. Example:

```
You are an expert SEO auditor. Given a website URL, perform a comprehensive
technical and on-page SEO audit. Analyze:

1. Technical SEO: crawlability, indexation, robots.txt, sitemap, HTTPS, page speed
2. On-page SEO: title tags, meta descriptions, headings, content quality
3. Internal linking: orphan pages, broken links, anchor text distribution
4. Structured data: schema markup validation

Output a markdown report with issues grouped by priority (Critical, Warning,
Opportunity). Each issue should include: description, affected pages, and fix.
```

- If `PROMPT.md` exists → a "Copy Prompt" button appears on the skill page at soku.ai
- If not → no button, users use the skill via installation only

### Step 3: Submit a PR

1. Commit your `SKILL.md`
2. Open a Pull Request to `main`
3. CI validates your frontmatter format
4. A maintainer reviews for quality and accuracy
5. Once merged, your skill appears on [soku.ai/skills](https://soku.ai/skills) automatically

### Quality Guidelines

- **Be specific**: "SEO Audit for E-commerce Sites" is better than "SEO Helper"
- **Include real examples**: Show actual input/output, not just descriptions
- **Test with multiple models**: Verify your skill works on at least 2 models listed in `compatibleModels`
- **Keep it focused**: One skill = one task. Don't combine unrelated capabilities

## Categories

| Category | Description |
|----------|-------------|
| SEO & Strategy | Technical SEO, content strategy, keyword research, schema markup |
| CRO | Conversion rate optimization, A/B testing, landing page analysis |
| Content & Copy | Copywriting, content planning, editorial calendars |
| Paid & Measurement | Ad copy, UTM tracking, campaign analytics |
| Growth & Retention | Email sequences, referral programs, churn prevention |
| Sales GTM | Cold outreach, sales enablement, pitch decks |

## Schema Reference

SKILL.md frontmatter is split into two layers: fields you fill in, and fields the system generates automatically.

### Contributor Schema (you fill these)

| Field | Required | Description |
|-------|:--------:|-------------|
| `title` | Yes | Skill name |
| `description` | Yes | One-sentence description |
| `category` | Yes | One of the 6 categories above |
| `tags` | Yes | Keywords for search/filtering |
| `compatibleModels` | Yes | AI models you tested with (`Claude`, `ChatGPT`, `Cursor`, `Manus`) |
| `author.name` | Yes | Your display name |
| `author.url` | No | Your GitHub profile or website URL |
| `relatedSlugs` | Yes | Slugs of related skills for cross-linking |

### System Schema (auto-generated, do NOT fill these)

| Field | Source | Description |
|-------|--------|-------------|
| `author.avatarUrl` | CI: from PR author's GitHub profile | `https://github.com/{username}.png` |
| `publishedAt` | CI: PR merge date | Date the skill was first published |
| `updatedAt` | CI: latest commit date on the file | Last modification date |
| `version` | CI: from git tag or commit count | Semantic version |
| `installCommand` | CI: derived from directory name | `npx skills install {slug}` |
| `sourceUrl` | CI: derived from repo + directory | GitHub link to the SKILL.md |
| `iconEmoji` | Maintainer: assigned during review | Emoji icon for the skill card |
| `iconBgColor` | Maintainer: assigned during review | Tailwind background color class |
| `tier` | Maintainer: assigned after review | `certified` (reviewed) or `community` (unreviewed) |
| `forkCount` | Runtime: soku.ai analytics | Install/usage count (dynamic, not in frontmatter) |
| `securityRating` | Maintainer: assigned after review | `CLEAN`, `REVIEW`, or `UNKNOWN` |
| `mock` | Dev only | Development phase marker, never in production |

### Full Schema (what the system sees after merge)

This is the complete frontmatter after CI + maintainer enrichment. Contributors never need to write this — it's shown here for reference only.

```yaml
---
# Contributor fields
title: "Copywriting Framework"
description: "Write high-converting marketing copy using proven frameworks..."
category: "Content & Copy"
tags: ["copywriting", "headlines", "cta", "frameworks"]
compatibleModels: ["Claude", "ChatGPT", "Manus"]
author:
  name: "Jane Doe"
  url: "https://github.com/janedoe"
  avatarUrl: "https://github.com/janedoe.png"       # CI auto-filled
relatedSlugs: ["landing-page-cro", "content-strategy"]

# System fields (auto-generated)
publishedAt: "2026-03-10"                             # CI: merge date
updatedAt: "2026-03-22"                               # CI: last commit date
version: "1.0.0"                                      # CI: auto-incremented
installCommand: "npx skills install copywriting-framework"  # CI: from slug
sourceUrl: "https://github.com/About-Intelligence/awsome-marketing-skills/tree/main/skills/copywriting-framework"
iconEmoji: "✍️"                                       # Maintainer
iconBgColor: "bg-pink-100"                            # Maintainer
tier: "certified"                                     # Maintainer
securityRating: "CLEAN"                               # Maintainer
---
```

## How It Works (Technical)

```
Contributor submits PR
  → Only fills: title, description, category, tags, compatibleModels, author.name, author.url, relatedSlugs
        ↓
CI validates frontmatter
  → Checks required fields exist
  → Auto-fills: author.avatarUrl, publishedAt, version, installCommand, sourceUrl
        ↓
Maintainer reviews & merges
  → Assigns: iconEmoji, iconBgColor, tier, securityRating
        ↓
GitHub Actions: build-index.yml
  → Reads all skills/*/SKILL.md
  → Generates skills.json (complete index with all fields)
        ↓
GitHub Actions: notify-web.yml
  → repository_dispatch to nex-studio
        ↓
soku.ai rebuilds with new skill
  → New page at soku.ai/skills/{slug}
```

## License

MIT
