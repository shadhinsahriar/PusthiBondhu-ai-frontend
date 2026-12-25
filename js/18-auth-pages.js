let pbAuth=null;
function pbShow(v){pbAuth=v;renderApp();window.scrollTo(0,0);}
function pbSubmit(e){e.preventDefault();const f=e.target,up=pbAuth==='signup';
if(up&&f.pw.value!==f.pw2.value)return toast('The two passwords do not match');
state.profile.email=f.email.value.trim();if(up)state.profile.name=f.fullname.value.trim();
pbAuth=null;saveState();up?startDemoLogin():completeOnboarding();}
const pbCard=([h,p])=>`<div class="pl-card"><h3>${h}</h3><p>${p}</p></div>`;
renderLoginScreen=function(){
const moon='';
if(pbAuth){const up=pbAuth==='signup';return `<div class="pl"><div class="pl-row"><button class="pl-b" onclick="pbShow(null)">← Back</button>${moon}</div>
<form class="pl-card pl-auth" onsubmit="pbSubmit(event)"><h2 style="margin:0">${up?'Create your profile':'Welcome back'}</h2><p>${up?'Next, a short 5 step health setup.':'Sign in to open your dashboard.'}</p>
${up?'<label for="fn">Full name</label><input id="fn" name="fullname" required autocomplete="name">':''}<label for="em">Email</label><input id="em" name="email" type="email" required autocomplete="email">
<label for="pw">Password</label><input id="pw" name="pw" type="password" required minlength="8" placeholder="At least 8 characters">
${up?'<label for="pw2">Confirm password</label><input id="pw2" name="pw2" type="password" required minlength="8"><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" required style="width:auto">I understand this is not medical advice</label>':''}
<button class="pl-b go" style="width:100%;margin-top:20px">${up?'Create profile':'Sign in'}</button>
<p style="margin-top:12px">Your account is stored on your Pushtibondhu server.</p>
<div class="pl-row"><button type="button" class="pl-b" onclick="pbShow('${up?'login':'signup'}')">${up?'I have a profile':'Create a profile'}</button><button type="button" class="pl-b" onclick="pbAuth=null;completeOnboarding()">Try demo</button></div></form></div>`;}
return `<div class="pl"><nav class="pl-row"><b>🌱 Pushtibondhu AI</b><span class="pl-row">${moon}<button class="pl-b" onclick="pbShow('login')">Sign in</button><button class="pl-b" onclick="pbShow('signup')">Sign up</button></span></nav>
<header class="pl-hero"><h1>Food guidance that knows your health.</h1><p style="max-width:580px;margin:18px auto">Pushtibondhu brings your meals, conditions, medicines and lab reports together, so you can decide what to eat with more confidence.</p>
<button class="pl-b go" onclick="completeOnboarding()">Try the demo, no account</button> <button class="pl-b" onclick="pbShow('signup')">Create profile</button></header>
<h2>What you can do</h2><div class="pl-g">${[['Food library','Search, filter and sort hundreds of foods, including local dishes.'],['AI food suggestions','See how a food fits your conditions and allergies, with swaps and pairings.'],['Portion studio','Choose grams and see protein, carbs, fat and key nutrients.'],['Daily intake','Track meals, calories, water and activity by date.'],['AI health chat','Ask about your foods, profile and daily targets.'],['Exercise and analytics','Log activity and review your trends.']].map(pbCard).join('')}</div>
<h2>Medical support</h2><div class="pl-g">${[['Health profile','Record conditions and allergies so suggestions take them into account.'],['Report review','Add a lab report and see values flagged outside their range.'],['Medicine checklist','Mark medicines taken and read food timing notes.']].map(pbCard).join('')}</div>
<h2>How it helps you</h2><div class="pl-card"><ol><li>Set up your health profile and daily targets.</li><li>Check a food and log your portion.</li><li>Review your day and share questions with your doctor.</li></ol></div>
<h2>Use it with care</h2><div class="pl-card" style="border-color:#ee9400"><ul><li>This is information, not diagnosis or treatment.</li><li>Never start, stop or change a medicine because of this app.</li><li>AI answers and food data can be wrong. Confirm important decisions with a doctor or dietitian.</li><li>In an emergency, contact local emergency services.</li><li>Data stays in this browser. If you connect OpenAI, your questions and health profile are sent to OpenAI.</li></ul></div></div>`;};
const _pr=renderApp;renderApp=()=>{_pr();
const left=document.querySelector('#appRoot main .lg\\:col-span-8');
if(state.stage==='app'&&state.activeView==='overview'&&left){const next=left.parentElement.nextElementSibling;if(next)left.append(next);}
if(state.stage==='onboarding')document.querySelectorAll('#appRoot .grid-cols-5>button[class*="bg-[#0E3124]"]').forEach(b=>b.classList.add('pb-step'));};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!b.isConnected)return;b.classList.add('pb-tap');setTimeout(()=>b.classList.remove('pb-tap'),600);});
renderApp();
