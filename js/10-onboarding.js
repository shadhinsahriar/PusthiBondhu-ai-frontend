function _calcSmartTdee(p) {
  const w = Number(p.weightKg) || 68;
  const h = Number(p.heightCm) || 170;
  const a = Number(p.age) || 28;
  const isF = (p.sex || '').toLowerCase() === 'female';
  const bmr = 10 * w + 6.25 * h - 5 * a + (isF ? -161 : 5);
  const mults = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, athlete: 1.9 };
  const mult = mults[(p.activityLevel || 'moderate').toLowerCase()] || 1.55;
  return Math.max(1200, Math.round((bmr * mult) / 10) * 10);
}

function applySmartTargets() {
  const p = state.profile;
  const tdee = _calcSmartTdee(p);
  const goalLoss = (p.goals || []).includes('weight');
  const kcal = goalLoss ? Math.max(1300, tdee - 300) : tdee;
  const prot = Math.round((p.weightKg || 68) * ((p.goals || []).includes('protein') ? 1.8 : 1.4));
  const fat = Math.round((kcal * 0.28) / 9);
  const carb = Math.max(60, Math.round((kcal - prot * 4 - fat * 9) / 4));
  p.targets = {
    ...p.targets,
    kcal, prot, carb, fat,
    waterMl: Math.round(((p.weightKg || 68) * 35) / 50) * 50,
    steps: goalLoss ? 9500 : 8000,
    sleepH: 8.0
  };
  saveState();
  renderApp();
  if (typeof showFluidToast === 'function') {
    showFluidToast({ title: 'Smart Targets Applied!', subtitle: `${kcal} kcal · ${prot}g P · ${carb}g C · ${fat}g F`, icon: 'sparkles' });
  }
}

function quickAddPresetMed(name, dosage, freq, time, notes) {
  if (!state.profile.medications) state.profile.medications = [];
  if (state.profile.medications.some(m => m.name.toLowerCase() === name.toLowerCase())) {
    if (typeof showFluidToast === 'function') showFluidToast({ title: `${name} already added`, subtitle: 'Edit or remove it from the list below.', icon: 'info' });
    return;
  }
  state.profile.medications.push({ id: 'm_' + Date.now(), name, dosage, freq, time, notes });
  saveState();
  renderApp();
  if (typeof showFluidToast === 'function') showFluidToast({ title: `Added ${name}`, subtitle: `${dosage} · ${time}`, icon: 'pill' });
}

