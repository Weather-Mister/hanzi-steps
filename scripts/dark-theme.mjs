// Builds the dark theme from the finished light CSS.
//
// Every rule that sets a colour gets a twin, placed right after it in the same
// layer and media block, scoped to html[data-theme="dark"]. Colours are moved in
// OKLCH so hues stay the same: light surfaces become dark, dark text becomes
// light, and mid-tone accents (buttons, unit colours) stay as they are.
// Because it runs on the built CSS, new styles get a dark version automatically.
import postcss from 'postcss';

const DARK='html[data-theme="dark"]';

// ---- colour maths (sRGB <-> OKLab) -----------------------------------------
const toLinear=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
const fromLinear=c=>c<=.0031308?c*12.92:1.055*c**(1/2.4)-.055;
function rgbToOklch([r,g,b]){
 const [lr,lg,lb]=[r,g,b].map(toLinear);
 const l=Math.cbrt(.4122214708*lr+.5363325363*lg+.0514459929*lb);
 const m=Math.cbrt(.2119034982*lr+.6806995451*lg+.1073969566*lb);
 const s=Math.cbrt(.0883024619*lr+.2817188376*lg+.6299787005*lb);
 const L=.2104542553*l+.793617785*m-.0040720468*s;
 const A=1.9779984951*l-2.428592205*m+.4505937099*s;
 const B=.0259040371*l+.7827717662*m-.808675766*s;
 return [L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360];
}
function oklchToRgb([L,C,H]){
 const a=C*Math.cos(H*Math.PI/180),b=C*Math.sin(H*Math.PI/180);
 const l=(L+.3963377774*a+.2158037573*b)**3;
 const m=(L-.1055613458*a-.0638541728*b)**3;
 const s=(L-.0894841775*a-1.291485548*b)**3;
 const rgb=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
 return rgb.map(v=>Math.min(1,Math.max(0,fromLinear(v))));
}
const hex2=v=>Math.round(v*255).toString(16).padStart(2,'0');

// ---- how each kind of property moves -----------------------------------------
const lerp=(a,b,t)=>a+(b-a)*t;
// Neutral greys get a hint of navy, so dark surfaces feel like the light theme's cool white.
const cool=([L,C,H])=>C<.006?[L,.014,262]:[L,C,H];
const maps={
 // Page and card surfaces: light becomes dark; accents stay; near-black lifts a little.
 // Saturated light colours (orange flames, gold bars) are accents, so they stay.
 bg:([L,C,H])=>L>=.75&&C<.1?cool([.2+(1-L)*1.2,C*.8,H]):L<.3?[.3,C,H]:[L,C,H],
 // Text: dark becomes light; white stays white; pale grey (used for "not yet") dims.
 fg:([L,C,H])=>{
  if(L<.35)return [.95-L*.2,Math.min(C,.03),H];
  if(L<.72)return [lerp(.86,.72,(L-.35)/.37),C,H];
  if(L<.97&&C<.04)return [Math.max(.42,.72-(L-.72)*1.1),C,H];
  return [L,C,H];
 },
 border:([L,C,H])=>L>=.7?cool([.3+(1-L)*.45,C*.7,H]):[L,C,H],
 shadow:([L,C,H])=>L>=.6?[.12+(1-L)*.3,C*.6,H]:[L,C,H],
 // SVG paint: light fills act as surfaces, dark fills as ink.
 paint:([L,C,H])=>L>=.75&&C<.1?maps.bg([L,C,H]):L<=.4?maps.fg([L,C,H]):[L,C,H],
 // Unknown custom properties: judged by how light they are.
 auto:([L,C,H])=>L>=.8&&C<.1?maps.bg([L,C,H]):L<=.4?maps.fg([L,C,H]):[L,C,H],
};

function kindOf(prop){
 const p=prop.toLowerCase();
 if(p.startsWith('--')){
  // Tailwind's palette (--color-white, --color-black, …) means literal colours: bg-black/50 overlays, text-white on red.
  if(p.startsWith('--color-'))return null;
  if(/on-accent|on-primary|primary-foreground|destructive-foreground/.test(p))return null;
  // Status colours used only for text, like the green "well done" lines.
  if(/^--(green|orange|red)$/.test(p))return 'fg';
  if(/foreground|text|ink|fg|focus|muted-ink/.test(p))return 'fg';
  if(/shadow/.test(p))return 'shadow';
  if(/border|line|input|edge|rule|divider/.test(p))return 'border';
  if(/background|bg|surface|tint|card|popover|muted|secondary|paper|soft|wash|panel|fill|sidebar|cream/.test(p))return 'bg';
  if(/accent|primary|hover|depth|ring|chart|green|red|blue|gold|orange/.test(p))return null;
  return 'auto';
 }
 if(p==='color'||p==='caret-color'||p==='text-decoration-color'||p==='-webkit-text-fill-color'||p==='column-rule-color'||p==='accent-color')return 'fg';
 if(p.startsWith('background'))return 'bg';
 if(p.startsWith('border')||p.startsWith('outline'))return 'border';
 if(p==='box-shadow'||p==='text-shadow'||p==='filter'||p==='-webkit-box-shadow')return 'shadow';
 if(p==='fill'||p==='stroke'||p==='stop-color'||p==='flood-color'||p==='lighting-color')return 'paint';
 return undefined;
}

