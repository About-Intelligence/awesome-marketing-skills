# Contributing

Thanks for contributing to awsome-marketing-skills! This guide covers everything you need to submit a new skill.

## Quick Start

1. Fork the repo
2. Create `skills/your-skill-slug/SKILL.md`
3. Fill in the frontmatter and write your agent instructions
4. Submit a PR to `main`

## Directory Structure

```
skills/your-skill-slug/
  SKILL.md      # Required: frontmatter + markdown instructions
  PROMPT.md     # Optional: copy-paste-ready plain text prompt
```

The slug must be lowercase with hyphens (e.g., `seo-audit`, `cold-email`).

## SKILL.md Format

Every SKILL.md needs YAML frontmatter followed by markdown content:

```yaml
---
title: "Your Skill Title"
description: "One sentence describing what this skill does."
category: "SEO & Strategy"
tags: ["keyword1", "keyword2", "keyword3"]
compatibleModels: ["Claude", "ChatGPT", "Cursor"]
author:
  name: "Your Name"
  url: "https://github.com/yourname"
relatedSlugs: ["related-skill-1", "related-skill-2"]
---

# Your Skill Title

Your agent instructions go here...
```

### Required Fields

| Field | Description |
|-------|-------------|
| `title` | Skill name |
| `description` | One sentence, be specific |
| `category` | One of the 6 categories below |
| `tags` | Keywords for search/filtering |
| `compatibleModels` | AI models you've tested with |
| `author.name` | Your display name |
| `relatedSlugs` | Related skill slugs (can be empty `[]`) |

### Auto-Generated Fields (do NOT fill these in)

The CI pipeline automatically sets: `author.avatarUrl`, `publishedAt`, `updatedAt`, `version`, `installCommand`, `sourceUrl`.

### Assigned by Maintainers

After review, maintainers will assign: `iconEmoji`, `iconBgColor`, `tier` (certified/community), `securityRating`.

## Categories

Choose exactly one:

| Category | Covers |
|----------|--------|
| **SEO & Strategy** | Technical SEO, content strategy, keyword research, schema markup |
| **CRO** | Conversion rate optimization, A/B testing, landing page analysis |
| **Content & Copy** | Copywriting, content planning, editorial calendars |
| **Paid & Measurement** | Ad copy, UTM tracking, campaign analytics |
| **Growth & Retention** | Email sequences, referral programs, churn prevention |
| **Sales GTM** | Cold outreach, sales enablement, pitch decks |

## PROMPT.md (Optional)

A plain text version of the prompt users can copy-paste directly into an AI chat. No frontmatter, minimal formatting. If present, enables "Copy Prompt" on soku.ai.

## Quality Guidelines

- **Be specific** -- "SEO Audit for E-commerce Sites" is better than "SEO Helper"
- **Include real examples** -- Show actual input/output, not just descriptions
- **Test with multiple models** -- Verify on at least 2 compatible models before submitting
- **Keep it focused** -- One skill = one task. Don't combine unrelated capabilities
- **Reference context** -- If your skill benefits from product context, check for `.agents/product-marketing-context.md`

## What Happens After You Submit

1. CI validates your frontmatter (missing required fields = build warning)
2. A maintainer reviews for quality and category fit
3. Once merged, CI generates `skills.json` and triggers a rebuild on soku.ai
4. Your skill goes live at `soku.ai/skills/your-skill-slug`

## Templates

See `templates/SKILL-TEMPLATE.md` for a full annotated example.
