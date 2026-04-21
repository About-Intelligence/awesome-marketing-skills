---
title: "Ad Creative Spy"
description: "Research and deconstruct competitor ad creatives across Meta, TikTok, LinkedIn, and Google Search — hooks, selling points, CTAs, video analysis, and strategy inference."
category: "Paid & Measurement"
tags: ["competitive-intelligence", "ad-creative", "meta-ads", "competitor-research", "creative-strategy"]
compatibleModels: ["Claude"]
author:
  name: "Gloria"
  url: "https://github.com/gloriathepenguin"
relatedSlugs: ["ad-creative", "paid-ads", "competitive-battlecard"]
i18nTriggers: ["竞品广告分析", "广告素材侦察", "競合広告分析", "경쟁사 광고 분석", "espionaje publicitario"]
---

# Ad Creative Spy

Research and analyze competitor ad creatives across Meta, TikTok, LinkedIn, and Google Search. Goes beyond cataloging — structurally deconstructs creatives, runs AI video analysis on downloaded ads, analyzes engagement, and infers competitor strategy.

## Inputs

- `$ARGUMENTS` — competitor domain or brand name. If empty, analyze all competitors from `context/` or `tasks/{folder}/competitor-list.json`.

## Context Gathering

**Check for product marketing context first:**
If `.agents/product-marketing-context.md` exists, read it before asking questions.

Before starting, confirm:

1. **Target competitor** — domain or brand name
2. **Required APIs** — ensure `FOREPLAY_API_KEY`, `DATAFORSEO_API_KEY`, `GEMINI_API_KEY` are set
3. **Scope** — Meta only, or include Google Search ads?

## API Reference

This skill hits three third-party APIs directly.

### Foreplay

Official API docs: https://docs.foreplay.co (OpenAPI spec: https://docs.foreplay.co/openapi.json)

Base URL: `https://public.api.foreplay.co`
Auth header: `Authorization: $FOREPLAY_API_KEY` (raw key, no `Bearer` prefix)
Method: `GET` for all actions.

#### `get_brands_by_domain`

Look up Foreplay brand records for a domain.

```bash
curl -sS -G "https://public.api.foreplay.co/api/brand/getBrandsByDomain" \
  -H "Authorization: $FOREPLAY_API_KEY" \
  --data-urlencode "domain=competitor.com"
```

Required: `domain`. Response: brand objects with `id`, `name`, `facebookPageId`.

#### `get_ads_by_brand`

List ads for a Foreplay brand id. **This is the primary collection path — always prefer it over `discovery_search`.**

```bash
# First page
curl -sS -G "https://public.api.foreplay.co/api/brand/getAdsByBrandId" \
  -H "Authorization: $FOREPLAY_API_KEY" \
  --data-urlencode "brand_ids=$BRAND_ID" \
  --data-urlencode "order=longest_running" \
  --data-urlencode "limit=250"

# Subsequent pages (repeat until metadata.cursor is null)
curl -sS -G "https://public.api.foreplay.co/api/brand/getAdsByBrandId" \
  -H "Authorization: $FOREPLAY_API_KEY" \
  --data-urlencode "brand_ids=$BRAND_ID" \
  --data-urlencode "order=longest_running" \
  --data-urlencode "limit=250" \
  --data-urlencode "cursor=$CURSOR"
```

**Critical parameters:**

- `brand_ids` — correct param name (snake_case plural). Using `brandId` returns a 400 error.
- `order=longest_running` — **mandatory**. The default `newest` order pushes all Proven Winners (30d+ survivors) to the back of the list. A single page with `newest` will return 0 Proven Winners.
- Paginate via `metadata.cursor` until cursor is null or returned count < limit.
- `getAdsByBrandId` does not support `running_duration_min_days` — filter client-side after fetching all pages:

```python
proven_winners = [
    ad for ad in all_ads
    if (ad.get('running_duration') or {}).get('days', 0) >= 30
]
```

