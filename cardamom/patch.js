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
  const modes = post.querySelector('.patch-modes');
  const [notesButton, tourButton] = modes.querySelectorAll('button');
  const notes = document.getElementById('patch-overview');
  const tour = document.getElementById('patch-tour');
  const jump = post.querySelector('.patch-jump');
  const picker = jump.querySelector('select');
  let active = 0;
  function switchMode(walk) {
    if (walk && tour.hidden && Number(tour.dataset.topic)!==active) {
      tour.dispatchEvent(new CustomEvent('patch-topic',{detail:active}));
    } else if (!walk && !tour.hidden) show(Number(tour.dataset.topic));
    notes.hidden = walk;
    tour.hidden = !walk;
    notesButton.setAttribute('aria-pressed',String(!walk));
    tourButton.setAttribute('aria-pressed',String(walk));
  }
  function remember() {
    if (!post.open) return;
    const stepRoute=Object.keys(tourLinks).find(k=>tourLinks[k]===tour.dataset.step);
    history.replaceState(null, '', '#' + (tour.hidden ? panels[active].dataset.route : stepRoute || tour.dataset.route));
  }
  function locate() {
    const key = location.hash.slice(1);
    const index = panels.findIndex(panel => panel.dataset.route === key);
    if(Object.hasOwn(tourLinks,key)) openStep(tourLinks[key]);
    else if(index >= 0) {
      switchMode(false);
      show(index);
    } else if(key === tour.dataset.route) switchMode(true);
  }
  function turn(index) {
    show(index);
    remember();
    if (modes.getBoundingClientRect().top < 0) modes.scrollIntoView({block:'start',behavior:'instant'});
  }
  function show(index) {
    active = index;
    picker.selectedIndex = index;
    choices.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === index));
      panels[i].hidden = i !== index;
    });
    const panel=panels[index];
    photos(panel.querySelector("h3").textContent,cardamomScreens.patch[panel.id].map(key=>key ? cardamomScreens.frames[key] : null));
    prev.disabled = index === 0;
    count.textContent = (index + 1) + ' / ' + choices.length;
    next.textContent = index === choices.length - 1 ? 'Start over ↺' : 'Next →';
  }
  choices.forEach((button, i) => {
    button.querySelector('svg').setAttribute('aria-hidden','true');
    picker.add(new Option(button.textContent.trim(), i));
    button.addEventListener('click', () => turn(i));
  });
  prev.addEventListener('click', () => {
    turn(active-1);
    if (prev.disabled) (picker.offsetWidth ? picker : choices[0]).focus({preventScroll:true});
  });
  next.addEventListener('click', () => turn((active+1) % choices.length));
  // A fresh click on the feed starts with the overview. Direct links target their saved section.
  post.querySelector('summary').addEventListener('click', () => {
    if (!post.open) {
      switchMode(false);
      show(0);
      tour.dispatchEvent(new CustomEvent('patch-topic',{detail:0}));
    }
  });
  notesButton.addEventListener('click', () => { switchMode(false); remember(); });
  tourButton.addEventListener('click', () => { switchMode(true); remember(); });
  picker.addEventListener('change', () => turn(picker.selectedIndex));
  function openStep(example) {
    switchMode(true);
    tour.dispatchEvent(new CustomEvent('patch-example',{detail:example}));
  }
  tour.addEventListener('walk-change',remember);
  post.querySelectorAll('.open-tour').forEach(link=>link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openStep(link.dataset.example);
    remember();
    tourButton.focus({preventScroll:true});
    modes.scrollIntoView({block:'start',behavior:'instant'});
  }));
  nav.hidden = jump.hidden = modes.hidden = demo.hidden = pager.hidden = false;
  show(0);
  locate();
  window.addEventListener('hashchange',locate);
  post.querySelectorAll('.world-links a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const tab = link.matches('.try-map') ? 1 : 2;
      document.querySelector('#world .views > .desk-options button:nth-child(' + tab + ')')?.click();
    });
  });
})();