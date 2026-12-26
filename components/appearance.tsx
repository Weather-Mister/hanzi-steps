'use client';
import {useCallback,useEffect,useState} from 'react';

export type Appearance='light'|'dark'|'system';
/** Visual style. "classic" is the original look; "apple" follows Apple's HIG (docs/APPLE_STYLE.md). */
export type VisualStyle='classic'|'apple';
const KEY='hanziSteps.appearance';
const STYLE_KEY='hanziSteps.style';
const valid=(value:unknown):value is Appearance=>value==='light'||value==='dark'||value==='system';
const validStyle=(value:unknown):value is VisualStyle=>value==='classic'||value==='apple';
const systemDark=()=>typeof window!=='undefined'&&window.matchMedia?.('(prefers-color-scheme: dark)').matches;

/** Status bar colour for the installed app, matching the current page background. */
function syncThemeColor(){
 const root=document.documentElement;
 const dark=root.dataset.theme==='dark';
 const apple=root.dataset.style==='apple';
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',apple?(dark?'#000000':'#f2f2f7'):(dark?'#151b26':'#245ee8'));
}

function apply(appearance:Appearance){
 const dark=appearance==='dark'||(appearance==='system'&&systemDark());
 const root=document.documentElement;
 if(dark)root.dataset.theme='dark';else delete root.dataset.theme;
 syncThemeColor();
}

function applyStyle(style:VisualStyle){
 const root=document.documentElement;
 if(style==='apple')root.dataset.style='apple';else delete root.dataset.style;
 syncThemeColor();
}

/** Light, dark, or follow the device. Saved on this device only. */
export function useAppearance(){
 const [appearance,setAppearance]=useState<Appearance>(()=>{try{const saved=localStorage.getItem(KEY);return valid(saved)?saved:'light'}catch{return 'light'}});
 useEffect(()=>{
  apply(appearance);
  if(appearance!=='system')return;
  const query=window.matchMedia('(prefers-color-scheme: dark)');
  const change=()=>apply('system');
  query.addEventListener('change',change);
  return()=>query.removeEventListener('change',change);
 },[appearance]);
 const update=useCallback((next:Appearance)=>{setAppearance(next);try{localStorage.setItem(KEY,next)}catch{}},[]);
 return {appearance,setAppearance:update};
}

/** Classic or Apple style. Saved on this device only; progress is not touched. */
export function useVisualStyle(){
 const [style,setStyle]=useState<VisualStyle>(()=>{try{const saved=localStorage.getItem(STYLE_KEY);return validStyle(saved)?saved:'classic'}catch{return 'classic'}});
 useEffect(()=>{applyStyle(style)},[style]);
 const update=useCallback((next:VisualStyle)=>{setStyle(next);try{localStorage.setItem(STYLE_KEY,next)}catch{}},[]);
 return {style,setStyle:update};
}

export const isDarkTheme=()=>typeof document!=='undefined'&&document.documentElement.dataset.theme==='dark';

export function AppearancePicker({value,onChange}:{value:Appearance;onChange:(value:Appearance)=>void}){
 const options:[Appearance,string][]=[['light','Light'],['dark','Dark'],['system','Match device']];
 return <div className="preference-row appearance-row">
  <div className="appearance-label" id="appearance-label"><strong>Appearance</strong><span>Dark mode is easier on the eyes at night.</span></div>
  <div className="appearance-options" role="radiogroup" aria-labelledby="appearance-label">
   {options.map(([option,label])=><button key={option} type="button" role="radio" aria-checked={value===option} className={value===option?'selected':''} onClick={()=>onChange(option)}>{label}</button>)}
  </div>
 </div>;
}

export function StylePicker({value,onChange}:{value:VisualStyle;onChange:(value:VisualStyle)=>void}){
 const options:[VisualStyle,string][]=[['classic','Classic'],['apple','Apple']];
 return <div className="preference-row appearance-row style-row">
  <div className="appearance-label" id="style-label"><strong>Style</strong><span>Apple follows the iPhone’s own design. Your progress stays the same.</span></div>
  <div className="appearance-options style-options" role="radiogroup" aria-labelledby="style-label">
   {options.map(([option,label])=><button key={option} type="button" role="radio" aria-checked={value===option} className={value===option?'selected':''} onClick={()=>onChange(option)}>{label}</button>)}
  </div>
 </div>;
}
