# Awesome Marketing Skills

**Turn any AI into a marketing expert.** 52 battle-tested skill prompts for SEO, CRO, copywriting, growth, and more — ready to use in ChatGPT, Claude, Cursor, or any AI tool you already have open.

> **Just want to browse and copy?** Head to [soku.ai/skills](https://soku.ai/skills) — no GitHub knowledge needed.

## What's a "skill"?

A skill is a detailed instruction set that turns a general AI into a specialist. Instead of figuring out the right prompt yourself, you give the AI a skill and it works like a consultant who already knows the frameworks, checklists, and output formats.

**Without a skill:** "Can you audit my site's SEO?" → vague, generic advice

**With a skill:** Structured audit covering technical SEO, on-page issues, content gaps, and a prioritized fix list — the same process a $200/hr consultant would follow.

## Who is this for?

- **Founders & solo marketers** who need expert-level marketing without hiring an agency
- **Marketing teams** who want repeatable frameworks instead of starting from scratch every time
- **Growth engineers** who build landing pages, signup flows, and onboarding — and want conversion-tested copy and structure
- **Content creators** who need SEO briefs, social posts, or email sequences that follow proven playbooks
- **Anyone using AI for marketing** who's tired of getting generic, surface-level outputs

## How to Use

Pick a skill, copy the prompt, paste it into your AI tool. That's it.

### Option A: Browse on soku.ai (easiest)

1. Go to [soku.ai/skills](https://soku.ai/skills)
2. Find the skill you need (filter by category like SEO, CRO, Growth, etc.)
3. Click **"Copy Prompt"**
4. Paste into your AI tool and start chatting

### Option B: Use a SKILL.md file from this repo

1. Open any skill folder (e.g. [`skills/seo-audit/SKILL.md`](skills/seo-audit/SKILL.md))
2. Copy everything **below the `---` frontmatter block** (the markdown content)
3. Paste it as your first message or system prompt

### Option C: Create a skill on claude.ai using Claude's skill-creator

Claude.ai has a built-in skill-creator that can turn any SKILL.md into a properly formatted skill for you.

1. Start a new project on [claude.ai](https://claude.ai)
2. Paste this prompt along with the SKILL.md content:
   ```
   Let's create a skill together using your skill-creator skill. First i will give you a skill.md: [paste SKILL.md content here]
   ```
3. Claude will read the skill-creator guide, draft the skill, run test cases, and package it automatically

![Creating a skill on claude.ai using the built-in skill-creator](assets/claude-create-skill.png)

4. Once Claude finishes, click **"Save skill"** to add it to your skill library

![Saving the skill after Claude creates it](assets/claude-save-skill.png)

5. The skill is now in your library — you can use it in any conversation

![Skill added to your claude.ai library](assets/skill-added.png)

### Option D: Install as a Claude Code slash command

If you use [Claude Code](https://docs.anthropic.com/en/docs/claude-code) (Anthropic's CLI tool):

```bash
npx awesome-marketing-skills install seo-audit
```

Then type `/seo-audit` inside Claude Code to activate the skill.

Install all 52 skills at once:

```bash
npx awesome-marketing-skills install --all
```

See what's available:

```bash
npx awesome-marketing-skills list
```

Remove a skill:

```bash
npx awesome-marketing-skills remove seo-audit
```

---

### Using Skills in Different AI Tools

<details>
<summary><strong>ChatGPT</strong></summary>

1. Start a new chat
2. Paste the skill prompt as your first message
3. Follow up with your specific request, e.g.:

```
Audit the SEO for https://example.com — focus on technical issues and content gaps.
We're a B2B SaaS in the project management space.
```

**Tip:** You can also save the skill as a Custom GPT instruction for repeated use.
</details>

<details>
<summary><strong>Claude (web or desktop app)</strong></summary>

1. Start a new conversation
2. Paste the skill prompt as your first message
3. Follow up with your request
4. For best results, use Claude Opus or Sonnet

**Tip:** Create a Project and paste the skill into the Project Instructions — it'll apply to every conversation in that project.

**Even better:** Use Claude's built-in skill-creator to turn any SKILL.md into a saved skill — see [Option C](#option-c-create-a-skill-on-claudeai-using-claudes-skill-creator) above.
</details>

<details>
<summary><strong>Cursor / Windsurf / other AI code editors</strong></summary>

1. Open your project in the editor
2. Paste the skill prompt into the AI chat panel
3. These tools can read your codebase, so skills like `schema-markup`, `analytics-tracking`, and `signup-flow-cro` can directly modify your code

</details>

<details>
<summary><strong>Any other AI tool</strong></summary>

These skills work with any AI that accepts text prompts — Gemini, Copilot, Perplexity, Manus, or local models. Just copy the prompt and paste it in.

</details>

---

## Skill Catalog

52 skills across 7 categories. Browse all skills with descriptions at [soku.ai/skills](https://soku.ai/skills).

<details>
<summary><strong>SEO</strong> (10 skills)</summary>

| When you need to... | Skill |
|---------------------|-------|
| Find out why your site isn't ranking | [SEO Audit](skills/seo-audit/) |
| Discover keywords your competitors rank for | [Organic Keyword Spy](skills/organic-keyword-spy/) |
| Optimize content for AI search (ChatGPT, Perplexity) | [AI SEO](skills/ai-seo/) |
| Check if AI search engines mention your brand | [GEO Visibility Audit](skills/geo-visibility-audit/) |
| Plan your site's page hierarchy and URL structure | [Site Architecture](skills/site-architecture/) |
| Create SEO pages at scale with templates | [Programmatic SEO](skills/programmatic-seo/) |
| Add structured data / rich snippets | [Schema Markup](skills/schema-markup/) |
| Find keyword opportunities | [Keyword Discovery](skills/keyword-discovery/) |
| Write a content brief for writers | [Search Content Brief](skills/search-content-brief/) |
| Analyze your backlink profile | [Backlink Profiler](skills/backlink-profiler/) |

</details>

<details>
<summary><strong>Content & Copy</strong> (8 skills)</summary>

| When you need to... | Skill |
|---------------------|-------|
| Write landing page or homepage copy | [Copywriting](skills/copywriting/) |
| Edit and polish existing copy | [Copy Editing](skills/copy-editing/) |
| Plan what content to create and when | [Content Strategy](skills/content-strategy/) |
| Create LinkedIn, Twitter/X, or social posts | [Social Content](skills/social-content/) |
| Come up with a product or feature name | [Product Name](skills/product-name/) |
| Craft your positioning statement | [Positioning Ideas](skills/positioning-ideas/) |
| Write your value proposition | [Value Proposition](skills/value-proposition/) |
| Generate value prop variations | [Value Prop Statements](skills/value-prop-statements/) |

</details>

<details>
<summary><strong>CRO</strong> (8 skills)</summary>

| When you need to... | Skill |
|---------------------|-------|
| Improve any marketing page's conversion rate | [Page CRO](skills/page-cro/) |
| Design and plan an A/B test | [A/B Test Setup](skills/ab-test-setup/) |
| Analyze A/B test results | [A/B Test Analysis](skills/ab-test-analysis/) |
| Optimize signup and registration flows | [Signup Flow CRO](skills/signup-flow-cro/) |
| Improve post-signup onboarding | [Onboarding CRO](skills/onboarding-cro/) |
| Optimize lead capture and contact forms | [Form CRO](skills/form-cro/) |
| Create high-converting popups and modals | [Popup CRO](skills/popup-cro/) |
| Design in-app paywalls and upgrade screens | [Paywall & Upgrade CRO](skills/paywall-upgrade-cro/) |

</details>

<details>
<summary><strong>Paid & Ads</strong> (3 skills)</summary>

| When you need to... | Skill |
|---------------------|-------|
| Run Google, Meta, or LinkedIn ad campaigns | [Paid Ads](skills/paid-ads/) |
| Generate ad copy variations at scale | [Ad Creative](skills/ad-creative/) |
| Spy on competitors' paid keywords | [Paid Keyword Spy](skills/paid-keyword-spy/) |

</details>

<details>
<summary><strong>Analytics</strong> (2 skills)</summary>

| When you need to... | Skill |
|---------------------|-------|
| Set up analytics and event tracking | [Analytics Tracking](skills/analytics-tracking/) |
| Analyze user cohorts and retention | [Cohort Analysis](skills/cohort-analysis/) |

</details>

<details>
<summary><strong>Growth</strong> (11 skills)</summary>

| When you need to... | Skill |
|---------------------|-------|
| Build email drip campaigns | [Email Sequence](skills/email-sequence/) |
| Plan a product launch or Product Hunt launch | [Launch Strategy](skills/launch-strategy/) |
| Design a referral or affiliate program | [Referral Program](skills/referral-program/) |
| Reduce churn with save offers and dunning | [Churn Prevention](skills/churn-prevention/) |
| Figure out pricing and packaging | [Pricing Strategy](skills/pricing-strategy/) |
| Create lead magnets for email capture | [Lead Magnets](skills/lead-magnets/) |
| Plan a free tool for marketing | [Free Tool Strategy](skills/free-tool-strategy/) |
| Brainstorm marketing ideas | [Marketing Ideas](skills/marketing-ideas/) |
| Apply psychology to your marketing | [Marketing Psychology](skills/marketing-psychology/) |
| Identify growth loops in your product | [Growth Loops](skills/growth-loops/) |
| Define your North Star metric | [North Star Metric](skills/north-star-metric/) |

</details>

<details>
<summary><strong>Sales & GTM</strong> (10 skills)</summary>

| When you need to... | Skill |
|---------------------|-------|
| Write cold outreach emails that get replies | [Cold Email](skills/cold-email/) |
| Create sales decks and one-pagers | [Sales Enablement](skills/sales-enablement/) |
| Build "[X] vs [Y]" comparison pages | [Competitor Alternatives](skills/competitor-alternatives/) |
| Create competitive battlecards for sales | [Competitive Battlecard](skills/competitive-battlecard/) |
| Plan your go-to-market strategy | [GTM Strategy](skills/gtm-strategy/) |
| Choose GTM motions (sales-led vs product-led) | [GTM Motions](skills/gtm-motions/) |
| Set up lead scoring and routing | [RevOps](skills/revops/) |
| Define your ideal customer profile | [Ideal Customer Profile](skills/ideal-customer-profile/) |
| Find your beachhead market segment | [Beachhead Segment](skills/beachhead-segment/) |
| Document your product for AI context | [Product Marketing Context](skills/product-marketing-context/) |

</details>

> **Pro tip:** Run [Product Marketing Context](skills/product-marketing-context/) first to create a context doc about your product. Other skills will pick it up automatically and skip the Q&A phase — saving you time on every skill you run after.

## Combining Skills

Skills work even better when chained together:

```
Keyword Discovery → Search Content Brief → Copywriting
```
Find keyword opportunities, create a brief, then write the content.

```
Product Marketing Context → Competitor Alternatives → Ad Creative
```
Define your positioning, build comparison pages, then generate ad copy.

```
SEO Audit → Site Architecture → Programmatic SEO
```
Diagnose issues, restructure the site, then scale pages.

## Contributing

Want to add a skill? See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT

---

If these skills save you time, star the repo — it helps other marketers find them.