#### `discovery_search`

Free-text discovery across Meta/Instagram/TikTok/LinkedIn/Threads. **Use as fallback only when `get_brands_by_domain` returns no brand id.** Keyword matching returns ads from unrelated accounts that merely mention the brand name in copy — this contaminates the dataset with non-brand ads (~10–20% false positive rate).

```bash
curl -sS -G "https://public.api.foreplay.co/api/discovery/ads" \
  -H "Authorization: $FOREPLAY_API_KEY" \
  --data-urlencode "query=BrandName" \
  --data-urlencode "live=true" \
  --data-urlencode "publisher_platform=facebook" \
  --data-urlencode "publisher_platform=instagram" \
  --data-urlencode "publisher_platform=tiktok" \
  --data-urlencode "publisher_platform=linkedin" \
  --data-urlencode "publisher_platform=threads" \
  --data-urlencode "limit=50" \
  --data-urlencode "order=longest_running"
```

Multi-valued params like `publisher_platform` must be repeated as separate `&key=value` pairs. Filters: `live`, `display_format` (`video|image|carousel|dco|dpa|multi_images|multi_videos|multi_medias|event|text|story|reels`), `publisher_platform`, `language`, `order` (`longest_running|newest|oldest|most_relevant|saved_newest`), `start_date`/`end_date`, `niches`, `market_target` (`b2b|b2c`), `running_duration_min_days/max_days`, `cursor` (paginate via `metadata.cursor`).

**When using `discovery_search`, always apply this two-condition filter before including any ad in analysis:**

```python
def is_valid_brand_ad(ad, target_domain="competitor.com"):
    tpm = ad.get("time_product_was_mentioned", -1)
    if tpm == -1:        # product not detected in video
        return False
    if tpm > 120:        # product appears too late — ad promotes something else
        return False
    link_url = ad.get("link_url") or ""
    if link_url and target_domain not in link_url:  # landing page is not the target brand
        return False
    return True
```

#### `get_ad_details`

Full record for a single ad: video files, thumbnails, headlines, descriptions, CTA, transcription, AI emotion, duration, niche.

`GET /api/ad?adId=...`

> **⚠️ Video download trap**: the `video` field returned by `get_ads_by_brand` and `discovery_search` is the **account's most recently uploaded video**, NOT the specific ad's video. Always call `get_ad_details?adId=...` to get the correct per-ad video URL before downloading. Downloading from the `video` field will give you the wrong video ~50% of the time for third-party KOL accounts.

### DataForSEO — `domain_intersection` (paid mode)

Base URL: `https://api.dataforseo.com`
Auth header: `Authorization: Basic $DATAFORSEO_API_KEY` (already base64-encoded).
Endpoint: `POST /v3/dataforseo_labs/google/domain_intersection/live`. Body is a JSON array of one object.

Pulls competitor's Google Search ad copy and the keywords they bid on. Use `item_types: ["paid"]`.

```bash
curl -sS -X POST "https://api.dataforseo.com/v3/dataforseo_labs/google/domain_intersection/live" \
  -H "Authorization: Basic $DATAFORSEO_API_KEY" \
  -H "Content-Type: application/json" \
  -d '[{
    "target1": "competitor.com",
    "target2": "us.com",
    "intersection_mode": "target1_not_target2",
    "include_serp_info": true,
    "item_types": ["paid"],
    "limit": 50,
    "order_by": ["first_domain_serp_element.keyword_data.keyword_info.search_volume,desc"],
    "language_code": "en",
    "location_code": 2840
  }]'
```

Extract per item (`tasks[0].result[0].items[]`): `first_domain_serp_element.serp_item.{title,description,url}`, `keyword`, `first_domain_serp_element.keyword_data.keyword_info.{search_volume,cpc}`.

### Gemini — `analyze_content`

Base URL: `https://generativelanguage.googleapis.com`
Auth: `?key=$GEMINI_API_KEY` query parameter.
Endpoint: `POST /v1beta/models/gemini-2.5-flash:generateContent`.

