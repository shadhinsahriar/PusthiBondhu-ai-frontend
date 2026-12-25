const Units = {
  weight(kg, u) { return u === 'lb' ? `${(kg * 2.20462).toFixed(1)} lb` : `${Number(kg).toFixed(1)} kg`; },
  toKg(v, u) { const n = parseFloat(v); if (isNaN(n) || n <= 0) return 64.5; return u === 'lb' ? n / 2.20462 : n; },
  height(cm, u) {
    if (u === 'ft') { const ti = cm / 2.54; return `${Math.floor(ti/12)}'${Math.round(ti%12)}"`; }
    return `${Math.round(cm)} cm`;
  },
  water(ml, u) {
    if (u === 'L') return `${(ml/1000).toFixed(2)} L`;
    if (u === 'oz') return `${Math.round(ml/29.5735)} fl oz`;
    return `${Math.round(ml)} mL`;
  }
};

function parseHealthTags(str) {
  const res = { safe: [], restrict: [], avoid: [] };
  if (!str) return res;
  str.split(';').forEach(part => {
    const [k, v] = part.split(':');
    if (!k || !v) return;
    const key = k.trim().toLowerCase();
    if (res[key]) res[key] = v.split(',').map(x => x.trim()).filter(Boolean);
  });
  return res;
}

