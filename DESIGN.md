---
name: HWASAEK
description: The existing purple Hwasaek identity, grounded in actual app imagery.
colors:
  purple: "#5b21b6"
  ink: "#2c203c"
  muted: "#756880"
  lavender: "#f2eafa"
  paper: "#fffcff"
  line: "#e6deec"
  how-surface: "#f6f1fa"
  download-surface: "#eae0f5"
  notice: "#3d2856"
  white: "#ffffff"
typography:
  display:
    fontFamily: 'HwasaekHeading, "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "clamp(2.6rem, 4.4vw, 4.15rem)"
    fontWeight: 700
    lineHeight: 1.42
    letterSpacing: "-0.04em"
  headline:
    fontFamily: 'HwasaekHeading, "Noto Sans KR", "Malgun Gothic", sans-serif'
    fontSize: "clamp(2rem, 3.3vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "-0.04em"
  body:
    fontFamily: '"Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
    fontSize: "1rem"
    lineHeight: 1.85
  feature-title:
    fontSize: "1.3rem"
    lineHeight: 1.5
    letterSpacing: "-0.035em"
  caption:
    fontSize: "0.875rem"
rounded:
  surface: "24px"
  pill: "100px"
  phone: "32px"
  notice: "14px"
spacing:
  small: "16px"
  medium: "24px"
  large: "30px"
  mobile-section: "60px"
components:
  button-header:
    backgroundColor: "transparent"
    textColor: "{colors.purple}"
    rounded: "{rounded.pill}"
    padding: "13px 20px"
  button-header-hover:
    backgroundColor: "{colors.lavender}"
  release-notice:
    backgroundColor: "{colors.notice}"
    textColor: "{colors.white}"
    rounded: "{rounded.notice}"
    padding: "17px 24px"
  phone-frame:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.phone}"
    width: "305px"
  faq-summary:
    padding: "23px 0"
  step-number:
    textColor: "{colors.purple}"
    size: "30px"
---

# Design System: HWASAEK

## Overview

**Creative North Star: "화색 / HWASAEK"**

Retain the existing purple identity and logo. Warm, pale surfaces frame the app's actual before/after results and Android capture. Korean copy is direct and concrete; imagery demonstrates the experience without fabricated endorsements.

**Key Characteristics:**
- Purple identity with lavender section surfaces.
- Korean serif headlines paired with system Korean sans text.
- Actual app evidence and a tactile comparison control.

## Colors

### Primary

Purple carries the logo, emphasized headline, focus outlines and action text. Lavender supports hover and the color ribbon. Cosmetic swatches are illustrative content colors, not additional brand accents.

### Neutral

Paper is the page canvas; ink and muted purple-gray carry text. The line token separates feature rows and FAQ entries. The how and download surfaces group sections; the dark notice surface distinguishes temporary release feedback.

## Typography

The bundled `assets/heading.ttf` is the GowunBatang subset exposed as `HwasaekHeading`, loaded at weight 700 with `font-display: swap`. Only h1/h2 use it; body text uses the system Korean sans stack. Noto Sans KR is named as a fallback but is not downloaded by this site.

The frontmatter captures the desktop hierarchy. Up to 1000px the hero uses `clamp(2.5rem,4.5vw,3rem)`; up to 760px it uses `clamp(2.15rem,7.8vw,3rem)` with line-height 1.45; up to 360px it becomes 2.05rem. Desktop hero copy is 18px, descriptions 17px and FAQ answers 16px. Mobile descriptions and FAQ text are 16px. Supporting notes, photo labels and footer links are 14px; the brand's Latin line remains 11px. Preserve Korean word boundaries and allow long strings to wrap.

## Layout

The centered container caps at 1160px with 48px outer gutters, then 32px up to 1000px and 20px up to 760px. Hero and feature areas use two columns; usage steps use three. At 760px these become single-column, the navigation hides, and the header keeps its brand and Android anchor. Header wrapping is allowed.

Desktop section padding is approximately 70–105px; mobile sections generally use 48–66px. The hero uses 55px/50px vertical padding, increasing to 72px/64px from 1440px. Mobile hero padding is 34px/35px. Footer links wrap. Release feedback is fixed above the bottom safe area and constrained to the viewport minus 32px.

