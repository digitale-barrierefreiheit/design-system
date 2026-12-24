# Research digest: accessible digital media and marketing (beyond the website)

Digitale Barrierefreiheit e.V. design system. Research date: **17 December 2026**.
Scope: social media, video, motion and GIFs, presentations, email, SaaS branding, online events, display ads, podcasts, app stores.
Binding decision this digest builds on: **everything seen on a screen uses Inter** (social graphics, video titles, lower thirds, banners, GIFs, slides, eBooks, email). **Facit is for print only.**

How sure each figure is:

- **[official]** means checked on the platform's own documentation or source code on 17 Dec 2026.
- **[secondary]** means the figure only appears in third-party guides. Check it again before a campaign.
- **[derived]** means it is our own recommendation, built from the strictest published values.

---

## 1. Summary: the 12 most important takeaways

1. **Five master canvases cover almost every channel.** 4:5 (1080×1350), 1:1 (1080×1080), 9:16 (1080×1920), 16:9 (1920×1080) and 1.91:1 (1200×630). Every social template gets one shared *universal safe box*, so nothing important sits under platform UI.
2. **Alt text belongs to the post, not to the person posting.** All target platforms support per-image descriptions. The limits differ a lot: X 1,000 characters; Bluesky 2,000; Mastodon up to 10,000 in current versions; LinkedIn API 4,086 with "under 120" recommended; Google Play feature graphic 140. Policy: **every image gets alt text. 120–250 characters by default, and a long description for charts and infographics.** Any text inside the image must also appear in the alt text or the caption.
3. **Text in images is a last resort.** Social graphics carry at most one short headline (≤ 7 words) in Inter. The full message goes in the post text, which screen readers read and which can be translated.
4. **CamelCase hashtags (`#DigitaleBarrierefreiheit`), hashtags at the end, at most 3 emoji and none as bullets.** Never use Unicode "fancy" letters (𝗯𝗼𝗹𝗱). Screen readers read emoji names aloud in German ("lächelndes Gesicht mit lächelnden Augen") and often skip or spell out fancy letters.
5. **German subtitles follow the broadcaster standard, not the Netflix one.** ARD/ORF/SRF/ZDF: at most 2 lines, **≤ 37 characters per line, 13–15 characters/s**, at least 1 s on screen. Speakers are colour-coded white/yellow/cyan/green on a black box; sounds are framed by \*asterisks\*. This matches what German deaf and hard-of-hearing audiences know from TV. Closed captions (SRT/VTT) come first; burned-in subtitles only where a platform has no CC track.
6. **DGS is a quality signal for an accessibility association.** Signer bottom right, at least about 1/3 of frame height (our rule, derived below), static background that is neither black nor white, dark plain clothing. For recorded content, deaf associations prefer **deaf native signers** over filmed interpreters. Interpreters are for live events.
7. **Motion rules:** anything that moves for more than 5 s needs a pause control or must stop by itself (WCAG 2.2.2). No more than 3 flashes per second (2.3.1). Respect `prefers-reduced-motion` (2.3.3, AAA). **Brand GIFs stop after at most 5 s. Ads may legally run 30 s, but ours stop at 5 s as well.**
8. **Slides:** 16:9, Inter, **body text at least 24 pt** and titles at least 36 pt (since 23 December 2026: 28 and 40 pt, see [presentations.md](presentations.md)). Every slide gets a unique title, and the reading order is set. PowerPoint is the master format because it is the only one of the three main tools that exports reliably tagged PDFs.
9. **Email is the most hostile environment.** No web fonts in Gmail or Outlook (Inter falls back to Arial/Helvetica). Forced dark-mode inversion happens in Gmail apps and Outlook. Images are often blocked. So: live text only, logo as a transparent PNG with a safety outline, contrast that holds in both modes, and a plain-text version.
10. **SaaS branding is mostly colour plus logo, rarely the font.** SharePoint brand center now supports custom fonts and has a built-in contrast checker, so use Inter there. Teams/Zoom backgrounds must be calm, because lip-reading and signing need a clear face and hands.
11. **Live events need captions and interpreters by design:** CART or human-checked captions, spotlighted or pinned interpreters (Teams *Sign language mode*, Zoom *Sign language interpretation*), and slides sent in advance.
12. **App store:** fill in Apple's **Accessibility Nutrition Labels** honestly and fully. For this association they are a credibility item, not an option. Store screenshots carry real captions, not marketing text in tiny type.

---

## 2. Findings by topic (with sources)

