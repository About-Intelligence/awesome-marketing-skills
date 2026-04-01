## Architecture

```
┌─────────────────────────────────┐       ┌──────────────────────────────┐
│  awesome-marketing-skills        │       │  nex-studio (apps/web)       │
│  (开源 repo，初期闭源)            │       │                              │
│                                 │       │  scripts/fetch-skills.ts     │
│  skills/                        │       │    ↓                         │
│    seo-audit/SKILL.md           │       │  .cache/skills/  (gitignore) │
│    cold-email/SKILL.md          │       │    skills.json               │
│    ...                          │       │    seo-audit/index.md        │
│  skills.json (Actions 自动生成)  │       │    ...                       │
│                                 │       │                              │
│  PR merged                      │       │  content/skills.ts           │
│    → Actions 更新 skills.json   │──→────│    读取 .cache/skills/       │
│    → repository_dispatch        │       │    generateStaticParams()    │
│      通知 nex-studio rebuild    │       │    → SSG 静态页面            │
└─────────────────────────────────┘       └──────────────────────────────┘
```

---

## Phase 1：Repo 基础搭建

- [x] 用 draft-readme.md 内容替换 README.md
- [x] 创建目录结构：`skills/`、`templates/`、`.github/workflows/`
- [x] 编写 `templates/SKILL-TEMPLATE.md` — 贡献者 SKILL.md 模板（含 frontmatter 示例）
- [x] 编写 `templates/PROMPT-TEMPLATE.md` — 可选的 copy-paste prompt 模板
- [x] 添加 LICENSE 文件（MIT）

## Phase 2：CI/CD 自动化

### 2.1 GitHub Actions
- [x] 编写 `.github/workflows/build-index.yml` — push to main 时读取所有 `skills/*/SKILL.md`，运行 `scripts/build-index.ts` 生成 `skills.json`
- [x] 编写 `.github/workflows/notify-web.yml` — `skills.json` 变更时 `repository_dispatch` 通知 `About-Intelligence/nex-studio`（需配置 `NEX_STUDIO_DISPATCH_TOKEN` secret）
- [x] 编写 `scripts/build-index.ts` — 解析 frontmatter、校验必填字段、自动填充系统字段（avatarUrl, publishedAt, updatedAt, installCommand, sourceUrl）
- [x] 配置 `NEX_STUDIO_DISPATCH_TOKEN` secret
  - Fine-grained PAT `nex-studio-dispatch`，scope: `About-Intelligence/nex-studio` Contents R/W
  - 已添加到 awesome-marketing-skills → Settings → Secrets → Actions（Repository secret）

### 2.2 nex-studio 侧对接（在 About-Intelligence/nex-studio 操作）

#### 数据拉取
- [ ] 编写 `apps/web/scripts/fetch-skills.ts` — 读取 awesome-marketing-skills 的 `skills.json` 获取 slug 列表，逐个拉取 `skills/*/SKILL.md` 到 `.cache/skills/`
- [ ] 将 `.cache/skills/` 加入 `apps/web/.gitignore`
- [ ] `apps/web/package.json` 添加 `"fetch-skills": "tsx scripts/fetch-skills.ts"`

#### 数据读取
- [ ] 更新 `content/skills.ts:51` — skillsDirectory 改为 `.cache/skills/`，fallback 到 `content/skills/`（本地开发无需 fetch）
- [ ] 删除 `content/skills/` 下 12 个 demo skill（数据源统一到 awesome-marketing-skills）

#### 构建集成
- [ ] `apps/web/package.json` build 脚本改为 `"build": "tsx scripts/fetch-skills.ts && next build"`
- [ ] 新建 `.github/workflows/rebuild-on-skills-update.yml` — 监听 `repository_dispatch` 事件（由 awesome-marketing-skills 发出），触发 staging 重新部署
  - 注意：现有 `build-and-sync-skills.yml` 是同步到 GCS 的，与此无关
  - 现有 `deploy-web-service.yml` 是 push-to-branch 触发的，dispatch workflow 可调用它或独立处理

## Phase 3：内容填充（冷启动 50-100 个 Skills）

SKILL.md = frontmatter（metadata）+ body（agent 指令原文），不做内容改写
网站（soku.ai）直接渲染 body 作为 skill 详情页内容

### 3.0 准备工作
- [x] 写转换脚本 `scripts/convert.ts`：读取源 SKILL.md → 映射 frontmatter → body 原样保留 → 输出到 `skills/<slug>/SKILL.md`
- ~~脚本支持 `--source` 参数~~ — 不需要，各来源格式差异大，按需写独立转换逻辑即可

### 3.1 Corey Haines Marketing Skills（33 个，MIT）✅
源 repo：`github.com/coreyhaines31/marketingskills`（已 clone 到 `/tmp/marketingskills`）
Corey 的 SKILL.md body 本身就是 agent 指令，直接保留。只需映射 frontmatter（name → title, description 清洗, category 从 mapping 查）
- [x] Clone repo，盘点 33 个 skill 与我们 6 个 category 的映射关系 → 见 `category-mapping.md`
- [x] 单个验证：seo-audit 转换成功 → `skills/seo-audit/SKILL.md`
- [x] 批量转换：`npx tsx scripts/convert.ts --all`（33/33 完成）
- [x] 人工审核：description 清洗质量、tags 提取、category 归类

