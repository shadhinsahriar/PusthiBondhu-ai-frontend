function decorateBg() {
  const view = state.stage === 'app' ? state.activeView : 'overview';
  document.getElementById('appRoot').dataset.view = view;
  const bg = document.getElementById('liveBg');
  if (bg.dataset.view === view) return;
  bg.dataset.view = view;
  bg.querySelectorAll('b').forEach(e => e.remove());
  const set = { overview:['🌿','🍋','💧','🍎'], explore:['🥑','🍎','🥕','🐟'], exercises:['🏃','🏋️','🚴','🧘'],
    nutrition:['🥗','🍚','🥚','🍌'], reports:['🩺','🧪','❤️','💊'], insights:['📈','😴','💧','🔥'], profile:['🌿','🎯','⚙️','✨'] }[view] || ['🌿','✨'];
  for (let i = 0; i < 10; i++) {
    const b = document.createElement('b');
    b.textContent = set[i % set.length];
    b.style.cssText = `${i % 2 ? 'right' : 'left'}:${2 + (i * 7) % 11}%;top:${12 + i * 8.5}%;animation-delay:-${i * 1.7}s`;
    bg.appendChild(b);
  }
}

let _navPill = null;
function slideNavPill() {
  const box = document.querySelector('#capsuleNavInner .nav-full-part > div:nth-child(2)');
  if (!box) return;
  const btn = box.querySelector(`button[onclick="goView('${state.activeView}')"]`);
  if (!btn) { _navPill = null; return; }
  box.classList.add('has-pill');
  btn.classList.add('is-active');
  if (!btn.offsetWidth) return;
  const pill = document.createElement('span');
  pill.className = 'nav-pill';
  box.prepend(pill);
  const to = { left: btn.offsetLeft, width: btn.offsetWidth, view: state.activeView };
  Object.assign(pill.style, { left: to.left + 'px', width: to.width + 'px', top: btn.offsetTop + 'px', height: btn.offsetHeight + 'px' });
  const from = _navPill;
  if (from) box.scrollLeft = from.scroll;
  btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (from && from.view !== to.view && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const left = Math.min(from.left, to.left);
    const right = Math.max(from.left + from.width, to.left + to.width);
    pill.animate([
      { left: from.left + 'px', width: from.width + 'px', transform: 'scaleY(1)' },
      { left: left + (right - left) * .12 + 'px', width: (right - left) * .76 + 'px', transform: 'scaleY(1.18)', offset: .45 },
      { left: to.left + 'px', width: to.width + 'px', transform: 'scaleY(1)' }
    ], { duration: 560, easing: 'cubic-bezier(.45,0,.2,1)' });
    btn.classList.add('just-picked');
  }
  _navPill = { ...to, scroll: box.scrollLeft };
  box.onscroll = () => { if (_navPill) _navPill.scroll = box.scrollLeft; };
}
window.addEventListener('resize', () => { document.querySelector('.nav-pill')?.remove(); slideNavPill(); });
document.fonts?.ready.then(() => { document.querySelector('.nav-pill')?.remove(); slideNavPill(); });