Multimodal analysis (image/video) for AI deconstruction of downloaded ads. Video must be base64-encoded inline — for files >20MB, upload to `/upload/v1beta/files` first and pass a `fileData` part with the returned URI.

```bash
curl -sS -X POST \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=$GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "contents": [{
      "parts": [
        {"inlineData": {"mimeType": "video/mp4", "data": "<base64-video>"}},
        {"text": "Analyze this video ad. Return JSON with: hook, visual_style, pacing, text_overlays, audio, product_demo, selling_points, cta_visual, production_quality, target_audience_signals, key_takeaway, replicable_elements."}
      ]
    }]
  }'
```

Read text output from `candidates[0].content.parts[].text`.

## Workflow

1. **Foreplay collection**:
   - `get_brands_by_domain` → pick the matching brand id.
   - `get_ads_by_brand` for that id. **This is the primary collection path — prefer it over `discovery_search` whenever possible.** Always use `order=longest_running` (not the default `newest`) and paginate via `cursor` until no cursor is returned or batch size < limit. A single page of 50 with `newest` order will miss all historical Proven Winners.
   - `discovery_search` is a fallback for keyword/niche-based discovery when domain lookup fails. **Do NOT use `discovery_search` as the primary source for a known brand.** Keyword matching returns ads from unrelated accounts that merely mention the brand name in copy — this contaminates the dataset with non-brand ads (e.g., competitor mentions, review content, unrelated products).
   - For top candidates, `get_ad_details` to grab full creative + transcription + CTA.

   > **⚠️ Video download trap**: the `video` field returned by `get_ads_by_brand` and `discovery_search` is the **account's most recently uploaded video**, NOT the specific ad's video. Always call `get_ad_details?adId=...` to get the correct per-ad video URL before downloading. Downloading from the `video` field will give you the wrong video ~50% of the time for third-party KOL accounts.

   > **⚠️ Non-brand ad filter**: even with brand-id-based collection, third-party accounts sometimes run ads that merely mention the brand but are not actually promoting the brand's product (e.g., a KOL's own business, unrelated products). Apply two filters before including any ad in analysis:
   > - `link_url` must contain the brand's domain (e.g., `ouraring.com`)
   > - `time_product_was_mentioned` must not be `-1` (product not detected in video) and ideally < 120s (product appears early)
   >
   > Ads failing either filter should be excluded from the Proven Winner pool. Always verify the top 5 longest-running third-party ads via Gemini video analysis to catch any remaining false positives.

2. **Google Search ads** — call the DataForSEO `domain_intersection` endpoint in paid mode (above). Captures keyword-targeted ad copy that Foreplay does not cover.

3. **Filter for quality** — keep ads meeting **≥2 of 3** signals. Ads failing all 3 still count toward inventory volume but are excluded from pattern analysis.

   | Criterion | Threshold | Why |
   |---|---|---|
   | Running duration | ≥7 days | Filters failed tests |
   | Engagement | Any likes/comments | Reached real users |
   | Duplication | Same creative across multiple ad sets / variations | Advertiser confidence |

4. **Catalog** each qualifying ad:

   | Field | Source |
   |---|---|
   | Competitor | `brand.name` |
   | Platform | `publisher_platform` |
   | Format | `display_format` |
   | Hook | `headline` / first transcription line |
   | Body copy | `description` |
   | Value prop | derived from copy |
   | CTA | `cta` |
   | Landing page | `landing_page_url` / `link_url` |
   | Visual style | thumbnail / video frame |
   | Status | `live` |
   | Run duration | timestamps |
   | Engagement | likes / comments |
   | Device target | `link_url` pattern (APP products only) |

