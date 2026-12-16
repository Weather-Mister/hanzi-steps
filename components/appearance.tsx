'use client';
import {useCallback,useEffect,useState} from 'react';

export type Appearance='light'|'dark'|'system';
const KEY='hanziSteps.appearance';
const valid=(value:unknown):value is Appearance=>value==='light'||value==='dark'||value==='system';
const systemDark=()=>typeof window!=='undefined'&&window.matchMedia?.('(prefers-color-scheme: dark)').matches;

function apply(appearance:Appearance){
 const dark=appearance==='dark'||(appearance==='system'&&systemDark());
 const root=document.documentElement;
 if(dark)root.dataset.theme='dark';else delete root.dataset.theme;
 document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#151b26':'#245ee8');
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