const _segPos = {};
function enhanceUi(entered) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const main = document.querySelector('#appRoot main');
  if (!main) return;

  new Set([...main.querySelectorAll('button')].map(b => b.parentElement)).forEach(box => {
    const btns = [...box.children].filter(c => c.tagName === 'BUTTON');
    if (btns.length < 3) return;
    const colors = btns.map(b => getComputedStyle(b).backgroundColor);
    const i = colors.findIndex(c => colors.filter(x => x === c).length === 1);
    if (i < 0) return;
    const key = state.activeView + btns.map(b => b.textContent.trim()).join('|');
    const b = btns[i], to = { left: b.offsetLeft, top: b.offsetTop, width: b.offsetWidth, height: b.offsetHeight };
    const from = _segPos[key];
    _segPos[key] = to;
    if (!from || (from.left === to.left && from.top === to.top)) return;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    const ghost = document.createElement('span');
    ghost.className = 'seg-ghost';
    ghost.style.background = colors[i];
    box.appendChild(ghost);
    const px = r => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
    ghost.animate([{ ...px(from), opacity: .85 }, { ...px(to), opacity: .85, offset: .8 }, { ...px(to), opacity: 0 }],
      { duration: 620, easing: 'cubic-bezier(.45,0,.2,1)' }).onfinish = () => ghost.remove();
  });
  if (!entered) return;

  const rise = (el, delay, distance) => el.animate(
    [{ opacity: 0, translate: `0 ${distance}px` }, { opacity: 1, translate: '0 0' }],
    { duration: 700, delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
  let parts = [...main.children];
  while (parts.length === 1 && parts[0].children.length) parts = [...parts[0].children];
  parts.forEach((el, i) => {
    rise(el, Math.min(i, 6) * 80, 80);
    if (el.matches('.grid, .yt-grid, aside')) [...el.children].slice(0, 12).forEach((c, j) => rise(c, 100 + j * 55, 40));
  });

  main.querySelectorAll('.ring-stroke').forEach(c => c.animate(
    [{ strokeDashoffset: c.getAttribute('stroke-dasharray') }, { strokeDashoffset: c.getAttribute('stroke-dashoffset') }],
    { duration: 1200, easing: 'cubic-bezier(.2,.8,.2,1)' }));

}

document.addEventListener('pointerdown', e => {
  if (!e.target.closest('button') || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = document.createElement('span');
  r.className = 'ripple';
  r.style.left = e.clientX + 'px';
  r.style.top = e.clientY + 'px';
  document.body.appendChild(r);
  setTimeout(() => r.remove(), 550);
});

if (typeof Chart !== 'undefined') {
  Chart.defaults.font.family = 'Nunito, system-ui, sans-serif';
  Chart.defaults.animation.duration = 1000;
  Chart.defaults.animation.delay = c => c.type === 'data' && c.mode === 'default' ? c.dataIndex * 70 + c.datasetIndex * 100 : 0;
  Chart.defaults.elements.bar.borderRadius = 10;
  Chart.defaults.elements.arc.borderRadius = 8;
  Chart.defaults.elements.point.hoverRadius = 8;
  Chart.register({ id: 'glow',
    beforeDatasetDraw(chart, a) { const c = chart.ctx; c.save(); if (a.meta.type === 'line') { c.shadowColor = 'rgba(90,120,40,.35)'; c.shadowBlur = 10; c.shadowOffsetY = 6; } },
    afterDatasetDraw(chart) { chart.ctx.restore(); } });
}

const aiKey = () => { try { return localStorage.getItem('pb_openai_key') || ''; } catch (e) { return ''; } };
const aiModel = () => { try { return localStorage.getItem('pb_openai_model') || 'gpt-6-luna'; } catch (e) { return 'gpt-6-luna'; } };
function saveAiSettings() {
  localStorage.setItem('pb_openai_key', document.getElementById('oaKey').value.trim());
  localStorage.setItem('pb_openai_model', document.getElementById('oaModel').value.trim());
  renderApp(); toast('AI settings saved in this browser');
}
async function callOpenAi(messages, extra = {}) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + aiKey() },
    body: JSON.stringify({ model: aiModel(), messages, ...extra }) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return (await res.json()).choices[0].message.content;
}
const latestReport = () => state.reports.find(r => r.id === state.selectedReportId) || state.reports[0];
function healthContext() {
  const p = state.profile, flags = (latestReport()?.biomarkers || []).filter(b => b.status !== 'Normal');
  return 'You are a careful health and nutrition assistant. Do not diagnose or change medicine doses; advise seeing a doctor when relevant. Profile: ' +
    JSON.stringify({ conditions: p.conditions, allergies: p.allergies, medications: p.medications, targets: p.targets, flaggedLabs: flags });
}
function renderAssistant() {
  const p = state.profile, flags = (latestReport()?.biomarkers || []).filter(b => b.status !== 'Normal');
  const good = [], avoid = [];
  for (const f of FOOD_MAP.values()) {
    const label = evaluateSuitability(f, p).label;
    if (/not |avoid/i.test(label)) { if (avoid.length < 6) avoid.push(f); }
    else if (/^(highly |very )?(recommended|good|suitable|great|excellent|best)/i.test(label) && good.length < 6) good.push(f);
    if (good.length >= 6 && avoid.length >= 6) break;
  }
  const chips = (list, c) => list.length ? list.map(f => `<button onclick="openFoodModal('${escapeHtml(f.id)}')" class="px-3 py-1.5 rounded-full text-xs font-bold ${c}">${escapeHtml(f.name)}</button>`).join('') : '<span class="text-xs">None found</span>';
  const box = (title, body) => `<div class="card rounded-3xl p-4 space-y-2"><h3 class="font-extrabold text-sm">${title}</h3>${body}</div>`;
  return `<div class="ai-page">
    <div id="aiPagePanel" class="card rounded-3xl flex flex-col overflow-hidden">${renderFloatingAiInner()}</div>
    <aside class="space-y-3 overflow-y-auto">
      ${box('Overall summary', `<p class="text-xs">${(p.conditions || []).map(escapeHtml).join(', ') || 'No conditions listed'} · ${(p.medications || []).length} medicines · ${flags.length} lab values outside range</p>${flags.map(b => `<p class="text-xs">• ${escapeHtml(b.name)}: ${escapeHtml(String(b.value))} ${escapeHtml(b.unit || '')} (${escapeHtml(b.status)})</p>`).join('')}`)}
      ${box('Suggested foods', `<div class="flex flex-wrap gap-2">${chips(good, 'bg-emerald-100 text-emerald-900')}</div>`)}
      ${box('Avoid', `<div class="flex flex-wrap gap-2">${chips(avoid, 'bg-rose-100 text-rose-900')}</div>`)}
      ${box('Connect OpenAI', `<p class="text-xs">${aiKey() ? 'Connected. Questions and health profile are sent to OpenAI.' : 'Not connected: built-in demo answers are used.'} The key stays in this browser.</p>
        <input id="oaKey" type="password" placeholder="API key" value="${escapeHtml(aiKey())}" class="w-full px-3 rounded-xl border text-xs text-slate-900">
        <input id="oaModel" value="${escapeHtml(aiModel())}" class="w-full px-3 rounded-xl border text-xs text-slate-900">
        <button onclick="saveAiSettings()" class="px-4 py-2 rounded-full bg-[#0E3124] text-[#FFE39A] text-xs font-bold">Save</button>`)}
    </aside></div>`;
}
let rxFound = [], rxPick = 0, rxStatus = '';
const RX_FIELDS = [['name','Medicine name'],['dosage','Dose'],['freq','How often'],['time','When'],['notes','Notes']];
function renderRxCard() {
  const m = rxFound[rxPick] || {};
  return `<div class="card rounded-3xl p-6 space-y-3">
    <h2 class="font-extrabold text-base">Upload prescription</h2>
    <p class="text-xs">${aiKey() ? 'The photo is sent to OpenAI for reading.' : 'Reads clear printed text on this device. For handwriting, connect OpenAI on the AI Chat page.'} Always check every box against the paper prescription.</p>
    <label class="inline-block px-4 py-2 rounded-full bg-[#0E3124] text-[#FFE39A] text-xs font-bold cursor-pointer">Choose photo<input type="file" accept="image/*" class="hidden" onchange="readPrescription(this)"></label>
    <span id="rxStatus" class="text-xs font-bold">${escapeHtml(rxStatus)}</span>
    <div class="flex flex-wrap gap-2">${rxFound.map((x, i) => `<button onclick="rxPick=${i};renderApp()" class="px-3 py-1.5 rounded-full border text-xs font-bold ${i === rxPick ? 'bg-[#FFE39A] text-[#0E3124]' : ''}">${escapeHtml(x.name || '?')}</button>`).join('')}</div>
    <div class="grid sm:grid-cols-5 gap-2">${RX_FIELDS.map(([k, l]) => `<input id="rx_${k}" placeholder="${l}" aria-label="${l}" value="${escapeHtml(String(m[k] || ''))}" class="px-3 rounded-xl border text-xs text-slate-900 min-w-0">`).join('')}</div>
    <button onclick="addRxMed()" class="px-4 py-2 rounded-full border text-xs font-bold">I checked it, add to my medicines</button>
  </div>`;
}
function parseRxText(text) {
  return text.split('\n').filter(l => /\b(tab|cap|syp|inj)\b|\d\s?(mg|mcg|ml|iu)\b/i.test(l)).map(l => {
    const dose = l.match(/\d+(\.\d+)?\s?(mg|mcg|ml|iu|g)\b/i)?.[0] || '';
    const freq = l.match(/\b[01½]\s?\+\s?[01½]\s?\+\s?[01½]\b|\b(once|twice|thrice) (a day|daily)\b|\b(OD|BD|TDS|QID)\b/i)?.[0] || '';
    const name = l.replace(/^\W*(\d+[.)]\s*)?((tab|cap|syp|inj)\b\.?\s*)?/i, '').split(/\s+\d|\s+[-–(]/)[0].trim();
    return { name, dosage: dose, freq, time: l.match(/(before|after) (meal|food|breakfast|lunch|dinner)/i)?.[0] || '', notes: '' };
  }).filter(m => m.name.length > 2);
}
async function readPrescription(input) {
  const file = input.files[0];
  if (!file) return;
  const phrases = aiPhrases('medicine');
  rxFound = []; rxPick = 0; rxStatus = phrases[0]; renderApp();
  let step = 0;
  const ticker = setInterval(() => { rxStatus = phrases[++step % phrases.length]; const el = document.getElementById('rxStatus'); if (el) el.textContent = rxStatus; }, 900);
  try {
    if (aiKey()) {
      const url = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); });
      const out = await callOpenAi([{ role: 'user', content: [
        { type: 'text', text: 'Read this prescription. Reply in JSON: {"meds":[{"name":"","dosage":"","freq":"","time":"","notes":""}]}. Never guess; leave unreadable values empty.' },
        { type: 'image_url', image_url: { url } }] }], { response_format: { type: 'json_object' } });
      rxFound = JSON.parse(out).meds || [];
    } else {
      if (!window.Tesseract) await new Promise((ok, no) => { const t = document.createElement('script'); t.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js'; t.onload = ok; t.onerror = no; document.head.appendChild(t); });
      rxFound = parseRxText((await Tesseract.recognize(file, 'eng')).data.text);
    }
    rxStatus = rxFound.length ? `Found ${rxFound.length}. Check each one.` : 'No medicine found. Type it in or try a clearer photo.';
  } catch (e) { rxStatus = 'Could not read the photo. You can type the details.'; }
  clearInterval(ticker);
  renderApp();
}
function addRxMed() {
  const m = Object.fromEntries(RX_FIELDS.map(([k]) => [k, document.getElementById('rx_' + k).value.trim()]));
  if (!m.name) return toast('Enter the medicine name first');
  (state.profile.medications ||= []).push({ id: 'm' + Date.now(), ...m });
  rxFound.splice(rxPick, 1); rxPick = 0; rxStatus = m.name + ' added';
  saveState(); renderApp();
}

