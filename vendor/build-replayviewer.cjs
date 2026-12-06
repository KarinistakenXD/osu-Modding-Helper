// Check out the revision below in a scratch clone and apply replayviewer-preview.patch there.
// Pass that checkout and node_modules with esbuild 0.28.2, fflate 0.8.3 and @soundtouchjs/core 2.1.0.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const revision = '13f14ae065a505634cf0176db8d75ea2d4a235fd';
if (process.argv.length !== 4) throw Error('Usage: node build-replayviewer.cjs <patched checkout> <node_modules>');
const upstream = path.resolve(process.argv[2]);
const modules = path.resolve(process.argv[3]);
if (execFileSync('git', ['rev-parse', 'HEAD'], { cwd: upstream, encoding: 'utf8' }).trim() !== revision) {
    throw Error('Use the pinned replayviewer-js revision.');
}
const esbuild = require(path.join(modules, 'esbuild'));
const read = name => fs.readFileSync(name, 'utf8').trim();
const notice = [
    'replayviewer-js (MIT), https://github.com/daladal/replayviewer-js at ' + revision,
    'The editor adapter uses Auto playback, full timelines, optional static background and size-bounded archive extraction. Bundled without the replay decoder, skin assets or default asset requests.',
    read(path.join(upstream, 'LICENSE')),
    'fflate v0.8.3',
    read(path.join(modules, 'fflate', 'LICENSE')),
    'SoundTouchJS core and interpolation-strategy-lanczos v2.1.0 (MPL-2.0). Source: https://github.com/cutterbl/SoundTouchJS ; releases: https://registry.npmjs.org/@soundtouchjs/core/-/core-2.1.0.tgz and https://registry.npmjs.org/@soundtouchjs/interpolation-strategy-lanczos/-/interpolation-strategy-lanczos-2.1.0.tgz',
    read(path.join(modules, '@soundtouchjs', 'core', 'LICENSE')),
].join('\n\n');

esbuild.buildSync({
    entryPoints: [path.join(upstream, 'src', 'modding-preview.ts')],
    nodePaths: [modules],
    outfile: path.join(__dirname, 'replayviewer.js'),
    bundle: true,
    format: 'iife',
    target: 'es2022',
    minifySyntax: true,
    globalName: 'KmhPreviewEngine',
    banner: { js: '/*\n' + notice + '\n*/' },
    footer: { js: 'window.KmhPreviewEngine = KmhPreviewEngine;' },
});
