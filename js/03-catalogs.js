const CONDITION_OPTIONS = [
  { code: 'T2D', label: 'Diabetes Type 2 / Prediabetes' },
  { code: 'T1D', label: 'Diabetes Type 1' },
  { code: 'Hypertension', label: 'High Blood Pressure' },
  { code: 'HeartDisease', label: 'Heart Disease' },
  { code: 'CKD', label: 'Kidney Disease (CKD)' },
  { code: 'LiverDisease', label: 'Liver Disease' },
  { code: 'Hypothyroidism', label: 'Hypothyroidism' },
  { code: 'Hyperthyroidism', label: 'Hyperthyroidism' },
  { code: 'Anemia', label: 'Anemia (Low Iron)' },
  { code: 'IBS', label: 'Digestive / IBS' },
  { code: 'Gout', label: 'Gout' },
  { code: 'PCOS', label: 'PCOS' },
  { code: 'Celiac', label: 'Celiac / Gluten' },
  { code: 'Asthma', label: 'Asthma' },
];
const ALLERGEN_OPTIONS = ['Shellfish', 'Fish', 'Milk', 'Egg', 'Wheat (Gluten)', 'Peanut', 'Tree Nut', 'Soy', 'Sesame', 'Mustard'];
const INTOLERANCE_OPTIONS = ['Lactose', 'Gluten', 'Fructose', 'Histamine', 'Caffeine'];
const DIETARY_OPTIONS = ['Halal', 'Vegetarian', 'Vegan', 'Pescatarian', 'No Restrictions'];
const GOAL_OPTIONS = [
  { id: 'weight', label: 'Weight management', icon: 'scale' },
  { id: 'general', label: 'Improve general nutrition', icon: 'apple' },
  { id: 'glucose', label: 'Manage blood sugar', icon: 'activity' },
  { id: 'heart', label: 'Support heart health', icon: 'heart' },
  { id: 'iron', label: 'Improve iron intake', icon: 'droplet' },
  { id: 'protein', label: 'Improve protein intake', icon: 'dumbbell' },
  { id: 'sleep', label: 'Improve sleep', icon: 'moon' },
  { id: 'fitness', label: 'Improve fitness', icon: 'footprints' },
];
const AVATAR_THEMES = [
  { id: 'emerald', cls: 'from-[#0E3124] to-[#8AC95A]' },
  { id: 'navy', cls: 'from-slate-800 to-slate-600' },
  { id: 'ai', cls: 'from-[#0E3124] to-[#1E614C]' },
  { id: 'rose', cls: 'from-rose-500 to-orange-500' },
  { id: 'blue', cls: 'from-sky-500 to-blue-600' },
];