const AI_TOPICS = {
  food: ['calories','protein','carbohydrates','fats','fibre','iron','calcium','sodium','the portion size','your allergies','your conditions','your daily target','meal timing','medicine interactions','healthier swaps'],
  report: ['your lab values','reference ranges','blood sugar','haemoglobin','cholesterol','iron stores','flagged results','recent changes','food links','your conditions','nutrient gaps','safe choices','the report date','your medicines','follow-up points'],
  medicine: ['the photo quality','the printed text','medicine names','doses','the daily schedule','meal instructions','unclear words','each line','strength units','duplicates','the duration','extra notes','spelling','your medicine list','the boxes to fill'],
  fitness: ['your steps','water intake','sleep hours','sleep quality','active minutes','calories burned','your weight trend','your goals','recovery time','exercise intensity','today’s log','weekly progress','hydration gaps','rest needs','a safe pace']
};
function aiPhrases(ctx) {
  const all = [];
  ['checking','reviewing','comparing','weighing','matching','looking at','thinking about'].forEach(v => (AI_TOPICS[ctx] || AI_TOPICS.food).forEach(t => all.push(`Now I am ${v} ${t}…`)));
  return all.sort(() => Math.random() - .5);
}
const aiSlot = (text, ctx) => `<div class="ai-slot text-xs font-semibold" data-ai="${escapeHtml(text)}" data-ctx="${ctx}"><span class="ai-orb">${LP_MASCOT}</span><span class="ai-out"></span></div>`;
function typeWords(el, done) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], words = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(n => {
    const frag = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach(part => {
      if (!part.trim()) return frag.append(part);
      const w = document.createElement('span');
      w.textContent = part; w.hidden = true; words.push(w); frag.append(w);
    });
    n.replaceWith(frag);
  });
  let i = 0;
  const next = () => {
    if (!el.isConnected) return;
    if (i >= words.length) return done && done();
    words[i++].hidden = false;
    const sc = el.closest('#floatChatScroll');
    if (sc && sc.scrollHeight - sc.scrollTop - sc.clientHeight < 90) sc.scrollTop = sc.scrollHeight;
    setTimeout(next, 45);
  };
  next();
}
const _aiSeen = new Set();
function runSlot(slot, delay) {
  const out = slot.querySelector('.ai-out'), orb = slot.querySelector('.ai-orb'), key = slot.dataset.ai;
  if (_aiSeen.has(key)) { out.textContent = key; return; }
  const phrases = aiPhrases(slot.dataset.ctx);
  let step = 0;
  orb.classList.add('thinking');
  out.textContent = phrases[0];
  const timer = setInterval(() => { out.textContent = phrases[++step % phrases.length]; }, 700);
  setTimeout(() => {
    clearInterval(timer);
    if (!slot.isConnected) return;
    out.textContent = key;
    typeWords(out, () => { orb.classList.remove('thinking'); _aiSeen.add(key); });
  }, delay || 1500 + Math.random() * 1200);
}
const _slotWatch = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) { _slotWatch.unobserve(e.target); runSlot(e.target); }
}));
new MutationObserver(() => {
  document.querySelectorAll('.ai-slot:not([data-on])').forEach(el => { el.dataset.on = 1; _slotWatch.observe(el); });
  document.querySelectorAll('.typing-msg:not([data-on])').forEach(el => {
    el.dataset.on = 1;
    typeWords(el, () => {
      el.classList.remove('typing-msg');
      const m = getActiveThread().messages.find(x => x.id === el.dataset.mid);
      if (m) { delete m.fresh; saveAiThreads(); }
    });
  });
  document.body.classList.toggle('ai-busy', aiThinking);
}).observe(document.body, { childList: true, subtree: true });
function foodAsk(id, kind) {
  const f = FOOD_MAP.get(id), p = state.profile;
  const swaps = FOODS.filter(x => x.id !== f.id && x.group === f.group && x.kcal < f.kcal && evaluateSuitability(x, p).status === 'suitable').slice(0, 4);
  const pairs = FOODS.filter(x => x.group !== f.group && (x.fiber || 0) >= 4 && evaluateSuitability(x, p).status === 'suitable').slice(0, 3);
  const text = {
    swap: swaps.length ? 'Lower-calorie options in the same group: ' + swaps.map(x => `${x.name} (${Math.round(x.kcal)} kcal per 100 g)`).join(', ') + '.' : 'I found no lower-calorie suitable option in this group.',
    portion: `A listed serving is ${f.servG} g, about ${Math.round(f.kcal * f.servG / 100)} kcal and ${(f.prot * f.servG / 100).toFixed(1)} g protein.`,
    time: f.carb > 30 ? 'This is carbohydrate-rich, so it usually fits better earlier in the day or around activity.' : f.prot >= 15 ? 'This is protein-rich and works well at lunch or dinner.' : 'This can fit most meals. Watch the portion and your daily target.',
    nutri: `Per 100 g: ${Math.round(f.kcal)} kcal, protein ${f.prot} g, carbs ${f.carb} g, fat ${f.fat} g, fibre ${f.fiber ?? 'not listed'}, iron ${f.iron ?? 'not listed'}, calcium ${f.cal ?? 'not listed'}.`,
    pair: pairs.length ? 'For more fibre, you could pair it with ' + pairs.map(x => x.name).join(', ') + '.' : 'I found no suitable high-fibre pairing.'
  }[kind];
  const box = document.getElementById('foodAnswer');
  box.innerHTML = aiSlot(text, 'food');
  box.firstElementChild.dataset.on = 1;
  runSlot(box.firstElementChild, 1400);
}

