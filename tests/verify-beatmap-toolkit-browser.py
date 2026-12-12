import json
import io
import math
import re
import struct
import subprocess
import sys
import wave
from pathlib import Path
from tempfile import TemporaryDirectory, mkdtemp
from zipfile import ZIP_DEFLATED, ZipFile

from playwright.sync_api import expect, sync_playwright
from PIL import Image

extension = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
shots = Path(mkdtemp(prefix='kmh-toolkit-screenshots-'))
print('Fixture screenshots:', shots, flush=True)
origin = 'https://osu.ppy.sh'
discussion = origin + '/beatmapsets/100/discussion/10/timeline'
names = ['osu!', 'osu!taiko', 'osu!catch', 'osu!mania']
patterns = ['Check visibility in 4:3', 'note-colour readability', 'fruit, drop and droplet', 'duplicate notes in a column']
objects = [
    '64,64,2000,1,0\n64,64,2100,1,0\n128,192,2300,1,0',
    '0,0,1900,1,0\n0,0,2000,1,0\n0,0,2100,1,0\n0,0,2200,1,0',
    '10,192,2000,1,0\n475,192,2200,1,0',
    '128,192,1900,128,0,2600:0:0:0:0:\n128,192,2100,1,0',
]
# A dense tail gives the PP checks a measurable nonzero target; the intro/break stays empty.
objects[3] += '\n' + '\n'.join(f'{64 + (i % 4) * 128},192,{4000 + i * 20},1,0' for i in range(100))
objects[3] += '\n192,192,4050,128,0,4060:0:0:0:0:'


def chart(mode, media=False):
    events = '[Events]\n0,0,"background.png",0,0\nVideo,0,"video.mp4"\n2,2800,3900\n' if media else ''
    return f'''osu file format v14
[General]
Mode:{mode}
AudioFilename:audio.wav
[Metadata]
Title:Fixture
Artist:Example
Version:Local difficulty {mode}
[Difficulty]
CircleSize:4
[TimingPoints]
0,500,4,1,0,100,1,0
1500,-80,4,1,0,70,0,0
{events}[HitObjects]
{objects[mode]}
'''

maps = [{'id': i + 10, 'mode': mode, 'version': 'Difficulty ' + str(i)} for i, mode in
        enumerate(['osu', 'taiko', 'fruits', 'mania', 'osu'])]
maps.append({'id': 15, 'mode': 'osu', 'version': 'Top difficulty', 'difficulty_rating': 7.8})
maps.extend([
    {'id': 10, 'mode': 'osu', 'version': 'Difficulty 0', 'difficulty_rating': 4.8},
    {'id': 16, 'mode': 'osu', 'version': 'Removed', 'deleted_at': '2026-01-01', 'difficulty_rating': 14},
    {'id': 17, 'mode': 'osu', 'version': '', 'difficulty_rating': 13},
    {'id': 18, 'mode': 'osu', 'version': 'Stale mirror copy', 'difficulty_rating': 9.0},
])
html = f'''<!doctype html><meta charset="utf-8">
<style>body{{margin:0;padding-bottom:300px;font:14px Arial;background:#171b1d;color:white;--hsl-b4:200 10% 20%;--hsl-b2:200 10% 34%;--hsl-b3:200 10% 26%;--hsl-c1:200 25% 95%}} .osu-layout__section--full{{display:flex;justify-content:center}} .osu-page--small{{width:100%;max-width:960px}}</style>
<div class="osu-layout__section--full"><main class="beatmap-discussions osu-page--small">
<div class="beatmap-discussions-header-top__beatmap-stats" style="min-height:86px"></div>
<div class="custom-metadata-block">Source and tags</div>
<div class="beatmapset-discussions-toolbar"></div>
<div class="beatmap-discussion-new"><div class="beatmap-discussion-new__message"><textarea aria-label="Discussion draft" style="display:block;width:85%;height:150px;margin-top:420px"></textarea></div></div>
<div class="beatmap-discussions__discussions"><a class="beatmap-discussion-timestamp-decoration"
id="native-time" href="osu://edit/00:02:000">00:02:000</a></div>
</main></div><script type="application/json" id="json-beatmapset">{json.dumps({'id': 100, 'beatmaps': maps})}</script>'''

