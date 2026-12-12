<div align="center">
  <img src="icons/icon-128.png" width="92" height="92" alt="osu! Modding Helper icon">
  <h1>osu! Modding &amp; Mapping extension</h1>
  <p>Extra tools for beatmap discussions and modding on osu!web.</p>
  <p>
    <a href="https://github.com/KarinistakenXD/osu-Modding-Helper/releases">Releases</a> ·
    <a href="#screenshots">Screenshots</a> ·
    <a href="#installation">Installation</a> ·
    <a href="https://github.com/KarinistakenXD/osu-Modding-Helper/issues">Issues & suggestions</a>
  </p>
</div>

> [!NOTE]
> This is an unofficial extension, not a project of the osu! team, BN, or NAT.

**v1.1.4** adds Beatmap Preview on Info and Discussion pages, along with new tools for rechecking modposts and reviews. [Download the extension](https://github.com/KarinistakenXD/osu-Modding-Helper/releases/download/v1.1.4/ModdingHelper-v1.1.4.zip) · [See what changed](CHANGELOG.md)

**v1.1.4.1a alpha** adds post translation and interface polish. [Download the alpha ZIP](https://github.com/KarinistakenXD/osu-Modding-Helper/releases/download/v1.1.4.1a/ModdingHelper-v1.1.4.1a.zip)

## About

I made **osu! Modding & Mapping extension** to make the small, repetitive parts of modding on osu!web easier. It adds shortcuts and useful information to beatmap pages, so you don't have to keep switching tabs just to check the Ranking Criteria, copy metadata, or look back through your discussions.

The extension works alongside osu!web's existing editors. Most page tools don't need an account connection; personal discussion history and activity do.

## Features

- **Beatmap Preview.** Watch all four rulesets in a movable, resizable window on the beatmap’s Info or Discussion page. The viewer and Info picker follow each other. The preview stays open across discussion tabs, and draft timestamps can open the matching pattern.
- **Editor tools.** Scrub the timeline, change snap or mania scroll speed, and box-select notes to copy timestamps or object references. Use Standard, Taiko, Catch or Mania snap guides, object timelines and density graphs to inspect a section.
- **Playback and skins.** Preview available audio, background, video and supported storyboard layers. Change music and effects separately, try mods or slow playback, and choose Default, Karin’s Discussion Skin or a local custom `.osk`. The estimated score and PP are for reference.
- **Ranking Criteria.** Open the osu!wiki guide beside the discussion. The viewer suggests a difficulty level and shows possible issues when a supported technical check finds one.
- **Recent Activity.** Find your modposts, replies, and modding history.
- **Discussion and Review tools.** Preview formatting, open linked images in a lightbox, add optional discussion tints, and upload images for discussions or Reviews.
- **Metadata and downloads.** Copy or export beatmap metadata, and open mirrors or cover art from the download tools.
- **Settings and tour.** Set viewer sound and display preferences, configure uploads, and find the Beatmap Preview introduction under Show tour.

## Screenshots

*Screenshots show the v1.1.3 interface.*

### Recent Activity

A place to find your previous modposts and catch up on replies without searching through individual beatmap pages. Read/unread markers are saved locally and don't affect osu!'s notifications.

<img src="docs/screenshots/recent-discussions.png" width="900" alt="Recent Discussions workspace">

### Modding Activity

Kudosu and modding events are kept in separate lists. The nomination section is available for supported mapping-staff usergroups.

<details>
  <summary><b>Kudosu history</b></summary>
  <p><img src="docs/screenshots/kudosu-history.png" width="900" alt="Kudosu history with beatmap artwork"></p>
</details>

<details>
  <summary><b>Recent events</b></summary>
  <p><img src="docs/screenshots/modding-events.png" width="900" alt="Recent modding events"></p>
</details>

### Review image uploader

Open **Image uploads** above the Review editor to upload images and copy their Markdown. You still paste the result into the Review yourself; the extension doesn't change how osu!web's Review editor works.

<img src="docs/screenshots/review-uploader.png" width="800" alt="Review image uploader and Markdown reference">

### Discussion editor and Ranking Criteria

The normal discussion editor has formatting previews and linked attachment cards. You can also open the Ranking Criteria panel without leaving the beatmap page.

<details>
  <summary><b>Discussion editor</b></summary>
  <p><img src="docs/screenshots/discussion-editor.png" width="810" alt="Discussion editor and attachment previews"></p>
</details>

<details>
  <summary><b>Ranking Criteria panel</b></summary>
  <p><img src="docs/screenshots/ranking-criteria.png" width="390" alt="Ranking Criteria side panel"></p>
</details>

### Settings

Choose the features you want and set up your upload service under **Integrations**. If you connect an osu! account, you'll also see its profile information in the extension.

<details>
  <summary><b>Account settings</b></summary>
  <p><img src="docs/screenshots/settings-account.png" width="800" alt="Settings and connected osu! account"></p>
</details>

<details>
  <summary><b>Upload providers</b></summary>
  <p><img src="docs/screenshots/settings-uploads.png" width="800" alt="Settings for s-ul.eu, Catbox, ImgBB and Litterbox"></p>
</details>

## Installation

The extension is available as a ZIP for manual installation.

1. Download [ModdingHelper-v1.1.4.zip](https://github.com/KarinistakenXD/osu-Modding-Helper/releases/download/v1.1.4/ModdingHelper-v1.1.4.zip) and extract it.
2. Open `chrome://extensions` in Chrome or another Chromium-based browser.
3. Enable **Developer mode** and click **Load unpacked**.
4. Select the extracted folder containing `manifest.json`.
5. Open or refresh an osu! beatmapset page.

If you have an older copy installed separately, disable it first to avoid duplicate controls. Chromium-based browsers are the main target; support elsewhere may vary.

## Translate osu! posts (v1.1.4.1a preview)

1. Open **Extension settings → Translation**. If you are on a forum or Info page, open settings from the browser extension menu or use **Translate → Open settings** on a post.
2. For **OpenRouter**, sign in, create a key in [API Keys](https://openrouter.ai/settings/keys), then check [Credits](https://openrouter.ai/settings/credits). For **Google Gemini (direct)**, create a key for a project in [Google AI Studio](https://aistudio.google.com/apikey), then check the project’s Gemini API quota or billing.
3. Choose the matching provider, enter a target language, paste the key, and select **Save changes**. Users of the standalone osu! Post Translator need to enter their key again in this extension.
4. Select **Translate** at the end of a post’s actions. You can highlight a passage first. Select **Show original** to restore the post.

The selected provider receives the visible prose you request. Links, clickable timestamps, code, and buttons stay interactive. Keys are saved separately for each provider in local extension storage. To clear a key, choose its provider, select **Remove this provider’s saved key**, and save.

## A few things to know

**Discussion and Review uploads are different.** In normal discussions, uploaded image links are added to the draft. In Reviews, the extension gives you Markdown to copy and paste. It doesn't directly edit osu!web's Review content. Auto-copy is optional, and may replace what's currently on your clipboard.

**Connecting your osu! account is optional.** Personal history needs a connection, but the public page tools still work without it. OAuth token exchange uses a third-party Cloudflare Worker, **not an osu!-operated service**. You can review the connection details in **Settings → Integrations**. Never enter your osu! password into the extension.

**Uploads use third-party hosts.** s-ul.eu, Catbox, ImgBB and Litterbox have their own limits and availability. Uploaded files may be public, and Litterbox links expire. If a link is important for a mod, open it once before posting to make sure it works.

**Activity history has limits.** Read markers only exist in your browser, and the API history isn't a complete record of staff actions. The extension doesn't provide moderation or nomination privileges.

## Troubleshooting

If the tools don't appear, check that the extension is enabled and refresh the beatmap page. If you see duplicate buttons, disable any older installations.

If uploads fail or get stuck, check the selected host, its credentials, and the file size. An upload can finish while the returned image link is still unavailable, so try opening the URL directly.

For bugs or feature requests, [open an issue on GitHub](https://github.com/KarinistakenXD/osu-Modding-Helper/issues). Include the browser and extension version, what you did, and what happened. Screenshots or console errors help too—just don't post API keys or OAuth tokens.

## Development and testing

Earlier versions and parts of the v1.1.4 implementation were developed with AI assistance. Feature direction and release decisions are the maintainer’s. See [Verification](VERIFICATION.md) for the test commands and coverage.

## License

Extension code uses the [GNU Affero General Public License v3.0](LICENCE). The [legacy textures](assets/default-skin/README.md) and [preview hitsounds](assets/preview-hitsounds/CREDITS.md) are CC BY-NC 4.0. Vendored code includes its own notices.