5. **Device strategy (APP products only)**:
   - Classify `link_url`: `itms://`/`apps.apple.com` → iOS, `market://`/`play.google.com` → Android, web URL → Web, empty → Unknown
   - `cta_type` distribution: `INSTALL_MOBILE_APP`/`DOWNLOAD` vs `LEARN_MORE`/`SHOP_NOW`
   - Cross-tab device × platform × duration to infer iOS-first / dual-platform / web-primary / proven-install
   - Skip for pure web/e-commerce brands

6. **AI video analysis** — for each video ad of interest, base64-encode the video and call the Gemini `generateContent` endpoint with a structured prompt (see the API Reference above). Save analysis JSON to `tasks/{folder}/competitor-ads/{competitor}/{ad}-analysis.json`. Gemini adds what text-only cannot: actual visual hook, color palette/typography, pacing, on-screen text overlays, production quality (UGC vs studio), audio/music style.

7. **Creative structure breakdown** — deconstruct each qualifying ad into three segments:

   **7a. Hook** (first 3s / first line) — impacts CTR. Classify each:

   | Hook | Description |
   |---|---|
   | Product-first | Immediate product-in-use |
   | Question | Pain-point question |
   | Result-first | Lead with end result/transformation |
   | Person-on-camera | UGC talking head |
   | Pattern interrupt | Bold visual/statement to stop scroll |
   | Social proof | Numbers, reviews, authority |

   Report frequency, which hooks appear in the longest-running ads, which are duplicated across ad sets.

   **7b. Selling point** — single vs multiple benefits, demo method (lifestyle / comparison / feature list / testimonial / data), price emphasis, specificity (numbers vs vague). Correlate with ad longevity.

   **7c. CTA** — position (end / beginning+end / repeated), directness (explicit "Shop Now / Get 20% Off" vs soft "Learn More"), urgency, repetition. Identify reused CTA scripts.

8. **Copy structure** — same three-part lens on the ad text only (primary text + headline + description). Record reusable sentence templates appearing across ads/competitors. Note where questions / numbers / urgency get used. Length distribution.

9. **Strategy inference** — match each competitor to a lifecycle pattern:

   | Signal | Likely strategy | Implication for us |
   |---|---|---|
   | Many ads + frequent refresh | Testing phase | Don't copy yet, watch for emergent winners |
   | Few ads + 30+ day run times | Scaling phase | Proven creatives — study deeply |
   | Same creative, many ad sets | Audience testing (creative locked) | Study their audience signals |
   | Same ad set, many creatives | Creative testing (audience locked) | Targeting works — study angles being tested |
   | Mix of stable + new short-lived | Mature + iterating | Most sophisticated — study both |

10. **Engagement** — comment themes (pricing, availability, how-it-works, skepticism), likes-vs-comments ratio (high likes/low comments → awareness, high comments → consideration), 30+ day sustained delivery → "proven winner" flag.

11. **Gaps & opportunities** — formats/angles no competitor uses; over-saturated angles; winning patterns; 3–5 specific creative concepts for our brand to test.

## Output

Save to `tasks/ad-creative-spy-{YYYY-MM-DD}/final-report.md`:

1. Ad inventory by competitor (total + qualifying), broken down by platform/format
2. Ad catalog table with all Step 4 fields
3. Hook frequency table + effectiveness signal
4. Selling point pattern summary
5. CTA pattern summary
6. Copy template library (reusable sentence patterns)
7. Per-competitor strategy + lifecycle stage
8. Engagement insights from comments
9. Creative gaps + 3–5 reusable creative templates we can adapt
10. Device strategy section (APP products only)

Save raw API data to `tasks/ad-creative-spy-{YYYY-MM-DD}/raw-data.json`.
Downloaded videos go in `tasks/ad-creative-spy-{YYYY-MM-DD}/competitor-ads/{competitor}/`.
Gemini per-video analyses next to each video as `*-analysis.json`.

## Related Skills

- **ad-creative**: For generating and iterating ad copy based on what competitors are running
- **paid-ads**: For setting up and optimizing your own paid campaigns
- **competitive-battlecard**: For turning competitive intelligence into sales-ready battlecards
