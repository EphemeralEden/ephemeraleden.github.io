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
    "world": [
      "55-world",
      55,
      "World Card beside World Map, with narrator and player fields.",
      [
        15.311,
        4.353,
        6.38,
        3.99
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
    "images": [
      "55-images",
      55,
      "Image details read from an Ephe PNG with sample metadata.",
      [
        65.55,
        26.844,
        29.984,
        26.481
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
    "paste": [
      "55-import",
      55,
      "Import offers Import JSON and Paste Text.",
      [
        15.391,
        10.641,
        21.132,
        6.167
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
    "book": [
      "55-chunk-review",
      55,
      "A separated heading, the suggested fix and Select this fix.",
      [
        86.59,
        76.786,
        11.303,
        7.5
      ],
      1044,
      560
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
    "saving": [
      "55-file",
      55,
      "Open project folder and Keep exports updated on save.",
      [
        0.558,
        25.03,
        15.71,
        7.013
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
    "recent": [
      "55-recentmenu",
      55,
      "Show in File Explorer in the Recent projects menu.",
      [
        73.684,
        81.983,
        12.6,
        3.628
      ],
      1254,
      827
    ],
    "more": [
      "41-bar",
      41,
      "The extra menu row in a Solo project.",
      [
        0.319,
        5.2,
        74.641,
        3.869
      ],
      1254,
      827
    ],
    "card": [
      "55-card",
      55,
      "Import, Export and Settings share the toolbar.",
      [
        32.297,
        0.605,
        16.348,
        3.628
      ],
      1254,
      827
    ],
    "home0": [
      "41-home",
      41,
      "Settings was a gear in the bottom right.",
      [
        94.498,
        84.039,
        3.987,
        6.167
      ],
      1254,
      827
    ],
    "home": [
      "55-home",
      55,
      "Settings and Ask Ephe at the top right.",
      [
        88.198,
        0.363,
        11.404,
        4.232
      ],
      1254,
      827
    ],
    "slim0": [
      "41-narrow",
      41,
      "Project menus wrap in a narrow window.",
      [
        0.847,
        9.311,
        97.987,
        7.134
      ],
      944,
      827
    ],
    "slim": [
      "55-narrow",
      55,
      "The project tabs sit below the toolbar.",
      [
        0.847,
        4.474,
        68.22,
        3.869
      ],
      944,
      827
    ],
    "file0": [
      "41-file",
      41,
      "The old File menu with Open and Writing folders.",
      [
        0.478,
        12.455,
        24.96,
        3.507
      ],
      1254,
      827
    ],
    "file": [
      "55-file",
      55,
      "Open project in the File menu.",
      [
        0.478,
        7.497,
        16.029,
        3.386
      ],
      1254,
      827
    ],
    "import0": [
      "41-import",
      41,
      "The old Import menu listed file formats.",
      [
        9.091,
        9.069,
        20.096,
        14.268
      ],
      1254,
      827
    ],
    "edit0": [
      "41-workspace",
      41,
      "Proofreading at the bottom of Workspace.",
      [
        4.386,
        29.383,
        18.182,
        3.748
      ],
      1254,
      827
    ],
    "edit": [
      "55-edit",
      55,
      "Edit groups copying and proofreading.",
      [
        0.638,
        19.226,
        23.365,
        7.376
      ],
      1254,
      827
    ],
    "view0": [
      "41-view",
      41,
      "Editor font size and formatting shared the View menu.",
      [
        0.478,
        30.713,
        17.703,
        10.883
      ],
      1254,
      827
    ],
    "view": [
      "55-view",
      55,
      "Use View to change what is visible in a project.",
      [
        11.085,
        4.232,
        13.636,
        16.203
      ],
      1254,
      827
    ],
    "help0": [
      "41-help",
      41,
      "Guided tour in the Help menu.",
      [
        29.745,
        8.827,
        11.085,
        3.628
      ],
      1254,
      827
    ],
    "help": [
      "55-help",
      55,
      "The gold question mark opens Ask Ephe.",
      [
        95.933,
        0.484,
        3.19,
        3.869
      ],
      1254,
      827
    ],
    "general0": [
      "41-general",
      41,
      "General previously showed only the chapter deletion warning.",
      [
        19.856,
        8.464,
        28.23,
        5.804
      ],
      1254,
      827
    ],
    "general": [
      "55-general",
      55,
      "General includes startup and writing folders.",
      [
        19.856,
        9.432,
        76.635,
        34.704
      ],
      1254,
      827
    ],
    "editor": [
      "55-setting3",
      55,
      "The Editor page with font, formatting, recipe level and deletion warning.",
      [
        1.914,
        17.775,
        15.47,
        3.99
      ],
      1254,
      827
    ],
    "theme0": [
      "41-setting3",
      41,
      "Theme previously opened on the custom theme editor.",
      [
        20.016,
        8.464,
        19.458,
        77.509
      ],
      1254,
      827
    ],
    "theme": [
      "55-setting4",
      55,
      "Built-in palettes appear above the custom theme editor.",
      [
        19.697,
        2.418,
        77.831,
        10.036
      ],
      1254,
      827
    ],
    "sound0": [
      "41-setting4",
      41,
      "Sound in the main menu settings.",
      [
        1.914,
        22.612,
        15.47,
        4.111
      ],
      1254,
      827
    ],
    "sound": [
      "55-setting5",
      55,
      "Sound with separate volume and radio controls.",
      [
        1.914,
        27.328,
        15.47,
        4.111
      ],
      1254,
      827
    ],
    "atlas0": [
      "41-workspace",
      41,
      "Name Atlas in the Workspace menu.",
      [
        4.625,
        15.719,
        17.863,
        3.628
      ],
      1254,
      827
    ],
    "atlas": [
      "55-setting6",
      55,
      "The installed Name Atlas collections.",
      [
        1.914,
        32.044,
        15.47,
        4.111
      ],
      1254,
      827
    ],
    "template0": [
      "41-setting6",
      41,
      "Template setup reached from the main menu.",
      [
        1.914,
        32.044,
        15.47,
        4.111
      ],
      1254,
      827
    ],
    "template": [
      "55-setting7",
      55,
      "Template setup alongside the other editor preferences.",
      [
        1.914,
        36.759,
        15.47,
        4.111
      ],
      1254,
      827
    ],
    "assistant0": [
      "41-bar",
      41,
      "Assistant connection was on the extended menu bar.",
      [
        51.914,
        5.2,
        12.44,
        3.386
      ],
      1254,
      827
    ],
    "assistant": [
      "55-setting8",
      55,
      "Assistant connection in the Settings list.",
      [
        1.914,
        41.475,
        15.47,
        4.232
      ],
      1254,
      827
    ],
    "solo0": [
      "41-card",
      41,
      "The Core header and the repeated character name.",
      [
        1.116,
        6.53,
        21.212,
        12.817
      ],
      1254,
      827
    ],
    "solo": [
      "55-card",
      55,
      "The Card header, Prompt and a single character row.",
      [
        1.515,
        9.674,
        23.844,
        5.804
      ],
      1254,
      827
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
    "cast": [
      "55-ensemble",
      55,
      "One cast row with Ari selected and Lou and Ren alongside.",
      [
        16.906,
        9.794,
        17.065,
        5.441
      ],
      1254,
      827
    ],
    "helper0": [
      "41-workspace",
      41,
      "Character helpers under Workspace.",
      [
        4.625,
        22.491,
        17.863,
        3.628
      ],
      1254,
      827
    ],
    "helper": [
      "55-tools",
      55,
      "Character helpers in the item menu beside Images.",
      [
        81.34,
        27.449,
        14.514,
        4.111
      ],
      1254,
      827
    ],
    "tags0": [
      "41-bar",
      41,
      "Tags and presets on the expanded menu bar.",
      [
        65.311,
        5.2,
        9.011,
        3.869
      ],
      1254,
      827
    ],
    "tags": [
      "55-info",
      55,
      "Tags and presets beside Tags on the project Info page.",
      [
        89.234,
        35.55,
        8.612,
        5.2
      ],
      1254,
      827
    ],
    "rel0": [
      "41-relmenu",
      41,
      "Connection review in the Workspace menu.",
      [
        0.957,
        8.948,
        21.93,
        3.507
      ],
      1254,
      827
    ],
    "rel": [
      "55-relationships",
      55,
      "Review connections on the Relationships page.",
      [
        33.254,
        38.936,
        12.759,
        5.925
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
    "shelf": [
      "55-library",
      55,
      "Link shared book and Make separate copy on the selected book.",
      [
        74.96,
        56.227,
        12.121,
        10.883
      ],
      1254,
      827
    ],
    "savebook0": [
      "41-savebook",
      41,
      "Save controls below the second book shelf.",
      [
        1.196,
        84.401,
        41.866,
        10.883
      ],
      1254,
      827
    ],
    "savebook": [
      "55-savebook",
      55,
      "Save from this project expanded above the Library shelves.",
      [
        2.153,
        14.752,
        45.295,
        9.674
      ],
      1254,
      827
    ],
    "standalone0": [
      "41-standalone",
      41,
      "The standalone Library with its back arrow.",
      [
        2.073,
        6.046,
        5.183,
        4.474
      ],
      1254,
      827
    ],
    "standalone": [
      "55-standalone",
      55,
      "The standalone Library with a labeled route back and Settings.",
      [
        1.754,
        5.562,
        9.25,
        4.353
      ],
      1254,
      827
    ],
    "details0": [
      "41-details",
      41,
      "Book details with separate help and preferences icons above.",
      [
        90.59,
        7.376,
        5.981,
        4.716
      ],
      1254,
      827
    ],
    "details": [
      "55-details",
      55,
      "Lorebook details and Linked to beside the chapter list.",
      [
        20.574,
        26.844,
        20.734,
        5.683
      ],
      1254,
      827
    ],
    "prefs0": [
      "41-prefs",
      41,
      "The lorebook gear opened a panel called Settings.",
      [
        73.046,
        15.357,
        22.727,
        13.543
      ],
      1254,
      827
    ],
    "prefs": [
      "55-prefs",
      55,
      "Editor preferences explains where the warning applies.",
      [
        73.285,
        15.478,
        23.046,
        16.808
      ],
      1254,
      827
    ],
    "attach0": [
      "41-loremenu",
      41,
      "Attach from Library in Workspace.",
      [
        3.429,
        12.334,
        19.219,
        3.507
      ],
      1254,
      827
    ],
    "attach": [
      "55-lorebooks",
      55,
      "Attach from Library beside the book title.",
      [
        19.697,
        19.468,
        14.195,
        5.32
      ],
      1254,
      827
    ],
    "chapter0": [
      "41-loremenu",
      41,
      "Chapter actions in Workspace.",
      [
        3.429,
        8.948,
        19.219,
        3.507
      ],
      1254,
      827
    ],
    "chapter": [
      "55-chapter",
      55,
      "The chapter menu includes chunk boundaries.",
      [
        17.703,
        49.698,
        13.477,
        6.288
      ],
      1254,
      827
    ],
    "ephe0": [
      "41-ephe",
      41,
      "The tour opened over the lower-left corner.",
      [
        0.638,
        72.914,
        64.912,
        23.7
      ],
      1254,
      827
    ],
    "ephe": [
      "55-ephe",
      55,
      "Ephe shows the lorebook shortcut near the top.",
      [
        23.285,
        9.553,
        56.619,
        22.491
      ],
      1254,
      827
    ],
    "pantry0": [
      "41-pantry",
      41,
      "The old Pantry dropdown.",
      [
        52.632,
        4.958,
        12.679,
        3.628
      ],
      1254,
      827
    ],
    "pantry": [
      "55-pantry",
      55,
      "Pantry opens beside the card.",
      [
        75.518,
        9.069,
        23.206,
        9.19
      ],
      1254,
      827
    ],
    "rail0": [
      "41-sidebar",
      41,
      "Expanded Pantry commands in the sidebar.",
      [
        0.558,
        52.6,
        14.035,
        32.164
      ],
      1254,
      827
    ],
    "rail": [
      "55-sidebar",
      55,
      "One Pantry button opens the same drawer.",
      [
        0.478,
        51.632,
        5.502,
        4.837
      ],
      1254,
      827
    ],
    "optimize0": [
      "41-optimize",
      41,
      "The Optimize title appeared twice.",
      [
        0.797,
        5.804,
        10.686,
        10.036
      ],
      1254,
      827
    ],
    "optimize": [
      "55-optimize",
      55,
      "One Optimize heading above the review tools.",
      [
        1.116,
        9.432,
        10.686,
        5.804
      ],
      1254,
      827
    ],
    "export0": [
      "41-export",
      41,
      "Serve separated project and character exports.",
      [
        0.797,
        11.971,
        6.38,
        4.353
      ],
      1254,
      827
    ],
    "export": [
      "55-export",
      55,
      "Package and Saucepan file options on the Export page.",
      [
        2.233,
        28.779,
        39.633,
        22.612
      ],
      1254,
      827
    ],
    "formats0": [
      "41-formats",
      41,
      "Export used to open a list of file actions.",
      [
        11.324,
        8.827,
        23.923,
        33.495
      ],
      1254,
      827
    ],
    "formats": [
      "55-file",
      55,
      "File → Export opens the Export page.",
      [
        0.478,
        42.926,
        15.869,
        3.628
      ],
      1254,
      827
    ],
    "map0": [
      "41-map",
      41,
      "The old World map tools above Riverford.",
      [
        60.845,
        18.259,
        5.263,
        5.562
      ],
      1254,
      827
    ],
    "map": [
      "55-map",
      55,
      "Focus map and Undo map edit in the map toolbar.",
      [
        60.686,
        19.831,
        9.33,
        6.046
      ],
      1254,
      827
    ],
    "persona0": [
      "41-persona",
      41,
      "The previous Export menu in a Persona project.",
      [
        11.244,
        8.948,
        24.402,
        34.704
      ],
      1254,
      827
    ],
    "persona": [
      "55-persona",
      55,
      "The Persona export workspace separates project files from other formats.",
      [
        1.116,
        19.105,
        35.885,
        6.046
      ],
      1254,
      827
    ],
    "folders0": [
      "41-folders",
      41,
      "Recent projects show each first save directly under Projects.",
      [
        10.367,
        58.888,
        20.813,
        32.89
      ],
      1254,
      827
    ],
    "folders": [
      "55-folders",
      55,
      "The same first saves have folders for World, Persona, Ensemble and Solo.",
      [
        10.367,
        58.888,
        20.813,
        32.89
      ],
      1254,
      827
    ]
  },
  "topics": [
    [
      "Navigation",
      [
        [
          "Settings in a project",
          "more",
          "card",
          "The extra menu row had individual preferences scattered across it.",
          "Import, Export and Settings sit together on the left. Save is on the right beside Ask Ephe."
        ],
        [
          "Main menu",
          "home0",
          "home",
          "The settings gear sat in the bottom corner.",
          "Settings and Ask Ephe share the top right."
        ],
        [
          "Small windows",
          "slim0",
          "slim",
          "Opening the extra menus pushed Tags & presets onto a row of its own.",
          "At the same window width, project tabs fit on a row below the toolbar."
        ],
        [
          "File",
          "file0",
          "file",
          "Open… and Writing folders… were both in File.",
          "Use File → Open project… for a .cardamom file. Backups and snapshots live here too."
        ],
        [
          "Import",
          "import0",
          "paste",
          "The Import menu listed file formats. Pasting notes meant finding Dump Sheet.",
          "In Solo or Ensemble, choose Import JSON or Paste Text. File → Import… still has the other formats."
        ],
        [
          "Edit",
          "edit0",
          "edit",
          "Proofreading lived in Workspace. Copying a section lived in Export.",
          "Edit keeps them together. F7 proofreads the focused field. Ctrl+Shift+C copies the current section."
        ],
        [
          "View",
          "view0",
          "view",
          "The View menu included writing preferences.",
          "View changes what’s on your desk. Set your writing defaults in Settings → Editor."
        ],
        [
          "Ask Ephe",
          "help0",
          "help",
          "The tour was under Help → Guided tour.",
          "The gold question mark opens Ask Ephe. Help still has the guide and support links."
        ]
      ]
    ],
    [
      "Settings",
      [
        [
          "General",
          "general0",
          "general",
          "General only had the chapter deletion warning.",
          "Choose where your writing lives and whether Cardamom should reopen at your last writing spot."
        ],
        [
          "Editor",
          "view0",
          "editor",
          "Font size and formatting were under View.",
          "Editor brings font size, formatting, recipe content level and the lorebook deletion warning together."
        ],
        [
          "Theme",
          "theme0",
          "theme",
          "The custom theme editor appeared first, even if you only wanted to switch palettes.",
          "Pick a built-in palette at the top. Custom themes are right below."
        ],
        [
          "Sound",
          "sound0",
          "sound",
          "Sound was in the main menu settings. While writing, it was tucked under Theme.",
          "Open Settings → Sound in your project, or right-click the radio."
        ],
        [
          "Name Atlas",
          "atlas0",
          "atlas",
          "The name generator lived in Workspace. Managing its packs was a separate trip.",
          "Manage packs in Settings → Name Atlas. To pick a name, use Name Atlas in Pantry."
        ],
        [
          "Template setup",
          "template0",
          "template",
          "Updating a template meant going back to the main menu.",
          "Open Settings → Template setup from your project. Preview a preset for future projects."
        ],
        [
          "Assistant connection",
          "assistant0",
          "assistant",
          "Assistant connection had its own spot on the extended menu bar.",
          "Taste Test and Seasonings share a connection page in Settings. The key stays in memory for this session."
        ]
      ]
    ],
    [
      "Card",
      [
        [
          "Solo",
          "solo0",
          "solo",
          "Ari appeared in the selector and again right underneath it.",
          "Core is now Card. Guidance is Prompt. The outline follows the category you’re editing."
        ],
        [
          "Ensemble",
          "cast0",
          "cast",
          "The active character had a second name row below the cast.",
          "One row holds the cast. Hover to enlarge a name. The underline stays on the character you’re editing."
        ],
        [
          "Character helpers",
          "helper0",
          "helper",
          "Character helpers used to live in Workspace.",
          "Open ••• beside Images on the character’s card to find Character helpers."
        ],
        [
          "Tags",
          "tags0",
          "tags",
          "Tags & presets had a separate place on the menu bar.",
          "Select ⓘ beside your project name. Tags & presets sits beside Tags."
        ],
        [
          "Relationships",
          "rel0",
          "rel",
          "Workspace held the detailed connection review.",
          "Choose Review connections on the relationship map to check suggestions and routing."
        ]
      ]
    ],
    [
      "Library",
      [
        [
          "Shared link or copy",
          "shelf0",
          "shelf",
          "The Library let you open or organize a book. Attaching it took a separate trip.",
          "Link shared book follows the original. Make separate copy keeps your edits inside this project."
        ],
        [
          "Save from a project",
          "savebook0",
          "savebook",
          "Saving to the Library also meant switching shelves.",
          "Expand Save from this project above the shelves to save a lorebook or Playbook."
        ],
        [
          "Standalone Library",
          "standalone0",
          "standalone",
          "The arrow gave little indication of where it went.",
          "The arrow says Main menu. Settings stays in reach, and World and Images have their own shelves."
        ]
      ]
    ],
    [
      "Lorebooks",
      [
        [
          "Book details",
          "details0",
          "details",
          "The gear and help button sat above the book details.",
          "Use ⓘ beside the title for the cover, descriptions, tags and notes. Linked to shows what uses the book."
        ],
        [
          "Editor preferences",
          "prefs0",
          "prefs",
          "The gear said Settings. Which settings?",
          "Editor preferences tells you the deletion warning applies to every lorebook. You can also change it in Settings → Editor."
        ],
        [
          "Attach from Library",
          "attach0",
          "attach",
          "The shortcut lived in Workspace.",
          "Choose Attach from Library… beside your book to link an original, make a copy or import JSON."
        ],
        [
          "Chapter actions",
          "chapter0",
          "chapter",
          "Chapter actions and chunk boundaries were in Workspace.",
          "Open the chapter’s ••• menu for chunk boundaries. Shift+Enter puts a literal <br> on its own line in chapter text."
        ],
        [
          "Ask Ephe",
          "ephe0",
          "ephe",
          "Ephe opened in the lower corner over the chapter list.",
          "When there’s room, Ephe sits near the heading. Choose Basic lorebook tips for help with chunks."
        ]
      ]
    ],
    [
      "Pantry",
      [
        [
          "Pantry tab",
          "pantry0",
          "pantry",
          "Opening Pantry gave you a menu asking if you wanted to open Pantry.",
          "One click opens the drawer beside your draft. Choose Recipes & Prep to work on a recipe."
        ],
        [
          "Sidebar",
          "rail0",
          "rail",
          "The sidebar had its own expandable list of Pantry tools.",
          "The sidebar opens the same drawer. Quick Test works offline. Taste Test uses the assistant connection."
        ]
      ]
    ],
    [
      "Review & export",
      [
        [
          "Optimize",
          "optimize0",
          "optimize",
          "Two Optimize headings took up space above the results.",
          "The comparison and results sit together under one heading."
        ],
        [
          "Export",
          "export0",
          "export",
          "The export page was called Serve, with formats spread down the page.",
          "Choose a package or a Saucepan file. Importer links sit with their formats, with validation below."
        ],
        [
          "Export shortcuts",
          "formats0",
          "formats",
          "The Export menu and toolbar button went to different places.",
          "Toolbar Export and File → Export… open the same workspace. Copy current section moved to Edit."
        ],
        [
          "World",
          "map0",
          "map",
          "Undo was a curved arrow in the map toolbar.",
          "Undo map edit changes the map. Focus map gives you more room to work."
        ],
        [
          "Persona",
          "persona0",
          "persona",
          "The old menu put Companion formats first.",
          "The project package and lorebook options have their own group. A saved Persona’s separate export is Markdown."
        ]
      ]
    ],
    [
      "Folders",
      [
        [
          "New saves",
          "folders0",
          "folders",
          "The paths under Recent projects show every first save going directly under Projects.",
          "The same saves now go under World, Persona, Ensemble or Solo. Shared books and Pantry get folders too. Older projects stay where you put them."
        ]
      ]
    ]
  ],
  "patch": {
    "patch-world": [
      "world0",
      "world"
    ],
    "patch-images": [
      "images0",
      "images"
    ],
    "patch-library": ["shelf0", "shelf"],
    "patch-navigation": ["more", "card"],
    "patch-import": [
      "paste0",
      "paste"
    ],
    "patch-lore": [
      "book0",
      "book"
    ],
    "patch-save": [
      "saving0",
      "saving"
    ],
    "patch-recent": [
      "recent0",
      "recent"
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
    const status=()=> !pair[0] ? 'Current view' : selected ? 'After' : 'Before';
    function choose(index) {
      selected=index;
      const frame=pair[index];
      controls.hidden=!pair[0];
      toggle.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));
      version.textContent=status()+' · 0.17.'+frame[1]+'-beta.1';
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

// Jump menu and keyboard-accessible comparisons.
(() => {
  const root=document.getElementById('patch-tour');
  if(!root)return;
  const pages=cardamomScreens.topics;
  const find=selector=>root.querySelector(selector);
  const topic=find('.walk-topic'), item=find('.walk-item');
  const previous=find('[data-prev]'), next=find('[data-next]');
  const heading=find('h3');
  const total=pages.reduce((sum,group)=>sum+group[1].length,0);
  const count=find('.example-count');
  const draw=makeCaptureViewer(find('.walk-screen'),find('.walk-compare'),index=>{
    find('.walk-note').textContent=pages[topic.selectedIndex][1][item.selectedIndex][index+3];
  });
  pages.forEach(([name], index)=>{
    topic.add(new Option(name,index));
    find('.walk-progress').append(document.createElement('i'));
  });
  function showExample(){
    const [label,before,after]=pages[topic.selectedIndex][1][item.selectedIndex];
    heading.textContent=label;
    const offset=pages.slice(0,topic.selectedIndex).reduce((sum,group)=>sum+group[1].length,0);
    count.textContent=(offset+item.selectedIndex+1)+' / '+total;
    previous.disabled=!topic.selectedIndex&&!item.selectedIndex;
    next.disabled=topic.selectedIndex===pages.length-1 && item.selectedIndex===item.length-1;
    draw(label,[cardamomScreens.frames[before],cardamomScreens.frames[after]]);
  }
  function showTopic(index,selected=0,focus=false){
    topic.selectedIndex=index;
    const examples=pages[index][1];
    find('.walk-page').textContent='Topic '+(index+1)+' of '+pages.length;
    [...find('.walk-progress').children].forEach((segment,i)=>segment.classList.toggle('filled',i<=index));
    item.replaceChildren(...examples.map(([label],i)=>new Option((i+1)+' / '+examples.length+'   '+label,i)));
    item.parentElement.hidden=examples.length===1;
    item.selectedIndex=selected;
    showExample();
    if(focus){
      heading.focus({preventScroll:true});
      document.querySelector('.patch-modes').scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  topic.addEventListener('change',()=>showTopic(topic.selectedIndex));
  item.addEventListener('change',showExample);
  function advance(step) {
    const group=topic.selectedIndex;
    const index=item.selectedIndex+step;
    if(index<0)showTopic(group-1,pages[group-1][1].length-1,true);
    else if(index===item.length)showTopic(group+1,0,true);
    else showTopic(group,index,true);
  }
  previous.addEventListener('click',()=>advance(-1));
  next.addEventListener('click',()=>advance(1));
  showTopic(0);
})();
