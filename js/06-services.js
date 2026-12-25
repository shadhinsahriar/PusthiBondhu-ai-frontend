const Service = {
  dayLogs(d) { return state.logs[d] || []; },
  dayTotals(d) {
    const t = { kcal: 0, prot: 0, carb: 0, fat: 0, fiber: 0, iron: 0, cal: 0, sod: 0, vitC: 0 };
    this.dayLogs(d).forEach(l => {
      const f = FOOD_MAP.get(l.foodId); if (!f) return;
      const m = l.grams / 100;
      t.kcal += f.kcal * m; t.prot += f.prot * m; t.carb += f.carb * m; t.fat += f.fat * m;
      t.fiber += (f.fiber || 0) * m; t.iron += (f.iron || 0) * m; t.cal += (f.cal || 0) * m;
      t.sod += (f.sod || 0) * m; t.vitC += (f.vitC || 0) * m;
    });
    return t;
  },
  dayLife(d) { return state.lifestyle[d] || { waterMl: 1200, steps: 4500, sleepH: 7.0, sleepQuality: 78, exerciseMin: 20, weightKg: state.profile.weightKg }; },
  addLog(foodId, meal, grams) {
    const d = state.selectedDate;
    if (!state.logs[d]) state.logs[d] = [];
    state.logs[d].push({ uid: 'l' + Date.now() + Math.random().toString(36).slice(2, 5), foodId, meal, grams: Math.max(5, Number(grams) || 100) });
    saveState();
    const f = FOOD_MAP.get(foodId);
    toast(`Added ${f ? f.name : 'food'} (${grams}g) to ${meal}`);
    renderApp();
  },
  removeLog(uid) {
    const d = state.selectedDate;
    state.logs[d] = (state.logs[d] || []).filter(x => x.uid !== uid);
    saveState(); toast('Food removed from log'); renderApp();
  },
  updateLog(uid, patch) {
    const item = (state.logs[state.selectedDate] || []).find(x => x.uid === uid);
    if (item) { Object.assign(item, patch); saveState(); renderApp(); }
  },
  aiReply(text) {
    const q = text.toLowerCase();
    const t = this.dayTotals(state.selectedDate);
    const tgt = state.profile.targets;
    const conds = state.profile.conditions.join(', ') || 'none listed';
    if (q.includes('banana')) {
      const f = FOOD_MAP.get('M00381');
      const s = evaluateSuitability(f, state.profile);
      return { text: `**${f.name}** is rated **${s.label}** for your profile (${conds}). It has **${f.kcal} kcal** and **${f.carb}g carbs** per 100g. Pairing a smaller portion with **Greek Yogurt** or **Almond (Raw)** helps moderate post-meal glucose response.`, foodIds: ['M00381', 'M00493', 'M00509'] };
    }
    if (q.includes('rice')) {
      return { text: `Measured portions of **Basmati Rice** or **Aromatic White Rice** pair best with **Rohu Fish**, **Okra**, and **Red Lentil** to balance carbohydrates with protein and fiber.`, foodIds: ['M00194', 'M00347', 'M00578'] };
    }
    if (q.includes('protein')) {
      return { text: `You've logged **${Math.round(t.prot)}g / ${tgt.prot}g** protein today. Here are high-protein options from your food database with verified photos:`, foodIds: ['M00450', 'M00347', 'M00255'] };
    }
    if (q.includes('blood') || q.includes('report') || q.includes('lab')) {
      const r = state.reports[0];
      return { text: `Your latest **${r.date}** report (**${r.lab}**) shows HbA1c **6.1%**, Hemoglobin **11.4 g/dL**, and Vitamin D **24 ng/mL**. These are informational demo values — always confirm clinical interpretation with your doctor.`, foodIds: ['M00710', 'M00347', 'M00400'] };
    }
    if (q.includes('tea') || q.includes('coffee') || q.includes('iron')) {
      return { text: `Since you listed **Ferrous Sulfate / Iron**, try separating **Black Tea** or **Coffee** by 1–2 hours from your supplement. Pair iron-rich foods like **Indian spinach** with Vitamin C-rich **Guava**.`, foodIds: ['M00710', 'M00400', 'M00174'] };
    }
    return { text: `Today's totals: **${Math.round(t.kcal)} / ${tgt.kcal} kcal**, **${Math.round(t.prot)}g protein**, **${Math.round(t.carb)}g carbs**, **${Math.round(t.fat)}g fat**, **${t.iron.toFixed(1)} mg iron**. Try asking about *rice*, *bananas*, *high-protein meals*, *iron & tea*, or *your latest blood report*.`, foodIds: ['M00347', 'M00096', 'M00578'] };
  },
  analytics(period) {
    const t = this.dayTotals(state.selectedDate);
    const l = this.dayLife(state.selectedDate);
    const tgt = state.profile.targets || { kcal: 1850, prot: 105, carb: 195, fat: 62, waterMl: 2500, steps: 8000, sleepH: 8.0 };
    const burnedToday = (typeof getTodayBurnedKcal === 'function') ? getTodayBurnedKcal() : 280;
    const workoutMinsToday = (typeof getTodayWorkouts === 'function' ? getTodayWorkouts().reduce((a, w) => a + (w.minutes || 0), 0) : 0) || l.exerciseMin || 35;
    const meds = (state.profile && state.profile.medications) ? state.profile.medications : [];
    const medsMap = (state.medsTaken && state.medsTaken[state.selectedDate]) ? state.medsTaken[state.selectedDate] : {};
    const medsDone = meds.length ? Math.round((meds.filter(m => medsMap[m.id]).length / meds.length) * 100) : 100;

    let data;
    if (period === 'daily') {
      const slH = +(l.sleepH || 7.4).toFixed(1);
      data = {
        period: 'daily',
        titleTag: 'Today · Hourly Snapshot',
        labels: ['8 AM', '10 AM', '1 PM', '4 PM', '7 PM', '9 PM'],
        kcal: [Math.round(t.kcal * 0.24), Math.round(t.kcal * 0.06), Math.round(t.kcal * 0.34), Math.round(t.kcal * 0.14), Math.round(t.kcal * 0.19), Math.round(t.kcal * 0.03)],
        burn: [45, 72, 128, Math.round(burnedToday * 0.42 + 40), Math.round(burnedToday * 0.38 + 30), 22],
        workoutMin: [10, 12, 15, Math.round(workoutMinsToday * 0.55), Math.round(workoutMinsToday * 0.45), 5],
        prot: [Math.round(t.prot * 0.24), 4, Math.round(t.prot * 0.34), 10, Math.round(t.prot * 0.26), 2],
        carb: [Math.round(t.carb * 0.26), 8, Math.round(t.carb * 0.36), 14, Math.round(t.carb * 0.16), 3],
        fat: [Math.round(t.fat * 0.25), 2, Math.round(t.fat * 0.32), 11, Math.round(t.fat * 0.24), 1],
        fiber: [5, 1, 9, 4, 6, 1],
        water: [250, 600, 1050, Math.min(tgt.waterMl, Math.round(l.waterMl * 0.85)), Math.round(l.waterMl), Math.round(l.waterMl)],
        sleep: [slH, slH, slH, slH, slH, slH],
        sleepLabels: ['11 PM', '12 AM', '2 AM', '4 AM', '5 AM', '6:30 AM'],
        sleepDeep: [0.3, 0.9, 0.7, 0.3, 0.1, 0.0],
        sleepRem: [0.0, 0.1, 0.4, 0.6, 0.5, 0.3],
        sleepLight: [0.7, 0.4, 0.6, 0.7, 0.6, 0.5],
        sleepQuality: [78, 92, 88, 86, 82, 84],
        steps: [420, 1680, 3120, Math.round(l.steps * 0.72), Math.round(l.steps * 0.92), Math.round(l.steps)],
        weight: [l.weightKg, l.weightKg, l.weightKg, l.weightKg, l.weightKg, l.weightKg],
        medsAdherence: [medsDone, medsDone, medsDone, medsDone, medsDone, medsDone],
        targetKcal: tgt.kcal,
        targetWater: tgt.waterMl,
        targetSleep: tgt.sleepH,
        summary: `Today sits at **${Math.round(t.kcal)} / ${tgt.kcal} kcal**, **${burnedToday} kcal** burned (${workoutMinsToday} min), **${slH}h** sleep, and **${l.waterMl} mL** water.`
      };
    } else if (period === 'monthly') {
      data = {
        period: 'monthly',
        titleTag: 'Last 4 Weeks · Monthly Report',
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        kcal: [1930, 1880, 1840, Math.round((1795 + t.kcal) / 2)],
        burn: [290, 335, 368, Math.round(350 + burnedToday * 0.25)],
        workoutMin: [145, 172, 195, 210 + Math.round(workoutMinsToday * 0.5)],
        prot: [88, 95, 101, Math.max(98, Math.round(t.prot))],
        carb: [226, 209, 195, Math.round((184 + t.carb) / 2)],
        fat: [66, 63, 60, Math.round((57 + t.fat) / 2)],
        fiber: [21, 24, 27, 29],
        water: [1950, 2120, 2240, Math.max(2280, l.waterMl)],
        sleep: [6.8, 7.1, 7.3, +(Math.max(7.2, l.sleepH)).toFixed(1)],
        sleepLabels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        sleepDeep: [1.4, 1.6, 1.7, 1.8],
        sleepRem: [1.5, 1.6, 1.7, 1.8],
        sleepLight: [3.9, 3.9, 3.9, 3.8],
        sleepQuality: [76, 80, 84, Math.max(82, l.sleepQuality || 84)],
        steps: [6150, 6890, 7420, Math.max(7500, l.steps)],
        weight: [65.7, 65.2, 64.9, l.weightKg],
        medsAdherence: [86, 91, 95, Math.max(92, medsDone)],
        targetKcal: tgt.kcal,
        targetWater: tgt.waterMl,
        targetSleep: tgt.sleepH,
        summary: `Monthly protein rose **+19%**, sleep improved from **6.8h → ${Math.max(7.2, l.sleepH).toFixed(1)}h**, and workouts trended steadily upward.`
      };
    } else {
      data = {
        period: 'weekly',
        titleTag: 'Last 7 Days · Weekly Report',
        labels: ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
        kcal: [1880, 1960, 1810, 1790, 1840, 1765, Math.round(t.kcal)],
        burn: [310, 420, 245, 360, 295, 410, Math.max(120, burnedToday || 315)],
        workoutMin: [35, 52, 28, 45, 32, 48, workoutMinsToday],
        prot: [96, 101, 98, 104, 102, 108, Math.round(t.prot)],
        carb: [204, 218, 192, 185, 191, 178, Math.round(t.carb)],
        fat: [61, 65, 58, 56, 60, 55, Math.round(t.fat)],
        fiber: [22, 25, 24, 28, 26, 30, Math.round(t.fiber || 24)],
        water: [2150, 2300, 2000, 2400, 2000, 2250, l.waterMl],
        sleep: [7.1, 7.6, 6.9, 7.5, 6.9, 7.8, l.sleepH],
        sleepLabels: ['Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu'],
        sleepDeep: [1.5, 1.8, 1.4, 1.7, 1.4, 1.9, +(l.sleepH * 0.24).toFixed(1)],
        sleepRem: [1.6, 1.8, 1.5, 1.7, 1.6, 1.9, +(l.sleepH * 0.25).toFixed(1)],
        sleepLight: [4.0, 4.0, 4.0, 4.1, 3.9, 4.0, +(l.sleepH * 0.51).toFixed(1)],
        sleepQuality: [80, 86, 75, 85, 76, 89, l.sleepQuality || 84],
        steps: [7240, 8450, 6910, 8120, 7150, 8910, l.steps],
        weight: [64.9, 64.8, 64.8, 64.7, 64.7, 64.6, l.weightKg],
        medsAdherence: [100, 100, 50, 100, 100, 100, medsDone],
        targetKcal: tgt.kcal,
        targetWater: tgt.waterMl,
        targetSleep: tgt.sleepH,
        summary: `Weekly steps averaged **7,600+/day**, sleep quality held above **82%**, and protein stayed aligned with your **${tgt.prot}g** target.`
      };
    }

    const avg = arr => arr.reduce((a, b) => a + b, 0) / Math.max(1, arr.length);
    data.avgKcal = Math.round(period === 'daily' ? t.kcal : avg(data.kcal));
    data.avgBurn = Math.round(period === 'daily' ? burnedToday : avg(data.burn));
    data.totalWorkoutMin = period === 'daily' ? workoutMinsToday : Math.round(data.workoutMin.reduce((a, b) => a + b, 0));
    data.avgSleep = +(period === 'daily' ? (l.sleepH || 7.4) : avg(data.sleep)).toFixed(1);
    data.avgSleepQuality = Math.round(avg(data.sleepQuality));
    data.avgWater = Math.round(period === 'daily' ? l.waterMl : avg(data.water));
    data.avgSteps = Math.round(period === 'daily' ? l.steps : avg(data.steps));
    data.avgProt = Math.round(period === 'daily' ? t.prot : avg(data.prot));
    data.avgMeds = Math.round(avg(data.medsAdherence));
    data.radarScores = [
      Math.min(100, Math.round((data.avgProt / Math.max(1, tgt.prot)) * 100)),
      Math.min(100, Math.round((data.avgSleep / Math.max(1, tgt.sleepH)) * 100)),
      Math.min(100, Math.round((data.avgBurn / 380) * 100)),
      Math.min(100, Math.round((data.avgWater / Math.max(1, tgt.waterMl)) * 100)),
      Math.min(100, Math.round((data.avgSteps / Math.max(1, tgt.steps)) * 100)),
      Math.min(100, data.avgMeds)
    ];
    return data;
  }
};
