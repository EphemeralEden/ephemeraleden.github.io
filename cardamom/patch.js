(() => {
  'use strict';
  const post = document.getElementById('the-big-patch');
  const nav = post.querySelector('.patch-topics');
  const choices = [...nav.querySelectorAll('button')];
  const panels = choices.map(choice => document.getElementById(choice.getAttribute('aria-controls')));
  const demo = post.querySelector('.patch-demo');
  const pager = post.querySelector('.patch-controls');
  const prev = pager.querySelector('[data-back]');
  const next = pager.querySelector('[data-forward]');
  const count = pager.querySelector('.patch-count');
  const photos=makeCaptureViewer(demo.querySelector(".capture-stage"),demo.querySelector(".capture-switch"));
  let active = 0;
  function show(index) {
    active = index;
    choices.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      panels[i].hidden = i !== index;
    });
    const panel=panels[index];
    photos(panel.querySelector("h3").textContent,cardamomScreens.patch[panel.id].map(key=>cardamomScreens.frames[key]));
    prev.disabled = index === 0;
    count.textContent = (index + 1) + ' / ' + choices.length;
    next.textContent = index === choices.length - 1 ? 'Start over ↺' : 'Next →';
  }
  choices.forEach((button, i) => {
    button.querySelector('svg').setAttribute('aria-hidden','true');
    button.addEventListener('click', () => show(i));
  });
  prev.addEventListener('click', () => {
    show(active-1);
    if (prev.disabled) choices[0].focus({preventScroll:true});
  });
  next.addEventListener('click', () => show((active+1) % choices.length));
  show(0);
  nav.hidden = demo.hidden = pager.hidden = false;
  post.querySelectorAll('.world-links a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const tab = link.matches('.try-map') ? 1 : 2;
      document.querySelector('#world .views > .desk-options button:nth-child(' + tab + ')')?.click();
    });
  });
})();