function wireHome() {
  if (state.activeView !== 'overview') return;
  const map = [[/5 a day/i, 'goals'], [/daily activity/i, 'exercises'], [/daily recap|daily calories/i, 'nutrition'], [/calories budget|cups water/i, 'goals'], [/wellness pulse/i, 'insights'], [/prescribed/i, 'reports'], [/recommended foods/i, 'explore']];
  document.querySelectorAll('#appRoot main div[class*="rounded-[28px]"]').forEach(card => {
    const title = card.querySelector('h2, h3');
    const hit = title ? map.find(m => m[0].test(title.textContent.replace(/\s+/g, ' '))) : null;
    const view = hit ? hit[1] : card.querySelector('.grid-cols-7') ? 'nutrition' : null;
    if (!view) return;
    card.classList.add('tap');
    card.tabIndex = 0;
    card.onclick = e => { if (!e.target.closest('button, a, input, [onclick]:not(.tap)')) goView(view); };
    card.onkeydown = e => { if (e.key === 'Enter' && e.target === card) goView(view); };
  });
  const badge = [...document.querySelectorAll('#appRoot main span')].find(x => x.textContent.startsWith('Daily Goal'));
  if (badge) { badge.style.cursor = 'pointer'; badge.onclick = e => { e.stopPropagation(); goView('goals'); }; }
}
const GOAL_TARGETS = [['kcal','Calories (kcal)'],['waterMl','Water (mL)'],['steps','Steps'],['sleepH','Sleep (hours)']];
function renderGoals() {
  const goals = state.goals || (state.goals = [{ id: 'five', text: 'Eat 5 fruit and vegetable servings', need: 5, log: {} }]);
  const d = state.selectedDate;
  return `<div class="max-w-3xl mx-auto space-y-5">
    <button onclick="goView('overview')" class="px-4 py-2 rounded-full border text-xs font-bold">← Home</button>
    <h1 class="text-3xl font-extrabold">My Daily Goals</h1>
    <div class="card rounded-3xl p-5 space-y-3">
      <h2 class="font-extrabold">Add a goal</h2>
      <div class="flex flex-wrap gap-2"><input id="goalText" placeholder="e.g. Walk after dinner" class="flex-1 px-3 rounded-xl border text-sm text-slate-900"><button onclick="addGoal(document.getElementById('goalText').value)" class="px-4 py-2 rounded-full bg-[#0E3124] text-[#FFE39A] text-xs font-bold">Add goal</button></div>
      <div class="flex flex-wrap gap-2">${[['Drink water',8],['Stretch for 10 minutes',1],['No sugary drinks',1],['Sleep before 11 pm',1]].map(([t, n]) => `<button onclick="addGoal('${t}', ${n})" class="px-3 py-1.5 rounded-full border text-xs font-bold">+ ${t}</button>`).join('')}</div>
    </div>
    <div class="card rounded-3xl p-3">
      <p class="px-3 py-1 text-sm font-bold">${goals.filter(g => g.log[d]).length} of ${goals.length} done today</p>
      ${goals.map(g => `<div class="goal-row ${g.log[d] ? 'done' : ''}"><button class="goal-tick" aria-pressed="${!!g.log[d]}" onclick="tickGoal('${g.id}')"><b>✓</b><span>${escapeHtml(g.text)}</span></button><button aria-label="Delete goal" onclick="state.goals=state.goals.filter(x=>x.id!=='${g.id}');saveState();renderApp()">✕</button></div>`).join('')}
    </div>
    <div class="card rounded-3xl p-5 space-y-3">
      <h2 class="font-extrabold">Daily targets</h2>
      <div class="grid grid-cols-2 gap-3">${GOAL_TARGETS.map(([k, l]) => `<label class="text-xs font-bold">${l}<input id="t_${k}" type="number" min="1" value="${state.profile.targets[k] || ''}" class="w-full px-3 rounded-xl border text-sm text-slate-900"></label>`).join('')}</div>
      <button onclick="saveTargets()" class="px-4 py-2 rounded-full bg-[#0E3124] text-[#FFE39A] text-xs font-bold">Save targets</button>
    </div>
  </div>`;
}
function addGoal(text, need) {
  if (!text.trim()) return toast('Type a goal first');
  (state.goals ||= []).push({ id: 'g' + Date.now(), text: text.trim(), need: Math.max(1, need || 1), log: {} });
  saveState(); renderApp(); toast('Goal added');
}
function tickGoal(id) {
  const g = state.goals.find(x => x.id === id), d = state.selectedDate;
  g.log[d] = g.log[d] ? 0 : 1;
  saveState(); renderApp();
}
function saveTargets() {
  GOAL_TARGETS.forEach(([k]) => { const v = +document.getElementById('t_' + k).value; if (v > 0) state.profile.targets[k] = v; });
  saveState(); renderApp(); toast('Targets saved');
}

