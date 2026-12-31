const tourLinks = {"update-cardamom":"updater","recent-projects":"recent","switch-characters":"cast","paste-into-card":"paste","new-draft":"png","assistant-permissions":"access","ask-ephe":"ephe","export-bundle":"bundle","bundle-files":"folder","existing-draft":"linked","draft-backup":"options","template-preview":"template","import-together":"together","test-conversation":"trace"};
(() => {
  'use strict';

  const stage = document.querySelector('.project-stage');
  const projects = stage.querySelector('.showcase');
  const pantry = document.getElementById('guide');
  const open = document.getElementById('open-pantry');
  const back = document.getElementById('close-pantry');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const articles = [...document.querySelectorAll('.news-list .post')];
  const patchPost = document.getElementById('the-big-patch');
  const patchLinks = new Set([...patchPost.querySelectorAll('[data-route]')].map(el => '#' + el.dataset.route));
  Object.keys(tourLinks).forEach(route=>patchLinks.add('#'+route));
  const currentPost = () => patchLinks.has(location.hash)
    ? patchPost : articles.find(item => location.hash === '#' + item.id);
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
    if (currentPost() === article) history.replaceState(null, '', '#updates');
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
        } else if (currentPost() === article) {
          history.replaceState(null, '', '#updates');
        }
      });
    });
  }
  function linkedArticle() {
    const article = currentPost();
    if (article) {
      for (const other of articles) if (other !== article) other.open = false;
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

const cardamomScreens = {
  "frames": {
    "world0": [
      "42-map",
      42,
      "Riverford in the World workspace before World Card.",
      [
        0.478,
        13.18,
        16.188,
        4.595
      ],
      1254,
      827
    ],
    "images0": [
      "42-library",
      42,
      "The project Library before the Images shelf.",
      [
        1.515,
        19.347,
        47.129,
        4.232
      ],
      1254,
      827
    ],
    "shelf0": [
      "41-library",
      41,
      "The book offered Open lorebook, Move to folder, Rename and Archive.",
      [
        74.96,
        66.264,
        21.372,
        16.687
      ],
      1254,
      827
    ],
    "book0": [
      "53-imported",
      53,
      "The import put Riverford straight on the Library shelf.",
      [
        22.249,
        40.992,
        25.199,
        20.193
      ],
      1254,
      827
    ],
    "saving0": [
      "54-file",
      54,
      "The old option used the name Saucepan.",
      [
        0.558,
        28.537,
        26.874,
        3.748
      ],
      1254,
      827
    ],
    "recent0": [
      "51-recent",
      51,
      "The earlier Recent projects list opened a project directly.",
      [
        11.802,
        71.463,
        23.604,
        5.683
      ],
      1254,
      827
    ],
    "menu0": [
      "60-menu0",
      60,
      "The project menu shared the toolbar in the earlier build.",
      [
        10.818,
        0.666,
        20.954,
        3.862
      ],
      1174,
      751
    ],
    "cast0": [
      "41-ensemble",
      41,
      "Ari appears in the cast and again below it.",
      [
        1.116,
        6.651,
        27.911,
        12.817
      ],
      1254,
      827
    ],
    "paste0": [
      "52-import",
      52,
      "The same command was labeled Paste Markdown.",
      [
        15.391,
        10.641,
        21.132,
        6.167
      ],
      1254,
      827
    ],
    "home": [
      "80-home",
      80,
      "Beta V1.3 · Build 0.17.80 under the Cardamom logo.",
      [
        31.021,
        27.328,
        14.992,
        3.023
      ],
      1254,
      827
    ],
    "updater": [
      "80-updater",
      80,
      "The Help menu with Update Cardamom… above Get latest version.",
      [
        13.636,
        10.278,
        12.041,
        3.507
      ],
      1254,
      827
    ],
    "world": [
      "80-world",
      80,
      "World Card beside World Map in Riverford.",
      [
        15.231,
        8.222,
        6.38,
        4.111
      ],
      1254,
      827
    ],
    "map": [
      "80-map",
      80,
      "North Ferry on the Riverford map.",
      [
        44.099,
        58.525,
        7.974,
        4.111
      ],
      1254,
      827
    ],
    "images": [
      "80-images",
      80,
      "Ephe’s sample prompt and embedded image details.",
      [
        65.869,
        31.802,
        29.904,
        21.886
      ],
      1254,
      827
    ],
    "shelf": [
      "80-shelf",
      80,
      "Link a shared book, make a project copy or duplicate the Library original.",
      [
        75.12,
        60.339,
        11.483,
        10.278
      ],
      1254,
      827
    ],
    "start": [
      "80-start",
      80,
      "Saucepan Lorebook JSON in the Import window.",
      [
        3.535,
        23.245,
        30.303,
        6.24
      ],
      594,
      641
    ],
    "book": [
      "80-book",
      80,
      "A separated heading in The last ferry, with the original and proposed fix side by side.",
      [
        74.521,
        75.893,
        22.318,
        8.214
      ],
      1044,
      560
    ],
    "standalone": [
      "80-standalone",
      80,
      "Open exports folder and Save to Library in the lorebook editor.",
      [
        66.029,
        89.964,
        11.324,
        5.079
      ],
      1254,
      827
    ],
    "saving": [
      "80-saving",
      80,
      "Open project folder and Keep exports updated on save in File.",
      [
        0.478,
        24.788,
        15.949,
        6.651
      ],
      1254,
      827
    ],
    "recent": [
      "80-recent",
      80,
      "Show in File Explorer in the Recent projects menu.",
      [
        73.764,
        82.225,
        12.36,
        3.386
      ],
      1254,
      827
    ],
    "menu": [
      "80-menu",
      80,
      "File, Edit, View, Tools and Help above the project toolbar.",
      [
        0.341,
        0.399,
        27.002,
        3.462
      ],
      1174,
      751
    ],
    "cast": [
      "80-cast",
      80,
      "Card, Prompt and the cast of Night Shift on one row.",
      [
        1.754,
        13.785,
        32.695,
        5.32
      ],
      1254,
      827
    ],
    "paste": [
      "80-paste",
      80,
      "Paste Text in the Import menu.",
      [
        0.478,
        14.631,
        21.132,
        5.683
      ],
      1254,
      827
    ],
    "review": [
      "80-review",
      80,
      "Six entries selected in Dump Sheet, ready to import.",
      [
        82.385,
        91.654,
        15.208,
        6.259
      ],
      914,
      671
    ],
    "tools": [
      "80-tools",
      80,
      "The Tools menu opens MCP Integration… on the start screen.",
      [
        9.25,
        3.144,
        11.483,
        4.111
      ],
      1254,
      827
    ],
    "together": [
      "80-together",
      80,
      "Import together confirms Nora Vale and two attached lorebooks.",
      [
        3.115,
        45.057,
        19.016,
        8.276
      ],
      610,
      435
    ],
    "sheet": [
      "80-sheet",
      80,
      "Suggest and Import as written beneath Nora’s pasted sheet.",
      [
        74.086,
        86.761,
        21.828,
        5.634
      ],
      930,
      710
    ],
    "template": [
      "80-template",
      80,
      "Nora’s original labels beside a preview of Categories and labels for this project.",
      [
        82.043,
        87.042,
        13.763,
        5.493
      ],
      930,
      710
    ],
    "favorite": [
      "80-favorite",
      80,
      "Make preferred in the Import templates section of Template setup.",
      [
        38.819,
        21.838,
        8.976,
        4.108
      ],
      1270,
      925
    ],
    "png": [
      "80-png",
      80,
      "Export Companion for Nora Vale under New card · PNG.",
      [
        74.874,
        22.658,
        13.025,
        4.357
      ],
      1190,
      918
    ],
    "linked": [
      "80-linked",
      80,
      "Export Companion for Nora Vale under Saucepan backup · JSON.",
      [
        74.874,
        31.808,
        13.025,
        4.357
      ],
      1190,
      918
    ],
    "bundle": [
      "80-bundle",
      80,
      "Export Bundle includes Lena Reed, her two lorebooks, Playbook and pictures.",
      [
        74.874,
        20.588,
        13.025,
        4.357
      ],
      1190,
      918
    ],
    "folder": [
      "80-folder",
      80,
      "Open Folder after saving Lena Reed’s bundle.",
      [
        74.874,
        20.588,
        13.025,
        4.357
      ],
      1190,
      918
    ],
    "options": [
      "80-options",
      80,
      "Use draft backup… within Other export options.",
      [
        25.63,
        48.148,
        10.168,
        4.466
      ],
      1190,
      918
    ],
    "access": [
      "80-access",
      80,
      "MCP is off. Read only is selected above the warning about private writing.",
      [
        46.338,
        24.783,
        26.761,
        4.493
      ],
      710,
      690
    ],
    "scenes": [
      "80-scenes",
      80,
      "Set as opening in Nora’s Scenes editor.",
      [
        85.966,
        13.399,
        8.403,
        4.248
      ],
      1190,
      918
    ],
    "trace": [
      "80-trace",
      80,
      "Save trace & start over and its warning about private writing.",
      [
        2.783,
        52.632,
        26.957,
        18.182
      ],
      575,
      209
    ],
    "ephe": [
      "80-ephe",
      80,
      "Ask again beneath Ephe’s answer about importing a card and its books.",
      [
        14.538,
        90.85,
        5.546,
        3.268
      ],
      1190,
      918
    ]
  },
  "topics": [
    [
      "Updating Cardamom",
      [
        [
          "Check your version",
          null,
          "home",
          "",
          "The start screen shows your build under the logo. Help → About Cardamom shows the full version. The preview here is Beta V1.3, build 0.17.80."
        ],
        [
          "Install the next update",
          null,
          "updater",
          "",
          "When V1.3 is released, download the ZIP from Patreon. Leave it unopened.\nBack up your folders and save your work.\nIn Help → Update Cardamom…, select the ZIP, check that Selected shows Beta V1.3 · 0.17.80-beta.1, then choose Update & restart."
        ]
      ]
    ],
    [
      "World",
      [
        [
          "Write an open-world companion",
          "world0",
          "world",
          "World projects opened on the map. There was no World Card tab.",
          "Open World Card. Under Narrator role, say who the bot plays. Under Player agency, say what only the player can decide."
        ],
        [
          "Connect a place to its lore",
          null,
          "map",
          "",
          "Select a marker like North Ferry to add notes or link a lorebook chapter. Use Path to trace a road."
        ]
      ]
    ],
    [
      "Images",
      [
        [
          "Find an old prompt",
          "images0",
          "images",
          "The Library had no Images tab.",
          "Pick an image and use the copy icon beside Prompt. Open Full metadata for the rest. Ephe’s example uses sample data."
        ]
      ]
    ],
    [
      "Library",
      [
        [
          "Share a book or copy it?",
          "shelf0",
          "shelf",
          "Attaching a book meant leaving this shelf.",
          "Link shared book keeps the project in sync with the Library. Make separate copy lets you edit the book just for this project."
        ]
      ]
    ],
    [
      "Lorebooks",
      [
        [
          "Start without a companion",
          null,
          "start",
          "",
          "From the main menu, choose File → Import… → Saucepan Lorebook JSON… and pick your file."
        ],
        [
          "Choose which fixes to apply",
          "book0",
          "book",
          "The imported book went straight to the Library without a chunk review.",
          "Choose Review issues. Compare Before and Suggested, then use Select & next or Select all. Apply the fixes to the imported copy or choose Import unchanged."
        ],
        [
          "Save a standalone book",
          null,
          "standalone",
          "",
          "Click Save to Library, then Open exports folder to find the lorebook JSON. Check any save warning first."
        ]
      ]
    ],
    [
      "Files",
      [
        [
          "Find your exports",
          "saving0",
          "saving",
          "The setting used the name Saucepan.",
          "In File, turn on Keep exports updated on save. Save, then choose Open project folder. Look in Exports or, for older projects, Saucepan."
        ],
        [
          "Locate a recent project",
          "recent0",
          "recent",
          "Clicking a filename opened the project immediately.",
          "Click a filename under Recent projects. Show in File Explorer selects that file on your PC. Resume opens it in Cardamom."
        ]
      ]
    ],
    [
      "Navigation",
      [
        [
          "Show or hide the menu",
          "menu0",
          "menu",
          "The menu shared a row with project tools.",
          "Tap Alt to hide or show the menu bar. Cardamom remembers your choice. F10 brings it back temporarily."
        ],
        [
          "Switch characters",
          "cast0",
          "cast",
          "Ari’s name appeared twice above the fields.",
          "Choose a name beside Prompt. The larger, underlined name tells you whose card you’re editing."
        ]
      ]
    ],
    [
      "Import & Templates",
      [
        [
          "Bring a card and books",
          null,
          "together",
          "",
          "Choose Import → Import card or book… and select one companion with its books. Check the name above the list, then click Import together."
        ],
        [
          "Preview a template",
          null,
          "template",
          "",
          "Click Choose another template. Compare your original on the left with the preview on the right. Click Use this template to change just this project."
        ],
        [
          "Save a favorite layout",
          null,
          "favorite",
          "",
          "Open Settings → Template setup. Under Import templates, pick a layout and click Make preferred. You can still keep the original on your next import."
        ],
        [
          "Paste your notes",
          "paste0",
          "paste",
          "This command used to be called Paste Markdown.",
          "In an open Solo or Ensemble card, choose Import → Paste Text. Paste your notes and click Analyze."
        ],
        [
          "Check where each entry goes",
          null,
          "review",
          "",
          "Check the character and field under Goes to. Edit lets you move or split an entry. Pick entries or Select all, then click Import selected."
        ]
      ]
    ],
    [
      "Saucepan Export",
      [
        [
          "New draft · PNG",
          null,
          "png",
          "",
          "No linked Saucepan picture? Choose Export Companion.\nCheck visibility first. Saucepan uploads the cover or a placeholder.\nPick the PNG in Companion Importer and select Formatting Instructions. Check your descriptions and scenario titles. Advanced Prompt gets skipped."
        ],
        [
          "Existing draft · JSON",
          null,
          "linked",
          "",
          "Linked Saucepan picture? Export Companion saves a JSON backup.\nBack up your draft first. Restore replaces unsaved edits and may keep some settings.\nIn Saucepan, open Settings → Restore Companion, pick the JSON and choose Restore Data. Check privacy before saving."
        ],
        [
          "Gather attached files",
          null,
          "bundle",
          "",
          "Choose Export Bundle and pick a folder. Both of Lena’s lorebooks go with her, even though the dropdown shows just one. Each book gets its own file so you don’t double up on chapters."
        ],
        [
          "Where each file goes",
          null,
          "folder",
          "",
          "Click Open Folder. In Saucepan, use Import lore only for each lorebook and Backup/Restore for the Playbook. Upload extras from Pictures separately."
        ],
        [
          "Optional · Skipped fields",
          null,
          "options",
          "",
          "Missing fields after a PNG import? In that draft, choose Settings → Backup Companion → Download JSON.\nIn Cardamom, choose Other export options → Use draft backup… and check the settings.\nExport Companion saves a backup for that same draft."
        ]
      ]
    ],
    [
      "MCP",
      [
        [
          "Set assistant permissions",
          null,
          "access",
          "",
          "Start with Read only. A connected assistant can send unsaved writing, Creator Notes and images to its provider.\nAuthorized write can change and save your work. Library access is separate.\nOnly start a client you trust. Click Stop to disconnect. Closing this panel leaves it running."
        ]
      ]
    ],
    [
      "Workflow & NPC / AI Tools",
      [
        [
          "Choose a greeting",
          null,
          "scenes",
          "",
          "Drag a scene to move it. Want Nora to say “Last boat tonight” first? Select that scene and click Set as opening."
        ],
        [
          "Save a test conversation",
          null,
          "trace",
          "",
          "In Taste Test, choose New test → Save trace & start over to keep a copy of the conversation. A trace includes private chat, lore and hidden story details. Keep traces private. For local Ollama, choose a downloaded model."
        ],
        [
          "Ask Ephe a follow-up",
          null,
          "ephe",
          "",
          "Still stuck? Choose Ask again in Ephe’s answer. You can ask about the next step without restarting the tour."
        ]
      ]
    ]
  ],
  "patch": {
    "patch-update": [
      null,
      "home"
    ],
    "patch-world": [
      "world0",
      "world"
    ],
    "patch-images": [
      "images0",
      "images"
    ],
    "patch-library": [
      "shelf0",
      "shelf"
    ],
    "patch-lore": [
      "book0",
      "book"
    ],
    "patch-save": [
      "saving0",
      "saving"
    ],
    "patch-navigation": [
      "menu0",
      "menu"
    ],
    "patch-import": [
      null,
      "sheet"
    ],
    "patch-export": [
      null,
      "bundle"
    ],
    "patch-mcp": [
      null,
      "tools"
    ],
    "patch-workflow": [
      null,
      "scenes"
    ]
  }
};
// Only actual app captures go into this viewer. The pointer and ring are separate guides.
const makeCaptureViewer = (() => {
  const node = (tag, className, text) => {
    const el = document.createElement(tag);
    el.className = className;
    if (text) el.textContent = text;
    return el;
  };
  const button = (text, css, fn) => {
    const b = node('button',css,text);
    b.type = 'button';
    b.addEventListener('click',fn);
    return b;
  };
  function draw(host, frame, stage, loading) {
    const [file, release, description, box, width, height] = frame;
    const img = node('img','desktop-shot');
    img.alt = stage + ' · Cardamom 0.17.' + release + ' beta 1. ' + description;
    img.width = width;
    img.height = height;
    host.style.setProperty('--shot-ratio', String(width/height));
    img.loading = loading;
    img.src = 'captures/' + file + '.png';
    img.addEventListener('error', () => {
      if (host.contains(img)) host.replaceChildren(node('span','missing-shot','Screenshot unavailable.'));
    }, {once:true});
    host.replaceChildren(img);
    if (box) {
      const [x,y,w,h] = box;
      const ring = node('span','target-ring');
      ring.setAttribute('aria-hidden','true');
      Object.assign(ring.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
      const pointer=node('i','guide-arrow');
      if (x+w>96) ring.classList.add('left-edge');
      if (y+h>91) ring.classList.add('above');
      ring.append(pointer);
      host.append(ring);
    }
  }
  return (host, controls, change) => {
    let pair, title, selected;
    const picture=button('', 'capture-frame', expand);
    picture.setAttribute('aria-haspopup','dialog');
    const panel=node('div','capture-credit');
    const version=node('span','capture-build');
    panel.append(version,button('Enlarge  ⤢','enlarge',expand));
    host.replaceChildren(picture,panel);
    const toggle = [...controls.querySelectorAll('button')];
    const status=()=> !pair[0] ? (pair[1][1]===74?'Example':'Current view') : selected ? 'After' : 'Before';
    function choose(index) {
      selected=index;
      const frame=pair[index];
      controls.hidden=!pair[0];
      toggle.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
      version.textContent=status()+' · '+(frame[1]===80?'Beta V1.3 · 0.17.80':frame[1]===74?'0.17.74':'0.17.'+frame[1]+'-beta.1');
      picture.setAttribute('aria-label','Enlarge '+title+' · '+status());
      draw(picture,frame,status(),'lazy');
      change?.(index);
    }
    toggle.forEach((b,i)=>b.addEventListener('click',()=>choose(i)));
    function expand(){
      const dialog=node('dialog','capture-modal');
      const top=node('div','capture-top'), heading=node('strong','capture-title',title);
      const selectors=controls.cloneNode(true);
      selectors.className='capture-switch';
      const zoom=button('Zoom in','zoom-shot',()=>zoomAt());
      const close=button('Close  ×','close-shot',()=>dialog.close());
      top.append(heading,selectors,zoom,close);
      dialog.setAttribute('aria-label',title+' screenshot');
      const viewport=node('div','capture-viewport');
      const stage=button('','capture-frame',e=>zoomAt(e));
      const description=node('p','capture-description');
      viewport.append(stage);
      dialog.append(top,viewport,description);
      const switches=[...selectors.querySelectorAll('button')];
      let enlarged=false;
      function zoomAt(e){
        const bounds=stage.getBoundingClientRect();
        const box=pair[selected][3]||[40,40,20,20];
        const x=e?.detail ? (e.clientX-bounds.left)/bounds.width : (box[0]+box[2]/2)/100;
        const y=e?.detail ? (e.clientY-bounds.top)/bounds.height : (box[1]+box[3]/2)/100;
        enlarged=!enlarged;
        stage.classList.toggle('zoomed',enlarged);
        zoom.textContent=enlarged?'Fit window':'Zoom in';
        stage.setAttribute('aria-label',zoom.textContent);
        viewport.scrollLeft=stage.offsetWidth*x-viewport.clientWidth/2;
        viewport.scrollTop=stage.offsetHeight*y-viewport.clientHeight/2;
      }
      function render(index){
        if (enlarged) zoomAt();
        if(index!==selected)choose(index);
        switches.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
        draw(stage,pair[index],status(),'eager');
        stage.setAttribute('aria-label','Zoom in');
        description.textContent=version.textContent+' · '+pair[index][2];
      }
      switches.forEach((el,i)=>el.addEventListener('click',()=>render(i)));
      dialog.addEventListener('keydown',e=>{
        if(!pair[0]||!['ArrowLeft','ArrowRight'].includes(e.key))return;
        e.preventDefault();render(Number(e.key==='ArrowRight'));
      });
      dialog.addEventListener('close',()=>dialog.remove(),{once:true});
      dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
      document.body.append(dialog);
      render(selected);
      dialog.showModal();
      close.focus({preventScroll:true});
    }
    return (name,frames) => {title=name;pair=frames;choose(1);};
  };
})();

// One ordered list drives the jump menu, caption, progress and topic switch.
(() => {
  const root = document.getElementById('patch-tour');
  const find = selector => root.querySelector(selector);
  const jump = find('.walk-topic'), previous = find('[data-prev]'), next = find('[data-next]');
  const heading = find('h3'), note = find('.walk-note'), count = find('.example-count');
  const steps = [], progress = find('.walk-progress');
  cardamomScreens.topics.forEach(([topic,items],group) => {
    const options = document.createElement('optgroup');
    options.label = topic;
    for (const [title,before,after,oldText,newText] of items) {
      options.append(new Option(title,steps.length));
      steps.push({group,topic,title,before,after,oldText,newText});
      progress.append(document.createElement('i'));
    }
    jump.append(options);
  });
  // Keep the action names legible while leaving the screenshot itself untouched.
  function instructions(el,text) {
    const actions = /(?:Help → About Cardamom|Advanced Prompt|Companion Importer|Formatting Instructions|Help → Get latest version|Help → Update Cardamom…|Update & restart|Narrator role|Player agency|World Card|North Ferry|Full metadata|Link shared book|Make separate copy|Import → Paste Text|Analyze|Import together|Import card or book…|Choose another template|Use this template|Make preferred|Import templates|Set as opening|Save trace & start over|Ask again|Export Bundle|Export Companion|Open Folder|Import lore only|Other export options → Use draft backup…|Restore Companion|Restore Data|Propose edits|Read only|Enable MCP for this session|Select & next|Goes to|Select all|Import selected|File → Import…|Saucepan Lorebook JSON…|Review issues|Import unchanged|Open exports folder|Save to Library|Keep exports updated on save|Open project folder|Show in File Explorer|Resume|\bAlt\b|\bF10\b|\bPrompt\b)/g;
    let offset=0;
    for (const match of text.matchAll(actions)) {
      const label=document.createElement('strong');
      label.textContent=match[0];
      el.append(text.slice(offset,match.index),label);
      offset=match.index+match[0].length;
    }
    el.append(text.slice(offset));
  }
  let index = 0;
  const draw = makeCaptureViewer(find('.walk-screen'),find('.walk-compare'),selected => {
    const step = steps[index];
    note.replaceChildren();
    const text = selected ? step.newText : step.oldText;
    if (step.after === 'updater') {
      const list = document.createElement('ol');
      for (const line of text.split('\n')) {
        const li = document.createElement('li');
        instructions(li,line);
        list.append(li);
      }
      note.append(list);
    } else if (text.includes('\n')) {
      for(const line of text.split('\n')){
        const p=document.createElement('p');
        instructions(p,line);
        note.append(p);
      }
    } else instructions(note,text);
  });
  function show(target,focus=false) {
    if (!steps[target]) return;
    index=target;
    const {group,topic,title,before,after} = steps[target];
    root.dataset.topic=group;
    root.dataset.step=after;
    root.classList.toggle('narrow-dialog',['start','access'].includes(after));
    jump.selectedIndex=index;
    heading.textContent=after==='updater'?'Updating from V1.2':topic;
    count.textContent=(index+1)+' / '+steps.length;
    previous.disabled=!index;
    next.disabled=index===steps.length-1;
    [...progress.children].forEach((el,i)=>el.classList.toggle('filled',i<=index));
    draw(title,[cardamomScreens.frames[before],cardamomScreens.frames[after]]);
    if (focus) {
      heading.focus({preventScroll:true});
      document.querySelector('.patch-modes').scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function navigate(target,focus) {
    show(target,focus);
    root.dispatchEvent(new Event('walk-change'));
  }
  jump.addEventListener('change',()=>navigate(jump.selectedIndex,false));
  previous.addEventListener('click',()=>navigate(index-1,true));
  next.addEventListener('click',()=>navigate(index+1,true));
  root.addEventListener('patch-topic',e=>show(steps.findIndex(x=>x.group===e.detail)));
  root.addEventListener('patch-example',e=>show(steps.findIndex(x=>x.after===e.detail)));
  show(0);
})();

