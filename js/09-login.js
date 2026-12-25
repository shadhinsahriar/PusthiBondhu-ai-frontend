function renderLoginScreen() {
  const isSignup = state.authMode === 'signup';
  const verifiedCount = Object.keys(FOOD_IMAGES).length;
  return `
  <div class="min-h-screen flex items-center justify-center p-4 sm:p-8">
    <div class="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[28px] overflow-hidden border border-slate-200/80  shadow-float bg-white  view-in">

      <div class="lg:col-span-6 p-8 sm:p-11 bg-navy-900 text-white relative overflow-hidden flex flex-col justify-between">
        <div class="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#8AC95A]/20 blur-3xl pointer-events-none"></div>
        <div class="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#0E3124]/20 blur-3xl pointer-events-none"></div>
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-10">
            <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0E3124] via-[#8AC95A] to-[#EE9400] flex items-center justify-center shadow-lg">
              <span class="ai-orb">${LP_MASCOT}</span>
            </div>
            <div>
              <div class="font-display font-extrabold text-lg tracking-tight leading-none">Pushtibondhu <span class="text-emerald-400">AI</span></div>
              <div class="text-[10px] text-slate-400 font-medium mt-0.5 uppercase tracking-widest">Personalized Health Platform</div>
            </div>
          </div>
          <h1 class="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.12]">Your health is personal.<br><span class="text-emerald-400">Your nutrition should be too.</span></h1>
          <p class="text-sm text-slate-300 leading-relaxed mt-4 max-w-md">Connect your medical history, allergies, medications, and real food composition data in one calm, intelligent workspace built for everyday decisions.</p>
        </div>
        <div class="relative z-10 grid grid-cols-3 gap-3 mt-10 pt-7 border-t border-white/10">
          <div><div class="font-display text-xl font-extrabold text-emerald-400 tabular-nums">${FOODS.length}</div><div class="text-[11px] text-slate-400">Food Records</div></div>
          <div><div class="font-display text-xl font-extrabold text-white tabular-nums">${verifiedCount}</div><div class="text-[11px] text-slate-400">Unique Real Photos</div></div>
          <div><div class="font-display text-xl font-extrabold text-[#FFE39A]">Demo</div><div class="text-[11px] text-slate-400">No Backend Needed</div></div>
        </div>
      </div>

      <div class="lg:col-span-6 p-8 sm:p-11 flex flex-col justify-center">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h2 class="font-display text-2xl font-extrabold tracking-tight">${isSignup ? 'Create an account' : 'Welcome back'}</h2>
            <p class="text-xs text-slate-500  mt-1">Start immediately with our local interactive demo.</p>
          </div>

        </div>

        <button onclick="startDemoLogin()" class="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#0E3124] to-[#164A36] hover:from-[#164A36] hover:to-[#8AC95A] text-white font-display font-bold text-sm shadow-lg shadow-[#0E3124]/25 flex items-center justify-center gap-2 transition-all active:scale-[0.99]">
          <span class="ai-orb">${LP_MASCOT}</span>Continue with Demo Account
        </button>

        <div class="flex items-center gap-3 my-6 text-[11px] font-medium text-slate-400">
          <div class="h-px flex-1 bg-slate-200 "></div><span>or preview ${isSignup ? 'sign up' : 'email login'} (optional)</span><div class="h-px flex-1 bg-slate-200 "></div>
        </div>

        <form onsubmit="event.preventDefault(); startDemoLogin();" class="space-y-3.5">
          ${isSignup ? `<div><label class="text-xs font-semibold text-slate-600 ">Full name</label><input type="text" placeholder="Mr Orion" class="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200  bg-slate-50  text-sm outline-none focus:ring-2 focus:ring-[#8AC95A]/35"></div>` : ''}
          <div><label class="text-xs font-semibold text-slate-600 ">Email</label><input type="email" placeholder="you@example.com" class="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200  bg-slate-50  text-sm outline-none focus:ring-2 focus:ring-[#8AC95A]/35"></div>
          <div><label class="text-xs font-semibold text-slate-600 ">Password</label><input type="password" placeholder="Optional in demo mode" class="w-full mt-1 px-4 py-2.5 rounded-xl border border-slate-200  bg-slate-50  text-sm outline-none focus:ring-2 focus:ring-[#8AC95A]/35"></div>
          <button type="submit" class="w-full py-3 rounded-2xl bg-navy-900  text-white  text-sm font-bold hover:opacity-95 transition-opacity">${isSignup ? 'Create Demo Profile' : 'Sign In & Start Onboarding'}</button>
        </form>

        <div class="text-center text-xs text-slate-500  mt-5">
          ${isSignup ? 'Already have a demo profile?' : 'New to Pushtibondhu AI?'}
          <button onclick="state.authMode=state.authMode==='login'?'signup':'login';renderApp();" class="font-semibold text-[#164A36]  hover:underline ml-1">${isSignup ? 'Sign In' : 'Sign Up'}</button>
        </div>
        <p class="text-[10px] text-center text-slate-400 mt-6">Demo mode stores all data locally in your browser. No real backend or medical record server is connected.</p>
      </div>
    </div>
  </div>`;
}