function islandTools() {
  const modal = document.getElementById('foodModal'), title = document.getElementById('islandFoodTitle');
  if (!modal || modal.classList.contains('hidden') || !title) return;
  const row = title.parentElement;
  row.querySelectorAll('.isl-step').forEach(x => x.remove());
  [-1, 1].forEach(step => {
    const b = document.createElement('button');
    b.className = 'isl-step';
    b.textContent = step < 0 ? '‹' : '›';
    b.setAttribute('aria-label', step < 0 ? 'Previous food' : 'Next food');
    b.onclick = () => {
      const list = getFilteredFoods(), i = list.findIndex(f => f.id === activeFoodModalId);
      openFoodModal(list[(Math.max(i, 0) + step + list.length) % list.length].id);
    };
    step < 0 ? row.prepend(b) : row.append(b);
  });
}
let _fdTab = 0;
function fdTabs() {
  const ai = document.querySelector('#foodModal .fd-ai');
  if (!ai || document.querySelector('.fd-tabs')) return;
  const col = ai.parentElement;
  const panes = [[ai], [document.getElementById('ytIntakeBox')], []];
  let el = panes[1][0]?.nextElementSibling;
  while (el) { panes[2].push(el); el = el.nextElementSibling; }
  const bar = document.createElement('div');
  bar.className = 'fd-tabs';
  bar.innerHTML = '<i></i>' + ['AI advice', 'Add portion', 'Nutrition'].map(t => `<button>${t}</button>`).join('');
  col.insertBefore(bar, ai);
  const show = n => {
    _fdTab = n;
    bar.firstChild.style.transform = `translateX(${n * 100}%)`;
    bar.querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === n));
    panes.forEach((list, i) => list.forEach(x => { if (x) x.style.display = i === n ? '' : 'none'; }));
    panes[n].forEach(x => x?.animate([{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' }));
  };
  bar.querySelectorAll('button').forEach((b, i) => b.onclick = () => show(i));
  show(_fdTab);

  col.querySelector('button[onclick*="ytIntakeBox"]')?.addEventListener('click', () => show(1), true);
}

let _lastRenderKey = '';
function renderApp() {
  if (state.activeView === 'assistant') aiDrawerOpen = false;
  const scrollY = window.scrollY || 0;
  const renderKey = `${state.stage}:${state.activeView || ''}:${state.onboardingStep || 0}`;
  const isRouteChange = renderKey !== _lastRenderKey;
  _lastRenderKey = renderKey;

  killCharts();
  document.documentElement.classList.remove('dark');
  const root = document.getElementById('appRoot');
  root.classList.toggle('no-reanim', !isRouteChange);
  root.classList.toggle('view-changed', isRouteChange);

  if (state.stage === 'login') {
    root.innerHTML = renderLoginScreen();
  } else if (state.stage === 'onboarding') {
    root.innerHTML = renderOnboarding();
  } else {
    root.innerHTML = renderMainShell();
    mountViewCharts();
  }
  decorateBg();
  if (typeof lucide !== 'undefined') lucide.createIcons();
  slideNavPill();
  enhanceUi(isRouteChange);
  wireHome();
  if (document.getElementById('aiPagePanel')) {
    const dup = document.getElementById('floatingAiPanel'); if (dup) dup.innerHTML = '';
    const sc = document.getElementById('floatChatScroll'); if (sc) sc.scrollTop = sc.scrollHeight;
  }
  queueMicrotask(islandTools);
  const fm = document.getElementById('foodModal');
  if (fm && !fm.classList.contains('hidden')) {
    const cap = document.getElementById('capsuleNavInner'), title = document.getElementById('islandFoodTitle');
    if (cap) cap.classList.add('island-compact');
    if (title) title.textContent = FOOD_MAP.get(activeFoodModalId)?.name || 'Food Details';
  }

  if (isRouteChange) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else if (scrollY > 0) {
    window.scrollTo({ top: scrollY, behavior: 'instant' });
  }
}

function updateObLiveMetrics() {
  const p = state.profile;
  const hOut = document.getElementById('obHeightOut');
  const wOut = document.getElementById('obWeightOut');
  const bOut = document.getElementById('obBmiOut');
  const bBadge = document.getElementById('obBmiBadge');
  const tOut = document.getElementById('obTdeeOut');
  if (hOut) hOut.textContent = (p.heightCm || 170) + ' cm';
  if (wOut) wOut.textContent = (p.weightKg || 68) + ' kg';
  const hM = (p.heightCm || 170) / 100;
  const bmi = hM > 0 ? ((p.weightKg || 68) / (hM * hM)) : 22;
  if (bOut) bOut.textContent = bmi.toFixed(1);
  if (bBadge) {
    const info = bmi < 18.5 ? ['Underweight', 'bg-[#DCF0FA] text-[#1D5F7F]']
      : bmi < 25 ? ['Healthy Range', 'bg-[#FFE39A] text-[#0E3124]']
      : bmi < 30 ? ['Overweight', 'bg-[#FFF4D6] text-[#6B4A08]']
      : ['Obese Range', 'bg-[#FDEEEC] text-[#A83824]'];
    bBadge.textContent = info[0];
    bBadge.className = 'inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ' + info[1];
  }
  if (tOut && typeof _calcSmartTdee === 'function') tOut.textContent = _calcSmartTdee(p);
}
