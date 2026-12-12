# Changelog

## v1.1.4.1a (alpha)

- Added in-place AI translation for modposts, forum posts, beatmap descriptions, and comments. The original wording is one click away. Links, timestamps, buttons, and code stay in the post.
- Added OpenRouter and direct Google Gemini setup to the extension’s Translation settings.
- Moved the download options button to the end of the download row and aligned it with the native buttons.
- Removed Saved modpost text and Save for recheck. Added dialog and button motion with reduced-motion support, and gave the beatmap preview more room to move vertically.
- Added sliding selection indicators, a slide-down reply reveal, dialog exit fades, and a Reduce motion switch in Appearance.

The reply box expansion passed the Chromium fixture, but the maintainer still saw it open instantly in their browser.

## v1.1.4

### Added

- Beatmap Preview on osu!web’s Info and Discussion pages, with playback for osu!standard, taiko, catch and mania. Open a beatmap by ID or import a local .osu or .osz.
- Movable, resizable preview with fullscreen gameplay, synced difficulty selection on Info, and draft timestamp inspection on Discussion.
- Editor timelines, snap guides, density and waveform displays, note selection and copying, and mode-specific controls such as mania scroll speed.
- Playback rates and pitch control, HD, HR, DT, NC, HT, EZ and ScoreV2 previews, estimated score and PP, and optional Auto v2 cursor movement for osu!standard.
- Default legacy textures, Karin’s Discussion Skin and session-only custom .osk import. Music, effects and display settings are adjustable separately.
- Recent Activity, saved discussions, reusable modpost text, Review attachment tools and a lightbox for discussion images.
- Ranking Criteria references and tentative difficulty-level suggestions based on difficulty names and chart data. Step 9 of Show tour introduces Beatmap Preview on both pages.

### Changed

- Renamed the extension to **osu! Modding & Mapping extension**.
- Kept the preview open across discussion tabs and restored it on osu!web’s in-page navigation. The viewer now keeps its layout and mod selections while a difficulty loads.
- Refined the difficulty picker, timestamp controls, discussion tint, and Sound and Display heading contrast.
- Removed the duplicate osu!direct button on discussions and kept mirrors, cover art and metadata shortcuts.
- The public build uses credited osu! legacy art and hitsounds. Import a WhiteCat .osk locally to use that skin.

[Earlier versions and release notes](https://github.com/KarinistakenXD/osu-Modding-Helper/releases)
