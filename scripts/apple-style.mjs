// Builds the optional "Apple" style from the finished classic CSS.
//
// Every unlayered rule that sets a colour, shadow, corner, font, weight or
// spacing gets a twin, placed right after it in the same media block and
// scoped to html[data-style="apple"]. The twin moves values onto the Apple
// design tokens defined in app/style-apple.css (see docs/APPLE_STYLE.md):
//  - neutral greys become label / fill / separator tokens,
//  - tinted colours become the nearest iOS system colour,
//  - the chunky "0 4px 0" depth shadows are dropped,
//  - corners snap to the 6 / 10 / 14 / 20 radius scale,
//  - padding, margin and gap snap to the 4 px spacing grid,
//  - Arial becomes the system font (SF Pro on Apple devices),
//  - 800–900 weights become Bold, 650–799 become Semibold.
// Every touched declaration is copied (changed or not), so the uniform
// specificity bump never reorders which classic rule wins. It runs before the
// dark-theme plugin, which then gives every twin its own dark twin.
import postcss from 'postcss';

export const APPLE='html[data-style="apple"]';
// Hand-written Apple rules carry this marker; neither plugin copies them.
export const HAND=':not(#apple)';

// ---- colour maths (same OKLab helpers as the dark theme) --------------------
const toLinear=c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4;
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
const COLOR=/(?<![\w-])#[0-9a-fA-F]{3,8}\b|rgba?\(\s*[\d.]+%?[\s,]+[\d.]+%?[\s,]+[\d.]+%?(?:\s*[,/]\s*[\d.]+%?)?\s*\)|(?<![\w-])(?:white|black)(?![\w-])/g;
function parse(token){
 const t=token.toLowerCase();
 if(t==='white')return {rgb:[1,1,1],a:1};
 if(t==='black')return {rgb:[0,0,0],a:1};
 if(t.startsWith('#')){
  let h=t.slice(1);
  if(h.length===3||h.length===4)h=[...h].map(c=>c+c).join('');
  if(h.length!==6&&h.length!==8)return null;
  const n=[0,2,4,6].map(i=>parseInt(h.slice(i,i+2)||'ff',16)/255);
  return {rgb:n.slice(0,3),a:h.length===8?n[3]:1};
 }
 const parts=t.match(/[\d.]+%?/g).map(v=>v.endsWith('%')?parseFloat(v)/100*255:parseFloat(v));
 const a=t.match(/[,/]\s*([\d.]+%?)\s*\)$/)?.[1];
 return {rgb:parts.slice(0,3).map(v=>v/255),a:a?(a.endsWith('%')?parseFloat(a)/100:parseFloat(a)):1};
}

// Hue (OKLCH degrees) → iOS system colour family.
export function hueFamily(H){
 if(H<38||H>=350)return 'red';
 if(H<72)return 'orange';
 if(H<108)return 'yellow';
 if(H<170)return 'green';
 if(H<215)return 'teal';
 if(H<275)return 'blue';
 if(H<318)return 'purple';
 return 'pink';
}
const withAlpha=(value,a)=>a>=.999?value:`color-mix(in srgb, ${value} ${Math.round(a*100)}%, transparent)`;
const tint=(family,pct)=>`color-mix(in srgb, var(--a-${family}) ${pct}%, var(--a-surface))`;

export function mapColor(token,kind){
 const c=parse(token);
 if(!c)return token;
 if(c.a===0)return token;
 const [L,C,H]=rgbToOklch(c.rgb);
 // Translucent white is a highlight laid over colour (hero cards, badges): keep it.
 if(c.a<1&&L>.9&&C<.02)return token;
 // Pale tints carry little chroma, so the neutral cut-off shrinks as colours lighten.
 // The classic greys lean navy (up to ~.075 chroma), so text gets a wider cut-off.
 const neutral=kind==='fg'?C<(L<.35?.08:.075):C<(L>=.9?.012:.05);
 const fam=hueFamily(H);
 let out;
 if(kind==='fg'){
  if(L>.97&&neutral)return token; // white lettering on colour stays white
  if(neutral)out=L<.45?'var(--a-label)':L<.84?'var(--a-label-2)':'var(--a-label-3)';
  else out=`var(--a-${fam}-text)`;
 }else if(kind==='bg'){
  if(neutral){
   if(L>=.955)out='var(--a-surface)';
   else if(L>=.9)out='var(--a-fill)';
   else if(L>=.6)out='var(--a-fill-2)';
   else return token;
  }else if(L>=.86)out=tint(fam,L>=.95?10:16);
  else out=`var(--a-${fam})`;
 }else if(kind==='border'){
  if(neutral)out=L>=.6?'var(--a-hairline)':'var(--a-label-3)';
  else if(L>=.8)out=tint(fam,38);
  else out=`var(--a-${fam})`;
 }else if(kind==='ring'){
  // Coloured halos (0 0 0 8px tint) stay soft.
  out=neutral?'var(--a-fill)':tint(fam,L>=.86?18:30);
 }else return token;
 return withAlpha(out,c.a);
}
const mapColors=(value,kind)=>value.replace(COLOR,t=>mapColor(t,kind));