### 3.2 Huryn PM Skills（MIT）
调研结论：VoltAgent/awesome-agent-skills 本身只是链接目录，Corey Haines 部分 100% 重复已跳过。
siegerts/skills-marketing 是 Kiro CLI demo 项目，无新 skill，已跳过。
实际有价值的来源：`github.com/phuryn/pm-skills`（MIT），偏产品管理但有 ~10 个营销相关 skill 可补充。
所有 skill 均为纯 prompt 模板，无第三方 API/gateway 依赖。

待补充的 skill（与 3.1 无 slug 重复）：
- `gtm-strategy` — 完整 GTM 规划（补充 launch-strategy 的不足）
- `gtm-motions` — PLG vs sales-led vs ABM 选择
- `ideal-customer-profile` — 结构化 ICP 定义
- `competitive-battlecard` — 销售 battlecard（补充 competitor-alternatives）
- `growth-loops` — 增长飞轮识别
- `positioning-ideas` — 定位策略
- `value-prop-statements` — 价值主张生成
- `ab-test-analysis` — A/B 测试统计分析（补充 ab-test-setup）
- `cohort-analysis` — 留存/群组分析

- [x] Clone phuryn/pm-skills，提取 13 个 marketing 相关 skill（跳过 `marketing-ideas` 重复 slug）
- [x] 确认 category 归类，编写 `scripts/convert-phuryn.ts`
- [x] 批量转换 13/13 完成（总计 46 个 skill：33 Corey + 13 Huryn）
- [x] 人工审核：description 质量、category 归类、补充 relatedSlugs（通过 enrich-skills.ts 完成）

### 3.x 其他来源
- [ ] 整理 Sanity 官方 Skills（SEO、A/B 测试等）
- [ ] 整理 auto-ads-poc 内部 Skills

### 3.3 n8n Marketing Workflows（39 个）
素材：`tmp/n8n/`
- `n8n-top-marketing-workflows.md` — n8n API 抓取的 Top 99 workflow 原始数据（ID、URL、浏览量、集成服务）
- `skills-desc.md` — 已从中筛选并设计的 39 个 skill 工程描述（slug、input/output、steps、eval_criteria），按 9 类组织

9 个类别（39 个 skill）：
1. 社媒内容创作与发布（5）：multi-platform-social-post, linkedin-post-with-image, trending-topic-social-posts, instagram-content-from-calendar, voice-to-linkedin-post
2. AI 视频生成与分发（5）：ai-viral-video-generator, video-multi-platform-distributor, youtube-shorts-auto-creator, product-marketing-video-creator, podcast-to-social-clips
3. SEO 内容与博客文章生产（5）：seo-blog-post-generator, blog-post-with-approval-flow, seo-article-for-webflow, shopify-product-description-generator, guest-post-generator
4. Newsletter 与内容聚合（3）：ai-newsletter-generator, content-summarizer-bot, daily-podcast-digest
5. 市场调研与竞品分析（5）：web-page-scraper-analyzer, landing-page-analyzer, ai-deep-research-agent, google-trends-monitor, chat-research-agent
6. SEO 监控与分析（3）：seo-keyword-rank-tracker, search-console-ai-analyzer, seo-keyword-analyzer
7. 线索获取与数据富化（5）：google-maps-lead-scraper, ai-lead-generation-agent, linkedin-lead-generator, lead-data-enrichment, apollo-linkedin-research-pipeline
8. 邮件外联与线索培育（4）：ai-email-auto-responder, personalized-outreach-email-generator, email-campaign-analyzer, multi-agent-cold-email-writer
9. 广告投放报告与营销分析（4）：unified-marketing-report, facebook-meta-ads-analyzer, meta-ads-report-via-slack, google-ads-reporter

转换方式：直接以 `skills-desc.md` 为输入源（已有完整的工程描述），转成目标 SKILL.md 格式

⚠️ **许可证风险：** n8n 使用 Sustainable Use License（非 MIT），社区 workflow 模板无独立开源许可。
我们的 SKILL.md 内容虽是自己写的 prompt/文档，不含 n8n 代码，但 skill 的 CTA 引导用户使用 soku.ai 产品（商业用途），
基于 n8n workflow 设计的 skill 可能存在商业再分发的灰色地带。
**待决定：** 是否需要法律审查，或将 n8n 来源的 skill 标记为独立原创内容（不引用 n8n workflow 来源）。

- [ ] 确认 n8n 来源 skill 的许可证合规性（商业 CTA 场景）
- [ ] 将 39 个 skill 映射到我们的 6 个 category
- [ ] 批量转换：skills-desc.md 的 yaml 描述 → SKILL.md 格式（Why it works, How to use, Real-world example）
- [ ] 人工审核转换结果

### 3.4 去重与交叉引用 ✅
- [x] 多源内容去重 — 46 个 skill 无实际重复（`competitive-battlecard` vs `competitor-alternatives`、`ab-test-analysis` vs `ab-test-setup` 等均为互补关系）
- [x] 建立 relatedSlugs 交叉引用网络（13 个 Huryn skill 已补充 relatedSlugs）
- [x] 为每个 skill 分配 iconEmoji、iconBgColor（`scripts/enrich-skills.ts`）
- [x] 审核并标记 tier（全部 community）和 securityRating（全部 CLEAN — 纯 prompt 无外部依赖）

## Phase 4：社区与分发

- [x] 编写 CONTRIBUTING.md（贡献指南，引用 Quality Guidelines）
- [ ] 设置 PR template（引导贡献者填写必要信息）
- [ ] 实现 `npx skills install <slug>` 安装机制
- [ ] 仓库从闭源切换为公开