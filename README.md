# Awesome Marketing Skills

A curated collection of production-ready AI marketing skills for Claude, ChatGPT, Cursor, and Manus. Every skill has been tested in real marketing workflows — not toy demos, but frameworks you can put to work today. Browse them at [soku.ai/skills](https://soku.ai/skills).

## 🚀 How to Use

A **skill** is a structured prompt that teaches an AI agent how to perform a specific marketing task — with proven frameworks, checklists, and output formats baked in. Instead of writing prompts from scratch, you give AI a skill and it works like an expert consultant.

### What can you do with these skills?

| When you need to... | Use this skill | What you'll get |
|---------------------|---------------|-----------------|
| Figure out why your site isn't ranking | `seo-audit` | Prioritized list of technical and on-page SEO issues with fixes |
| Find keywords your competitors rank for but you don't | `organic-keyword-spy` | Keyword gap analysis with ROI scores and a content plan |
| Write a landing page that converts | `copywriting` | Conversion-focused copy using AIDA, PAS, or other proven frameworks |
| Plan a Product Hunt launch | `launch-strategy` | Pre-launch, launch day, and post-launch playbook |
| Set up an email drip campaign | `email-sequence` | Full sequence with subject lines, timing, and segmentation |
| Reduce churn | `churn-prevention` | Cancellation flow, save offers, and dunning email templates |
| Build competitor comparison pages | `competitor-alternatives` | SEO-optimized "[X] vs [Y]" and "[X] alternatives" pages |
| Check if AI search engines cite your brand | `geo-visibility-audit` | Visibility scorecard across ChatGPT, Perplexity, Google AI Overviews |

### Example: running an SEO audit

![alt text](image.png)

**Step 1** — Copy the skill prompt from [soku.ai/skills/seo-audit](https://soku.ai/skills/seo-audit), or open the `SKILL.md` file directly.

**Step 2** — Paste it into Claude, ChatGPT, or Cursor as a system prompt or first message.

**Step 3** — Tell the AI what to audit:


```
Audit the SEO for https://example.com — focus on technical issues
and content gaps. We're a B2B SaaS in the project management space.
```

The AI will follow the skill's framework — gathering context, running through its checklist, and producing a structured report with prioritized recommendations.

### Tips

- **Combine skills** — run `keyword-discovery` first, then feed the results into `search-content-brief` to plan content
- **Add your product context** — save a `.agents/product-marketing-context.md` file so skills skip the Q&A and get straight to work
- **Browse by category** — [soku.ai/skills](https://soku.ai/skills) lets you filter by SEO, CRO, Growth, and more

## 📦 Skills

Browse all skills at [soku.ai/skills](https://soku.ai/skills), or explore the [`skills/`](skills/) directory.

| Category | Covers |
|----------|--------|
| 🔍 **SEO & Strategy** | Technical SEO, keyword research, backlink analysis, AI search (GEO), content strategy, site architecture |
| 📊 **CRO** | Page optimization, A/B testing, signup flows, onboarding, popups, paywalls |
| ✍️ **Content & Copy** | Copywriting, copy editing, content briefs, social content, naming, positioning |
| 📣 **Paid & Measurement** | Ad campaigns, ad creative, competitive PPC intelligence, analytics, cohort analysis |
| 🚀 **Growth & Retention** | Email sequences, launch strategy, referral programs, churn prevention, pricing |
| 🎯 **Sales GTM** | Cold email, sales enablement, competitive battlecards, GTM strategy, RevOps |

## 🗂️ Repository Structure

```
skills/
  seo-audit/
    SKILL.md           # Frontmatter + markdown content (required)
    PROMPT.md          # Copy-paste-ready prompt text (optional)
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

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to submit a new skill.

## 📄 License

MIT

Star this repo if you find it useful. It helps others discover these tools.
