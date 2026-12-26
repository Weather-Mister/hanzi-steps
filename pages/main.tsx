import {FormEvent,useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {LearningApp} from '../components/learning-app';
import {backend} from './backend';
import {NotificationSettings} from './notification-settings';
import '../app/globals.css';
import '../app/desktop.css';
import '../app/motivation.css';
import '../app/style-apple.css';

const ACTIVE_USERNAME_KEY='hanziSteps.activeUsername';
const ACCOUNT_KEY_PREFIX='hanziSteps.accountKey.';
const normalizeUsername=(value:string)=>value.trim().toLowerCase();
const validUsername=(value:string)=>/^[a-z0-9_]{2,32}$/.test(value);
const validAccountKey=(value:unknown):value is string=>typeof value==='string'&&/^account-v1-[a-f0-9]{64}$/.test(value);
function rememberedUsername(){try{const name=normalizeUsername(localStorage.getItem(ACTIVE_USERNAME_KEY)||'');return validUsername(name)?name:''}catch{return ''}}
// The profile key for a username never changes, so the last one that connected
// is kept on this device. It opens the profile at once, and works offline.
function cachedAccountKey(name:string){try{const key=localStorage.getItem(ACCOUNT_KEY_PREFIX+name);return validAccountKey(key)?key:null}catch{return null}}

function App(){
 const [account,setAccount]=useState<{key:string;username:string}|null>(()=>{const name=rememberedUsername();const key=name?cachedAccountKey(name):null;return name&&key?{key,username:name}:null});
 const [username,setUsername]=useState(()=>rememberedUsername());
 const [busy,setBusy]=useState(()=>Boolean(rememberedUsername())),[error,setError]=useState('');
 const attempt=useRef(0);

 async function connectUsername(raw:string){
  const name=normalizeUsername(raw);
  if(!validUsername(name)){
   setError('Use 2–32 letters, numbers, or underscores.');
   setBusy(false);
   return;
  }

  const version=++attempt.current;
  setBusy(true);setError('');
  try{
   const {data,error:claimError}=await backend.rpc('hanzi_claim_username',{p_username:name});
   if(claimError)throw claimError;
   if(!validAccountKey(data))throw new Error('Invalid account');
   if(version!==attempt.current)return;
   localStorage.setItem(ACTIVE_USERNAME_KEY,name);
   try{localStorage.setItem(ACCOUNT_KEY_PREFIX+name,data)}catch{}
   setUsername(name);
   setAccount(current=>current?.key===data&&current.username===name?current:{key:data,username:name});
  }catch{
   if(version===attempt.current){
    const cached=cachedAccountKey(name);
    if(cached){
     // Offline or the server is busy: keep using this device's copy of the profile key.
     localStorage.setItem(ACTIVE_USERNAME_KEY,name);
     setUsername(name);
     setAccount(current=>current?.key===cached&&current.username===name?current:{key:cached,username:name});
    }else{
     setAccount(null);
     setError('This profile could not connect right now. Please try again.');
    }
   }
  }finally{
   if(version===attempt.current)setBusy(false);
  }
 }

 useEffect(()=>{
  const remembered=rememberedUsername();
  if(remembered)void connectUsername(remembered);
  else setBusy(false);
 },[]);

 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  void connectUsername(username);
 }

 function signOut(){
  attempt.current++;
  localStorage.removeItem(ACTIVE_USERNAME_KEY);
  setAccount(null);setUsername('');setError('');setBusy(false);
 }

 const signInPanel=<section className="account-panel">
  <div>
   <strong>Sign in to save your progress</strong>
   <p>Enter a username. The same username opens the same Hanzi Steps profile on any device.</p>
   {error&&<p role="alert">{error}</p>}
  </div>
  <form className="username-login" onSubmit={submit}>
   <input
    className="username-input"
    name="username"
    value={username}
    onChange={event=>setUsername(event.target.value)}
    placeholder="username"
    autoCapitalize="none"
    autoCorrect="off"
    spellCheck={false}
    maxLength={32}
    aria-label="Username"
    disabled={busy}
   />
   <button className="primary-button" disabled={busy} type="submit">{busy?'Connecting…':'Sign in'}</button>
  </form>
 </section>;

 const accountPanel=account?<section className="account-panel signed-in">
  <div><strong>Signed in</strong><p className="account-email">@{account.username}</p></div>
  <button className="text-button" disabled={busy} onClick={signOut}>Switch user</button>
 </section>:signInPanel;

 // While a remembered profile with no saved key connects, show a short
 // status instead of the signed-out app, so nothing started there is lost.
 if(busy&&!account&&rememberedUsername())return <main className="app-restoring" role="status"><span/>Opening your profile…</main>;

 return <LearningApp
  key={account?.key||'signed-out'}
  userKey={account?.key||'signed-out'}
  accountPanel={accountPanel}
  signInPanel={signInPanel}
  notificationSettings={<NotificationSettings accountKey={account?.key||null}/>}
 />;
}

createRoot(document.getElementById('root')!).render(<App/>);

// The same worker that handles push notifications also keeps the app shell
// cached, so the installed app opens instantly and works without a connection.
if('serviceWorker' in navigator&&import.meta.env.PROD){
 window.addEventListener('load',()=>{
  void navigator.serviceWorker.register(`${import.meta.env.BASE_URL}push-sw.js`,{scope:import.meta.env.BASE_URL}).catch(()=>{});
 });
}
