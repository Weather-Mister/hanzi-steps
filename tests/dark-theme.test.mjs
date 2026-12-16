import {test} from 'node:test';
import assert from 'node:assert/strict';
import {addDarkTheme,mapColorToken} from '../scripts/dark-theme.mjs';

test('dark theme turns light surfaces dark, dark text light, and keeps accents',()=>{
 const lum=hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 const page=mapColorToken('#fff','bg'),ink=mapColorToken('#172642','fg');
 assert.ok(lum(page)<.03,'page is dark');
 assert.ok(contrast(page,ink)>=10,'body text stays very readable');
 assert.equal(mapColorToken('#456f9f','bg'),'#456f9f','accent buttons keep their colour');
 assert.equal(mapColorToken('#ffffff','fg'),'#ffffff','text on accents stays white');
});

test('dark rules sit right after the light rule, scoped to the dark theme, and leave names alone',()=>{
 const css=addDarkTheme('.a{background:#fff;color:#172642;padding:4px}.b{background-color:var(--color-white)}:root,[data-x="1"]{--surface:#f7f9fc;--unit-accent:#456f9f}');
 assert.match(css,/\.a\{background:#fff;color:#172642;padding:4px\}\s*html\[data-theme="dark"\] \.a, html\[data-theme="dark"\]\.a\s*\{\s*background:#13161d;\s*color:#[0-9a-f]{6}\s*\}/);
 assert.ok(css.includes('var(--color-white)')&&!css.includes('--color-#'),'colour words inside names are untouched');
 assert.ok(!/padding:4px[^}]*\}[^.]*html\[data-theme="dark"\] \.a[^}]*padding/.test(css),'only colour properties are copied');
 assert.ok(css.includes('html[data-theme="dark"], html[data-theme="dark"] [data-x="1"]'),'root variables move with the theme');
 assert.ok(!/dark[^}]*--unit-accent/.test(css),'accent variables are not overridden');
});

test('dark theme keeps literal palette colours and bright accents, and lifts status text',()=>{
 const css=addDarkTheme(':root{--color-black:#000;--color-white:#fff;--green:#197342}.flame{fill:#ffad32;background:#fff3e4}');
 assert.ok(!/data-theme="dark"[^{]*\{[^}]*--color-(black|white)/.test(css),'bg-black/50 overlays stay black');
 assert.match(css,/html\[data-theme="dark"\][^{]*\.flame[^{]*\{\s*fill:#ffad32;\s*background:#[0-9a-f]{6}/,'saturated flame orange stays');
 assert.ok(!css.includes('background:#fff3e4;\n')&&/--green:#[0-9a-f]{6}/.test(css.split('data-theme')[1]||''),'green text gets a light twin');
});
