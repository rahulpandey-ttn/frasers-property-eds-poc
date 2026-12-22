# home-banner-video — EDS Google Doc authoring

Maps AEM **Home Banner Video (2024)** (`homebannervideo`). Block folder: `blocks/home-banner-video/`.

## Do not use a Key | Value metadata table

Document Authoring creates **one block per table** when **row 1 is merged** and contains the block name ([AEM blocks authoring](https://www.aem.live/docs/authoring)).

A separate **Key | Value** table renders as normal paragraphs in preview — not a block.

**Page SEO** uses a merged row **Metadata** only ([page metadata](https://www.aem.live/docs/metadata)). Do not use that for `variation` / `youtube-url`.

---

## Table format (3 columns)

1. **Row 1:** merge all three cells → type exactly: `home-banner-video`
2. **Config rows:** column A = key, column B = value, column C empty
3. No extra header row unless you add optional content rows later

---

## Phase 1 — video-only (YouTube)

| Col A | Col B | Col C |
| --- | --- | --- |
| *(merged)* **home-banner-video** | | |
| variation | video-only | |
| video-type | youtube | |
| youtube-url | https://www.youtube.com/watch?v=jc1rZM3kcSg | |
| poster | https://www.example.com/thumb.jpg *(or paste image in cell)* | |
| background | pearl-v2 | |
| supergraphic | sup-graphics-1 | |

**supergraphic:** `sup-graphics-1` \| `sup-graphics-2` \| `sup-graphics-3`

**background:** use `pearl-v2` for the light gray outer band (maps to `bg--pearl-v2`).

---

## Phase 2 — video + text (YouTube)

| Col A | Col B | Col C |
| --- | --- | --- |
| variation | video-text | |
| video-type | youtube | |
| youtube-url | https://www.youtube.com/watch?v=jc1rZM3kcSg | |
| poster | *(URL or image)* | |
| background | pearl-v2 | |
| supergraphic | sup-graphics-2 | |
| eyebrow | EYEBROW TEXT | |
| headline | Headline line *(bold/rich text in Docs is OK)* | |
| description | Supporting paragraph(s) | |
| cta-text | Learn more | |
| cta-link | /news-and-stories | |
| text-position | left | |

**text-position:** `left` (default) or `right` (applies `videoplustext-reverse`).

`headline` and `description` support rich text from the Doc cell (bold, links, multiple paragraphs).

---

## Phase 2 — internal MP4

| Col A | Col B | Col C |
| --- | --- | --- |
| variation | video-only *(or video-text)* | |
| video-type | internal | |
| asset-video | https://www.example.com/video.mp4 | |
| asset-poster | https://www.example.com/poster.jpg | |
| background | pearl-v2 | |
| supergraphic | sup-graphics-1 | |

For **video-text** + internal, add the same eyebrow/headline/description/CTA rows as above.

---

## Preview checklist

1. Merged row 1 = `home-banner-video` (matches folder name).
2. Preview DOM: `div.home-banner-video.block` with `data-block-name="home-banner-video"`.
3. After decorate: inner AEM-like classes (`video-v2`, `fraservideo`, `youtube--video`, etc.).
4. **Video-only YouTube:** pearl band, poster on player, centered play control, ~75vh tall on desktop / 211px on mobile.
5. **Play:** injects `youtube-nocookie.com` iframe with autoplay; play button hides; no duplicate iframe on second click.
6. **Supergraphics:** visible on desktop for `sup-graphics-*`; hidden on mobile (≤767px) per AEM.

---

## Assets in repo

Copied from AEM `clientlib-redesign/resources/images/`:

- `blocks/home-banner-video/videov1.png`
- `blocks/home-banner-video/videov2_left.png`
- `blocks/home-banner-video/videov2_right.png`

---

## Local dev

```bash
npx -y @adobe/aem-cli up
```

Add the block table to your test Google Doc, publish/preview, and open the page path on the branch preview host.