### 2.1 Social media

**Formats.**

- **Instagram.** The profile grid has shown 3:4 crops since January 2025 (Mosseri). Native **3:4 uploads (1080×1440)** have been accepted since May 2025, and carousels allow up to 20 slides [secondary: PetaPixel 2025, https://petapixel.com/2025/01/23/instagram-swaps-square-profile-grids-for-rectangles/ ; 9to5Mac 29 May 2025, https://9to5mac.com/2025/05/29/instagram-changes-standard-photo-aspect-ratio/]. Reels can be longer, but only Reels of 3 min or less are recommended to non-followers [secondary: Buffer 2026].
- **LinkedIn.** Multi-image posts take 2–20 images, and the alt text field allows up to 4,086 characters with "under 120" recommended [official: Microsoft Learn, LinkedIn MultiImage API, version 2026‑11, https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/multiimage-post-api]. Images can be up to 36 MP; GIFs up to 500 frames [official: LinkedIn Help a564109]. Captions are uploaded as an SRT file, and custom caption styling is not supported [official: LinkedIn Help 85306]. Organic video limits are inconsistent across sources [secondary].
- **YouTube.**
  - Thumbnails: 16:9, recommended **3840×2160**, minimum width 640 px, up to 50 MB. On home and subscription pages, vertical videos with a 16:9 thumbnail get an automatic 4:5 thumbnail instead [official: YouTube Help 72431].
  - Banner: minimum 2048×1152, **text and logo safe area 1235×338 at that size**, recommended size 2560×1440, at most 6 MB.
  - Watermark: at least 150×150 px, under 1 MB.
  - Profile picture: shown at 98×98 px [official: YouTube Help 10456525].
- **Mastodon (current v5.0.2, 14 Dec 2026).**
  - Posts: 500 characters, **4 attachments**, images up to 16 MB, video up to 99 MB.
  - Video is limited to 3840×2160 and 120 fps.
  - Animated GIFs become soundless MP4.
  - **Alt text up to 10,000 characters** (`MAX_DESCRIPTION_LENGTH`; older servers 1,500).
  - Hashtags may contain letters, digits and underscore.

  [official: source code github.com/mastodon/mastodon `media_attachment.rb`, `status.rb`; docs.joinmastodon.org/user/posting]
- **Bluesky.** **Alt text up to 2,000 characters** (`MAX_ALT_TEXT`), and alt text is a *required* field in the image lexicon. Images are limited to 4000 px and 2 MB, 4 per post. Video is limited to **10 min and 300 MB**. A post carries either images or one video [official: bluesky-social/social-app `src/lib/constants.ts`; lexicon `app.bsky.embed.images`].
- **X.** Up to 1,000 characters of alt text per image, an ALT badge on images, no descriptions for videos [official: help.x.com "How to make images accessible"].
- **TikTok** publishes no numeric safe zone, only downloadable templates [secondary: manypixels 2026]. Whether to use TikTok is an open question for the association (see §4).

**Vertical-video safe zones.** Meta publishes margins only for ads: about **14% top, 35% bottom, 6% sides** on Reels. Observed TikTok overlays are about 240 px top, 660 px bottom and 120 px at the sides [secondary: admanage.ai, socialync 2026]. **We derive one universal 9:16 safe box: x 120–960, y 270–1248 px on 1080×1920** [derived].

**Writing posts accessibly.**

- **CamelCase hashtags.** Screen readers otherwise read a hashtag as one invented word. CamelCase also helps dyslexic readers [CUNY, BOIA, Mass.gov guides].
- **Emoji** are read by their CLDR names. Put them at the end, keep them few, and never use them as bullets. In German, the readout is the German name.
- **Images.** Put mentions, links and hashtags at the end. Do not rely on carousels alone: each slide gets its own alt text, and slide 1 states the topic [University of Bonn 2025 guide; TU Dortmund 2024 "Barrierefrei Posten"].
- **Video.** Use the platform's own CC (YouTube, LinkedIn SRT) rather than burned-in subtitles where possible. Auto-captions must be corrected before publishing [KSL‑MSi NRW checklist 2021].

### 2.2 Video production

**German subtitle standard (primary source).**
*Untertitel-Standards von ARD, ORF, SRF, ZDF*, version 1.3, April 2015, http://www.untertitelrichtlinien.de/pdf/Untertitel-Standards_ARD_ORF_SRF_ZDF_Version_1.3.pdf.

- **Layout:** at most 2 lines, a centred block at the bottom. Subtitles move to the top if inserts would otherwise be covered. No scrolling.
- **Timing:** **≤ 37 characters per line**, at least 1 s on screen, **13–15 characters/s**, with a gap of at least 1 frame between subtitles.
- **Speaker colours:** white, yellow, cyan and green, each on a black box. **No red or blue, and avoid magenta.** Editorial notes use white on blue.
  - Off-screen speakers or manner of speaking go in parentheses before the text, in the speaker's colour: "(flüstert)".
  - When two speakers share a colour, a dash marks the change of speaker.
- **Sounds, music, numbers:** sounds are white on black, framed by asterisks (`*Telefon klingelt*`). Music is treated like a sound, and song lyrics are framed with `#`. Write numbers 1–12 as words.
- **Credit:** a final subtitle names the subtitle producer or commissioner and the year.

**For comparison: Netflix German** [official: partnerhelp.netflixstudios.com 217351587 and 215758617]

- 42 characters per line, 2 lines.
- 17 characters/s for adult subtitles and **20 characters/s for SDH** (children 13/17).
- 5/6 s to 7 s per event.
- SDH uses [lowercase brackets] for speakers and sounds, and ♪ for lyrics.

The DCMP Captioning Key (US) uses 32 characters per line [secondary summaries of dcmp.org/captioningkey]. For our audience we adopt the ARD/ZDF conventions.

**Audio description.** *Vorgaben für Audiodeskription* by ARD, ORF, SRF and ZDF with associations including Deutsche Hörfilm gGmbH [official: ZDF, published 20 Mar 2026, https://www.zdf.de/unternehmen/verantwortung/barrierefreiheit-vorgaben-audiodeskription-100.html].

- **What to describe:** who/where/what/when.
- **How to describe:** present tense, never "Wir sehen", no interpretation, describe in dialogue pauses.
- **On-screen text:** read on-screen text and lower thirds aloud.
- **Directions and sound:** left and right from the viewer's perspective, and do not talk over relevant sounds.
- **Mix:** EBU R 128 loudness; description and original sound at the same level.
- **Review:** involve blind authors or reviewers.

WCAG background: audio description at AA is 1.2.5. Extended audio description at AAA is 1.2.7. For our talking-head and explainer videos, the cheapest route to compliance is **"integrated description"**: the speaker says what is shown ("Auf der Folie sehen Sie drei Balken …").

**DGS (German Sign Language).**

- **BFIT-Bund recommendation (July 2023)** [official: https://lbit.hessen.de/sites/lbit.hessen.de/files/2023-12/handreichung_deutsche_gebaerdensprache_in_digitalen_anwendungen.pdf]:
  - Frame and resolution: 16:9, at least 720p, H.264/MP4.
  - Framing: the visible area runs from a little above the head down to the navel, with arms visible to the wrist when stretched out sideways.
  - Background: calm, one colour, "not pure black or pure white", and **≥ 4.5:1 contrast between signer and background**.
  - Graphic inserts only while the person is not signing.
  - Ideal length 1–3 min.
- **Deutscher Gehörlosen-Bund (2013)** [official: https://dglb.de/wp-content/uploads/2024/01/03_position_dgb_qualitatskriterien_130819.pdf]: no shadows, static background, dark plain clothing, the DGS logo on the video, at least 25 fps. It prefers **deaf native signers** for recorded videos and interpreters for live events.
- **KSL‑MSi NRW (2021)** [https://ksl-msi-nrw.de/public/ksl/msi/downloads/PDF_KSL-MSi_Checkliste_DGSVideo.pdf]:
  - Signer **bottom right** as the default, so people with tunnel vision know where to look. Slides go centre-left.
  - Dark, muted background (dark grey or muted blue); lighter if the signer has dark skin.
  - Subtitles in white or yellow on black bars.
  - Logos stay subtle or appear only briefly.
- **Size:** no German source gives a mandatory inset size. The AIIC remote-interpreting rule ("≥ 1/6 of the screen") is quoted in the KSL guidance. **We set: inset height ≥ 1/2 of the frame for DGS-first content, and never below 1/3** [derived].

**Safe areas.** EBU R 95 (June 2017) [official: https://tech.ebu.ch/docs/r/r095.pdf]: action-safe margin 3.5% and graphics-safe margin 5% on each side. For 1080p that is about 67/38 px for action-safe and **96/54 px for graphics-safe (box 1728×972)**.

### 2.3 GIFs, banners and motion

**WCAG 2.2 (W3C 2023):**

- **2.2.2 Pause, Stop, Hide (A):** anything that starts automatically, moves for more than 5 s and sits next to other content needs a pause control, or must stop within 5 s.
- **2.3.1 (A):** no more than three flashes per second, or flashes below the general and red flash thresholds.
- **2.3.2 (AAA):** no flashes at all.
- **2.3.3 (AAA):** motion triggered by interaction can be switched off. The web implements this with `prefers-reduced-motion`.

Vestibular triggers include parallax, large zooms, spinning and full-screen slides.

**Google Ads uploaded display ads** [official: support.google.com/google-ads/answer/1722096]:

- Animation ≤ 30 s; loops are allowed but must stop after 30 s.
- Animated GIFs must run **below 5 fps**.
- Image ads ≤ 150 KB; HTML5 ZIP ≤ 600 KB.

The Google Web Designer validator flags infinite loops.

IAB standard sizes come from the IAB *New Ad Portfolio* (2017, flexible sizes plus the LEAN principles: light, encrypted, AdChoices, non-invasive). The fixed sizes still sold most often are 300×250, 728×90, 160×600, 300×600, 320×50, 320×100, 970×250 and 336×280. The IAB also caps animation at 15 s [secondary, from memory of the IAB guidelines; re-check before buying].

Note: Google Ad Grants, the free ad programme for non-profits, covers **text search ads only**, so display banners will mostly run on partner sites.

**Which motion format to use:**

- **CSS or SVG animation** for UI and the web. It can honour `prefers-reduced-motion`.
- **Lottie** for vector brand animations in apps and on the web. It is small, but needs a player and a reduced-motion fallback frame.
- **MP4/WebM** instead of GIF wherever a platform allows it. Files are 5–20 times smaller, players have controls, and captions are possible.
- **GIF** only where nothing else works (email, some ad slots).

### 2.4 Presentations

(Checked and extended on 23 December 2026 in [presentations.md](presentations.md). Three things changed: sources and page numbers at least 20 pt instead of 18 pt, line spacing 1.5 for text of several lines, and a PDF comes only in addition to a file that people can change, saved and never printed.)

**Microsoft guidance** [official: support.microsoft.com, "Make your PowerPoint presentations accessible"]:

- Every slide has a unique title.
- Set the reading order in the Reading Order pane.
- Add alt text, mark decorative images as decorative, use meaningful link text, and add captions or subtitles to embedded media.
- Use built-in slide layouts. Avoid text boxes outside placeholders.

**Export:**

- PowerPoint exports tagged PDF.
- Keynote and Google Slides tag PDFs poorly or not at all, so treat them as **secondary formats**.
- Google Slides: alt text is possible; reading order follows layer order.

**Speaker practice** [W3C WAI, *How to Make Your Presentations Accessible to All*, https://www.w3.org/WAI/teach-advocate/accessible-presentations/]:

- Send slides in advance.
- Describe visuals out loud and say the slide number.
- Speak at a moderate pace, face the camera or audience, and never say "as you can see here".

Font sizes are our own rule: for projection and screen sharing (a shared slide often appears at 30–50% size), keep **body text ≥ 24 pt and titles ≥ 36 pt**. Use at most 6 lines per slide and left-aligned text [derived from Microsoft's 18 pt minimum and RNIB/W3C advice for large print].

### 2.5 Email newsletters and signatures

- **Web fonts:** supported only in Apple Mail, iOS Mail, Samsung Mail and Thunderbird. Gmail and Outlook ignore them [caniemail.com]. Stack: `Inter, "Segoe UI", Arial, Helvetica, sans-serif`. Body text ≥ 16 px, line height 1.5, left-aligned.
- **Dark mode** [Litmus "Ultimate Guide to Dark Mode"; caniemail]:
  - Gmail apps and Outlook for Windows invert colours.
  - Apple Mail respects `color-scheme` meta tags and `prefers-color-scheme`.
  - Gmail does not support `prefers-color-scheme` on any platform.
  - Design so the email reads in *both* states. Logos are transparent PNGs with a light outline or keyline. Never put black text in an image.
- **Accessible HTML:**
  - `lang="de"`, `role="presentation"` on layout tables, a real `<h1>`–`<h3>` structure.
  - Meaningful `alt` text, and `alt=""` for spacers.
  - Buttons are bulletproof HTML buttons, not images. Link text describes the target.
  - Single column, max width 600–640 px.
  - Always send a **multipart plain-text version**.
- **Images-off test:** the email must stay understandable with all images blocked.
- **Signatures:**
  - Live text in system fonts.
  - Logo PNG at 2× resolution (for example 400×100 shown at 200×50), with alt text "Digitale Barrierefreiheit e.V.".
  - No image-only signatures, no banners with essential information.
  - Phone as a `tel:` link; pronouns optional.
  - Association details commonly included: Sitz, Registergericht, VR number, Vorstand. Check legally.

### 2.6 SaaS customization

- **Microsoft 365 / SharePoint brand center** [official: learn.microsoft.com/sharepoint/brand-center-overview, brand-center-font-packages]:
  - One brand center per tenant, set up by the global admin.
  - **Custom fonts** (files ≤ 10 MB each) and font packages applied per site. Fonts in other geographies need the Public CDN.
  - Themes with up to 16 colour combinations and a **built-in contrast checker**.
  - Older PowerShell themes keep working. → Inter + brand palette.
- **Teams:**
  - *Sign language mode* prioritises signers' video; others can still be pinned or spotlighted [official: support.microsoft.com "Use Sign Language Mode in Microsoft Teams meetings"].
  - Custom backgrounds: uploads above 1800×1800 have failed (reported in 2025), so use **1792×1008** [secondary].
  - Organisation-wide backgrounds and meeting themes need Teams Premium.
- **Zoom:**
  - Up to 20 sign-language interpreter channels; viewers can move and resize them [official: zoom.com blog].
  - Virtual background 16:9, 1920×1080, ≤ 5 MB [secondary].
  - Live captions via automatic captioning or a third-party CART API token.
- **Newsletter tools** (German or EU options for GDPR: CleverReach, rapidmail, Brevo): upload a custom HTML template rather than using the visual editor's defaults, which often lack heading structure and alt text.
- **Forms and surveys:** LimeSurvey (German, self-hostable, theme-level CSS) or Microsoft Forms (only theme colour and background image; check the contrast of the background image).
- **Ticketing:** pretix (Heidelberg, open source) allows primary colour, logo, header image and font choice. Eventbrite allows logo and banner only.
- **Canva:**
  - The Brand Kit (free with *Canva for Nonprofits*) holds logos, colours, fonts and templates. Inter is available natively, which fits the Inter-on-screen decision.
  - Canva has an accessibility checker (contrast, text size, alt text).
  - Exported PDFs are not reliably tagged, so Canva is for social graphics only, not for documents.
- **Mastodon instance** (own or hosted): admins can set the server thumbnail (1200×630), favicon and app icons (4.3+), and custom CSS. Never reduce contrast through custom CSS.

### 2.7 Online events and webinars

W3C *Accessibility of Remote Meetings* (W3C Group Note 2022, https://www.w3.org/TR/remote-meetings/):

- Choose a platform with captions, keyboard access and pinning.
- Share materials in advance.
- Describe visuals, and announce who is speaking.
- Don't rely on chat alone.

**Captions:** human or CART captioning for public events. Correct auto-captions before the recording is published (WCAG 1.2.4 live captions, AA).

**Interpreters:**

- Book **2 DGS interpreters for anything longer than 60 min** (they take turns about every 15–20 min; German interpreting practice).
- Pin or spotlight them for everyone, and include them in the recording.
- Give them the slides 3 days ahead.

**Platform settings:**

- Teams: Sign language mode on; captions or live transcript on.
- Zoom: Sign language interpretation enabled; "Allow participants to rename" off for interpreters. Record "speaker view + interpreter" as a gallery recording.

### 2.8 Web banners and landing pages

- Banners carry one message, an Inter headline of at least 16 px (in a 300×250), a visible button-style call to action, and the logo.
- The **full message must be in the alt text or the link's accessible name**.
- Animation ≤ 5 s, then a static end frame that works on its own.
- Campaign landing pages reuse the website components. Each one has a single H1 matching the banner message (consistency reduces cognitive load), a WCAG 2.2 AA form, and no carousels or autoplay.

### 2.9 Podcast and audio branding

- **Apple Podcasts:** square artwork, **1400×1400 up to 3000×3000 px**, JPG or PNG, RGB, no transparency [official: podcasters.apple.com artwork guide; validator wording via Apple forum].
- **Loudness:** **−16 LKFS ±1 dB, true peak ≤ −1 dBFS** [official: podcasters.apple.com/support/audio-requirements].
- **Transcripts:** publish your own via the Podcasting 2.0 `<podcast:transcript>` tag (VTT/SRT) and on the website [podcastindex.org namespace]. Auto-transcripts are not enough for an accessibility association.
- **Cover design:** it is seen at 55–60 px in lists, so at most 3 words of show title in Inter Bold, plus the logo ring motif. No small text.
- **Sonic logo:** 2–4 s, no speech-masking music. Background music must stay **≥ 20 dB below speech** (WCAG 1.4.7, AAA). Spoken intro ≤ 15 s.
- **Voice:** plain German, du-form, about 130–150 words/min.

### 2.10 App store presence

- **Apple:**
  - Screenshots for 6.9″ iPhone at 1320×2868, 1290×2796 or 1260×2736 portrait; 1 to 10 per size, no alpha channel.
  - App previews 15–30 s, up to 3 [official: developer.apple.com App Store Connect "Screenshot specifications", "App preview specifications"].
  - The icon is a 1024×1024 master. Since iOS 26, layered icons with light, dark, clear and tinted variants are built in Icon Composer.
  - **Accessibility Nutrition Labels** (introduced 2025) declare VoiceOver, Voice Control, Larger Text, Dark Interface, Differentiate Without Color Alone, Sufficient Contrast, Reduced Motion, Captions and Audio Descriptions [Apple Newsroom May 2025; verify the label list in App Store Connect].
- **Google Play** [official: support.google.com/googleplay/android-developer/answer/9866151]:
  - Icon 512×512 32-bit PNG, ≤ 1024 KB.
  - **Feature graphic 1024×500**, JPEG or 24-bit PNG with no alpha, **alt text ≤ 140 characters**.
  - Phone screenshots: 2–8, sides 320–3840 px, 9:16 or 16:9. To be eligible for promotion: ≥ 4 screenshots at ≥ 1080×1920.
  - Preview video: a YouTube URL, autoplays muted for up to 30 s, so **it needs captions**.
  - Android adaptive icon: a 108 dp canvas with a 66 dp safe zone, plus a monochrome layer for themed icons (Android 13+).

---

## 3. Concrete specifications

### 3.1 Master social canvases (Inter only) [official sizes; safe boxes derived]

| Canvas | px | Use | Safe box for text/logo |
|---|---|---|---|
| Portrait 4:5 | 1080×1350 | LinkedIn, Instagram feed, Mastodon/Bluesky | 64 px margin; keep key content inside the central 1080×1012 band (survives a 3:4 grid crop and 16:9 previews) |
| Portrait 3:4 | 1080×1440 | Instagram feed/grid-native | 64 px margin |
| Square 1:1 | 1080×1080 | Universal fallback, carousels | 64 px margin |
| Vertical 9:16 | 1080×1920 | Reels, Shorts, Stories, TikTok, LinkedIn vertical | x 120–960, y 270–1248 |
| Landscape 16:9 | 1920×1080 | YouTube, X, video, slides | EBU graphics-safe: 96 px sides, 54 px top/bottom |
| Link card 1.91:1 | 1200×630 | Open Graph, LinkedIn links, Mastodon thumbnail | 60 px margin; no text needed (the title is in the card) |
| YouTube thumbnail | 3840×2160 (export 1920×1080 ok) | Thumbnails | Bottom-right 20% kept clear (timestamp) |
| YouTube banner | 2560×1440 | Channel | Text/logo only in the centred 1546×423 |

### 3.2 Alt text and post-writing rules

| Platform | Alt-text limit [official] | Our rule |
|---|---|---|
| X | 1,000 | 120–250 characters; include all text that appears in the image |
| Bluesky | 2,000 (required field) | same |
| Mastodon | 10,000 (v4.6+; older servers 1,500) | same; long descriptions allowed for charts |
| LinkedIn | 4,086 (API), "< 120 recommended" | same; put the long description in the post text |
| Instagram | 1,000 via API (app limit not published) | write it manually; never rely on automatic alt text |
| Google Play feature graphic | 140 | one sentence |

| Element | Rule |
|---|---|
| Hashtags | CamelCase, at the end of the post, ≤ 5 (LinkedIn ≤ 3) |
| Emoji | ≤ 3 per post, never as bullets or mid-word, never repeated in a row |
| Fancy Unicode letters | forbidden |
| Text in image | ≤ 7 words, Inter Semibold/Bold, ≥ 48 px on a 1080 canvas, contrast ≥ 4.5:1 (≥ 7:1 target) |
| Carousel | ≤ 10 slides; slide 1 states the topic; each slide has its own alt text; the post text summarises everything |
| Links | Clear text before the URL; no link shorteners that hide the domain |
| Video | Closed captions file (SRT/VTT); burned-in only on platforms without CC; first 3 s understandable without sound |

### 3.3 Subtitles and captions (house standard = ARD/ORF/SRF/ZDF v1.3)

| Parameter | Value |
|---|---|
| Lines | max 2, centred, bottom; move to top when inserts or lower thirds are shown |
| Characters per line | ≤ 37 (social vertical video: ≤ 32 because of the narrow width) |
| Reading speed | 13–15 characters/s (simple-language and children's content: ≤ 12) |
| Duration | min 1 s, max 7 s; gap ≥ 1 frame (2 frames recommended) |
| Font (burned-in) | Inter Medium, cap height ≥ 4.5% of frame height (1080p: text size about 48 px) |
| Box | white text on a black box (opacity 80–100%) |
| Speaker colours | white, yellow #FFFF00, cyan #00FFFF, green #00FF00; no red, blue or magenta. *Not* brand yellow #fcea10 on a light background |
| Speaker label | (Name) or (flüstert) before the text, in the speaker's colour; dash for a change of speaker |
| Sounds and music | `*Applaus*`, `*ruhige Klaviermusik*`; lyrics framed by `#` |
| Numbers | write 1–12 as words |
| Files | SRT for social media, WebVTT for the web/app, TTML/EBU-TT-D if broadcasters request it |
| Last subtitle | "Untertitel: Digitale Barrierefreiheit e.V., 2026" |

### 3.4 Video graphics

| Element | Spec |
|---|---|
| Safe areas (1080p) | Action 67/38 px, graphics 96/54 px (EBU R 95) |
| Lower third | Inter Semibold name about 44 px + Regular role about 34 px; on a solid anthracite #2f3033 or blue #1d71b8 band (no transparency below 85%); ≥ 5 s on screen (≥ 2× reading time); same height as subtitles never: subtitles move to the top |
| Title card | ≤ 8 words, ≥ 72 px, ≥ 3 s; read aloud by the narrator (integrated description) |
| Intro / logo sting | ≤ 3 s (ring animation, see §3.5); no flash; with sound ≤ −20 dB below the following speech |
| Outro | ≤ 10 s; end screen elements (YouTube) 5–20 s; spoken call to action |
| Text over footage | Always on a solid or ≥ 85% opaque plate, never directly on moving footage; contrast ≥ 4.5:1 against the plate |
| DGS inset | Bottom right, height ≥ 1/2 of the frame (minimum 1/3), 24 px from the graphics-safe edge; background calm, mid-to-dark blue-grey, not pure black or white; signer contrast ≥ 4.5:1; small DGS symbol in the corner |
| Audio | Speech −16 LUFS (web), −23 LUFS (EBU R 128 broadcast); music ≥ 20 dB below speech |

### 3.5 Motion

| Item | Rule |
|---|---|
| Autoplay motion length | stops ≤ 5 s, or a visible pause control |
| Flashes | ≤ 3 per second; brand standard: 0 |
| GIF | ≤ 5 s total including loops (loop count fixed, never infinite); ≤ 1 MB in email, ≤ 150 KB for ads; ≤ 5 fps for Google Ads; ends on a meaningful static frame |
| Durations | micro (UI) 100–200 ms; small transitions 200–300 ms; large/brand 400–700 ms; never > 1 s for UI |
| Easing | ease-out entering (cubic-bezier(0.2, 0, 0, 1)); ease-in leaving; no bounce or elastic on text |
| Reduced motion | `prefers-reduced-motion: reduce` → cross-fade ≤ 150 ms or no animation; Lottie shows the end frame |
| Brand motion idea | The ring's segments draw on one after another in the speaking order (blue foot last, turning the ring into a speech bubble). 1.6–2.4 s, ease-out, no rotation (vestibular) |
| Formats | CSS/SVG > Lottie > MP4/WebM > GIF |
| Ad sizes | 300×250, 728×90, 300×600, 160×600, 320×50, 320×100, 970×250 |

### 3.6 Slides

(Superseded on 23 December 2026 by [presentations.md](presentations.md), section 8, and the page `docs/digital/praesentationen.md`.)

| Item | Spec |
|---|---|
| Format | 16:9, 1920×1080 (33.867×19.05 cm) |
| Font | Inter; titles Semibold ≥ 36 pt, body Regular ≥ 24 pt, footnotes/sources ≥ 18 pt (never smaller) |
| Content | ≤ 6 lines, ≤ 1 idea per slide, left-aligned, line spacing 1.2–1.3 |
| Contrast | ≥ 4.5:1 for everything, ≥ 7:1 for body text; dark and light master versions |
| Masters | Title; Title+Content; Two columns; Section; Image+Caption; Quote; DGS-slot layout (right third kept free for an interpreter); Closing/contact |
| Accessibility | unique slide titles (hidden titles if visually omitted), reading order checked, alt text, no text in images, built-in Accessibility Checker clean, export as tagged PDF |
| Speaker | slides sent ≥ 2 days ahead; describe visuals; name slide numbers; no "as you see here" |

### 3.7 Email

| Item | Spec |
|---|---|
| Width | 600–640 px, single column, fluid on mobile |
| Fonts | `Inter, "Segoe UI", Arial, Helvetica, sans-serif`; body ≥ 16 px, headings ≥ 22 px, line height 1.5 |
| Contrast | ≥ 4.5:1 in light **and** forced-dark rendering; test in Gmail iOS/Android, Outlook Windows/new, Apple Mail |
| Dark mode | `<meta name="color-scheme" content="light dark">` + `prefers-color-scheme` styles; logo PNG with transparent background + light keyline |
| Structure | `lang="de"`, `dir="ltr"`, real headings, `role="presentation"` tables, HTML buttons ≥ 44×44 px |
| Images | each with alt text; layout works with images off; no text in images; total weight ≤ 1 MB |
| Plain text | always multipart; readable on its own |
| Signature | text-based; logo 200×50 shown (400×100 file); name, role, Verein, address, phone (`tel:`), web; no quotes or banners as images |

### 3.8 Online events, app store and podcast quick table

| Item | Spec |
|---|---|
| Teams/Zoom background | 1792×1008 (Teams-safe) / 1920×1080 (Zoom); calm, low-detail, logo top left about 8% of the width, nothing behind the head and hands; mid-tone (not white) for lip-reading |
| Event | captions (CART for public events), 2 DGS interpreters per > 60 min, interpreters pinned and recorded, slides 3 days ahead to the interpreters, recording published with corrected captions within 7 days |
| Podcast cover | 3000×3000 RGB JPG/PNG, no alpha; legible at 60 px |
| Podcast audio | −16 LUFS ±1, true peak ≤ −1 dBFS; sonic logo 2–4 s; transcript for every episode |
| Apple | icon 1024 master + dark/tinted variants; screenshots 1320×2868; previews 15–30 s with captions; Accessibility Nutrition Labels complete |
| Google Play | icon 512×512; feature graphic 1024×500 (key content in the central 924×400, alt text ≤ 140 characters); ≥ 4 screenshots 1080×1920 |

---

## 4. Open questions the association must decide

1. **Channels:** stay on X? Add Mastodon (own instance or an existing German one), Bluesky, Instagram, TikTok? Many German NGOs and universities left X in 2025. Each channel adds template and caption work.
2. **DGS scope:** which content gets DGS (always: the yearly report video, the core "who we are" video, event openings?), and do you use deaf native signers (recommended by the DGB) or interpreters?
3. **Audio description model:** integrated description by default, or separate AD tracks for campaign films?
4. **Subtitle standard:** confirm ARD/ZDF (37 characters, 13–15 characters/s, colour coding) as the house standard, including for social video.
5. **Captioning budget:** human captions for all videos, or corrected auto-captions with a quality check?
6. **Display advertising:** will the association buy display ads at all, or only use Ad Grants text ads? This decides whether we maintain the IAB size set.
7. **Newsletter and form tools:** which tools are in use today (or planned), so we can write concrete theme settings?
8. **Canva:** adopt Canva for Nonprofits as the official tool for volunteers' social graphics, with locked brand templates?
9. **Teams Premium** (organisation-wide backgrounds and meeting themes) — worth the cost, or distribute backgrounds manually?
10. **Podcast or video podcast:** is one planned? If so, the sonic logo needs commissioning (composer, licence).
11. **Sonic and motion identity:** approve the "segment-by-segment ring" logo animation concept, and agree a 2–4 s sound to go with it?
12. **Legal footer for email signatures:** confirm the association details (Registergericht, VR number, Vorstand) to include.

*All platform figures are as of 17 December 2026. Before each campaign, check again any value marked [secondary].*
