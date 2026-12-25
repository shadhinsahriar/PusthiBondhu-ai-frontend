const API_BASE = location.protocol.startsWith('http') && (location.port === '8000' || !['localhost', '127.0.0.1'].includes(location.hostname)) ? location.origin : 'http://127.0.0.1:8000';
const TOKEN_KEY = 'pb_api_token';
const api = { token: localStorage.getItem(TOKEN_KEY), ready: false, last: '', timer: null, queue: Promise.resolve() };

async function apiCall(path, method = 'GET', body) {
  const res = await fetch(API_BASE + path, {
    method, body: body ? JSON.stringify(body) : undefined,
    headers: { 'Content-Type': 'application/json', ...(api.token ? { Authorization: 'Bearer ' + api.token } : {}) }
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    const err = new Error(typeof e.detail === 'string' ? e.detail : 'Request failed (' + res.status + ')');
    err.status = res.status; throw err;
  }
  return res.status === 204 ? null : res.json();
}

const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const emptyReport = () => ({ id: 'none', title: 'No reports yet', lab: 'Add your first report', date: today(), biomarkers: [], rawText: '' });
const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v;

async function loadFoods() {
  const rows = await apiCall('/foods?limit=5000');
  const s = v => String(v ?? '').trim();
  const cols = { fiber: 'fiber_g', sugar: 'sugars_g', satFat: 'saturated_fat_g', cal: 'calcium_mg', iron: 'iron_mg', zinc: 'zinc_mg', mag: 'magnesium_mg', pot: 'potassium_mg', sod: 'sodium_mg', vitC: 'vitamin_c_mg', vitD: 'vitamin_d_ug', vitB12: 'vitamin_b12_ug', folate: 'folate_ug', vitA: 'vitamin_a_rae_ug' };
  const list = rows.filter(r => num(r.energy_kcal) !== null).map(r => {
    const f = { id: r.id, name: s(r.english_name), local: s(r.local_name), group: s(r.food_group) || 'General',
      kcal: +r.energy_kcal, prot: num(r.protein_g) || 0, carb: num(r.carbohydrate_g) || 0, fat: num(r.fat_g) || 0,
      servG: num(r.serving_size_g) || 100, diet: s(r.dietary_classification), allergens: s(r.common_allergens) || 'Not listed',
      healthTags: s(r.health_tags), prep: s(r.preparation), season: s(r.seasonality) };
    for (const k in cols) f[k] = num(r[cols[k]]);
    return f;
  });
  if (!list.length) return;
  FOODS = list; FOOD_MAP = new Map(list.map(f => [f.id, f]));
  dataSourceLabel = 'Server food database (' + list.length + ' foods)';
}

const _suit = evaluateSuitability;
evaluateSuitability = function (food, profile) {
  const r = _suit(food, profile);
  if (r.status === 'suitable' && !food.healthTags) return { status: 'insufficient', label: 'Not assessed', badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400', reasons: ['The database has no health or allergy assessment for this food.'] };
  return r;
};

function blankState(email, name) {
  const d = createDefaultState();
  return { ...d, stage: 'onboarding', selectedDate: today(), lifestyle: {}, logs: {}, workoutsByDate: {}, medsTaken: {}, favorites: [], goals: [], notifications: [], chatHistory: [],
    reports: [emptyReport()], selectedReportId: 'none',
    profile: { ...d.profile, name, email, dob: '', gender: '', heightCm: 0, weightKg: 0, goalWeightKg: 0, conditions: [], customConditions: '', allergies: [], intolerances: [], dietaryPreference: '', familyHistory: '', medications: [], goals: [] } };
}

function applyServer(data, email) {
  const { _app = {}, ...profile } = data.profile || {};
  const s = blankState(email || profile.email, profile.name || '');
  Object.assign(s.profile, profile);
  s.stage = _app.onboarded ? 'app' : 'onboarding';
  s.notifications = _app.notifications || [];
  s.favorites = data.favorites || [];
  data.meals.forEach(m => (s.logs[m.date] ||= []).push({ uid: 'l' + m.id, foodId: m.foodId, meal: m.meal, grams: m.grams }));
  data.exercises.forEach(w => (s.workoutsByDate[w.date] ||= []).push({ id: 'wk_' + w.id, exId: w.exId, name: w.name, mins: w.mins, met: w.met, kcal: w.kcal, time: w.time }));
  data.lifestyle.forEach(({ id, date, ...v }) => s.lifestyle[date] = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x ?? 0])));
  s.profile.medications = data.medications.map(({ id, takenDates, ...m }) => {
    (takenDates || []).forEach(d => (s.medsTaken[d] ||= {})['m' + id] = true);
    return { id: 'm' + id, ...m };
  });
  s.goals = data.goals.map(g => ({ ...g, id: 'g' + g.id }));
  if (data.reports.length) {
    s.reports = data.reports.map(r => ({ ...r, id: 'rep_' + r.id, userUploaded: true })).sort((a, b) => b.date.localeCompare(a.date));
    s.selectedReportId = s.reports[0].id;
  }
  state = s;
  aiThreads = data.chats.length ? data.chats.map(c => ({ id: 'thr_' + c.id, title: c.title, updatedAt: c.updatedAt, messages: c.messages }))
    : [{ id: 'thr_' + Date.now(), title: 'New Conversation', updatedAt: new Date().toISOString(), messages: [createWelcomeMessage()] }];
  activeThreadId = aiThreads[0].id;
}

