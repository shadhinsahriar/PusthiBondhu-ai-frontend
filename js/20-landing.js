const LP_FEATURES = [
  { icon: '🥗', t: 'Food library', d: 'Search and filter hundreds of foods, with Bengali and English names, iron, protein, calories and more.' },
  { icon: '✅', t: 'Safe-food suggestions', d: 'Every food is checked against your conditions, allergies and targets: suitable, caution or avoid.' },
  { icon: '💬', t: 'AI health chat', d: 'Ask about your profile, lab results, medicines or what to eat. Answers use your own saved data.' },
  { icon: '🧪', t: 'Lab report review', d: 'Add a report and see which values are high or low, explained in plain language.' },
  { icon: '💊', t: 'Medicine list', d: 'Keep your medicines, doses and timings in one place, and read prescription photos.' },
  { icon: '🍽️', t: 'Meal & nutrition log', d: 'Log breakfast, lunch and dinner, and track calories, protein, fiber and water against your targets.' },
  { icon: '🏃', t: 'Exercise tracker', d: 'Pick a workout and minutes to see the calories it burns, with workout photos.' },
  { icon: '📊', t: 'Analytics', d: 'Animated charts for energy, sleep, workouts, macros, hydration and steps, daily, weekly or monthly.' },
  { icon: '👤', t: 'Health profile', d: 'Set your age, weight, height, activity level, conditions and allergies in a guided setup.' },
  { icon: '🩺', t: 'Medical history', d: 'Keep reports and notes together, ready to share with your doctor.' },
  { icon: '🔒', t: 'Private by design', d: 'Your profile stays in this browser. It is sent to OpenAI only if you connect your own key.' }
];
const LP_STEPS = [
  ['1', 'Set up your profile', 'Add your age, weight, activity, health conditions and allergies.'],
  ['2', 'Check any food', 'See whether a food is suitable, needs caution or should be avoided for you.'],
  ['3', 'Track and ask', 'Log meals and workouts, review your analytics, and ask the AI chat anything.']
];
function lpTop() {
  return `<header class="lp-top">
    <div class="lp-brand">${LP_MASCOT}<span>Pushtibondhu <span class="lp-ai">AI</span></span></div>
    <div class="lp-acts">
      <button class="lp-btn" onclick="pbShow('login')">Sign in</button>
      <button class="lp-btn solid" onclick="pbShow('signup')">Sign up</button>
    </div></header>`;
}
function lpAuth() {
  const up = pbAuth === 'signup';
  return `<section class="lp-auth">
    <button type="button" class="lp-link" onclick="pbShow(null)">← Back to overview</button>
    <h2>${up ? 'Create your profile' : 'Welcome back'}</h2>
    <p class="lp-sub" style="margin:0">${up ? 'Sign up to set up your health profile.' : 'Sign in to open your dashboard.'}</p>
    <form onsubmit="pbSubmit(event)">
      ${up ? `<label for="lpFn">Full name</label><input id="lpFn" name="fullname" required autocomplete="name" placeholder="e.g. Mr Orion">` : ''}
      <label for="lpEm">Email</label><input id="lpEm" name="email" type="email" required autocomplete="email" placeholder="you@example.com">
      <label for="lpPw">Password</label><input id="lpPw" name="pw" type="password" required minlength="8" placeholder="At least 8 characters" autocomplete="${up ? 'new-password' : 'current-password'}">
      ${up ? `<label for="lpPw2">Confirm password</label><input id="lpPw2" name="pw2" type="password" required minlength="8">` : ''}
      <button class="lp-btn solid lp-full">${up ? 'Create profile' : 'Sign in'}</button>
    </form>
    <div class="lp-or"><span>or</span></div>
    <button class="lp-btn lp-full lp-demo" onclick="completeOnboarding()">Try demo version</button>
    <p class="lp-note" style="text-align:center">Your account is stored on your Pushtibondhu server. Demo version data stays in this browser.</p>
    <p class="lp-switch">${up ? 'Already have a profile?' : 'New here?'} <button class="lp-link" onclick="pbShow('${up ? 'login' : 'signup'}')">${up ? 'Sign in' : 'Sign up'}</button></p>
  </section>`;
}
renderLoginScreen = function () {
  const body = pbAuth ? lpAuth() : `
    <section class="lp-hero">
      <div>
        <span class="lp-pill">Personalized nutrition &amp; health</span>
        <h1>Food guidance that knows your health.</h1>
        <p>Pushtibondhu AI checks every meal, medicine and lab report against your own profile, so you can eat with confidence and bring sharper questions to your doctor.</p>
        <div class="lp-acts">
          <button class="lp-btn solid" onclick="pbShow('signup')">Sign up free</button>
          <button class="lp-btn lp-demo" onclick="completeOnboarding()">Try demo version</button>
        </div>
        <p class="lp-note">No account needed to try the demo.</p>
      </div>
      <div class="lp-art">${LP_MASCOT}<div class="lp-chip">Suitable · Caution · Avoid</div></div>
    </section>
    <section class="lp-sec">
      <h2>Everything in one place</h2>
      <p class="lp-sub">Every feature of the app, at a glance.</p>
      <div class="lp-grid">${LP_FEATURES.map(f => `<div class="lp-w"><div class="lp-ic">${f.icon}</div><h3>${f.t}</h3><p>${f.d}</p></div>`).join('')}</div>
    </section>
    <section class="lp-sec">
      <h2>How it works</h2>
      <div class="lp-grid">${LP_STEPS.map(s => `<div class="lp-step"><b>${s[0]}</b><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('')}</div>
    </section>
    <section class="lp-sec">
      <div class="lp-care"><h3>Use it with care</h3><p>This is information, not a diagnosis or treatment. Never start, stop or change a medicine without your doctor.</p></div>
    </section>
    <footer class="lp-foot">Pushtibondhu AI · Demo mode stores all data locally in your browser.</footer>`;
  return `<div class="lp">${lpTop()}${body}</div>`;
};

function lpMix(hex, t) {
  const n = parseInt(hex.slice(1), 16);
  const m = v => Math.round(v + (255 - v) * t);
  return `rgb(${m(n >> 16 & 255)},${m(n >> 8 & 255)},${m(n & 255)})`;
}
function lpModernBars() {
  if (typeof Chart === 'undefined' || !Array.isArray(charts)) return;
  const pal = ['#8AC95A', '#EE9400', '#7C3AED', '#38BDF8', '#F59E0B', '#F472B6'];
  charts.forEach((c, ci) => {
    if (!c || !c.data || !c.canvas) return;
    let hasBar = false;
    c.data.datasets.forEach((ds, di) => {
      const isBar = ds.type === 'bar' || (!ds.type && c.config.type === 'bar');
      if (!isBar) return;
      hasBar = true;
      const base = (typeof ds.backgroundColor === 'string' && /^#[0-9a-f]{6}$/i.test(ds.backgroundColor))
        ? ds.backgroundColor : pal[(ci + di) % pal.length];
      ds.backgroundColor = cx => {
        const a = cx.chart.chartArea;
        if (!a) return base;
        const g = cx.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom);
        g.addColorStop(0, base);
        g.addColorStop(1, lpMix(base, 0.6));
        return g;
      };
      if (!ds.stack) ds.borderRadius = { topLeft: 12, topRight: 12, bottomLeft: 4, bottomRight: 4 };
      ds.maxBarThickness = 44;
    });
    if (hasBar) {
      c.options.animation = {
        duration: 1100,
        easing: 'easeOutQuart',
        delay: cx => (cx.type === 'data' && cx.mode === 'default') ? cx.dataIndex * 75 + cx.datasetIndex * 140 : 0
      };
      c.update();
    }
  });
}
const _lpInitAnalytics = initAnalyticsCharts;
initAnalyticsCharts = function () { _lpInitAnalytics(); lpModernBars(); };

setTimeout(() => {
  if (!pixabayBatchRunning && APP_CONFIG.PIXABAY_API_KEY) toggleBatchPixabayFetch();
}, 1500);

renderApp();