// ---- shadows ----------------------------------------------------------------
// Split on commas that are not inside brackets.
const splitTop=value=>{const out=[];let depth=0,cur='';for(const ch of value){if(ch==='(')depth++;if(ch===')')depth--;if(ch===','&&!depth){out.push(cur);cur='';}else cur+=ch;}out.push(cur);return out.map(s=>s.trim()).filter(Boolean)};
const lengths=part=>part.replace(COLOR,'').replace(/var\([^)]*\)|color-mix\([^)]*\)/g,'').replace('inset','').trim().split(/\s+/).filter(Boolean);
export function mapShadow(value){
 if(/^(none|inherit|initial|unset)$/i.test(value.trim()))return value;
 const kept=[];
 for(const part of splitTop(value.replace(/\s*!important\s*$/,''))){
  const n=lengths(part).map(v=>parseFloat(v));
  if(n.some(Number.isNaN)||n.length<2){kept.push(part);continue}
  const [x,y,blur=0,spread=0]=n;
  const inset=/\binset\b/.test(part);
  // The classic "pressed key" depth: a hard, unblurred offset straight down.
  if(!inset&&x===0&&y>0&&blur===0&&spread===0)continue;
  const ring=x===0&&y===0&&blur===0&&spread!==0;
  kept.push(ring?mapColors(part,'ring'):part);
 }
 return kept.length?kept.join(', '):'none';
}