function toServer() {
  const { medications = [], ...profile } = state.profile;
  const flat = (o, fn) => Object.entries(o || {}).flatMap(([date, list]) => list.map(x => fn(date, x)));
  const int = v => num(v) === null ? null : Math.round(+v);
  return {
    profile: { ...profile, _app: { onboarded: state.stage === 'app', notifications: state.notifications || [] } },
    favorites: state.favorites || [],
    meals: flat(state.logs, (date, l) => ({ date, meal: l.meal, foodId: l.foodId, grams: +l.grams })).filter(m => FOOD_MAP.has(m.foodId) && m.grams > 0),
    exercises: flat(state.workoutsByDate, (date, w) => ({ date, time: w.time || null, exId: String(w.exId), name: w.name, mins: int(w.mins), met: +w.met, kcal: +w.kcal || 0 })).filter(w => w.mins > 0 && w.met > 0),
    lifestyle: Object.entries(state.lifestyle).map(([date, l]) => ({ date, waterMl: num(l.waterMl), steps: int(l.steps), sleepH: num(l.sleepH), sleepQuality: int(l.sleepQuality), exerciseMin: int(l.exerciseMin), weightKg: num(l.weightKg) || null })),
    medications: medications.map(m => ({ name: m.name || '', dosage: m.dosage || '', freq: m.freq || '', time: m.time || '', notes: m.notes || '',
      takenDates: Object.keys(state.medsTaken || {}).filter(d => state.medsTaken[d][m.id]) })),
    reports: state.reports.filter(r => r.id !== 'none').map(r => ({ title: r.title || 'Report', lab: r.lab || '', date: r.date || today(), fileName: r.fileName || null, rawText: r.rawText || null, biomarkers: r.biomarkers || [] })),
    goals: (state.goals || []).map(g => ({ text: g.text, need: Math.max(1, int(g.need) || 1), log: Object.fromEntries(Object.entries(g.log || {}).map(([d, v]) => [d, int(v) || 0])) })),
    chats: aiThreads.map(t => ({ title: t.title, updatedAt: t.updatedAt, messages: t.messages }))
  };
}

function push() {
  clearTimeout(api.timer);
  api.queue = api.queue.then(async () => {
    if (!api.ready) return;
    if (state.reports.length > 1) state.reports = state.reports.filter(r => r.id !== 'none');
    const body = toServer(), json = JSON.stringify(body);
    if (json === api.last) return;
    await apiCall('/sync', 'PUT', body);
    api.last = json;
  }).catch(e => { if (e.status === 401) endSession(); else toast('Not saved to server: ' + e.message); });
  return api.queue;
}
const later = () => { if (api.ready) { clearTimeout(api.timer); api.timer = setTimeout(push, 800); } };

function endSession() {
  api.ready = false; api.token = null; localStorage.removeItem(TOKEN_KEY);
  try { const demo = JSON.parse(localStorage.getItem(APP_CONFIG.STORAGE_KEY)); if (demo) { demo.stage = 'login'; localStorage.setItem(APP_CONFIG.STORAGE_KEY, JSON.stringify(demo)); } } catch (e) {}
  location.reload();
}

const _saveState = saveState, _saveThreads = saveAiThreads, _render = renderApp;
saveState = function () {
  if (!api.token) return _saveState();
  if (state.stage === 'login' && api.ready) { state.stage = 'app'; push().then(endSession); return; }
  later();
};
saveAiThreads = function () { if (!api.token) return _saveThreads(); later(); };
renderApp = function () { _render.apply(this, arguments); later(); };
addEventListener('pagehide', () => { if (api.ready) push(); });

async function openAccount(email, isNew) {
  await loadFoods();
  const data = await apiCall('/sync');
  applyServer(data, email || (await apiCall('/me')).email);
  if (isNew) state.stage = 'onboarding';
  api.ready = true; pbAuth = null; renderApp();
  if (!pixabayBatchRunning) toggleBatchPixabayFetch();
}

pbSubmit = async function (e) {
  e.preventDefault();
  const f = e.target, up = pbAuth === 'signup';
  if (up && f.pw.value !== f.pw2.value) return toast('The two passwords do not match');
  const email = f.email.value.trim().toLowerCase();
  try {
    const out = await apiCall(up ? '/auth/signup' : '/auth/login', 'POST', { email, password: f.pw.value, name: up ? f.fullname.value.trim() : '' });
    api.token = out.access_token; localStorage.setItem(TOKEN_KEY, api.token);
    await openAccount(email, up);
  } catch (err) {
    toast(err.status ? err.message : 'Cannot reach the server. Start the backend first.');
  }
};