with sync_playwright() as p, TemporaryDirectory(prefix='kmh-toolkit-') as profile:
    media_fixture = io.BytesIO()
    with ZipFile(media_fixture, 'w', ZIP_DEFLATED) as archive:
        for mode in range(4):
            archive.writestr(f'Difficulty {mode}.osu', chart(mode, media=True))
        archive.writestr('Removed from osu.osu', chart(0, media=True).replace('Version:', 'BeatmapID:18\nVersion:'))
        sound = io.BytesIO()
        with wave.open(sound, 'wb') as audio:
            audio.setparams((1, 2, 8000, 0, 'NONE', 'not compressed'))
            audio.writeframes(b''.join(struct.pack('<h', int(1800 * math.sin(i * math.pi * 880 / 8000))) for i in range(48000)))
        archive.writestr('audio.wav', sound.getvalue())
        for name, color in [('background.png', '#30612a'), ('sprite.png', '#dc22a0')]:
            image = io.BytesIO()
            Image.new('RGB', (64, 64), color).save(image, format='PNG')
            archive.writestr(name, image.getvalue())
        archive.writestr('Example - Fixture.osb', '[Events]\nSprite,Foreground,Centre,"sprite.png",320,240\n F,0,0,5000,1,1\n S,0,0,5000,3,3\n')
        movie = Path(profile) / 'video.mp4'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', 'color=c=0x0011ee:s=160x90:d=6',
                        '-an', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', str(movie)], check=True)
        archive.write(movie, 'video.mp4')
    context = p.chromium.launch_persistent_context(profile, channel='chromium', headless=True,
        viewport={'width': 375, 'height': 780},
        args=[f'--disable-extensions-except={extension}', f'--load-extension={extension}'])
    try:
        page = context.pages[0]
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route(origin + '/beatmapsets/100/discussion/**', lambda route: route.fulfill(body=html, content_type='text/html'))
        page.route(origin + '/osu/*', lambda route:
            route.fulfill(status=403, body='Forbidden') if route.request.url.endswith('/14')
            else route.fulfill(body=chart(3, media=True).replace('Version:', 'BeatmapSetID:200\nVersion:').replace(
                'AudioFilename:audio.wav', 'AudioFilename:Songs/test audio.wav'), content_type='text/plain')
            if route.request.url.endswith('/40')
            else route.fulfill(body=chart(0, media=True), content_type='text/plain') if route.request.url.endswith('/15')
            else route.fulfill(body='', content_type='text/html') if route.request.url.endswith('/18')
            else route.fulfill(body=chart(int(route.request.url.rsplit('/', 1)[1]) - 10, media=True), content_type='text/plain'))
        page.route('https://osu.direct/api/d/100', lambda route:
            route.fulfill(status=404, headers={'access-control-allow-origin': '*'}))
        archive_requests = []
        def serve_archive(route):
            archive_requests.append(route.request.url)
            route.fulfill(body=media_fixture.getvalue(), headers={'access-control-allow-origin': '*',
                          'content-type': 'application/octet-stream'})
        page.route('https://mirror.hinamizawa.ai/api/v1/hinai/d/100', serve_archive)
        cors = {'access-control-allow-origin': '*'}
        page.route('https://mirror.hinamizawa.ai/api/v1/hinai/d/200', lambda route: route.fulfill(status=404, headers=cors))
        page.route('https://osu.direct/api/d/200', lambda route: route.fulfill(status=404, headers=cors))
        audio_requests = []
        audio_url = 'https://mirror.hinamizawa.ai/v3/osu/storyboard/200/asset/Songs/test%20audio.wav'
        page.route(audio_url, lambda route: audio_requests.append(route))
        worker=context.service_workers[0] if context.service_workers else context.wait_for_event('serviceworker')
        worker.evaluate("chrome.storage.local.set({previewMusicVolume:21,previewEffectsVolume:43})")
        page.goto(discussion)
        dialog = page.locator('.kmh-beatmap-toolkit')
        launch = page.locator('.kmh-toolkit-launch')
        expect(launch).to_be_visible()
        assert launch.evaluate("button => button.nextElementSibling.matches('.custom-metadata-block')")
        expect(dialog).not_to_have_attribute('data-open', '')
        expect(dialog.locator('[data-player-status]')).to_contain_text('Song audio')
        expect(dialog).to_be_hidden()
        expect(dialog.locator('[data-volume]')).to_have_value('21')
        expect(dialog.locator('[data-effects]')).to_have_value('43')
        expect(dialog.locator('[data-difficulty-id="10"]')).to_have_attribute('aria-pressed', 'true')
        expect(page.locator('#native-time')).to_have_attribute('href', 'osu://edit/00:02:000')
        opener = page.get_by_role('button', name='Preview pattern at 00:02:000')
        opener.click()
        expect(dialog).to_have_attribute('data-open', '')
        expect(dialog.get_by_label('Timestamp')).to_have_value('00:02:000')
        dialog.locator('[data-difficulty-id="18"]').click()
        expect(dialog.locator('[data-difficulty-id="18"]')).to_have_count(0)
        dialog.locator('[data-difficulty-id="10"]').click()
        expect(dialog.locator('[data-player-status]')).to_contain_text('Song audio')
        dialog.get_by_label('Timestamp').fill('00:02:000')
        dialog.get_by_role('button', name='Show', exact=True).click()
        difficulty = lambda id: dialog.locator(f'[data-difficulty-id="{id}"]')
        filters = dialog.get_by_role('group', name='Filter difficulties by mode')
        expect(difficulty(10)).to_have_attribute('aria-pressed', 'true')
        expect(difficulty(16)).to_have_count(0)
        expect(difficulty(17)).to_have_count(0)
        expect(dialog.get_by_text('Difficulty 0', exact=True)).to_have_count(1)
        page.mouse.click(2, 2)
        expect(dialog).to_be_visible()
        for index, (mode, pattern) in enumerate(zip(names, patterns)):
            if index:
                filters.get_by_role('button', name=mode, exact=True).click()
                difficulty(index + 10).click()
                expect(dialog.locator('[data-map-title]')).to_contain_text(mode + ' ·')
                dialog.get_by_label('Timestamp').fill('00:02:000')
                dialog.get_by_role('button', name='Show', exact=True).click()
            expect(dialog.locator('[data-map-title]')).to_contain_text(mode + ' ·')
            expect(dialog.locator('.kmh-editor-field')).to_have_attribute('data-mode', str(index))
            expect(dialog.locator('[data-object-timeline]')).to_be_visible()
            assert dialog.locator('[data-object-timeline]').evaluate("el => el.getContext('2d').getImageData(0,0,el.width,el.height).data.some(x=>x)")
            expect(dialog.locator('[data-pattern-checks]')).not_to_have_attribute('open', '')
            if index == 3:
                dialog.locator('[data-pattern-checks] summary').click()
                expect(dialog.locator('[data-patterns]')).to_contain_text('May break RC')
                expect(dialog.locator('[data-patterns] a').first).to_have_attribute('href', re.compile('Ranking_criteria/osu!mania#general'))
                dialog.locator('[data-pattern-checks] summary').click()
            else:
                expect(dialog.locator('[data-pattern-checks]')).to_be_hidden()
            expect(dialog.locator('[data-key-buttons] [data-mask]')).to_have_count([2,4,3,4][index])
            expect(dialog.locator('[data-combo-meter],[data-score-meter],[data-pp-meter]')).to_have_count(0)
            expect(dialog.locator('.kmh-toolkit-timing:not([data-pattern-checks])')).not_to_have_attribute('data-open', '')
            expect(dialog.get_by_text('Timing-point hitsound volume · 70%', exact=False)).to_be_hidden()
            dialog.get_by_text('Timing & hitsounds', exact=False).click()
            expect(dialog.get_by_text('Timing-point hitsound volume · 70%', exact=False)).to_be_visible()
            dialog.get_by_text('Timing & hitsounds', exact=False).click()
            expect(dialog.get_by_label('Timestamp')).to_have_value('00:02:000')
            expect(dialog.get_by_role('link', name='Open in osu! editor')).to_have_attribute('href', 'osu://edit/00:02:000')
            expect(dialog.locator('[data-player-status]')).to_have_text('Song audio · background · storyboard · video')
            rail = dialog.get_by_role('slider', name='Map overview', exact=True)
            rail.focus()
            expect(rail).to_have_attribute('aria-valuenow', '2000')
            assert rail.locator('canvas').evaluate('''el => {
                const ctx = el.getContext('2d');
                return [0, 54].every((x, i) => ctx.getImageData(x, 0, i ? 90 : 53, el.height).data.some(value => value));
            }'''), 'Waveform or object data missing from overview'
            timeline_canvas = dialog.locator('[data-object-timeline]')
            before_speed = dialog.locator('[data-seek]').input_value()
            speed = dialog.locator('[data-scroll-speed]')
            if index == 3:
                expect(speed).to_be_visible()
                # osu!mania scroll speed scale, 1-40 (default 20).
                speed.fill('28')
                expect(dialog.locator('[data-scroll-label]')).to_have_text('28')
                expect(dialog.locator('[data-seek]')).to_have_value(before_speed)
                speed.fill('20')
            else:
                expect(speed).to_be_hidden()
                expect(speed).to_be_disabled()
            canvas = dialog.locator('[data-playfield]')
            if index == 0:
                canvas.scroll_into_view_if_needed()
                box = canvas.bounding_box()
                page.mouse.move(box['x'] + box['width'] * 448 / 1280, box['y'] + box['height'] * 372 / 720)
                assert canvas.evaluate("""c => {
                    const pixels = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
                    for (let i = 0; i < pixels.length; i += 4) {
                        if (pixels[i] > 165 && pixels[i+1] > 195 && pixels[i+2] < 135) return true;
                    }
                    return false;
                }"""), 'Hover outline missing on a visible circle'
            if index == 2:
                assert canvas.evaluate("""c => {
                    const y = Math.floor(c.height * .88);
                    const pixels = c.getContext('2d').getImageData(0, y, c.width, c.height - y).data;
                    for (let i = 0; i < pixels.length; i += 4) {
                        if (pixels[i] > 240 && pixels[i+1] > 210 && pixels[i+1] < 240 && pixels[i+2] > 190 && pixels[i+2] < 230) return true;
                    }
                    return false;
                }"""), 'Catch character missing below the lane'
            play = dialog.get_by_role('button', name='Play', exact=True)
            play.click()
            expect(dialog.get_by_role('button', name='Pause', exact=True)).to_be_enabled()
            page.wait_for_function("Number(document.querySelector('[data-seek]').value) > 2080")
            if index == 3:
                time = int(dialog.locator('[data-seek]').input_value())
                dialog.get_by_role('button', name='DT', exact=True).click()
                expect(dialog.locator('[data-player-status]')).to_contain_text('Double Time pitch preserved')
                expect(dialog.get_by_role('button', name='Pause', exact=True)).to_be_enabled()
                page.wait_for_function("(time) => Number(document.querySelector('[data-seek]').value) > time + 100", arg=time)
                dialog.get_by_title('Audio and display', exact=True).click()
                dialog.get_by_role('slider', name='Music', exact=True).fill('27')
                dialog.get_by_role('slider', name='Effects', exact=True).fill('62')
                expect(dialog.locator('[data-volume]')).to_have_value('27')
                expect(dialog.locator('[data-effects]')).to_have_value('62')
                assert 0 <= int(dialog.locator('[data-score]').inner_text()) <= 1000000
                assert dialog.locator('[data-max-combo]').evaluate("node => !node.closest('.kmh-editor-field')")
                dialog.get_by_title('Audio and display', exact=True).click()
                page.set_viewport_size({'width': 1280, 'height': 900})
                dialog.locator('.kmh-toolkit-body').evaluate('body => { body.scrollTop = 0; }')
                page.screenshot(path=str(shots / 'editor-desktop-redesign.png'))
                page.set_viewport_size({'width': 375, 'height': 780})
                dialog.get_by_role('button', name='DT', exact=True).click()
                expect(dialog.locator('[data-player-status]')).not_to_contain_text('Double Time')
            if index == 0:
                page.wait_for_function("""() => {
                    const [r, g, b] = document.querySelector('[data-playfield]').getContext('2d').getImageData(30, 30, 1, 1).data;
                    return b > g + 40 && b > r + 40;
                }""", timeout=8000)
            dialog.get_by_role('button', name='75% playback rate').click()
            page.keyboard.press('Space')
            expect(play).to_be_enabled(timeout=1200)
            dialog.get_by_role('button', name='100% playback rate').click()
            assert dialog.locator('[data-playfield]').evaluate('el => el.getContext("2d").getImageData(0, 0, el.width, el.height).data.some(value => value)')
            expect(dialog.locator('[data-pp]')).to_have_text(re.compile(r'[\d.,]+ pp'))
            expect(dialog.locator('[data-duration]')).to_have_text(re.compile(r'^/ \d{2}:\d{2}:\d{3}$'))
            assert dialog.evaluate('el => el.querySelector(".kmh-toolkit-body").scrollWidth <= el.clientWidth')
        dialog.get_by_label('Timestamp').fill('00:03:000')
        dialog.get_by_role('button', name='Show', exact=True).click()
        expect(dialog.locator('[data-break]')).to_be_visible()
        expect(dialog.locator('[data-break-label]')).to_contain_text('Break')
        fill=dialog.locator('[data-break-progress]')
        before_bar=fill.bounding_box()
        dialog.locator('.kmh-editor-field').screenshot(path=str(shots / 'fixture-break-start.png'))
        dialog.get_by_label('Timestamp').fill('00:03:500');dialog.get_by_role('button',name='Show',exact=True).click()
        after_bar=fill.bounding_box()
        assert after_bar['width']<before_bar['width']
        assert abs((before_bar['x']+before_bar['width']/2)-(after_bar['x']+after_bar['width']/2))<1,'Break bar did not shrink symmetrically'
        dialog.locator('.kmh-editor-field').screenshot(path=str(shots / 'fixture-break-later.png'))
        dialog.get_by_label('Timestamp').fill('00:03:900');dialog.get_by_role('button',name='Show',exact=True).click()
        expect(dialog.locator('[data-break]')).to_be_hidden()
        dialog.get_by_label('Timestamp').fill('00:03:000');dialog.get_by_role('button',name='Show',exact=True).click()

        frozen_pp = dialog.locator('[data-pp]').inner_text()
        dialog.get_by_role('button', name='Play', exact=True).click()
        page.wait_for_function("Number(document.querySelector('[data-seek]').value) > 3500")
        expect(dialog.locator('[data-pp]')).to_have_text(frozen_pp)
        dialog.get_by_role('button', name='Pause', exact=True).click()
        page.set_viewport_size({'width': 1440, 'height': 1000})
        draft = page.get_by_role('textbox', name='Discussion draft')
        original = '00:02:300 (3) check this circle'
        draft.fill(original)
        draft.evaluate('field => field.setSelectionRange(5, 5)')
        draft.scroll_into_view_if_needed()
        selected_link = page.locator('.kmh-md-portal a.kmh-md-timestamp')
        expect(selected_link).to_have_text('00:02:300 (3)')
        dialog.get_by_role('button', name='Close beatmap preview').click()
        selected_link.click()
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu! ·')
        expect(dialog.get_by_label('Timestamp')).to_have_value('00:02:300')
        expect(dialog.locator('[data-selection]')).to_have_text('1 note selected')
        expect(draft).to_have_value(original)
        expect(draft).to_be_focused()
        assert draft.evaluate('field => field.selectionStart') == 5
        assert page.locator('.osu-page--small').bounding_box()['x'] == 240, 'Drawer moved the native page'
        dialog.locator('[data-playfield]').scroll_into_view_if_needed()
        assert dialog.locator('[data-playfield]').evaluate('''el => {
            const data = el.getContext('2d').getImageData(0,0,el.width,el.height).data;
            // Selection outline is #6cff5c (EditorHover.ts).
            for (let i=0;i<data.length;i+=4) if(data[i]>80 && data[i]<140 && data[i+1]>220 && data[i+2]>60 && data[i+2]<130) return true;
            return false;
        }'''), 'Selected standard note has no outline'
        page.screenshot(path=str(shots / 'fixture-drawer-draft-desktop.png'))
        page.set_viewport_size({'width': 375, 'height': 780})
        expect(draft).to_have_value(original)
        filters.get_by_role('button', name='osu!', exact=True).click()
        difficulty(14).click()
        expect(dialog.locator('[data-status]')).to_contain_text('HTTP 403')
        expect(dialog.locator('[data-results]')).to_have_attribute('data-pending', '')
        expect(dialog.locator('.kmh-player')).to_have_attribute('inert', '')
        expect(dialog.locator('.kmh-editor-field')).to_be_visible()
        dialog.get_by_text('Open beatmap', exact=True).click()
        file = dialog.get_by_label('Open a local beatmap')
        file.set_input_files({'name': 'invalid.osu', 'mimeType': 'text/plain', 'buffer': b'<html>sign in</html>'})
        expect(dialog.locator('[data-status]')).to_contain_text('readable .osu file')
        file.set_input_files({'name': 'mania.osu', 'mimeType': 'text/plain', 'buffer': chart(3).encode()})
        expect(dialog.locator('[data-map-title]')).to_have_text('osu!mania · Local difficulty 3 · 4K')
        dialog.get_by_label('Timestamp').fill('00:02:000')
        dialog.get_by_role('button', name='Show', exact=True).click()
        expect(dialog.get_by_label('Beat snap divisor')).to_have_value('4')
        dialog.get_by_label('Seek playback').press('ArrowRight')
        expect(dialog.get_by_label('Timestamp')).to_have_value('00:02:125')
        dialog.get_by_label('Seek playback').press('ArrowLeft')
        expect(dialog.get_by_label('Timestamp')).to_have_value('00:02:000')
        dialog.get_by_role('button', name='HD', exact=True).click()
        dialog.get_by_role('button', name='HR', exact=True).click()
        dialog.get_by_role('button', name='DT', exact=True).click()
        expect(dialog.locator('[data-bpm]')).to_have_text('180 BPM')
        expect(dialog.locator('[data-pp]')).to_have_text(re.compile(r'[\d.,]+ pp'))
        dialog.get_by_role('button', name='NC', exact=True).click()
        expect(dialog.get_by_role('button', name='DT', exact=True)).to_have_attribute('aria-pressed', 'false')
        expect(dialog.locator('[data-bpm]')).to_have_text('180 BPM')
        expect(dialog.locator('[data-pp]')).to_have_text(re.compile(r'[\d.,]+ pp'))
        expect(dialog.locator('[data-play-time]')).to_have_text('00:02:000')
        assert dialog.locator('.kmh-player-transport').evaluate('''transport => {
            const stop = transport.querySelector('[data-stop]').getBoundingClientRect();
            const rate = transport.querySelector('[data-rate]').getBoundingClientRect();
            return stop.bottom <= rate.top && transport.scrollWidth === transport.clientWidth;
        }'''), 'Narrow playback controls overlap or overflow'
        dialog.get_by_role('button', name='50% playback rate').click()
        expect(dialog.get_by_role('button', name='50% playback rate')).to_have_attribute('aria-pressed', 'true')
        # A custom rate clears speed mods; turn NC back on at 100%.
        expect(dialog.get_by_role('button', name='NC', exact=True)).to_have_attribute('aria-pressed', 'false')
        dialog.get_by_role('button', name='100% playback rate').click()
        dialog.get_by_role('button', name='NC', exact=True).click()
        expect(dialog.get_by_role('button', name='NC', exact=True)).to_have_attribute('aria-pressed', 'true')
        expect(dialog.locator('[data-player-status]')).to_contain_text('Silent preview')
        file.set_input_files({'name': 'four-modes.osz', 'mimeType': 'application/octet-stream', 'buffer': media_fixture.getvalue()})
        expect(dialog.locator('[data-player-status]')).to_contain_text('Song audio')
        filters.get_by_role('button', name='osu!mania', exact=True).click()
        difficulty(3).click()
        expect(dialog.locator('[data-map-title]')).to_have_text('osu!mania · Local difficulty 3 · 4K')
        expect(dialog.locator('[data-player-status]')).to_contain_text('Nightcore pitch')
        dialog.get_by_role('button', name='DT', exact=True).click()
        expect(dialog.locator('[data-player-status]')).to_contain_text('Double Time pitch preserved')
        # Ctrl+wheel zooms the object timeline view; the seek range always covers the whole song.
        timeline = dialog.locator('.kmh-object-timeline')
        object_canvas = dialog.locator('[data-object-timeline]')
        seek = dialog.get_by_label('Seek playback')
        total = int(seek.get_attribute('max'))
        unzoomed = object_canvas.evaluate('c => c.toDataURL()')
        timeline.dispatch_event('wheel', {'deltaY': -120, 'ctrlKey': True, 'cancelable': True})
        assert object_canvas.evaluate('c => c.toDataURL()') != unzoomed, 'Ctrl+wheel did not zoom the object timeline'
        assert int(seek.get_attribute('max')) == total
        page.wait_for_timeout(60)
        timeline.dispatch_event('wheel', {'deltaY': 120, 'shiftKey': True, 'cancelable': True})
        expect(dialog.get_by_label('Beat snap divisor')).to_have_attribute('aria-valuetext', '1/6')
        page.wait_for_timeout(60)
        timeline.dispatch_event('wheel', {'deltaY': 120, 'ctrlKey': True, 'cancelable': True})
        assert int(seek.get_attribute('max')) == total
        field = dialog.get_by_label('Preview playfield', exact=True)
        field.focus()
        page.keyboard.press('Space')
        expect(dialog.get_by_role('button', name='Pause', exact=True)).to_be_enabled()
        page.keyboard.press('Space')
        expect(dialog.get_by_role('button', name='Play', exact=True)).to_be_enabled()
        dialog.get_by_label('Timestamp').fill('00:02:000')
        dialog.get_by_role('button', name='Show', exact=True).click()
        start_pp = dialog.locator('[data-pp]').evaluate("el => parseFloat(el.textContent.replaceAll(',', ''))")
        seek.press('End')
        end_pp = dialog.locator('[data-pp]').evaluate("el => parseFloat(el.textContent.replaceAll(',', ''))")
        assert math.isfinite(start_pp) and math.isfinite(end_pp), (start_pp, end_pp)
        print('Fixture pp at object / map end:', start_pp, end_pp, flush=True)
        dialog.get_by_label('Timestamp').fill('00:01:500')
        dialog.get_by_role('button', name='Show', exact=True).click()
        start_pp = dialog.locator('[data-pp]').evaluate("el => parseFloat(el.textContent.replaceAll(',', ''))")
        dialog.get_by_role('button', name='Play', exact=True).click()
        page.wait_for_function("parseFloat(document.querySelector('[data-pp]').textContent.replaceAll(',', '')) != " + str(start_pp))
        dialog.get_by_role('button', name='Pause', exact=True).click()
        dialog.get_by_label('Timestamp').fill('00:02:000')
        dialog.get_by_role('button', name='Show', exact=True).click()
        page.screenshot(path=str(shots / 'editor-player-narrow.png'))
        dialog.get_by_role('button', name='Next 2 seconds').click()
        expect(dialog.get_by_label('Timestamp')).to_have_value('00:04:000')
        expect(dialog.locator('[data-pattern-checks]')).to_be_visible()
        dialog.get_by_label('Timestamp').fill('00:01:950')
        dialog.get_by_role('button', name='Show', exact=True).click()
        expect(dialog.get_by_role('link', name='Open in osu! editor')).to_have_attribute('href', 'osu://edit/00:01:950')
        dialog.locator('[data-nearby]').click()
        expect(dialog.get_by_text('Lane 2 hold', exact=False)).to_be_visible()
        page.screenshot(path=str(shots / 'toolkit-narrow.png'))
        dialog.get_by_role('button', name='Play', exact=True).click()
        expect(dialog.get_by_role('button', name='Pause', exact=True)).to_be_enabled()
        dialog.get_by_role('button', name='Close beatmap preview').click()
        expect(dialog).not_to_have_attribute('data-open', '')
        expect(dialog.locator('[data-play]')).to_be_enabled()
        time = seek.input_value()
        launch.click()
        expect(dialog).to_have_attribute('data-open', '')
        expect(seek).to_have_value(time)
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!mania')
        assert len(archive_requests) == 1, archive_requests
        if dialog.locator('[data-import]').get_attribute('open') is None:
            dialog.get_by_text('Open beatmap', exact=True).click()
        dialog.get_by_role('textbox', name='Beatmap ID').fill('40')
        with page.expect_request(audio_url):
            dialog.get_by_role('button', name='Load', exact=True).click()
        expect(launch).to_contain_text('Loading…')
        assert audio_requests
        audio_requests.pop().fulfill(status=503, headers=cors)
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!mania')
        expect(dialog.locator('[data-player-status]')).to_contain_text('Silent preview')
        with page.expect_request(audio_url):
            dialog.get_by_role('button', name='Retry audio', exact=True).click()
        expect(launch).to_contain_text('Loading…')
        assert audio_requests
        audio_requests.pop().fulfill(body=sound.getvalue(), headers={**cors, 'content-type': 'audio/wav'})
        expect(dialog.locator('[data-player-status]')).to_contain_text('Song audio')
        expect(dialog.get_by_role('button', name='Retry audio', exact=True)).to_be_hidden()
        for map_id, name in [(11, 'osu!taiko'), (12, 'osu!catch')]:
            page.evaluate("(id) => history.replaceState({}, '', '/beatmapsets/100/discussion/' + id + '/timeline')", map_id)
            draft.fill('00:02:000 check this note')
            draft.scroll_into_view_if_needed()
            if dialog.get_attribute('data-open') is not None:
                dialog.get_by_role('button', name='Close beatmap preview').click()
            page.locator('.kmh-md-portal a.kmh-md-timestamp').click()
            expect(dialog.locator('[data-map-title]')).to_contain_text(name + ' ·')
            expect(dialog.locator('[data-selection]')).to_have_text('1 note selected')
            dialog.locator('[data-playfield]').scroll_into_view_if_needed()
            assert dialog.locator('[data-playfield]').evaluate('''el => {
                const pixels=el.getContext('2d').getImageData(0,0,el.width,el.height).data;
                // Selection outline is #6cff5c (EditorHover.ts).
                for(let i=0;i<pixels.length;i+=4) if(pixels[i]>80&&pixels[i]<140&&pixels[i+1]>220&&pixels[i+2]>60&&pixels[i+2]<130)return true;
                return false;
            }'''), name + ' selected note outline missing'
        page.evaluate("history.replaceState({}, '', '/beatmapsets/100/discussion/13/timeline')")
        page.wait_for_timeout(250)
        page.set_viewport_size({'width': 1440, 'height': 1000})
        draft.fill('00:01:900 (1900|1) check this hold')
        draft.evaluate('field => field.setSelectionRange(5,5)')
        draft.scroll_into_view_if_needed()
        if dialog.get_attribute('data-open') is not None:
            dialog.get_by_role('button', name='Close beatmap preview').click()
        page.locator('.kmh-md-portal a.kmh-md-timestamp').click()
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!mania')
        expect(dialog.locator('[data-selection]')).to_have_text('1 note selected')
        expect(dialog.get_by_label('Timestamp')).to_have_value('00:01:900')
        expect(draft).to_be_focused()
        draft.type('x')
        expect(draft).to_have_value('00:01x:900 (1900|1) check this hold')
        page.screenshot(path=str(shots / 'fixture-drawer-draft-mania.png'))
        page.set_viewport_size({'width':375,'height':780})
        dialog.locator('[data-playfield]').scroll_into_view_if_needed()
        page.screenshot(path=str(shots / 'fixture-drawer-mobile.png'))
        page.set_viewport_size({'width':1440,'height':1000})
        dialog.locator('[data-playfield]').scroll_into_view_if_needed()
        dialog.get_by_label('Timestamp').fill('00:01:950')
        dialog.get_by_role('button', name='Show', exact=True).click()
        hold_combo = int(dialog.locator('[data-combo]').inner_text().replace('×','').replace(',',''))
        hold_score = dialog.locator('[data-score]').inner_text()
        dialog.get_by_label('Timestamp').fill('00:02:050')
        dialog.get_by_role('button', name='Show', exact=True).click()
        assert int(dialog.locator('[data-combo]').inner_text().replace('×','').replace(',','')) > hold_combo
        expect(dialog.locator('[data-score]')).to_have_text(hold_score)
        expect(dialog.locator('[data-combo]')).to_have_attribute('data-sustained', '')
        assert dialog.locator('[data-key-buttons] [data-held]').count() > 0
        assert float(dialog.locator('[data-kps]').inner_text().split()[0]) > 0
        horizontal = dialog.get_by_role('slider', name='Object timeline', exact=True)
        horizontal.focus()
        horizontal.press('Home')
        expect(dialog.locator('[data-seek]')).to_have_value('0')
        horizontal.press('ArrowRight')
        assert int(dialog.locator('[data-seek]').input_value()) > 0
        page.evaluate("history.replaceState({}, '', '/beatmapsets/100/discussion/11/timeline'); document.dispatchEvent(new Event('turbo:render'))")
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!taiko')
        archive_before_tabs = len(archive_requests)
        page.evaluate("window.keptPreview = document.querySelector('[data-playfield]')")
        for suffix in ('general', 'generalAll', 'timeline'):
            page.evaluate("suffix => {history.replaceState({}, '', '/beatmapsets/100/discussion/11/' + suffix); document.dispatchEvent(new Event('turbo:render'));}", suffix)
            expect(dialog).to_have_attribute('data-open', '')
            assert page.evaluate("window.keptPreview === document.querySelector('[data-playfield]')"), 'Same-set tab rebuilt the player'
        page.evaluate("history.replaceState({}, '', '/beatmapsets/100/discussion/11/timeline'); document.dispatchEvent(new Event('turbo:render'))")
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!taiko')
        expect(dialog.locator('.kmh-editor-field')).to_have_attribute('data-mode', '1')
        page.evaluate("history.replaceState({}, '', '/beatmapsets/100/discussion/13/timeline'); document.dispatchEvent(new Event('turbo:render'))")
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!mania')
        assert len(archive_requests) == archive_before_tabs, 'Same-set tab/diff changes refetched the archive'
        # A second native selection must inherit the first request's intent, not its reset player.
        dialog.get_by_label('Timestamp').fill('00:02:000')
        dialog.get_by_role('button', name='Show', exact=True).click()
        dialog.get_by_role('button', name='Play', exact=True).click()
        delayed = []
        page.route(origin + '/osu/11', lambda route: delayed.append(route))
        stage = dialog.locator('.kmh-player-stage')
        loaded_height = stage.bounding_box()['height']
        page.evaluate("history.replaceState({}, '', '/beatmapsets/100/discussion/11/timeline'); document.dispatchEvent(new Event('turbo:render'))")
        page.wait_for_function("document.querySelector('[data-status]').textContent.includes('Reading')")
        assert stage.bounding_box()['height'] == loaded_height, 'Loading changed the player height'
        expect(dialog.locator('[data-map-hp]')).to_have_text('—')
        page.evaluate("history.replaceState({}, '', '/beatmapsets/100/discussion/12/timeline'); document.dispatchEvent(new Event('turbo:render'))")
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!catch')
        expect(dialog.locator('[data-pause]')).to_be_enabled()
        assert int(dialog.locator('[data-seek]').input_value()) >= 1900, 'Rapid native changes lost the playhead'
        for route in delayed:
            try:
                route.fulfill(body=chart(1, media=True), content_type='text/plain')
            except Exception:
                pass  # The superseded fetch can already have been aborted.
        page.unroute(origin + '/osu/11')
        dialog.get_by_role('button', name='Pause', exact=True).click()
        dialog.get_by_role('button', name='Play', exact=True).click()
        delayed = []
        page.route(origin + '/osu/11', lambda route: delayed.append(route))
        page.evaluate("history.replaceState({}, '', '/beatmapsets/100/discussion/11/timeline'); document.dispatchEvent(new Event('turbo:render'))")
        page.wait_for_function("document.querySelector('[data-status]').textContent.includes('Reading')")
        dialog.get_by_role('button', name='Close beatmap preview', exact=True).click()
        launch.click()
        page.wait_for_timeout(100)
        assert delayed, 'Expected the controlled native load to be pending'
        delayed.pop().fulfill(body=chart(1, media=True), content_type='text/plain')
        expect(dialog.locator('[data-map-title]')).to_contain_text('osu!taiko')
        expect(dialog.locator('[data-play]')).to_be_enabled()
        expect(dialog.locator('[data-pause]')).to_be_disabled()
        page.unroute(origin + '/osu/11')
        page.evaluate("document.dispatchEvent(new Event('turbo:before-cache'))")
        expect(dialog).to_have_count(0)
        page.wait_for_timeout(350)
        expect(dialog).to_have_count(0)
        page.evaluate("document.dispatchEvent(new Event('turbo:render'))")
        expect(dialog).to_have_count(1)
        expect(page.locator('.kmh-toolkit-tab')).to_have_count(1)
        # New window, inspector, skin and shared-audio acceptance checks (isolated fixture).
        page.set_viewport_size({'width':1280,'height':960})
        dialog.get_by_role('button',name='Reset preview position',exact=True).click()
        normal = dialog.bounding_box()
        page.evaluate("window.windowTestCanvas=document.querySelector('[data-playfield]')")
        dialog.get_by_role('button',name='Maximize preview',exact=True).click()
        expect(dialog).to_have_attribute('data-maximized','')
        assert dialog.bounding_box()['width'] >= 1250
        page.wait_for_function("(()=>{const c=document.querySelector('[data-object-timeline]');return c.width===Math.round(c.clientWidth*devicePixelRatio)})()")
        page.screenshot(path=str(shots / 'fixture-maximized.png'))
        dialog.get_by_role('button',name='Restore preview size',exact=True).click()
        restored=dialog.bounding_box()
        for key in ('x','y','width','height'):assert abs(normal[key]-restored[key])<=1,(normal,restored)
        for width,height in ((800,280),(375,667)):
            page.set_viewport_size({'width':width,'height':height})
            page.evaluate("()=>{let nav=document.createElement('div');nav.className='nav2';nav.id='test-navbar';nav.style.cssText='position:fixed;inset:0 0 auto;height:120px';document.body.append(nav)}")
            dialog.get_by_role('button',name='Maximize preview',exact=True).click()
            box=dialog.bounding_box()
            assert box['y']>=120 and box['y']+box['height']<=height,box
            page.screenshot(path=str(shots / f'fixture-window-{width}x{height}.png'))
            dialog.get_by_role('button',name='Restore preview size',exact=True).click()
            page.locator('#test-navbar').evaluate('node=>node.remove()')
        page.set_viewport_size({'width':1280,'height':960})
        dialog.get_by_role('button',name='Reset preview position',exact=True).click()
        normal=dialog.bounding_box()
        # Drag the unused title area, preserving selectable title text and interactive controls.
        title=dialog.locator('.kmh-toolkit-header strong').bounding_box()
        page.mouse.move(title['x']+title['width']-5,title['y']+title['height']/2)
        page.mouse.down();page.mouse.move(title['x']+title['width']+45,title['y']+title['height']/2+15,steps=5);page.mouse.up()
        assert dialog.bounding_box()['x']>normal['x']+20
        resize=dialog.get_by_role('button',name='Resize preview',exact=True)
        resize.focus(); old=dialog.bounding_box();resize.press('ArrowRight')
        assert dialog.bounding_box()['width']>old['width']
        grip=resize.bounding_box();anchored=dialog.bounding_box()
        page.mouse.move(grip['x']+grip['width']/2,grip['y']+grip['height']/2)
        page.mouse.down();page.mouse.move(1275,955,steps=8);page.mouse.up()
        resized=dialog.bounding_box()
        assert abs(resized['x']-anchored['x'])<1 and abs(resized['y']-anchored['y'])<1,'Resize moved the opposite corner'
        dialog.get_by_role('button',name='Reset preview position',exact=True).click()
        move=dialog.get_by_role('button',name='Move or resize preview',exact=True)
        original=dialog.bounding_box()
        for edge in (3, 957):
            handle=move.bounding_box()
            x=handle['x']+handle['width']/2
            page.mouse.move(x,handle['y']+handle['height']/2)
            page.mouse.down();page.mouse.move(x,edge,steps=8);page.mouse.up()
            moved=dialog.bounding_box()
            assert abs(moved['height']-original['height'])<1, 'Moving the viewer resized it'
            assert moved['y'] < 20 if edge == 3 else moved['y'] > 750, moved
            assert move.bounding_box()['y']+move.bounding_box()['height'] < 960, 'Move handle left the viewport'
        dialog.get_by_role('button',name='Reset preview position',exact=True).click()
        dialog.get_by_label('Timestamp').fill('00:02:000');dialog.get_by_role('button',name='Show',exact=True).click()
        dialog.get_by_role('button',name='Play',exact=True).click()
        dialog.get_by_role('button',name='Minimize preview',exact=True).click()
        expect(dialog).to_have_attribute('data-minimized','')
        assert dialog.bounding_box()['height']<90
        paused_at=dialog.locator('[data-seek]').input_value()
        page.screenshot(path=str(shots / 'fixture-minimized.png'))
        dialog.get_by_role('button',name='Restore preview',exact=True).click()
        expect(dialog.locator('[data-play]')).to_be_enabled()
        expect(dialog.locator('[data-seek]')).to_have_value(paused_at)
        assert page.evaluate("windowTestCanvas===document.querySelector('[data-playfield]')")
        page.evaluate("window.fullEvents=[];document.addEventListener('fullscreenchange',()=>fullEvents.push(document.fullscreenElement?.className||'exit'));document.addEventListener('fullscreenerror',()=>fullEvents.push('error'))")
        page.bring_to_front()
        dialog.get_by_role('button',name='Gameplay fullscreen',exact=True).click()
        page.wait_for_function("document.fullscreenElement?.classList.contains('kmh-player-stage')",timeout=1500)
        page.screenshot(path=str(shots / 'fixture-fullscreen.png'))
        page.keyboard.press('Escape')
        page.wait_for_function("!document.fullscreenElement")
        expect(dialog).to_have_attribute('data-open','')
        # Select a note through the existing nearby list, without touching a discussion draft.
        nearby=dialog.locator('[data-nearby]')
        if not nearby.evaluate('node=>node.parentElement.open'):nearby.click()
        note=dialog.locator('[data-inspect-object]').first
        note.click()
        expect(dialog.locator('[data-inspect-object]').first).to_be_focused()
        expect(dialog.locator('[data-selection]')).to_contain_text('Selected locally')
        expect(dialog.locator('[data-objects] [data-selected-object]')).to_have_count(1)
        dialog.get_by_title('Audio and display',exact=True).click()
        selector=dialog.get_by_label('Preview skin',exact=True)
        # Classic was merged into Karin's skin (2026-11-22); switch Default -> Karin during playback.
        selector.select_option('default')
        expect(dialog.locator('[data-skin-status]')).to_contain_text('Official osu! legacy')
        at=dialog.locator('[data-seek]').input_value()
        dialog.get_by_role('button',name='75% playback rate').click()
        dialog.get_by_role('button',name='Play',exact=True).click()
        selector.select_option('lazer')
        expect(dialog.locator('[data-skin-status]')).to_contain_text("Karin's Discussion Skin")
        expect(dialog.locator('[data-pause]')).to_be_enabled()
        assert int(dialog.locator('[data-seek]').input_value())>=int(at)
        expect(dialog.get_by_role('button',name='75% playback rate')).to_have_attribute('aria-pressed','true')
        dialog.get_by_role('button',name='Pause',exact=True).click()
        selector.select_option('custom')
        bad={'name':'bad.osk','mimeType':'application/octet-stream','buffer':b'not a zip'}
        dialog.locator('[data-skin-file]').set_input_files(bad)
        expect(dialog.locator('[data-skin-status]')).to_contain_text('readable .osk')
        skin=io.BytesIO()
        with ZipFile(skin,'w',ZIP_DEFLATED) as archive:
            archive.writestr('skin.ini','[General]\nName: Fixture custom\nVersion:2.7\n[Mania]\nKeys:4\nUpsideDown:1\nColumnWidth:45,45,45,45\nNoteImage0:custom\nNoteImage0H:custom\nNoteImage0L:custom\nNoteImage0T:custom\nNoteImage1:custom\nNoteImage1H:custom\nNoteImage1L:body\nNoteImage1T:custom\nNoteBodyStyle:0\nKeyFlipWhenUpsideDown:0\nNoteFlipWhenUpsideDown0H:0\n[Mania]\nKeys:7\nColumnWidth:35,35,35,35,35,35,35')
            img=io.BytesIO();Image.new('RGBA',(96,38),(255,0,187,255)).save(img,format='PNG')
            archive.writestr('custom.png',img.getvalue())
            archive.writestr('body-0.png',img.getvalue())
            alternate=io.BytesIO();Image.new('RGBA',(96,38),(255,188,0,255)).save(alternate,format='PNG')
            archive.writestr('body-1.png',alternate.getvalue())
            archive.writestr('hitcircle@2x.png',img.getvalue())
            archive.writestr('taikohitcircle.png',img.getvalue())
        dialog.locator('[data-skin-file]').set_input_files({'name':'fixture.osk','mimeType':'application/octet-stream','buffer':skin.getvalue()})
        expect(dialog.locator('[data-skin-status]')).to_contain_text('Fixture custom')
        expect(selector).to_have_value('custom')
        # A custom skin remains selected while changing native mode/difficulty.
        dialog.get_by_title('Audio and display',exact=True).click()
        for mod in ('HD','HR','DT','NC'):
            control=dialog.get_by_role('button',name=mod,exact=True)
            if control.get_attribute('aria-pressed')=='true':control.click()
        expect(dialog.locator('[data-play]')).to_be_enabled()
        dialog.get_by_role('button',name='Maximize preview',exact=True).click()
        for mode in range(4):
            page.evaluate("id=>{history.replaceState({},'', '/beatmapsets/100/discussion/'+id+'/timeline');document.dispatchEvent(new Event('turbo:render'));}",mode+10)
            expect(dialog.locator('.kmh-editor-field')).to_have_attribute('data-mode',str(mode))
            cs = dialog.locator('[data-map-cs]')
            if mode in (0, 2):
                expect(cs).to_be_visible()
                expect(cs).to_have_text('4')
            else:
                expect(cs).to_be_hidden()
            expect(dialog.locator('[data-play]')).to_be_enabled()
            expect(selector).to_have_value('custom')
            dialog.get_by_label('Timestamp').fill('00:02:000');dialog.get_by_role('button',name='Show',exact=True).click()
            dialog.locator('[data-playfield]').scroll_into_view_if_needed()
            page.screenshot(path=str(shots / f'fixture-mode-{mode}.png'))
            if mode==3:
                assert dialog.locator('[data-playfield]').evaluate("""node=>{
                    const {data,width,height}=node.getContext('2d').getImageData(0,0,node.width,node.height);
                    let pink=0,top=0,bottom=0;
                    for(let i=0;i<data.length;i+=4){const y=Math.floor(i/4/width),r=data[i],g=data[i+1],b=data[i+2];
                        if(r>220&&g<35&&b>140)pink++;
                        // Light key images mark the receptors; grey stage borders run full height, so don't count them.
                        if(r>190&&g>160&&b>190){if(y<height*.25)top++;if(y>height*.75)bottom++;}}
                    return pink>10&&top>1000&&top>bottom*5;
                }"""), 'Custom mania textures or top receptors (upscroll) were not rendered'
        dialog.get_by_label('Timestamp').fill('00:02:035');dialog.get_by_role('button',name='Show',exact=True).click()
        assert dialog.locator('[data-playfield]').evaluate('''node=>{const d=node.getContext('2d').getImageData(0,0,node.width,node.height).data;let count=0;for(let i=0;i<d.length;i+=4)if(d[i]>220&&d[i+1]>140&&d[i+2]<50)count++;return count>100;}'''),'Animated mania body did not advance'
        seven=chart(3).replace('CircleSize:4','CircleSize:7')
        dialog.locator('[data-file]').set_input_files({'name':'seven.osu','mimeType':'application/octet-stream','buffer':seven.encode()})
        expect(dialog.locator('[data-map-title]')).to_contain_text('7K')
        expect(dialog.locator('[data-key-buttons] [data-mask]')).to_have_count(7)
        expect(selector).to_have_value('custom')
        dialog.get_by_role('button',name='Restore preview size',exact=True).click()
        dialog.get_by_title('Audio and display',exact=True).click()
        dialog.get_by_role('button',name='Remove custom skin',exact=True).click()
        # Removing a custom skin returns to Default (beatmap_player.js remove-skin handler).
        expect(selector).to_have_value('default')
        expect(dialog.locator('[data-skin-import]')).to_be_hidden()
        # The options panel is in flow, and every control stays inside the preview.
        page.set_viewport_size({'width':390,'height':844})
        dialog.get_by_role('button',name='Reset preview position',exact=True).click()
        dialog.locator('[data-skin]').scroll_into_view_if_needed()
        assert dialog.locator('.kmh-player-media').evaluate("node=>{const p=node.closest('.kmh-beatmap-toolkit').getBoundingClientRect(),b=node.getBoundingClientRect();return b.left>=p.left&&b.right<=p.right;}")
        page.screenshot(path=str(shots / 'fixture-options-narrow.png'))
        dialog.locator('[data-volume]').fill('30');dialog.locator('[data-effects]').fill('40')
        field=dialog.locator('.kmh-editor-field')
        field.dispatch_event('wheel',{'deltaY':-120,'altKey':True,'cancelable':True})
        expect(dialog.locator('[data-volume]')).to_have_value('35')
        page.wait_for_timeout(60)
        field.dispatch_event('wheel',{'deltaY':-120,'altKey':True,'shiftKey':True,'cancelable':True})
        expect(dialog.locator('[data-effects]')).to_have_value('45')
        dialog.get_by_title('Audio and display',exact=True).click()
        dialog.get_by_label('Timestamp').fill('00:02:000');dialog.get_by_role('button',name='Show',exact=True).click()
        dialog.get_by_role('button',name='Play',exact=True).click()
        field.dispatch_event('wheel',{'deltaY':120,'cancelable':True})
        expect(dialog.locator('[data-pause]')).to_be_enabled()
        dialog.get_by_role('button',name='Pause',exact=True).click()
        page.wait_for_timeout(250)
        worker=context.service_workers[0]
        levels=worker.evaluate("chrome.storage.local.get(['previewMusicVolume','previewEffectsVolume'])")
        assert levels=={'previewMusicVolume':35,'previewEffectsVolume':45},levels
        dialog.get_by_role('button',name='Close beatmap preview',exact=True).click()
        page.get_by_role('button',name='Open extension settings',exact=True).click()
        page.locator('#mod-helper-settings-modal [data-settings-tab=viewer]').click()
        expect(page.get_by_role('slider',name='Preview music volume',exact=True)).to_have_value('35')
        expect(page.get_by_role('slider',name='Preview effects volume',exact=True)).to_have_value('45')
        worker.evaluate("chrome.storage.local.set({previewMusicVolume:65})")
        page.get_by_role('slider',name='Preview effects volume',exact=True).fill('50')
        page.get_by_role('button',name='Save changes',exact=True).click()
        expect(page.locator('#mod-helper-settings-modal')).to_have_count(0)
        launch.click()
        expect(dialog.locator('[data-effects]')).to_have_value('50')
        expect(dialog.locator('[data-volume]')).to_have_value('65')
        second=context.new_page()
        second.route(origin+'/beatmapsets/100/discussion/**',lambda route:route.fulfill(body=html,content_type='text/html'))
        second.route(origin+'/osu/*',lambda route:route.fulfill(body=chart(3),content_type='text/plain'))
        for address in ('https://osu.direct/api/d/100','https://mirror.hinamizawa.ai/api/v1/hinai/d/100'):
            second.route(address,lambda route:route.fulfill(status=404,headers=cors))
        second.goto(origin+'/beatmapsets/100/discussion/13/timeline')
        other=second.locator('.kmh-beatmap-toolkit')
        expect(other.locator('[data-volume]')).to_have_value('65')
        expect(other.locator('[data-effects]')).to_have_value('50')
        second.locator('.kmh-toolkit-launch').click()
        expect(other.locator('[data-play]')).to_be_enabled()
        other.locator('.kmh-editor-options > summary').click()
        dialog.locator('[data-volume]').evaluate("el=>{el.value='20';el.dispatchEvent(new Event('input',{bubbles:true}));}")
        other.locator('[data-effects]').fill('80')
        expect(other.locator('[data-volume]')).to_have_value('20')
        expect(dialog.locator('[data-effects]')).to_have_value('80')
        second.close()
        page.bring_to_front()

        dialog.get_by_role('button',name='Close beatmap preview',exact=True).click()
        hidden_geometry=dialog.evaluate('node=>({left:node.style.left,top:node.style.top,width:node.style.width,height:node.style.height})')
        page.evaluate("document.dispatchEvent(new Event('turbo:before-cache'))")
        page.set_viewport_size({'width':800,'height':600})
        page.set_viewport_size({'width':390,'height':844})
        page.evaluate("document.dispatchEvent(new Event('turbo:render'))")
        expect(dialog).to_have_count(1)
        assert dialog.evaluate('node=>({left:node.style.left,top:node.style.top,width:node.style.width,height:node.style.height})')==hidden_geometry,'Hidden resize changed restore geometry'
        launch.click()
        page.set_viewport_size({'width':1280,'height':960})
        dialog.get_by_role('button',name='Close beatmap preview',exact=True).click()
        page.route('https://osu.ppy.sh/wiki/**',lambda route:route.fulfill(body='Fixture wiki page'))
        page.evaluate("()=>{const bar=document.createElement('div');bar.className='beatmap-discussion-new__toolbar';document.querySelector('.beatmap-discussion-new__message').append(bar)}")
        expect(page.get_by_role('dialog',name='Modding and mapping tools tour',exact=True)).to_be_visible()
        page.keyboard.press('Escape')
        expect(page.locator('.kmh-tour-shade')).to_have_count(0)
        page.get_by_role('button',name='Ranking Criteria',exact=True).first.click()
        guide=page.locator('#custom-rc-panel')
        expect(guide).to_be_visible()
        expect(guide).to_have_css('animation-name','kmh-guide-in')
        page.emulate_media(reduced_motion='reduce')
        expect(guide).to_have_css('animation-name','none')
        page.get_by_role('button',name='Close Ranking Criteria panel',exact=True).click()
        expect(guide).to_be_hidden()
        page.emulate_media(reduced_motion='no-preference')
        page.get_by_role('button',name='Ranking Criteria',exact=True).first.click()
        expect(guide).to_be_visible()
        page.get_by_role('button',name='Close Ranking Criteria panel',exact=True).click()
        launch.click()
        page.evaluate("""()=>{
            history.pushState({},'', '/beatmapsets/100#fruits/12');
            const picker=document.createElement('div');picker.className='beatmapset-beatmap-picker';picker.style.marginLeft='750px';
            const modeTabs=document.createElement('nav');modeTabs.style.marginLeft='750px';
            modeTabs.innerHTML='<a class="game-mode-link" href="#osu" data-mode="osu">Info standard</a> <a class="game-mode-link" href="#mania" data-mode="mania">Info mania</a>';
            const charts={osu:[[10,'Info standard lower'],[15,'Info standard higher']],fruits:[[12,'Info catch']],mania:[[13,'Info mania difficulty']]};
            function render(mode){
                picker.replaceChildren(...charts[mode].map(([id,name],index)=>{
                    const link=document.createElement('a');
                    link.className='beatmapset-beatmap-picker__beatmap'+(index===0?' beatmapset-beatmap-picker__beatmap--active':'');
                    link.href='#'+mode+'/'+id;link.textContent=name;return link;
                }));
                history.replaceState({},'',picker.firstElementChild.href);
            }
            modeTabs.addEventListener('click',e=>{
                e.preventDefault();
                setTimeout(()=>render(e.target.dataset.mode),120);
            });
            picker.addEventListener('click',e=>{
                if(!e.target.matches('a'))return;
                e.preventDefault();
                picker.querySelectorAll('a').forEach(a=>a.classList.toggle('beatmapset-beatmap-picker__beatmap--active',a===e.target));
                history.replaceState({},'',e.target.href);
            });
            render('fruits');
            const info=document.createElement('div');info.className='beatmapset-info';info.textContent='Native info content';
            document.querySelector('.osu-page--small').append(modeTabs,picker,info);
            document.dispatchEvent(new Event('turbo:render'));
        }""")
        expect(launch).to_have_count(1)
        page.wait_for_function("document.querySelector('.kmh-toolkit-launch')?.nextElementSibling?.matches('.beatmapset-info')")
        expect(dialog.locator('.kmh-editor-field')).to_have_attribute('data-mode','2')
        page.get_by_role('link',name='Info mania',exact=True).click()
        expect(dialog.locator('.kmh-editor-field')).to_have_attribute('data-mode','3')
        active_info=page.locator('.beatmapset-beatmap-picker__beatmap--active')
        dialog.locator('[data-mode-filter="osu"]').click()
        expect(active_info).to_have_attribute('href','#mania/13')
        difficulty(15).click()
        expect(active_info).to_have_attribute('href','#osu/15')
        expect(difficulty(15)).to_have_attribute('aria-pressed','true')
        expect(dialog.locator('.kmh-editor-field')).to_have_attribute('data-mode','0')
        difficulty(10).click()
        expect(active_info).to_have_attribute('href','#osu/10')
        page.get_by_role('link',name='Info standard higher',exact=True).click()
        expect(difficulty(15)).to_have_attribute('aria-pressed','true')
        expect(dialog).to_have_attribute('data-open','')
        expect(dialog.locator('.kmh-toolkit-timestamp')).to_have_count(0)
        page.evaluate("history.pushState({},'', '/beatmapsets/100/discussion/13/timeline');document.dispatchEvent(new Event('turbo:render'))")
        expect(dialog).to_have_count(1)
        expect(dialog).to_have_attribute('data-open','')
        intro = chart(0).split('[HitObjects]')[0] + '[HitObjects]\n64,64,15000,1,0\n128,128,16000,1,0'
        dialog.locator('[data-file]').set_input_files({'name':'long-intro.osu','mimeType':'application/octet-stream','buffer':intro.encode()})
        expect(dialog.locator('[data-player-status]')).to_contain_text('Silent preview')
        expect(dialog.locator('[data-skip-intro]')).to_be_visible()
        dialog.locator('[data-skip-intro]').click()
        assert 10000 < int(dialog.locator('[data-seek]').input_value()) < 15000
        expect(dialog.locator('[data-play]')).to_be_enabled()
        assert not errors, errors
        print('Chromium revised toolkit: four modes, drawer layout, draft timestamp selection and note outlines, preserved draft/caret, preload, audio retry, and cleanup passed.')
    except Exception:
        page.screenshot(path=str(shots / 'fixture-failure.png'))
        print('Fullscreen diagnostics:',page.evaluate("({events:window.fullEvents,allowed:document.fullscreenEnabled,status:document.querySelector('[data-player-status]')?.textContent})"),flush=True)
        print('Browser page errors:', errors, flush=True)
        print('Failed preview:', dialog.locator('[data-map-title]').inner_text(), dialog.locator('[data-selection]').inner_text(), flush=True)
        raise
    finally:
        context.close()