## Elevation & Depth

Most content is flat, separated by pale section fills and fine rules. Shadows are reserved for the phone frame, comparison handle and temporary release notice; exact values are in the sidecar. Hover-capable devices lift the Play badge by 2px without an animated transition. Reduced-motion mode disables smooth scrolling, transitions and animations.

## Shapes

The comparison has a rounded arch top (`46% 46%`) and modest bottom corners: 18px desktop, 14px mobile. The phone uses a 7px dark border, narrowing to 6px on mobile, with rounded clipping. Action outlines and photo labels are pills; numbered steps and cosmetic swatches are circles. The mobile app-image surround uses the surface radius.

## Components

### Actions and release state

The public Toss miniapp is now available. The header action reads ‘화색 시작하기’. In the hero and download section, a black text CTA ‘토스에서 화색 사용하기’ links directly to the public share URL with a safe new tab. It uses 16px bold text, 57px minimum height, 12px/20px padding, 10px radius and a 20px authored external arrow. The background is #000 with white text, hover uses #222 and pressed uses #333. Availability notes use the existing #675273 supporting text color at 14px; the iPhone availability sentence is bold. On phones up to 760px, actions stack with 12px gaps and a 232px minimum Toss button width. No Toss logo, badge or App Store badge is used. Google Play activation and the site's noindex state remain unchanged until Android production launch.

The Android header action is an outlined purple pill linking to the download section. It receives a lavender fill on hover; mobile padding is 11px/15px with a minimum height of 44px. Links and summaries have a purple 3px focus outline with 6px offset.

Use `google-play-button.svg`: the user requested a Google Play-only button without the Korean download wording. It retains the original multicolor icon and Google Play lettering paths, repositioned in the black outlined button. This is a customized button, not the unchanged official Korean download badge, whose source file is retained separately. Desktop width is 191px; at 360px and below it becomes 180px. Adjacent release-status labels remain removed. The current configuration has an empty store URL: activation shows a polite live notice for 5500ms, with Escape dismissal, and opens no tab. Only a validated HTTPS `play.google.com/store/apps/details` URL with an `id` activates the external destination. Do not imply the app is already released.

### Comparison

Layer the actual before/after images under an invisible native range input (0–100, initial 50). A white divider and 48px circular handle show the split. Pointer capture maps the entire image to the range value; `touch-action:none` prevents scrolling during a drag. Keyboard input remains native and value text announces both percentages. The whole comparison gets a 4px purple outline on keyboard focus. Retain the visible original/applied labels, instruction and sample-image disclosure. Below it, list actual applied shade names and colors with wrapping desktop layout and two columns on mobile. Disclose unchanged brows and skin.

### App image and steps

The actual shared web editor screenshot with the user-supplied portrait sits inside the phone frame, capped at 305px desktop and 250px mobile. Do not label it as a native Android capture. Numbered steps use a 30px outlined circle; the three desktop columns become a vertical sequence with the circle beside the text. The privacy shield uses a lavender circle, tinted shield fill, 2.8px outline and 4px check stroke; its surround is 160px desktop and 100px mobile.

### FAQ and navigation

FAQ entries use native `details`/`summary` with horizontal dividers and a CSS plus/minus indicator. Summary text becomes purple on hover; focus remains visible. Answers remain readable without custom disclosure JavaScript. Desktop section links underline on hover; mobile omits this navigation rather than introducing a menu.

### Accessibility

Retain the focus-revealed skip link, semantic headings and landmarks, image descriptions, native disclosure controls, comparator label/help text, and polite release notice. All essential body content is present in HTML. Reduced motion also changes root scrolling to `auto`.

## Do's and Don'ts

### Do:
- **Do** reuse the existing logo, purple palette and actual app imagery.
- **Do** preserve keyboard focus, native controls, sample disclosures and release-state feedback.
- **Do** follow the final CSS cascade when extending responsive text and spacing.

### Don't:
- **Don't** fabricate download counts, reviews, release dates or supported features.
- **Don't** distort or recolor the Google Play icon or wordmark paths.
- **Don't** activate an empty store address or promise installation before release.
