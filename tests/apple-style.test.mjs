import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {addAppleStyle,mapColor,mapShadow,mapRadius,mapSpace,mapWeight} from '../scripts/apple-style.mjs';
import {addDarkTheme} from '../scripts/dark-theme.mjs';

test('Apple twins sit right after the classic rule and use the design tokens',()=>{
 const css=addAppleStyle('.a{background:#fff;color:#78869c;box-shadow:0 4px 0 #dce3ec;border-radius:25px;padding:23px 13px;font-weight:800;font-family:Arial,Helvetica,sans-serif}');
 assert.match(css,/^\.a\{[^}]*\}\s*html\[data-style="apple"\] \.a, html\[data-style="apple"\]\.a\{/);
 assert.ok(css.includes('background:var(--a-surface)'),'white surfaces become grouped cells');
 assert.ok(css.includes('color:var(--a-label-2)'),'muted grey text becomes the secondary label');
 assert.ok(css.includes('box-shadow:none'),'the pressed-key depth shadow is dropped');
 assert.ok(css.includes('border-radius:20px'),'corners snap to the radius scale');
 assert.ok(css.includes('padding:24px 12px'),'spacing snaps to the 4-pt grid');
 assert.ok(css.includes('font-weight:700'),'heavy weights become Bold');
 assert.ok(css.includes('font-family:var(--a-font)'),'Arial becomes the system font');
});

test('hues map to iOS system colours and white lettering on colour stays white',()=>{
 assert.equal(mapColor('#197342','fg'),'var(--a-green-text)');
 assert.equal(mapColor('#bb3b49','fg'),'var(--a-red-text)');
 assert.equal(mapColor('#b56414','fg'),'var(--a-orange-text)');
 assert.equal(mapColor('#ffffff','fg'),'#ffffff');
 assert.equal(mapColor('#ffffff26','bg'),'#ffffff26','translucent white highlights stay');
 assert.match(mapColor('#ecf8f1','bg'),/var\(--a-green\) \d+%, var\(--a-surface\)/,'pale tints keep their hue');
 assert.equal(mapColor('#172642','fg'),'var(--a-label)','navy ink becomes the label colour');
});

test('shadows, corners, spacing and weights',()=>{
 assert.match(mapShadow('0 6px 0 #36567b,0 0 0 8px #e6edf4'),/^0 0 0 8px color-mix\(in srgb, var\(--a-blue\) \d+%, var\(--a-surface\)\)$/);
 assert.equal(mapShadow('0 1px 3px rgba(23,38,66,.15)'),'0 1px 3px rgba(23,38,66,.15)','soft shadows stay');
 assert.equal(mapRadius('999px'),'999px');
 assert.equal(mapRadius('50%'),'50%');
 assert.equal(mapRadius('.9rem'),'0.875rem');
 assert.equal(mapSpace('3px 9px'),'3px 8px','hairline offsets under 6px are kept');
 assert.equal(mapSpace('calc(100% - 13px)'),'calc(100% - 13px)');
 assert.equal(mapWeight('750'),'600');
});

test('layered, keyframe and hand-written rules are not copied; dark gets a twin of each Apple rule',()=>{
 const css=addAppleStyle('@layer utilities{.u{color:#78869c}}@keyframes k{from{color:#78869c}}html[data-style="apple"]:not(#apple) .h{color:#000}.c{color:#78869c}');
 assert.ok(!/data-style="apple"\] \.u/.test(css));
 assert.ok(!/data-style="apple"\][^{]*from/.test(css));
 assert.ok(!/data-style="apple"\] html/.test(css));
 const dark=addDarkTheme(css);
 assert.ok(dark.includes('html[data-theme="dark"][data-style="apple"] .c'),'Apple twins get dark twins');
 assert.ok(!dark.includes('html[data-theme="dark"][data-style="apple"]:not(#apple) .h'),'hand-written rules keep their own dark values');
});

test('the Apple stylesheet defines every token the generator emits, in light and dark',()=>{
 const sheet=fs.readFileSync(new URL('../app/style-apple.css',import.meta.url),'utf8');
 for(const family of ['red','orange','yellow','green','teal','blue','purple','pink'])for(const t of [`--a-${family}:`,`--a-${family}-text:`])assert.ok(sheet.includes(t),t);
 for(const t of ['--a-surface:','--a-fill:','--a-fill-2:','--a-hairline:','--a-label:','--a-label-2:','--a-label-3:','--a-font:'])assert.ok(sheet.includes(t),t);
 const dark=sheet.split('html[data-style="apple"][data-theme="dark"]:not(#apple) {')[1]||'';
 for(const t of ['--a-bg:','--a-surface:','--a-label:','--a-label-2:','--a-blue-text:'])assert.ok(dark.includes(t),'dark '+t);
});

test('style choice is applied before first paint and never touches progress keys',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.ok(html.includes("localStorage.getItem('hanziSteps.style')==='apple'"));
 const appearance=fs.readFileSync(new URL('../components/appearance.tsx',import.meta.url),'utf8');
 assert.ok(appearance.includes("'hanziSteps.style'"));
 assert.ok(!/progress|checkpoint|streak/i.test(appearance.replace(/Your progress stays the same|progress is not touched/g,'')));
});
