(() => {
  'use strict';

  const stage = document.querySelector('.project-stage');
  const projects = stage.querySelector('.showcase');
  const pantry = document.getElementById('guide');
  const open = document.getElementById('open-pantry');
  const back = document.getElementById('close-pantry');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const articles = [...document.querySelectorAll('.news-list .post')];
  let wantsPantry = location.hash === '#guide';
  let motion;
  let revision = 0;

  function displayDesk(visible) {
    projects.hidden = visible;
    pantry.hidden = !visible;
    open.setAttribute('aria-expanded', String(visible));
  }

  open.hidden = false;
  displayDesk(wantsPantry);

  // Fade the old content completely before handing the same space to the next view.
  // Keep the actual controls mounted so their draft and theme survive a round trip.
  async function switchDesk(visible, focus = true) {
    const request = ++revision;
    wantsPantry = visible;
    if (!visible) pantry.querySelectorAll('audio').forEach(track => track.pause());
    // Prevent a second click from starting a hidden sample during the fade.
    stage.inert = true;
    const start = getComputedStyle(stage).opacity;
    motion?.cancel();
    const animate = !reduced.matches && typeof stage.animate === 'function';
    if (animate) {
      motion = stage.animate([{ opacity:start }, { opacity:0 }], { duration:150, easing:'ease-in', fill:'forwards' });
      await motion.finished.catch(() => {});
      if (request !== revision) return;
    }
    displayDesk(visible);
    stage.inert = false;
    motion?.cancel();
    if (animate) {
      motion = stage.animate([{ opacity:0 }, { opacity:1 }], { duration:230, easing:'ease-out' });
    }
    if (focus) {
      const target = visible ? back : open;
      target.focus({ preventScroll:true });
      const bounds = stage.getBoundingClientRect();
      if (bounds.top < 0 || target.getBoundingClientRect().bottom > innerHeight) {
        stage.scrollIntoView({ block:'start', behavior:'instant' });
      }
    }
  }

  function closeDesk(focus) {
    if (location.hash === '#guide') history.replaceState(null, '', '#projects');
    return switchDesk(false, focus);
  }

  open.addEventListener('click', () => {
    if (wantsPantry) return;
    if (location.hash !== '#guide') history.pushState(null, '', '#guide');
    switchDesk(true);
  });
  back.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeDesk(true);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented) return;
    if (wantsPantry) closeDesk(true);
    else {
      const article = event.target.closest('.post[open]');
      if (article) closePost(article);
    }
  });
  document.addEventListener('click', event => {
    if (!wantsPantry || stage.contains(event.target)) return;
    const jump = event.target.closest('a[href="#updates"]');
    if (jump) event.preventDefault();
    closeDesk(false).then(() => {
      if (wantsPantry) return;
      if (jump) {
        history.replaceState(null, '', '#updates');
        document.getElementById('updates').scrollIntoView({ block:'start', behavior:'instant' });
      } else linkedArticle();
    });
  });

  function closePost(article) {
    article.open = false;
    const summary = article.querySelector('summary');
    summary.focus({ preventScroll:true });
    summary.scrollIntoView({ block:'nearest', behavior:'instant' });
    if (location.hash === '#' + article.id) history.replaceState(null, '', '#updates');
  }

  // Native details keeps every article readable even without the enhancement.
  for (const article of articles) {
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'story-close';
    close.textContent = '↑  Back to updates';
    close.addEventListener('click', () => closePost(article));
    article.querySelector('.story').append(close);
    article.querySelector('summary').addEventListener('click', () => {
      requestAnimationFrame(() => {
        if (article.open) {
          for (const other of articles) if (other !== article) other.open = false;
          history.replaceState(null, '', '#' + article.id);
          article.scrollIntoView({ block:'start', behavior:'instant' });
        } else if (location.hash === '#' + article.id) {
          history.replaceState(null, '', '#updates');
        }
      });
    });
  }
  function linkedArticle() {
    const article = articles.find(item => location.hash === '#' + item.id);
    if (article) {
      article.open = true;
      article.scrollIntoView({ block:'start', behavior:'instant' });
    }
  }
  window.addEventListener('hashchange', async () => {
    const desk = location.hash === '#guide';
    if (desk !== wantsPantry) await switchDesk(desk, desk || location.hash === '#projects' || !location.hash);
    linkedArticle();
  });
  linkedArticle();
})();