function evaluateSuitability(food, profile) {
  const conds = profile.conditions || [];
  const allergies = profile.allergies || [];
  const intolerances = profile.intolerances || [];
  if (conds.length === 0 && allergies.length === 0 && intolerances.length === 0) {
    return {
      status: 'insufficient', label: 'Insufficient Info',
      badge: 'bg-slate-100 text-slate-600  ',
      dot: 'bg-slate-400',
      reasons: ['Add your medical conditions, allergies, or intolerances in Profile to unlock personalized suitability checks.']
    };
  }
  const tags = parseHealthTags(food.healthTags);
  const reasons = [];
  let level = 0;

  const foodAl = (food.allergens || '').toLowerCase();
  for (const al of allergies) {
    const token = al.toLowerCase().split(' ')[0];
    if (foodAl && foodAl !== 'no known allergens' && foodAl.includes(token)) {
      level = 2;
      reasons.push(`Contains your listed allergen: ${al}.`);
    }
  }

  if (intolerances.includes('Lactose') && foodAl.includes('milk')) {
    level = Math.max(level, 1);
    reasons.push('Contains dairy — consider lactose tolerance when consuming.');
  }

  const checkCodes = conds.map(c => c === 'T1D' ? 'T2D' : c);
  const avoids = [], restricts = [], safes = [];
  for (const c of checkCodes) {
    if (tags.avoid.includes(c)) { level = 2; avoids.push(c); }
    else if (tags.restrict.includes(c)) { level = Math.max(level, 1); restricts.push(c); }
    else if (tags.safe.includes(c)) safes.push(c);
  }
  if (avoids.length) reasons.push(`Flagged "avoid" in Food-db for: ${[...new Set(avoids)].join(', ')}.`);
  if (restricts.length) reasons.push(`Marked "caution / moderate" in Food-db for: ${[...new Set(restricts)].join(', ')}.`);

  if ((conds.includes('T2D') || conds.includes('T1D')) && food.carb >= 35 && (food.fiber === null || food.fiber < 4)) {
    level = Math.max(level, 1);
    reasons.push(`Higher carbohydrate content (${food.carb}g/100g) with modest fiber — manage portion size for blood sugar.`);
  }
  if ((conds.includes('Hypertension') || conds.includes('HeartDisease')) && food.sod !== null && food.sod >= 400) {
    level = Math.max(level, 1);
    reasons.push(`Elevated sodium (${food.sod} mg/100g) — moderate for blood pressure and heart health.`);
  }
  if (conds.includes('Anemia') && food.iron !== null && food.iron >= 2.0) {
    reasons.push(`Notable iron source (${food.iron} mg/100g) — supportive for dietary iron intake.`);
  }

  const medsText = (profile.medications || []).map(m => m.name.toLowerCase()).join(' ');
  if (medsText.includes('iron') || medsText.includes('ferrous')) {
    if (food.name.toLowerCase().includes('tea') || food.name.toLowerCase().includes('coffee')) {
      level = Math.max(level, 1);
      reasons.push('Medication note: Tea/coffee tannins can reduce iron supplement absorption if taken together — separate by 1–2 hours.');
    }
  }
  if (safes.length && level === 0) reasons.unshift(`Listed suitable in Food-db for: ${[...new Set(safes)].join(', ')}.`);
  if (!reasons.length) reasons.push('No conflicts found with your saved profile, allergies, or medications.');

  if (level === 2) return { status: 'avoid', label: 'Not recommended', badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200   ', dot: 'bg-rose-500', reasons };
  if (level === 1) return { status: 'caution', label: 'Caution', badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200   ', dot: 'bg-amber-500', reasons };
  return { status: 'suitable', label: 'Suitable', badge: 'bg-[#EBF8DB] text-[#0E3124] ring-1 ring-emerald-200   ', dot: 'bg-[#8AC95A]', reasons };
}

function generateAiSuggestion(food, profile) {
  const s = evaluateSuitability(food, profile);
  const t = (typeof Service !== 'undefined' && state) ? Service.dayTotals(state.selectedDate) : { kcal: 0, prot: 0 };
  const tgt = (profile && profile.targets) ? profile.targets : { kcal: 1850, prot: 105 };
  const servG = food.servG || 100;
  const servScale = servG / 100;
  const servKcal = Math.round((food.kcal || 0) * servScale);
  const servProt = Number(((food.prot || 0) * servScale).toFixed(1));
  const remKcal = Math.max(0, Math.round(tgt.kcal - t.kcal));
  const remProt = Math.max(0, Math.round(tgt.prot - t.prot));
  const conds = profile.conditions || [];
  const tips = [];

  if (s.status === 'avoid') {
    tips.push('Consider choosing a lower-risk alternative with similar protein or flavor.');
    if (food.allergens && food.allergens !== 'No known allergens') {
      tips.push(`Always double-check ingredient labels for: ${food.allergens}.`);
    }
  } else if (s.status === 'caution') {
    if (food.carb >= 30 && (conds.includes('T2D') || conds.includes('T1D'))) {
      tips.push(`Try a smaller serving (${Math.max(40, Math.round(servG * 0.65))}g) paired with fiber or lean protein to steady blood sugar response.`);
    }
    if (food.sod !== null && food.sod >= 350 && (conds.includes('Hypertension') || conds.includes('HeartDisease'))) {
      tips.push('Rinse canned/salted versions or skip added salt during preparation to keep sodium in check.');
    }
    if (!tips.length) tips.push(`Enjoy in moderation around ${servG}g and balance with non-starchy vegetables.`);
  } else {
    if (food.iron !== null && food.iron >= 1.8) {
      tips.push('Pair with a Vitamin C source (lemon, guava, or tomato) to support iron absorption.');
    }
    if (food.prot >= 15) {
      tips.push(`Strong protein density (${servProt}g per ${servG}g serving) helps support satiety and your daily target.`);
    }
    if (!tips.length) tips.push(`Fits smoothly into a balanced meal at around ${servG}g per serving.`);
  }

  const fitsKcal = servKcal <= remKcal || remKcal === 0;
  const dailyFit = `${servKcal} kcal (${fitsKcal ? 'fits within' : 'above'} ${remKcal} kcal left today) · ${servProt}g protein (${remProt}g left)`;

  if (s.status === 'avoid') {
    return {
      verdict: 'Not Recommended for You',
      shortNote: 'Conflicts with your health profile or allergy settings.',
      boxClass: 'ai-box-avoid',
      textClass: 'text-rose-700 ',
      icon: 'shield-alert',
      headline: `Skip or replace ${food.name}`,
      summary: `Based on your saved conditions, allergies, or medications, this food carries a high conflict flag. Discuss exceptions with your clinician or dietitian.`,
      tips,
      dailyFit,
      reasons: s.reasons,
      badge: s.badge,
      dot: s.dot,
      label: s.label,
      status: s.status
    };
  }
  if (s.status === 'caution') {
    return {
      verdict: 'Good in Moderation',
      shortNote: 'OK in smaller portions; watch flagged nutrients.',
      boxClass: 'ai-box-caution',
      textClass: 'text-amber-700 ',
      icon: 'sparkles',
      headline: `Eat ${food.name} mindfully`,
      summary: `This food is not off-limits, but one or more nutrients or condition notes warrant mindful portion control for your profile.`,
      tips,
      dailyFit,
      reasons: s.reasons,
      badge: s.badge,
      dot: s.dot,
      label: s.label,
      status: s.status
    };
  }
  if (s.status === 'insufficient') {
    return {
      verdict: 'Profile Needed',
      shortNote: 'Add conditions or goals for tailored AI advice.',
      boxClass: 'ai-box-info',
      textClass: 'text-slate-700 ',
      icon: 'info',
      headline: `General check for ${food.name}`,
      summary: `No medical conditions, allergies, or intolerances are saved yet. Add yours in Profile to get a personalized recommendation.`,
      tips,
      dailyFit,
      reasons: s.reasons,
      badge: s.badge,
      dot: s.dot,
      label: s.label,
      status: s.status
    };
  }
  return {
    verdict: 'Good for You',
    shortNote: 'Aligns well with your profile and daily goals.',
    boxClass: 'ai-box-good',
    textClass: 'text-[#0E3124] ',
    icon: 'sparkles',
    headline: `Yes — ${food.name} is a great pick`,
    summary: `No conflicts were detected with your saved conditions, allergies, or medications. It supports a balanced plate aligned with your targets.`,
    tips,
    dailyFit,
    reasons: s.reasons,
    badge: s.badge,
    dot: s.dot,
    label: s.label,
    status: s.status
  };
}