function renderOnboarding() {
  const step = state.onboardingStep || 1;
  const p = state.profile;
  const hM = ((p.heightCm || 170) / 100);
  const bmi = hM > 0 ? ((p.weightKg || 68) / (hM * hM)) : 22;
  const bmiLabel = bmi < 18.5 ? ['Underweight', 'bg-[#DCF0FA] text-[#1D5F7F]']
    : bmi < 25 ? ['Healthy Range', 'bg-[#FFE39A] text-[#0E3124]']
    : bmi < 30 ? ['Overweight', 'bg-[#FFF4D6] text-[#6B4A08]']
    : ['Obese Range', 'bg-[#FDEEEC] text-[#A83824]'];
  const estTdee = _calcSmartTdee(p);

  const stepsMeta = [
    { n: 1, title: 'Basics', icon: 'user' },
    { n: 2, title: 'Health', icon: 'heart-pulse' },
    { n: 3, title: 'Meds', icon: 'pill' },
    { n: 4, title: 'Goals', icon: 'target' },
    { n: 5, title: 'Finish', icon: 'sparkles' },
  ];
  const pct = Math.round((step / 5) * 100);

  const allConds = ['T2D','Hypertension','Hypotension','Anemia','PCOS','CKD','Gout','Celiac','Hypothyroidism','Hyperthyroidism','Asthma','IBS'];
  const allAllergies = ['Dairy','Gluten','Peanuts','Shellfish','Eggs','Soy','Tree Nuts','Fish'];
  const dietPrefs = ['Halal','Balanced','Vegetarian','Vegan','Low-Carb','Keto'];
  const activityOpts = [
    { id: 'sedentary', label: 'Sedentary', desc: 'Desk job' },
    { id: 'light', label: 'Light', desc: '1–2x/wk' },
    { id: 'moderate', label: 'Moderate', desc: '3–4x/wk' },
    { id: 'active', label: 'Active', desc: '5+x/wk' },
    { id: 'athlete', label: 'Athlete', desc: 'Daily' },
  ];
  const goalOpts = [
    { id: 'glucose', label: 'Glucose Balance', icon: 'activity' },
    { id: 'iron', label: 'Iron & Energy', icon: 'zap' },
    { id: 'protein', label: 'High Protein', icon: 'dumbbell' },
    { id: 'weight', label: 'Weight Balance', icon: 'scale' },
    { id: 'heart', label: 'Heart Health', icon: 'heart' },
    { id: 'gut', label: 'Gut Comfort', icon: 'leaf' },
  ];
  const medPresets = [
    ['Metformin', '500 mg', 'Once daily', 'With dinner', 'Glucose management'],
    ['Ferrous Sulfate', '325 mg', 'Once daily', 'Morning (away from tea)', 'Pair with Vitamin C'],
    ['Vitamin D3', '2000 IU', 'Once daily', 'With meal', 'Bone & immunity support'],
    ['Amlodipine', '5 mg', 'Once daily', 'Morning', 'Blood pressure support'],
  ];

  return `
  <div class="min-h-screen py-6 px-4 sm:px-6 flex flex-col justify-start">
    <div class="max-w-3xl mx-auto w-full space-y-5">

      <div class="flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-2xl bg-[#0E3124] text-[#FFE39A] flex items-center justify-center shadow-sm">
            <i data-lucide="sprout" class="w-5 h-5"></i>
          </div>
          <div>
            <div class="font-display font-extrabold text-base text-[#0E3124]  leading-none">Pushtibondhu AI</div>
            <div class="text-[11px] text-[#6E7A82] mt-0.5">Quick Profile Setup · Step ${step} of 5</div>
          </div>
        </div>
        <button onclick="completeOnboarding()" class="px-3.5 py-1.5 rounded-full bg-white  border border-[#EDE2C8]  text-xs font-bold text-[#6E7A82] hover:text-[#0E3124]  shadow-sm transition-colors">Skip →</button>
      </div>

      <div class="rounded-[24px] bg-white  border border-[#EFE5CE]  p-3 shadow-sm space-y-2.5">
        <div class="h-2 rounded-full bg-[#F5EDD9]  overflow-hidden">
          <div class="h-full rounded-full bg-gradient-to-r from-[#8ED8CF] via-[#FFE39A] to-[#EE9400] transition-all duration-500" style="width:${pct}%"></div>
        </div>
        <div class="grid grid-cols-5 gap-1.5">
          ${stepsMeta.map(st => {
            const active = st.n === step;
            const done = st.n < step;
            return `<button onclick="state.onboardingStep=${st.n};saveState();renderApp();" class="flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 px-1 rounded-2xl text-[11px] font-bold transition-all ${active ? 'bg-[#0E3124] text-[#FFE39A] shadow-sm' : done ? 'bg-[#FFF0C2] text-[#2B4610]' : 'text-[#6E7A82] hover:bg-[#F6ECCF] '}">
              <i data-lucide="${done ? 'check' : st.icon}" class="w-3.5 h-3.5 shrink-0"></i>
              <span class="hidden sm:inline">${st.title}</span>
            </button>`;
          }).join('')}
        </div>
      </div>

      <div class="ob-card rounded-[30px] bg-white  border border-[#EFE5CE]  p-6 sm:p-8 shadow-sm modal-in">
        ${step === 1 ? `
          <div class="space-y-6">
            <div>
              <h2 class="font-display text-2xl font-extrabold text-[#0E3124] ">Tell us about you</h2>
              <p class="text-xs text-[#6E7A82] mt-1">Slide or tap — we calculate your BMI &amp; daily calorie estimate live.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
              <div class="md:col-span-7 space-y-4">
                <div>
                  <label class="text-[11px] font-bold text-[#6E7A82] uppercase tracking-wider">Display Name</label>
                  <input value="${escapeHtml(p.name || '')}" oninput="state.profile.name=this.value;saveState();" placeholder="Mr Orion" class="mt-1.5 w-full px-4 py-2.5 rounded-2xl bg-[#F6ECCF]  border border-[#EDE2C8]  text-sm font-semibold outline-none focus:ring-2 focus:ring-[#FFE39A]">
                </div>
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="text-[11px] font-bold text-[#6E7A82] uppercase tracking-wider">Age</label>
                    <input type="number" min="10" max="110" value="${p.age || 28}" onchange="state.profile.age=Math.max(10,Number(this.value)||28);saveState();renderApp();" class="mt-1.5 w-full px-4 py-2.5 rounded-2xl bg-[#F6ECCF]  border border-[#EDE2C8]  text-sm font-bold outline-none tabular-nums">
                  </div>
                  <div>
                    <label class="text-[11px] font-bold text-[#6E7A82] uppercase tracking-wider">Sex</label>
                    <div class="grid grid-cols-2 gap-1.5 mt-1.5">
                      ${['Male','Female'].map(sx => `<button onclick="state.profile.sex='${sx}';saveState();renderApp();" class="py-2.5 rounded-2xl text-xs font-bold transition-all ${(p.sex||'Male')===sx ? 'bg-[#0E3124] text-[#FFE39A]' : 'bg-[#F6ECCF]  text-[#6E7A82]'}">${sx}</button>`).join('')}
                    </div>
                  </div>
                </div>
                <div>
                  <div class="flex justify-between text-xs font-bold mb-1.5"><span class="text-[#6E7A82]">Height</span><span id="obHeightOut" class="text-[#0E3124]  tabular-nums">${p.heightCm || 170} cm</span></div>
                  <input type="range" min="120" max="220" value="${p.heightCm || 170}" oninput="state.profile.heightCm=Number(this.value);saveState();updateObLiveMetrics();" class="w-full intake-slider">
                </div>
                <div>
                  <div class="flex justify-between text-xs font-bold mb-1.5"><span class="text-[#6E7A82]">Weight</span><span id="obWeightOut" class="text-[#0E3124]  tabular-nums">${p.weightKg || 68} kg</span></div>
                  <input type="range" min="35" max="160" step="0.5" value="${p.weightKg || 68}" oninput="state.profile.weightKg=Number(this.value);saveState();updateObLiveMetrics();" class="w-full intake-slider">
                </div>
              </div>

              <div class="md:col-span-5 rounded-[24px] bg-[#0E3124] text-white p-5 flex flex-col justify-between gap-4">
                <div>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-[#A9B4BC]">Live Preview</span>
                  <div id="obBmiOut" class="font-display text-4xl font-extrabold text-white mt-1 tabular-nums">${bmi.toFixed(1)}</div>
                  <div class="text-xs text-[#A9B4BC]">Body Mass Index (BMI)</div>
                  <span id="obBmiBadge" class="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${bmiLabel[1]}">${bmiLabel[0]}</span>
                </div>
                <div class="pt-3 border-t border-white/10">
                  <div class="text-[10px] text-[#A9B4BC]">Estimated Daily Need</div>
                  <div class="font-display text-2xl font-extrabold text-[#FFE39A] tabular-nums"><span id="obTdeeOut">${estTdee}</span> <span class="text-xs font-medium text-white">kcal/day</span></div>
                </div>
              </div>
            </div>

            <div>
              <label class="text-[11px] font-bold text-[#6E7A82] uppercase tracking-wider">Activity Level</label>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-2">
                ${activityOpts.map(a => `<button onclick="state.profile.activityLevel='${a.id}';saveState();renderApp();" class="p-2.5 rounded-2xl border text-center transition-all ${(p.activityLevel||'moderate')===a.id ? 'bg-[#FFE39A] border-[#A7E668] text-[#0E3124] shadow-sm' : 'bg-[#FEFAF0]  border-[#EFE5CE]  text-[#6E7A82]'}">
                  <div class="text-xs font-extrabold">${a.label}</div>
                  <div class="text-[10px] opacity-75">${a.desc}</div>
                </button>`).join('')}
              </div>
            </div>
          </div>
        ` : step === 2 ? `
          <div class="space-y-6">
            <div>
              <h2 class="font-display text-2xl font-extrabold text-[#0E3124] ">Health &amp; Allergies</h2>
              <p class="text-xs text-[#6E7A82] mt-1">Tap anything that applies — food verdicts adapt instantly.</p>
            </div>
            <div>
              <div class="text-[11px] font-bold text-[#6E7A82] uppercase tracking-wider mb-2">Conditions (${(p.conditions||[]).length} selected)</div>
              <div class="flex flex-wrap gap-2">
                ${allConds.map(c => {
                  const on = (p.conditions||[]).includes(c);
                  return `<button onclick="toggleArr('conditions','${c}')" class="px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${on ? 'bg-[#0E3124] text-[#FFE39A] border-[#0E3124]' : 'bg-[#F6ECCF]  text-[#4A555C]  border-[#EDE2C8]  hover:border-[#8AC95A]'}">${on ? '✓ ' : ''}${c}</button>`;
                }).join('')}
              </div>
            </div>
            <div>
              <div class="text-[11px] font-bold text-[#6E7A82] uppercase tracking-wider mb-2">Food Allergies (${(p.allergies||[]).length} selected)</div>
              <div class="flex flex-wrap gap-2">
                ${allAllergies.map(a => {
                  const on = (p.allergies||[]).includes(a);
                  return `<button onclick="toggleArr('allergies','${a}')" class="px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${on ? 'bg-[#FDEEEC] text-[#A83824] border-[#F2BCB6]' : 'bg-[#F6ECCF]  text-[#4A555C]  border-[#EDE2C8]  hover:border-[#F2BCB6]'}">${on ? '✕ ' : ''}${a}</button>`;
                }).join('')}
              </div>
            </div>
            <div>
              <div class="text-[11px] font-bold text-[#6E7A82] uppercase tracking-wider mb-2">Dietary Preference</div>
              <div class="flex flex-wrap gap-2">
                ${dietPrefs.map(d => {
                  const on = (p.dietaryPreference||'Halal') === d;
                  return `<button onclick="state.profile.dietaryPreference='${d}';saveState();renderApp();" class="px-4 py-2 rounded-full text-xs font-bold border transition-all ${on ? 'bg-[#DCF0FA] text-[#1D5F7F] border-[#8ED8CF]' : 'bg-[#F6ECCF]  text-[#6E7A82] border-[#EDE2C8] '}">${d}</button>`;
                }).join('')}
              </div>
            </div>
          </div>
        ` : step === 3 ? `
          <div class="space-y-5">
            <div>
              <h2 class="font-display text-2xl font-extrabold text-[#0E3124] ">Prescribed Medications</h2>
              <p class="text-xs text-[#6E7A82] mt-1">Tap a quick preset or add your own — shown on your Home checklist.</p>
            </div>
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wider text-[#6E7A82] mb-2">Quick Add Common</div>
              <div class="flex flex-wrap gap-2">
                ${medPresets.map(([nm, ds, fr, tm, nt]) => `
                  <button onclick="quickAddPresetMed('${nm}','${ds}','${fr}','${tm}','${nt}')" class="px-3 py-1.5 rounded-full bg-[#DCF0FA] hover:bg-[#C6E7F8] text-[#1D5F7F] text-xs font-bold transition-colors">+ ${nm} (${ds})</button>
                `).join('')}
              </div>
            </div>
            <div class="space-y-2">
              ${(p.medications||[]).length === 0 ? `<div class="text-xs text-[#6E7A82] border border-dashed border-[#E8DABA] rounded-2xl p-5 text-center">No medications listed yet.</div>` :
                (p.medications||[]).map(m => `
                  <div class="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FEFAF0]  border border-[#EFE5CE] ">
                    <div>
                      <div class="text-xs font-extrabold text-[#0E3124] ">${escapeHtml(m.name)} <span class="text-[#1D5F7F] font-bold">· ${escapeHtml(m.dosage)}</span></div>
                      <div class="text-[10px] text-[#6E7A82]">${escapeHtml(m.freq || 'Daily')} · ${escapeHtml(m.time || '')}</div>
                    </div>
                    <button onclick="deleteMed('${m.id}')" class="w-8 h-8 rounded-full hover:bg-[#FDEEEC] text-[#6E7A82] hover:text-[#A83824] flex items-center justify-center"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </div>`).join('')}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-[#F2E9D3] ">
              <input id="medName" placeholder="Medication name" class="px-3.5 py-2.5 rounded-2xl bg-[#F6ECCF]  border border-[#EDE2C8]  text-xs outline-none">
              <input id="medDose" placeholder="Dosage (e.g. 500 mg)" class="px-3.5 py-2.5 rounded-2xl bg-[#F6ECCF]  border border-[#EDE2C8]  text-xs outline-none">
              <input id="medFreq" placeholder="Frequency (e.g. Once daily)" class="px-3.5 py-2.5 rounded-2xl bg-[#F6ECCF]  border border-[#EDE2C8]  text-xs outline-none">
              <input id="medTime" placeholder="Timing (e.g. With dinner)" class="px-3.5 py-2.5 rounded-2xl bg-[#F6ECCF]  border border-[#EDE2C8]  text-xs outline-none">
              <input id="medNotes" placeholder="Notes (e.g. Avoid tea)" class="sm:col-span-2 px-3.5 py-2.5 rounded-2xl bg-[#F6ECCF]  border border-[#EDE2C8]  text-xs outline-none">
            </div>
            <button onclick="addMedFromForm()" class="px-4 py-2 rounded-full bg-[#0E3124] text-[#FFE39A] text-xs font-bold">+ Add Medication</button>
          </div>
        ` : step === 4 ? `
          <div class="space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 class="font-display text-2xl font-extrabold text-[#0E3124] ">Goals &amp; Daily Targets</h2>
                <p class="text-xs text-[#6E7A82] mt-1">Pick focus areas, then auto-calculate your daily macro plan.</p>
              </div>
              <button onclick="applySmartTargets()" class="px-4 py-2 rounded-full bg-[#FFE39A] hover:bg-[#FFD66B] text-[#0E3124] text-xs font-extrabold flex items-center gap-1.5 shadow-sm self-start">
                <span class="ai-orb">${LP_MASCOT}</span>Auto-Calculate
              </button>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              ${goalOpts.map(g => {
                const on = (p.goals||[]).includes(g.id);
                return `<button onclick="toggleArr('goals','${g.id}')" class="p-3.5 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${on ? 'bg-[#0E3124] text-[#FFE39A] border-[#0E3124]' : 'bg-[#F6ECCF]  text-[#0E3124]  border-[#EDE2C8]  hover:border-[#8AC95A]'}">
                  <i data-lucide="${g.icon}" class="w-4 h-4 shrink-0"></i>
                  <span class="text-xs font-bold">${g.label}</span>
                </button>`;
              }).join('')}
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${[
                ['Calories', 'kcal', 'kcal'],
                ['Protein', 'prot', 'g'],
                ['Carbs', 'carb', 'g'],
                ['Fats', 'fat', 'g']
              ].map(([lbl, key, unit]) => `
                <div class="p-3.5 rounded-2xl bg-[#FEFAF0]  border border-[#EFE5CE] ">
                  <label class="text-[10px] font-bold uppercase text-[#6E7A82]">${lbl} (${unit})</label>
                  <input type="number" value="${p.targets[key]}" onchange="state.profile.targets.${key}=Math.max(10,Number(this.value)||0);saveState();" class="mt-1 w-full bg-transparent font-display text-xl font-extrabold text-[#0E3124]  outline-none tabular-nums">
                </div>`).join('')}
            </div>
          </div>
        ` : `
          <div class="space-y-6">
            <div class="text-center">
              <div class="w-16 h-16 rounded-3xl bg-[#FFE39A] text-[#0E3124] mx-auto flex items-center justify-center shadow-md mb-3">
                <i data-lucide="party-popper" class="w-8 h-8"></i>
              </div>
              <h2 class="font-display text-2xl font-extrabold text-[#0E3124] ">You're all set, ${escapeHtml((p.name||'Mr Orion').split(' ')[0])}!</h2>
              <p class="text-xs text-[#6E7A82] mt-1">Review your personalized nutrition profile before launching the dashboard.</p>
            </div>
            <div class="rounded-[24px] bg-[#0E3124] text-white p-6 space-y-4">
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  ${avatarHtml(p, 'w-12 h-12 text-sm')}
                  <div>
                    <div class="font-display font-extrabold text-base">${escapeHtml(p.name || 'Mr Orion')}</div>
                    <div class="text-xs text-[#A9B4BC]">${p.age || 28} yrs · ${p.heightCm || 170} cm · ${p.weightKg || 68} kg · BMI ${bmi.toFixed(1)}</div>
                  </div>
                </div>
                <span class="px-3 py-1 rounded-full bg-[#FFE39A] text-[#0E3124] text-xs font-extrabold">${p.targets.kcal} kcal</span>
              </div>
              <div class="grid grid-cols-3 gap-2 text-center pt-3 border-t border-white/10">
                <div class="p-2.5 rounded-2xl bg-white/10"><div class="text-[10px] text-[#A9B4BC]">Conditions</div><div class="font-extrabold text-sm">${(p.conditions||[]).length}</div></div>
                <div class="p-2.5 rounded-2xl bg-white/10"><div class="text-[10px] text-[#A9B4BC]">Medications</div><div class="font-extrabold text-sm">${(p.medications||[]).length}</div></div>
                <div class="p-2.5 rounded-2xl bg-white/10"><div class="text-[10px] text-[#A9B4BC]">Goals</div><div class="font-extrabold text-sm">${(p.goals||[]).length}</div></div>
              </div>
            </div>
          </div>
        `}

        <div class="ob-foot flex items-center justify-between gap-3 pt-4 border-t border-[#F2E9D3] ">
          <button onclick="state.onboardingStep=Math.max(1,state.onboardingStep-1);renderApp();" class="px-5 py-2.5 rounded-full text-xs font-bold text-[#6E7A82] hover:bg-[#F6ECCF]  ${step===1?'invisible':''}">← Back</button>
          ${step < 5
            ? `<button onclick="state.onboardingStep++;saveState();renderApp();" class="px-6 py-2.5 rounded-full bg-[#0E3124] hover:bg-[#164A36] text-[#FFE39A] text-xs font-extrabold shadow-md transition-all">Next Step →</button>`
            : `<button onclick="completeOnboarding();if(typeof showFluidToast==='function')showFluidToast({title:'Profile Ready!',subtitle:'Welcome to Pushtibondhu AI, '+escapeHtml(state.profile.name||'Mr Orion')+'.',icon:'sparkles'});" class="px-7 py-3 rounded-full bg-[#FFE39A] hover:bg-[#FFD66B] text-[#0E3124] text-xs font-extrabold shadow-md transition-all">Complete &amp; Open Dashboard →</button>`}
        </div>
      </div>
    </div>
  </div>`;
}

function toggleArr(field, val) {
  const arr = state.profile[field];
  const i = arr.indexOf(val);
  if (i >= 0) arr.splice(i, 1); else arr.push(val);
  saveState(); renderApp();
}
function addMedFromForm() {
  const name = document.getElementById('medName').value.trim();
  if (!name) return;
  state.profile.medications.push({
    id: 'm' + Date.now(), name,
    dosage: document.getElementById('medDose').value.trim() || 'As directed',
    freq: document.getElementById('medFreq').value.trim() || 'Daily',
    time: document.getElementById('medTime').value.trim() || 'Anytime',
    notes: document.getElementById('medNotes').value.trim(),
  });
  saveState(); renderApp();
}
function deleteMed(id) {
  state.profile.medications = state.profile.medications.filter(m => m.id !== id);
  saveState(); renderApp();
}