// Each topic shows one example. Only fictional names and illustrated controls belong here.
(() => {
  const root = document.querySelector('#a-clearer-desk .walk');
  if (!root) return;
  const pages = [["Navigation","Find your way around",[["Settings in a project","Core|Info  Core  Scenes  Library|*•••|File   View   Edit   Workspace   Import   Export   Help   Theme","Core|*⚙ Settings|Fields   Sheet|Name     Ari Bell","The extra menu row hid commands, and there was no direct way to open all of Settings.","Open Settings beside the gold question mark. When you’re done, go straight back to the project you left open."],["Main menu","Welcome|Solo    Ensemble    Persona|World    Lorebook    Playbook|*⚙","Welcome|*⚙ Settings     ?|Solo    Ensemble    Persona|World    Lorebook    Playbook","The gear sat in the bottom corner, away from the guide.","Settings and Ask Ephe stay together at the top right, even before you open a project."],["Small windows","Core|File   View   Edit   Import   Export|Workspace   Help   Theme|*Tags & presets…","Core|*Info   Core   Scenes   Library   Pantry|Fields   Sheet","Opening more commands could push a single control onto another row.","At 960 pixels wide, the project tabs get a row below the commands."],["File","File|*Open…|Writing folders…|Take snapshot…","File|*Open project…|Save      Save As…|Backups and snapshots…   Export…","Open had two meanings, depending on where you clicked.","File opens a Cardamom project. The toolbar’s Open or import… accepts other formats, too. Find snapshots and backups in File."],["Import","Import|*Import|Companion backup    Character Card|Lorebook JSON    Re-import","File|*Import…|Companion backup    Character Card|Lorebook JSON    Re-import","Import had a permanent spot on the menu bar.","Pick File → Import… for a card, Companion backup or lorebook JSON. Re-import as Freeform is here too."],["Edit","Workspace|*Proofread focused field|Export    Copy current section","Edit|Undo    Redo    Undo Bake to Core|Find & Replace…    Copy current section|*Proofread focused field    F7","Proofreading and copying lived in two different menus.","Edit keeps writing commands together. F7 proofreads the focused field. Ctrl+Shift+C copies the current section."],["View","View|Toggle inspector|*Font size    Formatting|Content level","View|*Toggle sidebar    Toggle context panel|Focus    Fullscreen    Light or dark|Project reference    Resume writing place","Editor defaults were mixed in with layout controls.","View changes what’s on your desk. Find your writing defaults in Settings → Editor."],["Ask Ephe","Help|Guided tour    User Guide|*Compass","Help|User Guide    Get latest version|*Ask Ephe    ?","The tour used a compass in some places and a question mark in others.","The gold question mark opens Ask Ephe. Help keeps the guide, release link and support information together."]]],
    ["Settings","Change a preference and get back to your draft",[["General","Settings|General   Theme   Sound|*Ask before deleting chapters","Settings|*General    Editor    Theme    Sound|Resume last writing place on open|Writing folders    Browse…","Writing folders used to live in File and startup options were in View.","General opens first. Choose where your writing lives and whether Cardamom should return to your last writing place."],["Editor","View|*Editor font size|Show formatting while writing|Content level","Settings|General   *Editor   Theme|Editor font size    Normal (14)|Formatting    Recipe content    Chapter warning","Font, formatting and recipe preferences were scattered across the menus.","Editor brings your font size, formatting, recipe content level and lorebook deletion warning together."],["Theme","Theme|*Manage themes…|Custom themes","Settings|*Theme|Archive    Moonlight    Honey    Ink|Cardamom Classic    Light    Custom themes","Switching palettes and editing your own theme meant looking in different places.","Choose from 14 built-in palettes or work on a custom theme in the same page."],["Sound","Theme|Manage themes…|*Sound…","Settings|*Sound|Radio    Rain    Typing|Volume    ━━━●━━━━","Sound was tucked inside the theme menu while writing.","Choose Sound or right-click the radio to go straight there."],["Name Atlas","Pantry|*Name Atlas|Generate names","Settings|*Name Atlas|Collections    Packs","Finding the generator didn’t tell you where to manage your packs.","Manage packs here. To pick a character name, open Name Atlas in Pantry."],["Template setup","Main menu|Settings|*Template setup","Settings|Name Atlas|*Template setup|Solo   Ensemble   Export preview","Changing the template meant going back to the main menu.","Choose Template setup from your project to preview and save a preset for future projects."],["Assistant connection","Taste Test|*Assistant connection…|Provider    Model","Settings|*Assistant connection|Provider    Model name    Provider key|← Back to Taste Test","Connection details opened in their own window.","Taste Test and Seasonings use the same connection page. The key stays in memory for this session."]]],
    ["Core","One place to switch characters",[["Solo","Core|Ari    ▾|*Ari     Fields    Sheet|Name    Ari","Core|*Ari    ＋|Fields    Sheet|Name    Ari","Ari’s name appeared in both the selector and the heading.","Use the one character tab above Fields and Sheet. The editable Name field is still yours."],["Ensemble","Core|Ari    Lou    Ren|*Ari    ▾     Fields     Sheet","Core|*Ari    Lou    Ren    ＋|Fields    Sheet|Name    Ari","The selected character appeared again under the cast.","The same row grows with the cast. Use ＋ to add someone or a text block. Longer casts have a picker."],["Character helpers","Workspace|Scent Profiler    Recipes|*Character helpers","Core|Ari    ＋|Fields    Sheet|*Character helpers    Images…","Character-specific tools were in Workspace.","Find Character helpers next to Images. Open Pantry for tools you can use across the project."],["Tags","Project|Theme    Assistant connection|*Tags & presets…","Info|Name    The night watch|Tags    *Tags & presets…","Tags & presets had a separate place on the main bar.","Open Info and look beside Tags. The small info symbol explains the field."],["Relationships","Workspace|*Review connection suggestions and routing","Relationships|Ari   ↔   Lou|Suggest    *Review connections","A second menu held the detailed connection review.","Open Review connections from the relationship map to work through suggestions and routing."]]],
    ["Library","Keep the book you just picked",[["Shared link or copy","Library|The tide tables|*Project Library tools|Search again…","Library|The tide tables|Open Library original|*Link shared book    Make separate copy","Attaching a book meant switching to a second shelf.","Pick a book once. A shared link follows changes to the original. A separate copy keeps your edits inside this project."],["Save from a project","Library|*Project Library tools|Save lorebook to Library","Library|← Back to Core|*Save from this project|Save lorebook to Library    Save Playbook to Library","Project saves were in the second shelf too.","Expand Save from this project, then choose the lorebook or Playbook. Back returns to the editor you came from."],["Standalone Library","Library|*←|All projects    Solo    Ensemble","Library|*← Main menu|All projects    Solo    Ensemble    Persona","A plain arrow gave little indication of where you’d end up.","The arrow names its destination. Settings and Ask Ephe are right where they are on the rest of the desk."]]],
    ["Lorebooks","Keep the details close to the writing",[["Book details","Lorebooks|The tide tables    ⓘ|*⚙    ?","Lorebooks|Undo    Editor preferences|The tide tables    *ⓘ|Lorebook details    Linked to","Two different help controls competed for attention.","Use ⓘ next to the title for the cover, descriptions, tags and notes. Linked to shows what uses this book."],["Editor preferences","Lorebooks|Undo    *⚙","Lorebooks|Undo    *Editor preferences|Ask before deleting chapters and subchapters","A gear didn’t say whether it changed the editor or this book.","The deletion warning is shared with Settings → Editor. Change it in either place."],["Attach from Library","Workspace|Chapter actions|*Attach from Library","Lorebooks|The tide tables    ⓘ|*Attach from Library…|Shared link    Separate copy","The shortcut took you to a shelf first.","Choose Attach from Library… beside your current book. Pick an original to link or copy, or import a JSON file."],["Chapter actions","Workspace|*Chapter actions and chunk boundaries","Lorebooks|Chapters    The crossing    *•••|Rename    Delete|Chapter tools and chunk boundaries…","Chapter actions were in the global Workspace menu.","Use the chapter’s ••• menu for chapter tools and chunk boundaries. Shift+Enter inserts a literal <br> line in chapter text."],["Ask Ephe","Lorebooks|The crossing|The ferry leaves at dawn.|*Ephe     Guided tour","Lorebooks|*Ephe     Basic lorebook tips|The crossing|The ferry leaves at dawn.","Ephe opened in a lower corner, sometimes covering the text.","Ask Ephe for basic lorebook tips. When there’s space, she moves up beside the heading."]]],
    ["Pantry","One click from either layout",[["Pantry tab","Core|*Pantry ▾|Open Pantry    Quick Test    Recipes","Core|*Pantry|Seasonings    Recipes|Testing    Writing","The tab opened a list that asked you to open Pantry again.","The Pantry tab opens the drawer. Browse recipes beside your draft, or choose Recipes & Prep to work on them."],["Sidebar","Sidebar|Write    Review|*Pantry ▾|Recipes    Taste Test    Notes","Sidebar|Write    Review|*Pantry|Quick Test · offline    Taste Test · chat","The sidebar had a second list of tools.","The sidebar opens the same drawer. Quick Test works offline. Taste Test uses the assistant connection."]]],
    ["Review & export","Check the work and choose a file",[["Optimize","Optimize|*Optimize|Compare    Ignore","Optimize|*Compare    Ignore|Review wording in context","An extra heading repeated the name of the page.","The comparison and its results sit together under one Optimize heading."],["Export","Serve|*Companion and attached content|Check before you export|Character Card PNG","Export|Project package and attached content|*Saucepan files    Importers ↗|Check before you export","Export options were split between Serve and a menu.","Choose a package or a Saucepan file. The importer links sit with their formats, and validation is just below."],["Export shortcuts","Export|*Companion backup    Card JSON|Copy current section","File|Save As…|*Export…","A toolbar button and the menu led to different places.","Toolbar Export and File → Export… open the same workspace. Copy current section is in Edit."],["World","World|Enter Focus    Focus map|*↶","World|Focus    Focus map|*↶ Undo map edit","The two focus controls and Undo were easy to confuse.","Focus clears the app layout. Focus map gives you space around the map. Undo map edit belongs to the map."],["Persona","Persona|*Export    Companion formats","Export|*Export as single project file…|Lorebook JSON…|Companion formats","The old menu didn’t separate project files from Companion formats.","The project file and lorebook options are grouped separately. The existing Companion formats haven’t changed."]]],
    ["Folders","A home for each kind of work",[["New saves","Projects|*Ari    The night watch    North shore|The tide tables","Projects|*Solo    Ensemble    Persona    World|Lorebooks    Playbooks    Pantry|Solo  ›  Ari  ›  Ari.cardamom","A new project sat beside every other kind of project.","New default saves go under Projects by type. Assets stay with each project. Pantry keeps My and Imported separate. Older saves stay where you put them."]]]];
  const find = selector => root.querySelector(selector);
  const topic = find('.walk-topic'), item = find('.walk-item');
  const previous = find('[data-prev]'), next = find('[data-next]');
  const compare = [...root.querySelectorAll('.walk-compare button')];
  const screen = find('.walk-screen');
  const heading = find('h3');
  let after = true;
  function element(tag, name, content) {
    const node = document.createElement(tag);
    node.className = name;
    node.textContent = content;
    return node;
  }
  pages.forEach(([name], index) => {
    topic.add(new Option(name, index));
    find('.walk-progress').append(element('i', '', ''));
  });

  function showExample() {
    const [label, oldView, currentView, beforeText, afterText] = pages[topic.selectedIndex][2][item.selectedIndex];
    compare.forEach((button, i) => button.setAttribute('aria-pressed', String(Boolean(i) === after)));
    const [title, ...rows] = (after ? currentView : oldView).split('|');
    const folders = title === 'Projects';
    const toolbar = element('div','mock-bar','');
    const settings = after && topic.selectedIndex===0 && (label === 'Settings in a project' || label === 'Main menu' || label === 'Ask Ephe');
    toolbar.append(element('strong','',folders ? 'Projects' : 'Cardamom'));
    if (!folders) {
      toolbar.append(element('span','mock-nav',after ? 'File    Edit    View    Help' : 'Open…     Save     Focus'));
      const tools = element('span',settings ? 'spot' : 'mock-end',after ? '⚙ Settings' : 'Export     •••');
      if (after) tools.append(element('span','mock-ephe','?'));
      toolbar.append(tools);
    }
    const pane = element('div','mock-pane','');
    const list = element('div','mock-list','');
    const rail = element('div','mock-rail','');
    const railItems = folders ? ['Projects','Recent'] : title === 'Settings' ? ['General','Editor','Theme','Sound'] :
      title === 'Library' ? ['Folders','All','Unfiled'] : title === 'Lorebooks' ? ['Chapters','The crossing'] : ['Info','Core','Scenes','Library'];
    for (const entry of railItems) rail.append(element('span', entry === title ? 'current' : '', entry));
    list.append(element('strong','mock-title',title));
    for (const row of rows) {
      if (settings && row.startsWith('*')) continue;
      const line = element('div','mock-line','');
      const parts = row.split('*');
      line.append(parts[0]);
      if (parts[1]) line.append(element('span','spot',parts[1]));
      list.append(line);
    }
    pane.append(rail,list);
    screen.replaceChildren(toolbar,pane,element('div','mock-status',folders ? 'Folders' : 'Cardamom   ·   '+label));
    const marker = screen.querySelector('.spot');
    if (marker) {
      const pointer = element('span','mock-cursor','');
      marker.append(pointer);
    }
    find('.walk-note').textContent = (after ? 'After · ' : 'Before · ') + label + ' — ' + (after ? afterText : beforeText);
  }

  function showTopic(index, focus=false) {
    topic.selectedIndex = index;
    const [, title, examples] = pages[index];
    heading.textContent = title;
    find('.walk-page').textContent = 'Page '+(index+1)+' of '+pages.length;
    [...find('.walk-progress').children].forEach((segment,i) => segment.classList.toggle('filled', i<=index));
    item.replaceChildren(...examples.map(([label],i) => new Option((i+1)+' / '+examples.length+'   '+label,i)));
    item.parentElement.hidden = examples.length===1;
    previous.disabled = index===0;
    next.disabled = index===pages.length-1;
    after = true;
    showExample();
    if (focus) {
      heading.focus({preventScroll:true});
      root.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  compare.forEach((button,i) => button.addEventListener('click',()=>{after=Boolean(i);showExample();}));
  topic.addEventListener('change',()=>showTopic(topic.selectedIndex));
  item.addEventListener('change',()=>{after=true;showExample();});
  previous.addEventListener('click',()=>showTopic(topic.selectedIndex-1,true));
  next.addEventListener('click',()=>showTopic(topic.selectedIndex+1,true));
  showTopic(0);
  root.hidden=false;
})();
