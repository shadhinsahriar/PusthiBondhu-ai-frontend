(() => {
  const bar = document.createElement('nav'), more = document.createElement('div');
  bar.id = 'mTabs'; bar.setAttribute('aria-label', 'App tabs'); more.id = 'mMore';
  document.body.append(more, bar);
  const links = () => [...document.querySelectorAll('#capsuleNavInner .nav-full-part > div:nth-child(2) button')];
  const tab = (src, i) => {
    const b = src.cloneNode(true); b.removeAttribute('onclick'); b.removeAttribute('class'); b.removeAttribute('style');
    b.querySelectorAll('.nav-pill').forEach(x => x.remove());
    if ((src.getAttribute('onclick') || '').includes("'" + state.activeView + "'")) b.className = 'on';
    b.onclick = () => { document.body.classList.remove('m-more'); links()[i]?.click(); window.scrollTo(0, 0); };
    return b;
  };
  function build() {
    const all = links();
    document.body.classList.toggle('m-app', state.stage === 'app' && all.length > 0);
    if (!all.length) return;
    const tabs = all.map(tab);
    const moreBtn = document.createElement('button');
    moreBtn.innerHTML = '<i data-lucide="menu"></i><span>More</span>';
    if (tabs.slice(4).some(t => t.className === 'on')) moreBtn.className = 'on';
    moreBtn.onclick = () => document.body.classList.toggle('m-more');
    bar.replaceChildren(...tabs.slice(0, 4), moreBtn);
    more.replaceChildren(...tabs.slice(4));
    lucide.createIcons();
  }
  const render = renderApp;
  renderApp = function () { render.apply(this, arguments); build(); };
  build();
})();