// ---- corners, spacing, type --------------------------------------------------
const snapRadius=px=>px<=1?px:px<=7?6:px<=12?10:px<=19?14:px<=30?20:px;
const toPx=(n,unit)=>unit==='rem'||unit==='em'?n*16:n;
const fromPx=(px,unit)=>unit==='rem'?`${+(px/16).toFixed(4)}rem`:`${px}px`;
export function mapRadius(value){
 if(/var\(|calc\(|%/.test(value))return value;
 return value.replace(/(\d*\.?\d+)(px|rem)\b/g,(m,n,u)=>fromPx(snapRadius(toPx(parseFloat(n),u)),u));
}
export function mapSpace(value){
 if(/var\(|calc\(|min\(|max\(|clamp\(|%|auto/.test(value))return value;
 return value.replace(/(-?)(\d*\.?\d+)(px|rem)\b/g,(m,sign,n,u)=>{
  const px=toPx(parseFloat(n),u);
  if(px<6)return m;
  return sign+fromPx(Math.round(px/4)*4,u);
 });
}
export function mapWeight(value){
 const n=parseInt(value,10);
 if(Number.isNaN(n))return value;
 const imp=/!important/.test(value)?' !important':'';
 return (n>=800?'700':n>=650?'600':String(n))+imp;
}
const SYSTEM_FONT='var(--a-font)';
export function mapFamily(value){
 return /\b(Arial|Helvetica)\b/i.test(value)&&!/PingFang|Noto Sans TC|JhengHei/i.test(value)?SYSTEM_FONT:value;
}

// Component colour variables (--bonus-tint, --challenge-accent, …). The shared
// theme variables (--unit-*, shadcn, Tailwind) are set by hand in style-apple.css.
const SHARED_VARS=/^--(unit-|color-|tw-|radix|sidebar|a-|background$|foreground$|card|popover|primary|secondary|muted|accent$|accent-foreground|destructive|border$|input$|ring$|chart|blue$|ink$|green$|orange$|radius)/;
function varKind(p){
 if(SHARED_VARS.test(p))return undefined;
 if(/tint|surface|wash|bg|soft|paper|panel|fill/.test(p))return 'bg';
 if(/edge|border|line|rule/.test(p))return 'border';
 if(/accent|text|ink|deep/.test(p))return 'fg';
 return undefined;
}
function kindOf(prop){
 const p=prop.toLowerCase();
 if(p.startsWith('--'))return varKind(p);
 if(p==='color'||p==='caret-color'||p==='text-decoration-color'||p==='-webkit-text-fill-color'||p==='accent-color')return 'fg';
 if(p==='background'||p==='background-color'||p==='background-image')return 'bg';
 if((p.startsWith('border')&&/color|^border(-top|-right|-bottom|-left)?$/.test(p))||p==='outline'||p==='outline-color')return 'border';
 if(p==='box-shadow'||p==='-webkit-box-shadow')return 'shadow';
 if(/radius$/.test(p))return 'radius';
 if(/^(padding|margin)(-(top|right|bottom|left|inline|block)(-(start|end))?)?$/.test(p)||/^(gap|row-gap|column-gap)$/.test(p))return 'space';
 if(p==='font-weight')return 'weight';
 // Longhands that a twinned shorthand (font, border, background) would reset:
 // copied unchanged so the classic cascade between them is kept.
 if(/^(font-size|line-height|font-style|font-stretch|font-variant)$/.test(p))return 'keep';
 // A thicker bottom edge is the classic "pressed key" depth: flatten it.
 if(p==='border-bottom-width')return 'depth-edge';
 if(/^border(-(top|right|bottom|left))?-(width|style)$/.test(p))return 'keep';
 if(/^background-(size|position|position-x|position-y|repeat|clip|origin|attachment)$/.test(p))return 'keep';
 if(p==='font-family'||p==='font')return 'family';
 return undefined;
}
export function mapDecl(prop,value){
 const kind=kindOf(prop);
 if(!kind)return undefined;
 if(kind==='keep')return value;
 if(kind==='depth-edge')return parseFloat(value)>=3?'1.5px':value;
 if(kind==='shadow')return mapShadow(value);
 if(kind==='radius')return mapRadius(value);
 if(kind==='space')return mapSpace(value);
 if(kind==='weight')return mapWeight(value);
 if(kind==='family')return prop==='font'?value.replace(/(?:"?Arial"?|"?Helvetica"?)(?:\s*,\s*(?:"?Arial"?|"?Helvetica"?))*(\s*,\s*sans-serif)?/i,SYSTEM_FONT):mapFamily(value);
 return mapColors(value,kind);
}

// ---- selectors ---------------------------------------------------------------
export function appleSelector(selector){
 return selector.split(/,(?![^(]*\))/).map(raw=>{
  const s=raw.trim();
  if(!s)return s;
  if(s===':root'||s==='html')return APPLE;
  if(/^:root\b/.test(s))return APPLE+s.slice(5);
  if(/^html\b/.test(s))return APPLE+s.slice(4);
  if(/^body\b/.test(s))return `${APPLE} ${s}`;
  if(/^::/.test(s))return `${APPLE} ${s}, ${APPLE}${s}`;
  if(/^[.[:#*]/.test(s))return `${APPLE} ${s}, ${APPLE}${s.startsWith('*')?'':s}`;
  return `${APPLE} ${s}`;
 }).join(', ');
}

const inside=(node,test)=>{for(let p=node.parent;p;p=p.parent)if(p.type==='atrule'&&test(p))return true;return false};

export function applyAppleStyle(root){
 if(root.toString().includes(APPLE+'{--a-built:1}'))return;
 const rules=[];
 root.walkRules(rule=>{
  if(inside(rule,a=>/keyframes$/i.test(a.name)||a.name==='layer'))return;
  if(/data-style|data-theme/.test(rule.selector))return;
  rules.push(rule);
 });
 for(const rule of rules){
  const decls=[];
  rule.each(node=>{
   if(node.type!=='decl')return;
   const value=mapDecl(node.prop,node.value);
   if(value===undefined)return;
   decls.push(node.clone({value}));
  });
  if(!decls.length)continue;
  const twin=postcss.rule({selector:appleSelector(rule.selector)});
  for(const d of decls)twin.append(d);
  rule.after(twin);
 }
 root.append(postcss.parse(`${APPLE}{--a-built:1}`));
}

export function addAppleStyle(css){const root=postcss.parse(css);applyAppleStyle(root);return root.toString()}

export default function appleStylePlugin(){
 return {postcssPlugin:'hanzi-apple-style',OnceExit(root){applyAppleStyle(root)}};
}
appleStylePlugin.postcss=true;