// ---- colour tokens inside a value ---------------------------------------------
const COLOR=/(?<![\w-])#[0-9a-fA-F]{3,8}\b|rgba?\(\s*[\d.]+%?[\s,]+[\d.]+%?[\s,]+[\d.]+%?(?:\s*[,/]\s*[\d.]+%?)?\s*\)|oklch\(\s*[\d.]+%?\s+[\d.]+\s+[\d.]+(?:\s*\/\s*[\d.]+%?)?\s*\)|(?<![\w-])(?:white|black)(?![\w-])/g;
function parseColor(token){
 const t=token.toLowerCase();
 if(t==='white')return {rgb:[1,1,1],a:1,format:'hex'};
 if(t==='black')return {rgb:[0,0,0],a:1,format:'hex'};
 if(t.startsWith('#')){
  let h=t.slice(1);
  if(h.length===3||h.length===4)h=[...h].map(c=>c+c).join('');
  if(h.length!==6&&h.length!==8)return null;
  const n=[0,2,4,6].map(i=>parseInt(h.slice(i,i+2)||'ff',16)/255);
  return {rgb:n.slice(0,3),a:h.length===8?n[3]:1,format:'hex'};
 }
 if(t.startsWith('rgb')){
  const parts=t.match(/[\d.]+%?/g).map(v=>v.endsWith('%')?parseFloat(v)/100*(255):parseFloat(v));
  const a=t.match(/[,/]\s*([\d.]+%?)\s*\)$/)?.[1];
  return {rgb:parts.slice(0,3).map(v=>v/255),a:a?(a.endsWith('%')?parseFloat(a)/100:parseFloat(a)):1,format:'rgb'};
 }
 if(t.startsWith('oklch')){
  const [L,C,H,A]=t.slice(6,-1).replace('/',' ').trim().split(/\s+/);
  const l=L.endsWith('%')?parseFloat(L)/100:parseFloat(L);
  return {lch:[l,parseFloat(C),parseFloat(H)],a:A?(A.endsWith('%')?parseFloat(A)/100:parseFloat(A)):1,format:'oklch'};
 }
 return null;
}
function formatColor({lch,a,format}){
 if(format==='oklch')return `oklch(${(lch[0]*100).toFixed(2)}% ${lch[1].toFixed(4)} ${lch[2].toFixed(2)}${a<1?` / ${+a.toFixed(3)}`:''})`;
 const rgb=oklchToRgb(lch);
 if(a<1)return `rgba(${rgb.map(v=>Math.round(v*255)).join(',')},${+a.toFixed(3)})`;
 return '#'+rgb.map(hex2).join('');
}
export function mapColorToken(token,kind){
 const parsed=parseColor(token);
 if(!parsed)return token;
 const lch=parsed.lch??rgbToOklch(parsed.rgb);
 const next=maps[kind](lch);
 if(Math.abs(next[0]-lch[0])<.004&&Math.abs(next[1]-lch[1])<.004)return token;
 return formatColor({lch:next,a:parsed.a,format:parsed.format});
}
export function mapValue(value,kind){
 if(/oklch\(from /.test(value))return value;
 return value.replace(COLOR,token=>mapColorToken(token,kind));
}

// ---- selectors ----------------------------------------------------------------
function darkSelector(selector){
 return selector.split(/,(?![^(]*\))/).map(raw=>{
  const s=raw.trim();
  if(!s)return s;
  if(s===':root'||s==='html')return DARK;
  if(/^:root\b/.test(s))return DARK+s.slice(5);
  if(/^html\b/.test(s))return DARK+s.slice(4);
  if(/^body\b/.test(s))return `${DARK} ${s}`;
  if(/^::/.test(s))return `${DARK} ${s}, ${DARK}${s}`;
  // Attribute and class selectors may sit on <html> itself, so match both ways.
  if(/^[.[:#*]/.test(s))return `${DARK} ${s}, ${DARK}${s.startsWith('*')?'':s}`;
  return `${DARK} ${s}`;
 }).join(', ');
}

const insideKeyframes=node=>{for(let p=node.parent;p;p=p.parent)if(p.type==='atrule'&&/keyframes$/i.test(p.name))return true;return false};

export function addDarkTheme(css){
 const root=postcss.parse(css);
 applyDarkTheme(root);
 return root.toString();
}

export function applyDarkTheme(root){
 if(root.toString().includes(DARK+'{color-scheme:dark}'))return;
 const rules=[];
 // Hand-written Apple-style rules (marked :not(#apple)) define their own dark values.
 root.walkRules(rule=>{if(!insideKeyframes(rule)&&!rule.selector.includes(DARK)&&!rule.selector.includes(':not(#apple)'))rules.push(rule)});
 for(const rule of rules){
  const decls=[];
  rule.each(node=>{
   if(node.type!=='decl')return;
   const kind=kindOf(node.prop);
   if(kind===undefined)return;
   // Twin every colour-related declaration (changed or not), so the bumped
   // specificity never reorders which light rule wins.
   if(kind===null){if(node.prop.startsWith('--'))return;decls.push(node.clone());return}
   decls.push(node.clone({value:mapValue(node.value,kind)}));
  });
  if(!decls.length)continue;
  const twin=postcss.rule({selector:darkSelector(rule.selector)});
  for(const d of decls)twin.append(d);
  rule.after(twin);
 }
 root.append(postcss.parse(`${DARK}{color-scheme:dark}`));
}

// PostCSS plugin: runs after Tailwind on every stylesheet.
export default function darkThemePlugin(){
 return {postcssPlugin:'hanzi-dark-theme',OnceExit(root){applyDarkTheme(root)}};
}
darkThemePlugin.postcss=true;