const _dayLife = Service.dayLife;
Service.dayLife = function (d) {
  if (!api.token) return _dayLife.call(this, d);
  return state.lifestyle[d] || { waterMl: 0, steps: 0, sleepH: 0, sleepQuality: 0, exerciseMin: 0, weightKg: state.profile.weightKg };
};
const _analytics = Service.analytics;
Service.analytics = function (period) {
  if (!api.token) return _analytics.call(this, period);
  const tgt = state.profile.targets, meds = state.profile.medications || [];
  const size = period === 'daily' ? 1 : period === 'monthly' ? 28 : 7;
  const keyOf = i => { const d = new Date(state.selectedDate + 'T12:00'); d.setDate(d.getDate() - i); return d.toLocaleDateString('en-CA'); };
  const day = k => {
    const t = this.dayTotals(k), l = this.dayLife(k), w = (state.workoutsByDate || {})[k] || [], sl = +l.sleepH || 0;
    return { kcal: t.kcal, prot: t.prot, carb: t.carb, fat: t.fat, fiber: t.fiber, burn: w.reduce((a, x) => a + (x.kcal || 0), 0), workoutMin: w.reduce((a, x) => a + (+x.mins || 0), 0),
      water: +l.waterMl || 0, sleep: sl, sleepQuality: +l.sleepQuality || 0, steps: +l.steps || 0, weight: +l.weightKg || +state.profile.weightKg || 0,
      sleepDeep: 0, sleepRem: 0, sleepLight: sl, medsAdherence: meds.length ? Math.round(meds.filter(m => (state.medsTaken?.[k] || {})[m.id]).length / meds.length * 100) : 0 };
  };
  const days = Array.from({ length: size }, (_, i) => keyOf(size - 1 - i)).map(k => ({ k, ...day(k) }));
  const step = period === 'monthly' ? 7 : 1, groups = [];
  for (let i = 0; i < days.length; i += step) groups.push(days.slice(i, i + step));
  const mean = (a, k) => { const v = a.map(x => x[k]).filter(x => x > 0); return v.length ? +(v.reduce((p, q) => p + q, 0) / v.length).toFixed(1) : 0; };
  const labels = groups.map((g, i) => period === 'daily' ? 'Today' : period === 'monthly' ? 'Week ' + (i + 1) : new Date(g[0].k + 'T12:00').toLocaleDateString('en', { weekday: 'short' }));
  const data = { period, labels, sleepLabels: labels, titleTag: period === 'daily' ? 'Today' : period === 'monthly' ? 'Last 4 weeks' : 'Last 7 days', targetKcal: tgt.kcal, targetWater: tgt.waterMl, targetSleep: tgt.sleepH };
  Object.keys(days[0]).filter(k => k !== 'k').forEach(k => data[k] = groups.map(g => mean(g, k)));
  const avg = k => Math.round(mean(days, k));
  Object.assign(data, { avgKcal: avg('kcal'), avgBurn: avg('burn'), totalWorkoutMin: days.reduce((a, x) => a + x.workoutMin, 0), avgSleep: mean(days, 'sleep'), avgSleepQuality: avg('sleepQuality'), avgWater: avg('water'), avgSteps: avg('steps'), avgProt: avg('prot'), avgMeds: avg('medsAdherence') });
  data.radarScores = [data.avgProt / tgt.prot, data.avgSleep / tgt.sleepH, data.avgBurn / 380, data.avgWater / tgt.waterMl, data.avgSteps / tgt.steps, data.avgMeds / 100].map(x => Math.min(100, Math.round(x * 100) || 0));
  data.summary = 'Based only on what you have logged: average **' + data.avgKcal + ' kcal**, **' + data.avgSteps + ' steps** and **' + data.avgSleep + ' h** sleep.';
  return data;
};
const _watch = renderWatchSection;
renderWatchSection = function () {
  const html = _watch();
  return api.token ? html.replace(/<strong>[^<]*<\/strong>/g, '<strong>—</strong>').replace('Sample values only. No watch is connected.', 'No watch is connected.') : html;
};
const _reply = buildSmartAiVisualReply;
buildSmartAiVisualReply = function (msg) {
  if (api.token && /smart ?watch|heart rate|pulse|spo2/i.test(msg)) return { text: 'No watch is connected yet, so I have no readings for you.' };
  return _reply(msg);
};

if (api.token) {
  state = blankState('', ''); state.stage = 'login'; _render();
  openAccount().catch(e => { if (e.status === 401) endSession(); else toast('Cannot reach the server. Start the backend and reload.'); });
}
