# Verification

## Run the extension checks

Run these commands from the repository root with Node.js, Python and FFmpeg on your PATH. The browser fixture also needs Playwright, Pillow and Playwright Chromium.

```powershell
Get-ChildItem tests/*.cjs | ForEach-Object { node $_.FullName .; if ($LASTEXITCODE) { exit $LASTEXITCODE } }
py -m pip install playwright pillow
py -m playwright install chromium
py tests/verify-beatmap-toolkit-browser.py
```

The Node checks cover chart parsing, Ranking Criteria checks, state changes during playback, keyboard and wheel controls, skin loading, navigation and storage failure handling. The browser test loads the unpacked extension in a disposable Chromium profile with fixture maps. It covers all four modes, media fixtures, drawer layout, difficulty synchronization, the loading skeleton, local selection, and preserving the discussion draft. The test prints the folder containing its screenshots.

Chromium is the primary target. The manual live checks for this release used osu!web while logged out. Signed-in OAuth, real uploads, Firefox/Zen and audio quality by listening are outside the verified coverage.
