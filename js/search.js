// Manaforge Prototype: Card Search, Filters & Bottom Sheet

// MTG Comprehensive Keywords List (170+ official Magic keywords categorized)
const MTG_KEYWORD_CATEGORIES = {
  "Evergreen & Deciduous": [
    "Deathtouch", "Defender", "Double Strike", "Enchant", "Equip", "First Strike",
    "Flash", "Flying", "Haste", "Hexproof", "Indestructible", "Lifelink",
    "Menace", "Prowess", "Reach", "Scry", "Trample", "Vigilance", "Ward"
  ],
  "Combat & Evasion": [
    "Afflict", "Annihilator", "Battle Cry", "Bushido", "Champion", "Changeling",
    "Confront", "Decayed", "Flanking", "Frenzy", "Horsemanship", "Infect",
    "Intimidate", "Landwalk", "Melee", "Mentor", "Myriad", "Ninjutsu",
    "Protection", "Provoke", "Rampage", "Renown", "Shadow", "Skulk",
    "Toxic", "Training", "Unblockable", "Wither"
  ],
  "Graveyard & Recursion": [
    "Afterlife", "Aftermath", "Delve", "Disturb", "Dredge", "Embalm",
    "Escape", "Eternalize", "Flashback", "Jump-Start", "Madness", "Persist",
    "Rebound", "Recover", "Retrace", "Scavenge", "Undying", "Unearth"
  ],
  "Resource & Mana": [
    "Buyback", "Cascade", "Convoke", "Delirium", "Devour", "Evoke",
    "Exploit", "Extort", "Improvise", "Kicker", "Miracle", "Morbid",
    "Multikicker", "Overload", "Replicate", "Spree", "Storm",
    "Sunburst", "Surge", "Suspend", "Transmute"
  ],
  "Spell & Modification": [
    "Adapt", "Amass", "Ascend", "Awaken", "Backup", "Bloodrush",
    "Bolster", "Casualty", "Cipher", "Connive", "Corrupted", "Evolve",
    "Explore", "Fateseal", "Ferocious", "Fledgling", "For Mirrodin!", "Foretell",
    "Graft", "Learn", "Manifest", "Meld", "Mobilize", "Monstrosity",
    "Mutate", "Populate", "Proliferate", "Prototype", "Raid", "Riot",
    "Saddle", "Support", "Surveil", "Transform", "Undergrowth", "Unleash",
    "Vanishing", "Venture into the dungeon"
  ],
  "Set Mechanics A-Z": [
    "Absorb", "Affinity", "Amplify", "Assemble", "Aura Swap", "Banding",
    "Bargain", "Bestow", "Blitz", "Bloodthirst", "Boast", "Clash",
    "Cleave", "Cloak", "Cohort", "Collect Evidence", "Compleated", "Conspire",
    "Constellation", "Converge", "Craft", "Crew", "Cumulative upkeep", "Cycling",
    "Dash", "Daybound", "Dethrone", "Disguise", "Domain", "Echo",
    "Eerie", "Enlist", "Entwine", "Epic", "Escalate", "Fabricate",
    "Fading", "Fear", "Forecast", "Fortify", "Freerunning", "Fuse",
    "Gravestorm", "Haunt", "Hideaway", "Impending", "Incubate", "Ingest",
    "Level Up", "Living weapon", "Megamorph", "Morph", "Offering",
    "Outlast", "Parley", "Phasing", "Plot", "Prowl", "Radiance",
    "Rally", "Reconfigure", "Reinforce", "Ripple", "Soulbond", "Spectacle",
    "Splice", "Split second", "Squad", "Sweep", "Transfigure", "Tribute",
    "Undaunted", "Unhallowed", "Unseal"
  ]
};

const MTG_ALL_KEYWORDS = Array.from(
  new Set(Object.values(MTG_KEYWORD_CATEGORIES).flat())
).sort((a, b) => a.localeCompare(b));

function getAllUniqueArtists() {
  const artists = new Set();
  if (typeof state !== 'undefined' && Array.isArray(state.cards)) {
    state.cards.forEach(c => {
      if (c.artist_name) artists.add(c.artist_name.trim());
      else if (c.artist) artists.add(c.artist.trim());
    });
  }
  if (typeof SAMPLE_CARDS !== 'undefined' && Array.isArray(SAMPLE_CARDS)) {
    SAMPLE_CARDS.forEach(c => {
      if (c.artist_name) artists.add(c.artist_name.trim());
      else if (c.artist) artists.add(c.artist.trim());
    });
  }
  if (typeof ALL_PRINTINGS !== 'undefined' && Array.isArray(ALL_PRINTINGS)) {
    ALL_PRINTINGS.forEach(c => {
      if (c.artist_name) artists.add(c.artist_name.trim());
      else if (c.artist) artists.add(c.artist.trim());
    });
  }
  if (typeof MTG_SETS !== 'undefined' && Array.isArray(MTG_SETS)) {
    MTG_SETS.forEach(s => {
      (s.cards || []).forEach(c => {
        if (c.artist_name) artists.add(c.artist_name.trim());
        else if (c.artist) artists.add(c.artist.trim());
      });
    });
  }
  return Array.from(artists).filter(Boolean).sort((a, b) => a.localeCompare(b));
}

const MTG_ALL_TYPES = [
  // Supertypes
  "Legendary", "Basic", "Snow", "World", "Ongoing",
  // Main Types
  "Creature", "Instant", "Sorcery", "Artifact", "Enchantment", "Planeswalker", "Land", "Battle", "Kindred",
  // Common Subtypes / Creature types
  "Angel", "Archer", "Assassin", "Aura", "Beast", "Bird", "Cat", "Cleric", "Clue", "Demon",
  "Dinosaur", "Dog", "Dragon", "Druid", "Elder", "Eldrazi", "Elemental", "Elf", "Equipment",
  "Faerie", "Food", "Giant", "Goblin", "God", "Golem", "Horror", "Human", "Hydra", "Illusion",
  "Insect", "Knight", "Merfolk", "Monk", "Ninja", "Noble", "Orc", "Phyrexian", "Pirate",
  "Ranger", "Rogue", "Saga", "Samurai", "Scarecrow", "Shaman", "Shapeshifter", "Sliver",
  "Soldier", "Spirit", "Thopter", "Treasure", "Vampire", "Vehicle", "Warlock", "Warrior",
  "Wizard", "Zombie"
];

function getAllUniqueSets() {
  const setsMap = new Map();
  if (typeof MTG_SETS !== 'undefined' && Array.isArray(MTG_SETS)) {
    MTG_SETS.forEach(s => {
      if (s.code) setsMap.set(s.code.toUpperCase(), s.name || s.code.toUpperCase());
    });
  }
  const addFromCard = (c) => {
    if (c && c.set_code) {
      const code = c.set_code.toUpperCase();
      if (!setsMap.has(code)) setsMap.set(code, c.set_name || code);
    }
  };
  if (typeof state !== 'undefined' && Array.isArray(state.cards)) state.cards.forEach(addFromCard);
  if (typeof SAMPLE_CARDS !== 'undefined' && Array.isArray(SAMPLE_CARDS)) SAMPLE_CARDS.forEach(addFromCard);
  if (typeof ALL_PRINTINGS !== 'undefined' && Array.isArray(ALL_PRINTINGS)) ALL_PRINTINGS.forEach(addFromCard);

  const defaults = [
    { code: "MH2", name: "Modern Horizons 2" },
    { code: "DMR", name: "Dominaria Remastered" },
    { code: "NEO", name: "Kamigawa: Neon Dynasty" },
    { code: "LTR", name: "The Lord of the Rings: Tales of Middle-earth" },
    { code: "BRO", name: "The Brothers' War" },
    { code: "ONE", name: "Phyrexia: All Will Be One" },
    { code: "MOM", name: "March of the Machine" },
    { code: "WOE", name: "Wilds of Eldraine" },
    { code: "LCI", name: "The Lost Caverns of Ixalan" },
    { code: "MKM", name: "Murders at Karlov Manor" },
    { code: "OTJ", name: "Outlaws of Thunder Junction" },
    { code: "MH3", name: "Modern Horizons 3" },
    { code: "BLB", name: "Bloomburrow" },
    { code: "DSK", name: "Duskmourn: House of Horror" },
    { code: "FDN", name: "Foundations" }
  ];
  defaults.forEach(d => {
    if (!setsMap.has(d.code)) setsMap.set(d.code, d.name);
  });

  return Array.from(setsMap.entries()).map(([code, name]) => ({ code, name }));
}

if (typeof window !== 'undefined') {
  window.MTG_KEYWORD_CATEGORIES = MTG_KEYWORD_CATEGORIES;
  window.MTG_ALL_KEYWORDS = MTG_ALL_KEYWORDS;
  window.MTG_ALL_TYPES = MTG_ALL_TYPES;
  window.getAllUniqueSets = getAllUniqueSets;
  window.getAllUniqueArtists = getAllUniqueArtists;
}

document.addEventListener('DOMContentLoaded', () => {
  let typeTokenController = null;
  let keywordTokenController = null;
  let setTokenController = null;
  let artistTokenController = null;

  const searchInput = document.getElementById('main-search-input');
  const searchCardGrid = document.getElementById('search-card-grid');
  const activeFilterBadge = document.getElementById('active-filter-badge');
  const quickAddActiveFilterBadge = document.getElementById('quick-add-active-filter-badge');
  const quickAddSearchInput = document.getElementById('quick-add-search-input');
  const binderCardSearchInput = document.getElementById('binder-card-search');
  const binderActiveFilterBadge = document.getElementById('binder-active-filter-badge');
  const btnOpenBinderFilters = document.getElementById('btn-open-binder-filters');
  const btnOpenSetFilters = document.getElementById('btn-open-set-filters');
  const setActiveFilterBadge = document.getElementById('set-active-filter-badge');
  const binderFilterRarity = document.getElementById('binder-filter-rarity');

  // Unified Search Toolbar Controls
  const searchFilterRarity = document.getElementById('search-filter-rarity');
  const searchFilterOwnership = document.getElementById('search-filter-ownership');
  const searchFilterFinish = document.getElementById('search-filter-finish');
  const searchFilterCondition = document.getElementById('search-filter-condition');
  const searchFilterCmc = document.getElementById('search-filter-cmc');
  const searchFilterPrice = document.getElementById('search-filter-price');
  const searchFilterArtist = document.getElementById('search-filter-artist');
  const searchFilterKeyword = document.getElementById('search-filter-keyword');
  const searchSortSelect = document.getElementById('search-sort-select');
  const btnClearSearchFilters = document.getElementById('btn-clear-search-filters');
  const searchMatchCountEl = document.getElementById('search-match-count');

  searchFilterRarity?.addEventListener('change', (e) => {
    state.criteria.rarity = e.target.value;
    syncRarityChips();
    updateCriteriaAndRender();
  });

  searchFilterOwnership?.addEventListener('change', (e) => {
    state.searchFilterOwnership = e.target.value;
    if (sheetOwnershipSelect) sheetOwnershipSelect.value = e.target.value;
    updateCriteriaAndRender();
  });

  searchFilterFinish?.addEventListener('change', (e) => {
    state.searchFilterFinish = e.target.value;
    if (sheetFinishSelect) sheetFinishSelect.value = e.target.value;
    updateCriteriaAndRender();
  });

  searchFilterCondition?.addEventListener('change', (e) => {
    state.searchFilterCondition = e.target.value;
    if (sheetConditionSelect) sheetConditionSelect.value = e.target.value;
    if (e.target.value !== 'all') {
      state.searchFilterOwnership = 'owned';
      if (searchFilterOwnership) searchFilterOwnership.value = 'owned';
      if (sheetOwnershipSelect) sheetOwnershipSelect.value = 'owned';
    }
    updateCriteriaAndRender();
  });

  searchFilterCmc?.addEventListener('change', (e) => {
    state.searchFilterCmc = e.target.value;
    updateCriteriaAndRender();
  });

  searchFilterPrice?.addEventListener('change', (e) => {
    state.searchFilterPrice = e.target.value;
    updateCriteriaAndRender();
  });

  searchFilterArtist?.addEventListener('change', (e) => {
    state.searchFilterArtist = e.target.value;
    state.criteria.artist = e.target.value;
    if (sheetArtistInput) sheetArtistInput.value = e.target.value;
    updateCriteriaAndRender();
  });

  searchFilterKeyword?.addEventListener('change', (e) => {
    state.searchFilterKeyword = e.target.value;
    updateCriteriaAndRender();
  });

  searchSortSelect?.addEventListener('change', (e) => {
    state.searchSort = e.target.value;
    updateCriteriaAndRender();
  });

  // Unique Mode Toggle Switch (Cards vs Prints)
  const searchUniqueToggle = document.getElementById('search-unique-toggle');
  const sheetUniqueToggle = document.getElementById('sheet-unique-toggle');
  const searchUniqueToggleText = document.getElementById('search-unique-toggle-text');
  const searchModeBtns = document.querySelectorAll('.search-view-mode-toggle .m3-segment-btn');
  const sheetModeBtns = document.querySelectorAll('#sheet-unique-mode-group .m3-segment-btn');

  function syncSearchModeToggle() {
    const current = state.searchUniqueMode || 'cards';
    const isUnique = (current === 'cards');
    if (searchUniqueToggle) searchUniqueToggle.checked = isUnique;
    if (sheetUniqueToggle) sheetUniqueToggle.checked = isUnique;
    if (searchUniqueToggleText) {
      searchUniqueToggleText.textContent = isUnique ? "Unique Cards" : "All Prints";
    }
    searchModeBtns.forEach(b => b.classList.toggle('active', b.dataset.mode === current));
    sheetModeBtns.forEach(b => b.classList.toggle('active', b.dataset.smode === current));
  }

  function setSearchUniqueMode(mode, fromUser = false) {
    state.searchUniqueMode = mode;
    syncSearchModeToggle();
    updateCriteriaAndRender();
    if (fromUser) {
      showToast(mode === 'cards' ? "Unique Cards (Printings Collapsed)" : "All Printings Across Sets");
    }
  }

  searchUniqueToggle?.addEventListener('change', (e) => {
    setSearchUniqueMode(e.target.checked ? 'cards' : 'prints', true);
  });

  sheetUniqueToggle?.addEventListener('change', (e) => {
    setSearchUniqueMode(e.target.checked ? 'cards' : 'prints', true);
  });

  searchModeBtns.forEach(btn => {
    btn.addEventListener('click', () => setSearchUniqueMode(btn.dataset.mode, true));
  });

  sheetModeBtns.forEach(btn => {
    btn.addEventListener('click', () => setSearchUniqueMode(btn.dataset.smode, true));
  });

  btnClearSearchFilters?.addEventListener('click', () => {
    resetAllCriteria();
    showToast("Search filters cleared");
  });

  // SearchBar text input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.criteria.name = e.target.value.trim().toLowerCase();
      if (quickAddSearchInput && quickAddSearchInput.value !== e.target.value) {
        quickAddSearchInput.value = e.target.value;
      }
      updateCriteriaAndRender();
    });
  }

  if (quickAddSearchInput) {
    quickAddSearchInput.addEventListener('input', (e) => {
      state.criteria.name = e.target.value.trim().toLowerCase();
      if (searchInput && searchInput.value !== e.target.value) {
        searchInput.value = e.target.value;
      }
      updateCriteriaAndRender();
    });
  }

  if (binderCardSearchInput) {
    binderCardSearchInput.addEventListener('input', (e) => {
      state.criteria.name = e.target.value.trim().toLowerCase();
      updateCriteriaAndRender();
    });
  }

  btnOpenBinderFilters?.addEventListener('click', () => {
    if (typeof openFilterSheet === 'function') openFilterSheet();
    else filterSheetScrim?.classList.add('open');
  });

  btnOpenSetFilters?.addEventListener('click', () => {
    if (typeof openFilterSheet === 'function') openFilterSheet();
    else filterSheetScrim?.classList.add('open');
  });

  binderFilterRarity?.addEventListener('change', (e) => {
    state.criteria.rarity = e.target.value;
    updateCriteriaAndRender();
  });

  // Color filter buttons (in search row, quick-add drawer, inside bottom sheet, and in binder toolbar)
  const allColorBtns = document.querySelectorAll('.m3-color-chip, .sheet-color-btn, .quick-color-btn, .binder-color-btn');

  function syncColorButtons() {
    allColorBtns.forEach(btn => {
      const col = btn.dataset.color;
      btn.classList.toggle('active', state.criteria.colors.has(col));
    });
  }

  allColorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const col = btn.dataset.color;
      if (state.criteria.colors.has(col)) {
        state.criteria.colors.delete(col);
      } else {
        state.criteria.colors.add(col);
      }
      syncColorButtons();
      updateCriteriaAndRender();
    });
  });

  // Type FilterChips (in main search row, quick-add drawer, and in binder toolbar)
  const allTypeChips = document.querySelectorAll('.m3-type-chip, .quick-type-chip, .binder-type-chip');

  function syncTypeChips() {
    allTypeChips.forEach(chip => {
      chip.classList.toggle('active', chip.dataset.type === state.criteria.mainTypes);
    });
    if (sheetTypeInput) sheetTypeInput.value = state.criteria.mainTypes || "";
  }

  allTypeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const type = chip.dataset.type;
      if (state.criteria.mainTypes === type) {
        state.criteria.mainTypes = "";
      } else {
        state.criteria.mainTypes = type;
      }
      syncTypeChips();
      updateCriteriaAndRender();
    });
  });

  // Filter Modal Bottom Sheet (showModalBottomSheet)
  const filterSheetScrim = document.getElementById('filter-sheet-scrim');
  const btnOpenFilterSheet = document.getElementById('btn-open-filter-sheet');
  const btnCloseFilterSheet = document.getElementById('btn-close-filter-sheet');
  const sheetOracleInput = document.getElementById('sheet-oracle-input');
  const sheetIdentityCheck = document.getElementById('sheet-identity-check');
  
  // Card Type Line Token Field
  const sheetTypeTokenContainer = document.getElementById('sheet-type-token-container');
  const sheetTypeChipsTrack = document.getElementById('sheet-type-chips-track');
  const sheetTypeEmbeddedInput = document.getElementById('sheet-type-embedded-input');
  const sheetTypeAutocomplete = document.getElementById('sheet-type-autocomplete');
  const sheetTypeLogicToggle = document.getElementById('sheet-type-logic-toggle');
  const sheetTypeChips = document.querySelectorAll('.sheet-type-chip');
  const sheetTypeInput = document.getElementById('sheet-type-input');
  const sheetRarityChips = document.querySelectorAll('.sheet-rarity-chip');

  // Keywords Token Field
  const sheetKeywordTokenContainer = document.getElementById('sheet-keyword-token-container');
  const sheetKeywordChipsTrack = document.getElementById('sheet-keyword-chips-track');
  const sheetKeywordEmbeddedInput = document.getElementById('sheet-keyword-embedded-input');
  const sheetKeywordAutocomplete = document.getElementById('sheet-keyword-autocomplete');
  const sheetKeywordLogicToggle = document.getElementById('sheet-keyword-logic-toggle');
  const sheetKwSelectedCount = document.getElementById('sheet-kw-selected-count');
  const btnClearAllKeywords = document.getElementById('btn-clear-all-keywords');
  const sheetKeywordSearch = sheetKeywordEmbeddedInput;
  const sheetKeywordSuggestions = sheetKeywordAutocomplete;
  const sheetSelectedKeywordsBox = document.getElementById('sheet-selected-keywords-box');
  const sheetSelectedKwTags = document.getElementById('sheet-selected-kw-tags');

  // Set / Expansion Token Field
  const sheetSetTokenContainer = document.getElementById('sheet-set-token-container');
  const sheetSetChipsTrack = document.getElementById('sheet-set-chips-track');
  const sheetSetEmbeddedInput = document.getElementById('sheet-set-embedded-input');
  const sheetSetAutocomplete = document.getElementById('sheet-set-autocomplete');
  const sheetSetLogicToggle = document.getElementById('sheet-set-logic-toggle');
  const sheetSetInput = document.getElementById('sheet-set-input');

  // Artist Name Token Field
  const sheetArtistTokenContainer = document.getElementById('sheet-artist-token-container');
  const sheetArtistChipsTrack = document.getElementById('sheet-artist-chips-track');
  const sheetArtistEmbeddedInput = document.getElementById('sheet-artist-embedded-input');
  const sheetArtistAutocomplete = document.getElementById('sheet-artist-autocomplete');
  const sheetArtistLogicToggle = document.getElementById('sheet-artist-logic-toggle');
  const sheetArtistInput = document.getElementById('sheet-artist-input');
  const sheetArtistDatalist = document.getElementById('sheet-artist-datalist');

  const sheetPmanaLogicToggle = document.getElementById('sheet-pmana-logic-toggle');
  const sheetProdManaBtns = document.querySelectorAll('#sheet-prod-mana-row .sheet-prod-mana-btn');
  const sheetFilterGroupsContainer = document.getElementById('sheet-filter-groups-container') || document.getElementById('sheet-filter-rows-container');
  const sheetFilterRowsContainer = sheetFilterGroupsContainer;
  const sheetAddFieldSelect = document.getElementById('sheet-add-field-select');
  const btnAddFilterGroup = document.getElementById('btn-add-filter-group') || document.getElementById('btn-add-filter-row');
  const btnAddFilterRow = btnAddFilterGroup;
  const btnClearFilterGroups = document.getElementById('btn-clear-filter-groups') || document.getElementById('btn-clear-filter-rows');
  const btnClearFilterRows = btnClearFilterGroups;
  const btnNumericLogicAnd = document.getElementById('btn-numeric-logic-and');
  const btnNumericLogicOr = document.getElementById('btn-numeric-logic-or');
  const sheetCmcOp = document.getElementById('sheet-cmc-op');
  const sheetCmcVal = document.getElementById('sheet-cmc-val');
  const sheetPowerOp = document.getElementById('sheet-power-op');
  const sheetPowerVal = document.getElementById('sheet-power-val');
  const sheetToughnessOp = document.getElementById('sheet-toughness-op');
  const sheetToughnessVal = document.getElementById('sheet-toughness-val');
  const sheetLoyaltyOp = document.getElementById('sheet-loyalty-op');
  const sheetLoyaltyVal = document.getElementById('sheet-loyalty-val');
  const sheetDefenseOp = document.getElementById('sheet-defense-op');
  const sheetDefenseVal = document.getElementById('sheet-defense-val');
  const sheetFormatSelect = document.getElementById('sheet-format-select');
  const sheetLegalitySelect = document.getElementById('sheet-legality-select');
  const sheetReservedCheck = document.getElementById('sheet-reserved-check');
  const sheetMultifaceCheck = document.getElementById('sheet-multiface-check');
  const sheetPromoCheck = document.getElementById('sheet-promo-check');
  const sheetGameChangerCheck = document.getElementById('sheet-gamechanger-check');
  const sheetEdhrecRankOp = document.getElementById('sheet-edhrec-rank-op');
  const sheetEdhrecRankVal = document.getElementById('sheet-edhrec-rank-val');
  const sheetSaltOp = document.getElementById('sheet-salt-op');
  const sheetSaltVal = document.getElementById('sheet-salt-val');
  const sheetOwnershipSelect = document.getElementById('sheet-ownership-select');
  const sheetFinishSelect = document.getElementById('sheet-finish-select');
  const sheetConditionSelect = document.getElementById('sheet-condition-select');
  const sheetBinderSelect = document.getElementById('sheet-binder-select');
  const sheetSignedCheck = document.getElementById('sheet-signed-check');
  const sheetAlteredCheck = document.getElementById('sheet-altered-check');
  const sheetProxyCheck = document.getElementById('sheet-proxy-check');
  const sheetDtoJson = document.getElementById('sheet-dto-json');
  const sheetBtnReset = document.getElementById('sheet-btn-reset');
  const sheetBtnApply = document.getElementById('sheet-btn-apply');

  function renderSelectedKeywords() {
    if (keywordTokenController) {
      keywordTokenController.renderChips();
    }
  }

  function populateKeywordDropdowns() {
    const toolbarKwSelects = [
      { el: searchFilterKeyword, cur: state.searchFilterKeyword || '' },
      { el: document.getElementById('set-filter-keyword'), cur: state.setFilterKeyword || '' },
      { el: document.getElementById('binder-filter-keyword'), cur: state.binderFilterKeyword || '' }
    ];

    toolbarKwSelects.forEach(({ el, cur }) => {
      if (!el) return;
      el.innerHTML = '<option value="">All Keywords</option>';
      for (const [catName, kws] of Object.entries(MTG_KEYWORD_CATEGORIES)) {
        const group = document.createElement('optgroup');
        group.label = catName;
        kws.forEach(kw => {
          const opt = document.createElement('option');
          opt.value = kw;
          opt.textContent = kw;
          group.appendChild(opt);
        });
        el.appendChild(group);
      }
      el.value = cur;
    });
  }

  function populateArtistDropdowns() {
    const artists = getAllUniqueArtists();

    if (sheetArtistDatalist) {
      sheetArtistDatalist.innerHTML = '';
      artists.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a;
        sheetArtistDatalist.appendChild(opt);
      });
    }

    if (searchFilterArtist) {
      const cur = state.searchFilterArtist || state.criteria.artist || '';
      searchFilterArtist.innerHTML = '<option value="">All Artists</option>';
      artists.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a;
        opt.textContent = a;
        searchFilterArtist.appendChild(opt);
      });
      searchFilterArtist.value = cur;
    }

    const setFilterArtistEl = document.getElementById('set-filter-artist');
    if (setFilterArtistEl) {
      const cur = state.setFilterArtist || '';
      setFilterArtistEl.innerHTML = '<option value="">All Artists</option>';
      artists.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a;
        opt.textContent = a;
        setFilterArtistEl.appendChild(opt);
      });
      setFilterArtistEl.value = cur;
    }

    const binderFilterArtistEl = document.getElementById('binder-filter-artist');
    if (binderFilterArtistEl) {
      const cur = state.binderFilterArtist || '';
      binderFilterArtistEl.innerHTML = '<option value="">All Artists</option>';
      artists.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a;
        opt.textContent = a;
        binderFilterArtistEl.appendChild(opt);
      });
      binderFilterArtistEl.value = cur;
    }
  }

  function populateSheetBinderSelect() {
    if (!sheetBinderSelect) return;
    const currentVal = state.criteria.binderName || "";
    sheetBinderSelect.innerHTML = '<option value="">Any Binder / Container</option>';
    (state.binders || []).forEach(b => {
      const opt = document.createElement('option');
      opt.value = b.name;
      opt.textContent = `${b.name} (${b.type === 'box' ? 'Box' : 'Binder'})`;
      sheetBinderSelect.appendChild(opt);
    });
    sheetBinderSelect.value = currentVal;
  }

  const NUMERIC_FIELD_DEFS = [
    { value: 'edhrecRank', label: 'EDHREC Rank', defaultOp: 'OR', placeholder: 'e.g. 5, <5 OR >10' },
    { value: 'power', label: 'Power', defaultOp: 'AND', placeholder: 'e.g. 3, >=3, <2 OR >5' },
    { value: 'toughness', label: 'Toughness', defaultOp: 'AND', placeholder: 'e.g. 4, >=4, 1..5' },
    { value: 'manaValue', label: 'Mana Value (CMC)', defaultOp: 'OR', placeholder: 'e.g. 2, <=2 OR >=6' },
    { value: 'loyalty', label: 'Loyalty', defaultOp: 'OR', placeholder: 'e.g. 4, >=4, 3..7' },
    { value: 'defense', label: 'Defense', defaultOp: 'OR', placeholder: 'e.g. 4, >=5' },
    { value: 'edhrecSaltiness', label: 'EDHREC Saltiness', defaultOp: 'OR', placeholder: 'e.g. 1.5, >1.5, 0.5..2.0' },
    { value: 'price', label: 'Price ($ USD)', defaultOp: 'OR', placeholder: 'e.g. 5, <5, >20' }
  ];

  const FILTER_FIELDS_DEF = NUMERIC_FIELD_DEFS;
  const NUMERIC_FIELDS_DEF = NUMERIC_FIELD_DEFS;

  const NUMERIC_OPS_DEF = [
    { value: 'EQUAL', symbol: '=' },
    { value: 'NOT_EQUAL', symbol: '≠' },
    { value: 'GREATER_THAN', symbol: '>' },
    { value: 'GREATER_THAN_OR_EQUAL', symbol: '≥' },
    { value: 'LESS_THAN', symbol: '<' },
    { value: 'LESS_THAN_OR_EQUAL', symbol: '≤' }
  ];

  function evaluateFieldGroup(card, group) {
    const activeConditions = (group.conditions || []).filter(
      c => c.value !== null && c.value !== undefined && String(c.value).trim() !== ''
    );
    if (activeConditions.length === 0) return true;

    const field = group.field;
    let cardVal;
    if (field === 'power') cardVal = card.power;
    else if (field === 'toughness') cardVal = card.toughness;
    else if (field === 'manaValue') cardVal = (card.cmc !== undefined ? card.cmc : card.mana_value);
    else if (field === 'loyalty') cardVal = card.loyalty;
    else if (field === 'defense') cardVal = card.defense;
    else if (field === 'edhrecRank') cardVal = card.edhrec_rank;
    else if (field === 'edhrecSaltiness') cardVal = card.edhrec_saltiness;
    else if (field === 'price') cardVal = card.price_usd;

    const results = activeConditions.map(cond => evaluateNumericExpression(cardVal, cond.value, cond.operator));

    if (group.operator === 'OR') {
      return results.some(Boolean);
    } else {
      return results.every(Boolean);
    }
  }

  function renderNumericFilterGroups() {
    const container = sheetFilterGroupsContainer || sheetFilterRowsContainer;
    if (!container) return;
    container.innerHTML = '';
    const groups = state.criteria.numericGroups || [];

    if (groups.length === 0) {
      container.innerHTML = '<div style="font-size:0.75rem; color:var(--md-sys-color-on-surface-variant); padding:10px 4px;">No filter fields added. Choose a field below and click &quot;+ Add Filter&quot; or click a preset.</div>';
      if (btnClearFilterGroups) btnClearFilterGroups.style.display = 'none';
      return;
    }

    if (btnClearFilterGroups) btnClearFilterGroups.style.display = 'inline-block';

    groups.forEach((group, groupIdx) => {
      // Slim AND divider between different filter fields
      if (groupIdx > 0) {
        const divider = document.createElement('div');
        divider.className = 'sheet-inline-and-divider';
        divider.title = 'Different filter fields are combined with AND in the database query';
        divider.innerHTML = '<span class="sheet-divider-line"></span><span class="sheet-divider-and-pill">AND</span><span class="sheet-divider-line"></span>';
        container.appendChild(divider);
      }

      const fieldDef = NUMERIC_FIELD_DEFS.find(f => f.value === group.field) || {
        value: group.field,
        label: group.field.charAt(0).toUpperCase() + group.field.slice(1),
        defaultOp: 'AND',
        placeholder: 'val'
      };

      const inlineRow = document.createElement('div');
      inlineRow.className = 'sheet-inline-filter-row';
      inlineRow.dataset.field = group.field;

      // Left: Field label
      const labelWrap = document.createElement('div');
      labelWrap.className = 'sheet-inline-field-label-wrap';
      const labelSpan = document.createElement('span');
      labelSpan.className = 'sheet-inline-field-name';
      labelSpan.textContent = fieldDef.label;
      labelWrap.appendChild(labelSpan);
      inlineRow.appendChild(labelWrap);

      // Middle: Tokens track (condition pills + same-field OR/AND toggle)
      const track = document.createElement('div');
      track.className = 'sheet-inline-tokens-track';

      (group.conditions || []).forEach((cond, condIdx) => {
        // Toggle pill between conditions in this same field
        if (condIdx > 0) {
          const opToggle = document.createElement('button');
          opToggle.type = 'button';
          const isOr = group.operator === 'OR';
          opToggle.className = 'sheet-inline-op-toggle' + (isOr ? ' or-mode' : '');
          opToggle.title = `Click to toggle ALL (AND) / ANY (OR) for ${fieldDef.label}`;
          opToggle.innerHTML = `<span>${group.operator}</span>`;
          opToggle.addEventListener('click', () => {
            group.operator = group.operator === 'OR' ? 'AND' : 'OR';
            state.criteria[group.field + 'Operator'] = group.operator;
            renderNumericFilterGroups();
            updateSheetDtoJson();
            filterAndRenderCards();
          });
          track.appendChild(opToggle);
        }

        // Condition pill widget
        const pill = document.createElement('div');
        pill.className = 'sheet-condition-pill';
        pill.dataset.id = cond.id;

        // Micro operator dropdown
        const opSelect = document.createElement('select');
        opSelect.className = 'sheet-pill-op-select';
        opSelect.title = 'Operator';
        NUMERIC_OPS_DEF.forEach(op => {
          const opt = document.createElement('option');
          opt.value = op.value;
          opt.textContent = op.symbol;
          if (op.value === cond.operator) opt.selected = true;
          opSelect.appendChild(opt);
        });
        opSelect.addEventListener('change', (e) => {
          cond.operator = e.target.value;
          updateSheetDtoJson();
          filterAndRenderCards();
        });
        pill.appendChild(opSelect);

        // Value text input
        const valInput = document.createElement('input');
        valInput.type = 'text';
        valInput.className = 'sheet-pill-val-input';
        valInput.placeholder = 'val';
        valInput.value = (cond.value !== null && cond.value !== undefined) ? cond.value : '';
        valInput.title = `Condition value for ${fieldDef.label}`;
        // Auto-size input width based on content length
        if (valInput.value.length > 3) {
          valInput.style.width = Math.min(100, Math.max(44, valInput.value.length * 9)) + 'px';
        }
        valInput.addEventListener('input', (e) => {
          cond.value = e.target.value.trim() === '' ? null : e.target.value;
          valInput.style.width = Math.min(100, Math.max(44, e.target.value.length * 9)) + 'px';
          updateSheetDtoJson();
          filterAndRenderCards();
        });
        pill.appendChild(valInput);

        // Remove condition button
        const removeCondBtn = document.createElement('button');
        removeCondBtn.type = 'button';
        removeCondBtn.className = 'sheet-pill-remove-btn';
        removeCondBtn.title = 'Remove condition';
        removeCondBtn.innerHTML = '&times;';
        removeCondBtn.addEventListener('click', () => {
          group.conditions = group.conditions.filter(c => c.id !== cond.id);
          if (group.conditions.length === 0) {
            state.criteria.numericGroups = state.criteria.numericGroups.filter(g => g.id !== group.id);
            delete state.criteria[group.field];
            delete state.criteria[group.field + 'Operator'];
          }
          renderNumericFilterGroups();
          updateSheetDtoJson();
          filterAndRenderCards();
        });
        pill.appendChild(removeCondBtn);

        track.appendChild(pill);
      });

      // Inline "+ Add Condition" button
      const addTokenBtn = document.createElement('button');
      addTokenBtn.type = 'button';
      addTokenBtn.className = 'sheet-inline-add-token-btn';
      addTokenBtn.title = `Add another condition for ${fieldDef.label}`;
      addTokenBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="11" height="11"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
      addTokenBtn.addEventListener('click', () => {
        const lastCond = (group.conditions || [])[group.conditions.length - 1];
        let nextOp = 'EQUAL';
        if (lastCond) {
          if (lastCond.operator === 'GREATER_THAN') nextOp = 'LESS_THAN';
          else if (lastCond.operator === 'GREATER_THAN_OR_EQUAL') nextOp = 'LESS_THAN_OR_EQUAL';
          else if (lastCond.operator === 'LESS_THAN') nextOp = 'GREATER_THAN';
          else if (lastCond.operator === 'LESS_THAN_OR_EQUAL') nextOp = 'GREATER_THAN_OR_EQUAL';
        }
        group.conditions.push({
          id: 'cond-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
          operator: nextOp,
          value: null
        });
        renderNumericFilterGroups();
        updateSheetDtoJson();
      });
      track.appendChild(addTokenBtn);
      inlineRow.appendChild(track);

      // Right: Remove whole field button
      const removeFieldBtn = document.createElement('button');
      removeFieldBtn.type = 'button';
      removeFieldBtn.className = 'sheet-inline-remove-field-btn';
      removeFieldBtn.title = `Remove ${fieldDef.label} filter`;
      removeFieldBtn.innerHTML = '&times;';
      removeFieldBtn.addEventListener('click', () => {
        state.criteria.numericGroups = state.criteria.numericGroups.filter(g => g.id !== group.id);
        delete state.criteria[group.field];
        delete state.criteria[group.field + 'Operator'];
        renderNumericFilterGroups();
        updateSheetDtoJson();
        filterAndRenderCards();
      });
      inlineRow.appendChild(removeFieldBtn);

      container.appendChild(inlineRow);
    });
  }

  function renderFilterRows() {
    renderNumericFilterGroups();
  }

  function addFilterGroup(field = 'edhrecRank', op = null, val = null, logic = null) {
    if (!state.criteria.numericGroups) state.criteria.numericGroups = [];
    const fieldDef = NUMERIC_FIELD_DEFS.find(f => f.value === field) || { defaultOp: 'AND' };
    let group = state.criteria.numericGroups.find(g => g.field === field);
    if (!group) {
      group = {
        id: 'group-' + field + '-' + Date.now(),
        field: field,
        operator: logic || fieldDef.defaultOp || 'AND',
        conditions: []
      };
      state.criteria.numericGroups.push(group);
    }
    const defaultOp = op || (group.operator === 'OR' ? 'LESS_THAN' : 'GREATER_THAN');
    group.conditions.push({
      id: 'cond-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      operator: defaultOp,
      value: val
    });
    renderNumericFilterGroups();
    updateSheetDtoJson();
    filterAndRenderCards();
  }

  function syncProdManaButtons() {
    sheetProdManaBtns.forEach(btn => {
      btn.classList.toggle('active', state.criteria.producedMana.has(btn.dataset.pmana));
    });
    if (sheetPmanaLogicToggle) {
      if (state.criteria.producedMana.size >= 2) {
        sheetPmanaLogicToggle.style.display = 'inline-flex';
        const op = state.criteria.producedManaOperator || 'OR';
        sheetPmanaLogicToggle.querySelectorAll('.sheet-logic-btn').forEach(btn => {
          const isActive = btn.dataset.logic === op;
          btn.classList.toggle('active', isActive);
          btn.classList.toggle('or-mode', isActive && op === 'OR');
        });
      } else {
        sheetPmanaLogicToggle.style.display = 'none';
      }
    }
  }

  function syncFilterSheetInputs() {
    if (sheetUniqueToggle) sheetUniqueToggle.checked = (state.searchUniqueMode === 'cards');
    if (sheetOracleInput) sheetOracleInput.value = state.criteria.text || "";
    syncColorButtons();
    sheetColorModeBtns.forEach(b => b.classList.toggle('active', b.dataset.cmode === (state.criteria.colorFilterMode || 'AT_LEAST')));
    if (sheetIdentityCheck) sheetIdentityCheck.checked = Boolean(state.criteria.useColorIdentity);
    if (sheetTypeInput) sheetTypeInput.value = state.criteria.mainTypes || "";
    typeTokenController?.renderChips();
    keywordTokenController?.renderChips();
    setTokenController?.renderChips();
    artistTokenController?.renderChips();
    syncQuickTypeChips();
    syncRarityChips();
    renderSelectedKeywords();
    renderFilterRows();
    syncProdManaButtons();
    if (sheetCmcOp) sheetCmcOp.value = state.criteria.manaValue?.operator || "EQUAL";
    if (sheetCmcVal) sheetCmcVal.value = (state.criteria.manaValue?.value !== null && state.criteria.manaValue?.value !== undefined) ? state.criteria.manaValue.value : "";
    if (sheetPowerOp) sheetPowerOp.value = state.criteria.power?.operator || "EQUAL";
    if (sheetPowerVal) sheetPowerVal.value = (state.criteria.power?.value !== null && state.criteria.power?.value !== undefined) ? state.criteria.power.value : "";
    if (sheetToughnessOp) sheetToughnessOp.value = state.criteria.toughness?.operator || "EQUAL";
    if (sheetToughnessVal) sheetToughnessVal.value = (state.criteria.toughness?.value !== null && state.criteria.toughness?.value !== undefined) ? state.criteria.toughness.value : "";
    if (sheetLoyaltyOp) sheetLoyaltyOp.value = state.criteria.loyalty?.operator || "EQUAL";
    if (sheetLoyaltyVal) sheetLoyaltyVal.value = (state.criteria.loyalty?.value !== null && state.criteria.loyalty?.value !== undefined) ? state.criteria.loyalty.value : "";
    if (sheetDefenseOp) sheetDefenseOp.value = state.criteria.defense?.operator || "EQUAL";
    if (sheetDefenseVal) sheetDefenseVal.value = (state.criteria.defense?.value !== null && state.criteria.defense?.value !== undefined) ? state.criteria.defense.value : "";
    if (sheetFormatSelect) sheetFormatSelect.value = state.criteria.legalities?.format || "";
    if (sheetLegalitySelect) sheetLegalitySelect.value = state.criteria.legalities?.status || "LEGAL";
    if (sheetSetInput) sheetSetInput.value = state.criteria.setCode || "";
    if (sheetArtistInput) sheetArtistInput.value = state.criteria.artist || "";
    if (sheetKeywordSearch) sheetKeywordSearch.value = "";
    if (sheetReservedCheck) {
      sheetReservedCheck.checked = Boolean(state.criteria.isReserved);
      sheetReservedCheck.closest('.sheet-flag-chip')?.classList.toggle('active', Boolean(state.criteria.isReserved));
    }
    if (sheetMultifaceCheck) {
      sheetMultifaceCheck.checked = Boolean(state.criteria.hasMultipleFaces);
      sheetMultifaceCheck.closest('.sheet-flag-chip')?.classList.toggle('active', Boolean(state.criteria.hasMultipleFaces));
    }
    if (sheetPromoCheck) {
      sheetPromoCheck.checked = Boolean(state.criteria.isPromo);
      sheetPromoCheck.closest('.sheet-flag-chip')?.classList.toggle('active', Boolean(state.criteria.isPromo));
    }
    if (sheetGameChangerCheck) {
      sheetGameChangerCheck.checked = Boolean(state.criteria.isGameChanger);
      sheetGameChangerCheck.closest('.sheet-flag-chip')?.classList.toggle('active', Boolean(state.criteria.isGameChanger));
    }
    if (sheetEdhrecRankOp) sheetEdhrecRankOp.value = state.criteria.edhrecRank?.operator || "LESS_THAN_OR_EQUAL";
    if (sheetEdhrecRankVal) sheetEdhrecRankVal.value = (state.criteria.edhrecRank?.value !== null && state.criteria.edhrecRank?.value !== undefined) ? state.criteria.edhrecRank.value : "";
    if (sheetSaltOp) sheetSaltOp.value = state.criteria.edhrecSaltiness?.operator || "LESS_THAN_OR_EQUAL";
    if (sheetSaltVal) sheetSaltVal.value = (state.criteria.edhrecSaltiness?.value !== null && state.criteria.edhrecSaltiness?.value !== undefined) ? state.criteria.edhrecSaltiness.value : "";
    if (sheetOwnershipSelect) sheetOwnershipSelect.value = state.searchFilterOwnership || "all";
    if (sheetFinishSelect) sheetFinishSelect.value = state.searchFilterFinish || "all";
    if (sheetConditionSelect) sheetConditionSelect.value = state.searchFilterCondition || "all";
    populateSheetBinderSelect();
    if (sheetSignedCheck) sheetSignedCheck.checked = Boolean(state.criteria.isSigned);
    if (sheetAlteredCheck) sheetAlteredCheck.checked = Boolean(state.criteria.isAltered);
    if (sheetProxyCheck) sheetProxyCheck.checked = Boolean(state.criteria.isProxy);
    updateSheetDtoJson();
  }

  function openFilterSheet() {
    syncFilterSheetInputs();
    filterSheetScrim?.classList.add('open');
  }

  btnOpenFilterSheet?.addEventListener('click', openFilterSheet);

  btnCloseFilterSheet?.addEventListener('click', () => {
    filterSheetScrim?.classList.remove('open');
  });

  filterSheetScrim?.addEventListener('click', (e) => {
    if (e.target === filterSheetScrim) filterSheetScrim.classList.remove('open');
  });

  // SegmentedButton for Color Filter Mode inside sheet
  const sheetColorModeBtns = document.querySelectorAll('.m3-segment-btn[data-cmode]');
  sheetColorModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sheetColorModeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.criteria.colorFilterMode = btn.dataset.cmode;
      updateSheetDtoJson();
    });
  });

  sheetOracleInput?.addEventListener('input', (e) => {
    state.criteria.text = e.target.value.trim().toLowerCase();
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetIdentityCheck?.addEventListener('change', (e) => {
    state.criteria.useColorIdentity = e.target.checked;
    updateSheetDtoJson();
  });

  // 1. Rarity Multi-Select Filter Chips
  function syncRarityChips() {
    const activeRarities = (state.criteria.rarity || '')
      .toLowerCase()
      .split(/\s+(?:OR|or|\|\||,)\s*|\s*,\s*/)
      .map(r => r.trim())
      .filter(Boolean);

    sheetRarityChips.forEach(chip => {
      chip.classList.toggle('active', activeRarities.includes(chip.dataset.rarity.toLowerCase()));
    });
  }

  sheetRarityChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const r = chip.dataset.rarity.toLowerCase();
      let active = (state.criteria.rarity || '')
        .toLowerCase()
        .split(/\s+(?:OR|or|\|\||,)\s*|\s*,\s*/)
        .map(x => x.trim())
        .filter(Boolean);

      if (active.includes(r)) {
        active = active.filter(x => x !== r);
      } else {
        active.push(r);
      }

      state.criteria.rarity = active.join(' OR ');
      syncRarityChips();
      if (searchFilterRarity) {
        searchFilterRarity.value = active.length === 1 ? active[0] : '';
      }
      if (binderFilterRarity) {
        binderFilterRarity.value = active.length === 1 ? active[0] : '';
      }
      updateSheetDtoJson();
      filterAndRenderCards();
    });
  });

  // ============================================================
  // MATERIAL 3 UNIFIED TOKEN INPUT FIELD CONTROLLER
  // ============================================================
  function initM3TokenField({
    container,
    track,
    input,
    dropdown,
    logicToggle,
    countBadge,
    clearBtn,
    getTokens,
    setTokens,
    getOperator,
    setOperator,
    defaultOperator = 'OR',
    getSuggestions,
    onChange,
    placeholder = 'Add...'
  }) {
    if (!container || !track || !input) return null;

    let highlightedIndex = -1;
    let currentMatches = [];

    function updateLogicToggleUI(count) {
      if (!logicToggle) return;
      if (count >= 2) {
        logicToggle.style.display = 'inline-flex';
        const curOp = getOperator ? getOperator() : defaultOperator;
        logicToggle.querySelectorAll('.sheet-logic-btn').forEach(btn => {
          const isActive = btn.dataset.logic === curOp;
          btn.classList.toggle('active', isActive);
          btn.classList.toggle('or-mode', isActive && curOp === 'OR');
        });
      } else {
        logicToggle.style.display = 'none';
      }
    }

    function renderChips() {
      const tokens = getTokens() || [];
      track.innerHTML = '';
      tokens.forEach(tok => {
        const chip = document.createElement('span');
        chip.className = 'm3-token-chip';
        chip.dataset.val = tok;

        const txt = document.createElement('span');
        txt.className = 'm3-token-chip-text';
        txt.textContent = tok;
        txt.title = tok;
        chip.appendChild(txt);

        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = 'm3-token-chip-remove';
        rmBtn.innerHTML = '&times;';
        rmBtn.title = `Remove ${tok}`;
        rmBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          removeToken(tok);
        });
        chip.appendChild(rmBtn);

        track.appendChild(chip);
      });

      if (countBadge) {
        if (tokens.length > 0) {
          countBadge.textContent = `${tokens.length} Selected`;
          countBadge.style.display = 'inline-block';
        } else {
          countBadge.style.display = 'none';
        }
      }

      if (clearBtn) {
        clearBtn.style.display = tokens.length > 0 ? 'inline-block' : 'none';
      }

      input.placeholder = tokens.length > 0 ? 'Add another...' : placeholder;
      updateLogicToggleUI(tokens.length);
    }

    function addToken(val) {
      const clean = String(val).trim().replace(/^['"]|['"]$/g, '');
      if (!clean) return;
      const tokens = getTokens() || [];
      const exists = tokens.some(t => t.toLowerCase() === clean.toLowerCase());
      if (!exists) {
        setTokens([...tokens, clean]);
        renderChips();
        if (onChange) onChange();
      }
      input.value = '';
      closeDropdown();
    }

    function removeToken(val) {
      const tokens = getTokens() || [];
      const filtered = tokens.filter(t => t.toLowerCase() !== String(val).toLowerCase());
      setTokens(filtered);
      renderChips();
      if (onChange) onChange();
    }

    function closeDropdown() {
      if (dropdown) {
        dropdown.style.display = 'none';
        dropdown.innerHTML = '';
      }
      highlightedIndex = -1;
      currentMatches = [];
    }

    function renderDropdown(query = '') {
      if (!dropdown || !getSuggestions) return;
      const tokens = getTokens() || [];
      const selectedSet = new Set(tokens.map(t => t.toLowerCase()));

      const matches = getSuggestions(query.trim())
        .filter(item => !selectedSet.has(item.value.toLowerCase()))
        .slice(0, 15);

      currentMatches = matches;
      highlightedIndex = -1;

      if (matches.length === 0) {
        if (query.trim()) {
          dropdown.innerHTML = '<div style="padding: 8px 12px; font-size: 0.74rem; color: var(--md-sys-color-on-surface-variant);">Press Enter to add &quot;' + query.trim() + '&quot;</div>';
          dropdown.style.display = 'block';
        } else {
          closeDropdown();
        }
        return;
      }

      dropdown.innerHTML = '';
      matches.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'm3-token-autocomplete-item';
        row.dataset.index = idx;
        row.innerHTML = `<span>${item.label}</span>${item.badge ? `<span class="m3-token-item-badge">${item.badge}</span>` : ''}`;
        row.addEventListener('click', (e) => {
          e.stopPropagation();
          addToken(item.value);
          input.focus();
        });
        dropdown.appendChild(row);
      });
      dropdown.style.display = 'block';
    }

    container.addEventListener('click', (e) => {
      if (e.target !== input && !e.target.closest('.m3-token-chip')) {
        input.focus();
      }
    });

    input.addEventListener('input', (e) => {
      const v = e.target.value;
      if (v.includes(',')) {
        const parts = v.split(',');
        parts.slice(0, -1).forEach(p => addToken(p));
        input.value = parts[parts.length - 1];
      }
      renderDropdown(input.value);
    });

    input.addEventListener('focus', () => {
      renderDropdown(input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentMatches.length > 0) {
          highlightedIndex = (highlightedIndex + 1) % currentMatches.length;
          updateHighlight();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentMatches.length > 0) {
          highlightedIndex = (highlightedIndex - 1 + currentMatches.length) % currentMatches.length;
          updateHighlight();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (highlightedIndex >= 0 && currentMatches[highlightedIndex]) {
          addToken(currentMatches[highlightedIndex].value);
        } else if (input.value.trim()) {
          addToken(input.value.trim());
        }
      } else if (e.key === 'Backspace' && input.value === '') {
        const tokens = getTokens() || [];
        if (tokens.length > 0) {
          removeToken(tokens[tokens.length - 1]);
        }
      } else if (e.key === 'Escape') {
        closeDropdown();
      }
    });

    function updateHighlight() {
      if (!dropdown) return;
      const items = dropdown.querySelectorAll('.m3-token-autocomplete-item');
      items.forEach((it, idx) => {
        it.classList.toggle('highlighted', idx === highlightedIndex);
        if (idx === highlightedIndex) {
          it.scrollIntoView({ block: 'nearest' });
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (!container.contains(e.target) && (!dropdown || !dropdown.contains(e.target))) {
        closeDropdown();
      }
    });

    if (logicToggle) {
      logicToggle.querySelectorAll('.sheet-logic-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (setOperator) setOperator(btn.dataset.logic);
          updateLogicToggleUI((getTokens() || []).length);
          if (onChange) onChange();
        });
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setTokens([]);
        renderChips();
        if (onChange) onChange();
      });
    }

    return {
      renderChips,
      addToken,
      removeToken,
      clearTokens: () => {
        setTokens([]);
        renderChips();
        if (onChange) onChange();
      }
    };
  }

  // 1. Card Types Token Controller
  typeTokenController = initM3TokenField({
    container: sheetTypeTokenContainer,
    track: sheetTypeChipsTrack,
    input: sheetTypeEmbeddedInput,
    dropdown: sheetTypeAutocomplete,
    logicToggle: sheetTypeLogicToggle,
    defaultOperator: 'OR',
    getTokens: () => state.criteria.typeTokens || [],
    setTokens: (toks) => {
      state.criteria.typeTokens = toks;
      const op = state.criteria.mainTypesOperator || 'OR';
      state.criteria.mainTypes = toks.join(` ${op} `);
      if (sheetTypeInput) sheetTypeInput.value = state.criteria.mainTypes;
      syncQuickTypeChips();
    },
    getOperator: () => state.criteria.mainTypesOperator || 'OR',
    setOperator: (op) => {
      state.criteria.mainTypesOperator = op;
      const toks = state.criteria.typeTokens || [];
      state.criteria.mainTypes = toks.join(` ${op} `);
      if (sheetTypeInput) sheetTypeInput.value = state.criteria.mainTypes;
      syncQuickTypeChips();
    },
    getSuggestions: (query) => {
      const q = query.toLowerCase();
      const KNOWN_SUPERTYPES = ['basic', 'snow', 'legendary', 'world', 'ongoing'];
      const KNOWN_MAIN_TYPES = ['creature', 'artifact', 'enchantment', 'instant', 'sorcery', 'planeswalker', 'land', 'battle', 'kindred', 'tribal'];
      let list = MTG_ALL_TYPES;
      if (q) list = list.filter(t => t.toLowerCase().includes(q));
      return list.map(t => {
        const low = t.toLowerCase();
        let badge = 'Subtype';
        if (KNOWN_SUPERTYPES.includes(low)) badge = 'Super';
        else if (KNOWN_MAIN_TYPES.includes(low)) badge = 'Main';
        return { label: t, value: t, badge };
      });
    },
    onChange: () => {
      syncQuickTypeChips();
      updateSheetDtoJson();
      filterAndRenderCards();
    },
    placeholder: 'Add type or click quick chips below (e.g. Dragon, Elf, Instant)...'
  });

  function syncQuickTypeChips() {
    const tokens = (state.criteria.typeTokens || []).map(t => t.toLowerCase());
    sheetTypeChips.forEach(chip => {
      chip.classList.toggle('active', tokens.includes(chip.dataset.type.toLowerCase()));
    });
  }

  sheetTypeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const type = chip.dataset.type;
      const tokens = state.criteria.typeTokens || [];
      const exists = tokens.some(t => t.toLowerCase() === type.toLowerCase());
      if (exists) {
        typeTokenController?.removeToken(type);
      } else {
        typeTokenController?.addToken(type);
      }
    });
  });

  // 2. Keywords Token Controller
  keywordTokenController = initM3TokenField({
    container: sheetKeywordTokenContainer,
    track: sheetKeywordChipsTrack,
    input: sheetKeywordEmbeddedInput,
    dropdown: sheetKeywordAutocomplete,
    logicToggle: sheetKeywordLogicToggle,
    countBadge: sheetKwSelectedCount,
    clearBtn: btnClearAllKeywords,
    defaultOperator: 'AND',
    getTokens: () => Array.from(state.criteria.keywords || []),
    setTokens: (toks) => {
      state.criteria.keywords = new Set(toks);
    },
    getOperator: () => state.criteria.keywordOperator || 'AND',
    setOperator: (op) => {
      state.criteria.keywordOperator = op;
    },
    getSuggestions: (query) => {
      const q = query.toLowerCase();
      let list = MTG_ALL_KEYWORDS;
      if (q) list = list.filter(k => k.toLowerCase().includes(q));
      return list.map(kw => {
        let catName = 'Mechanic';
        for (const [cat, kws] of Object.entries(MTG_KEYWORD_CATEGORIES)) {
          if (kws.includes(kw)) { catName = cat; break; }
        }
        return { label: kw, value: kw, badge: catName };
      });
    },
    onChange: () => {
      updateSheetDtoJson();
      filterAndRenderCards();
    },
    placeholder: 'Search 170+ keywords (e.g. Flying, Haste, Cascade, Delve)...'
  });

  // 3. Set / Expansion Token Controller
  setTokenController = initM3TokenField({
    container: sheetSetTokenContainer,
    track: sheetSetChipsTrack,
    input: sheetSetEmbeddedInput,
    dropdown: sheetSetAutocomplete,
    logicToggle: sheetSetLogicToggle,
    defaultOperator: 'OR',
    getTokens: () => state.criteria.setTokens || [],
    setTokens: (toks) => {
      state.criteria.setTokens = toks;
      const op = state.criteria.setCodeOperator || 'OR';
      state.criteria.setCode = toks.join(` ${op} `);
      if (sheetSetInput) sheetSetInput.value = state.criteria.setCode;
    },
    getOperator: () => state.criteria.setCodeOperator || 'OR',
    setOperator: (op) => {
      state.criteria.setCodeOperator = op;
      const toks = state.criteria.setTokens || [];
      state.criteria.setCode = toks.join(` ${op} `);
      if (sheetSetInput) sheetSetInput.value = state.criteria.setCode;
    },
    getSuggestions: (query) => {
      const q = query.toLowerCase();
      const allSets = getAllUniqueSets();
      let list = allSets;
      if (q) {
        list = list.filter(s => s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q));
      }
      return list.map(s => ({
        label: `${s.name} (${s.code})`,
        value: s.code,
        badge: s.code
      }));
    },
    onChange: () => {
      updateSheetDtoJson();
      filterAndRenderCards();
    },
    placeholder: 'Add set (e.g. MH2, DMR, NEO)...'
  });

  // 4. Artist Name Token Controller
  artistTokenController = initM3TokenField({
    container: sheetArtistTokenContainer,
    track: sheetArtistChipsTrack,
    input: sheetArtistEmbeddedInput,
    dropdown: sheetArtistAutocomplete,
    logicToggle: sheetArtistLogicToggle,
    defaultOperator: 'OR',
    getTokens: () => state.criteria.artistTokens || [],
    setTokens: (toks) => {
      state.criteria.artistTokens = toks;
      const op = state.criteria.artistOperator || 'OR';
      state.criteria.artist = toks.join(` ${op} `);
      if (sheetArtistInput) sheetArtistInput.value = state.criteria.artist;
    },
    getOperator: () => state.criteria.artistOperator || 'OR',
    setOperator: (op) => {
      state.criteria.artistOperator = op;
      const toks = state.criteria.artistTokens || [];
      state.criteria.artist = toks.join(` ${op} `);
      if (sheetArtistInput) sheetArtistInput.value = state.criteria.artist;
    },
    getSuggestions: (query) => {
      const q = query.toLowerCase();
      const allArtists = getAllUniqueArtists();
      let list = allArtists;
      if (q) list = list.filter(a => a.toLowerCase().includes(q));
      return list.map(a => ({
        label: a,
        value: a,
        badge: 'Artist'
      }));
    },
    onChange: () => {
      updateSheetDtoJson();
      filterAndRenderCards();
    },
    placeholder: 'Search artist (e.g. Jesper Ejsing, Rebecca Guay)...'
  });

  sheetProdManaBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pm = btn.dataset.pmana;
      if (state.criteria.producedMana.has(pm)) {
        state.criteria.producedMana.delete(pm);
      } else {
        state.criteria.producedMana.add(pm);
      }
      syncProdManaButtons();
      updateSheetDtoJson();
      filterAndRenderCards();
    });
  });

  sheetPmanaLogicToggle?.querySelectorAll('.sheet-logic-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.criteria.producedManaOperator = btn.dataset.logic;
      syncProdManaButtons();
      updateSheetDtoJson();
      filterAndRenderCards();
    });
  });

  btnAddFilterGroup?.addEventListener('click', () => {
    const selectedField = sheetAddFieldSelect ? sheetAddFieldSelect.value : 'edhrecRank';
    addFilterGroup(selectedField);
  });

  btnClearFilterGroups?.addEventListener('click', () => {
    state.criteria.numericGroups = [];
    renderNumericFilterGroups();
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  document.querySelectorAll('.sheet-preset-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const preset = chip.dataset.preset;
      if (preset === 'edhrec-split') {
        state.criteria.numericGroups = [
          {
            id: 'group-edhrecRank',
            field: 'edhrecRank',
            operator: 'OR',
            conditions: [
              { id: 'row-e1', operator: 'LESS_THAN', value: '5' },
              { id: 'row-e2', operator: 'GREATER_THAN', value: '10' }
            ]
          }
        ];
      } else if (preset === 'power-range') {
        state.criteria.numericGroups = [
          {
            id: 'group-power',
            field: 'power',
            operator: 'AND',
            conditions: [
              { id: 'row-p1', operator: 'GREATER_THAN', value: '3' },
              { id: 'row-p2', operator: 'LESS_THAN', value: '6' }
            ]
          }
        ];
      } else if (preset === 'toughness-range') {
        state.criteria.numericGroups = [
          {
            id: 'group-toughness',
            field: 'toughness',
            operator: 'AND',
            conditions: [
              { id: 'row-t1', operator: 'GREATER_THAN_OR_EQUAL', value: '4' },
              { id: 'row-t2', operator: 'LESS_THAN_OR_EQUAL', value: '5' }
            ]
          }
        ];
      } else if (preset === 'cmc-split') {
        state.criteria.numericGroups = [
          {
            id: 'group-manaValue',
            field: 'manaValue',
            operator: 'OR',
            conditions: [
              { id: 'row-c1', operator: 'LESS_THAN_OR_EQUAL', value: '2' },
              { id: 'row-c2', operator: 'GREATER_THAN_OR_EQUAL', value: '6' }
            ]
          }
        ];
      }
      renderNumericFilterGroups();
      updateSheetDtoJson();
      filterAndRenderCards();
    });
  });

  sheetFormatSelect?.addEventListener('change', (e) => {
    state.criteria.legalities.format = e.target.value;
    updateSheetDtoJson();
  });

  sheetLegalitySelect?.addEventListener('change', (e) => {
    state.criteria.legalities.status = e.target.value;
    updateSheetDtoJson();
  });

  sheetSetInput?.addEventListener('input', (e) => {
    state.criteria.setCode = e.target.value.trim().toUpperCase();
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetArtistInput?.addEventListener('input', (e) => {
    state.criteria.artist = e.target.value.trim();
    if (searchFilterArtist) searchFilterArtist.value = state.criteria.artist;
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetReservedCheck?.addEventListener('change', (e) => {
    state.criteria.isReserved = e.target.checked;
    e.target.closest('.sheet-flag-chip')?.classList.toggle('active', e.target.checked);
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetMultifaceCheck?.addEventListener('change', (e) => {
    state.criteria.hasMultipleFaces = e.target.checked;
    e.target.closest('.sheet-flag-chip')?.classList.toggle('active', e.target.checked);
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetPromoCheck?.addEventListener('change', (e) => {
    state.criteria.isPromo = e.target.checked;
    e.target.closest('.sheet-flag-chip')?.classList.toggle('active', e.target.checked);
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetGameChangerCheck?.addEventListener('change', (e) => {
    state.criteria.isGameChanger = e.target.checked;
    e.target.closest('.sheet-flag-chip')?.classList.toggle('active', e.target.checked);
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetEdhrecRankOp?.addEventListener('change', (e) => {
    state.criteria.edhrecRank.operator = e.target.value;
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetEdhrecRankVal?.addEventListener('input', (e) => {
    state.criteria.edhrecRank.value = e.target.value.trim() === "" ? null : e.target.value.trim();
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetSaltOp?.addEventListener('change', (e) => {
    state.criteria.edhrecSaltiness.operator = e.target.value;
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetSaltVal?.addEventListener('input', (e) => {
    state.criteria.edhrecSaltiness.value = e.target.value.trim() === "" ? null : e.target.value.trim();
    updateSheetDtoJson();
    filterAndRenderCards();
  });

  sheetOwnershipSelect?.addEventListener('change', (e) => {
    state.searchFilterOwnership = e.target.value;
    if (searchFilterOwnership) searchFilterOwnership.value = e.target.value;
    updateSheetDtoJson();
  });

  sheetFinishSelect?.addEventListener('change', (e) => {
    state.searchFilterFinish = e.target.value;
    if (searchFilterFinish) searchFilterFinish.value = e.target.value;
    updateSheetDtoJson();
  });

  sheetConditionSelect?.addEventListener('change', (e) => {
    state.searchFilterCondition = e.target.value;
    if (searchFilterCondition) searchFilterCondition.value = e.target.value;
    if (e.target.value !== 'all') {
      state.searchFilterOwnership = 'owned';
      if (searchFilterOwnership) searchFilterOwnership.value = 'owned';
      if (sheetOwnershipSelect) sheetOwnershipSelect.value = 'owned';
    }
    updateSheetDtoJson();
  });

  sheetBinderSelect?.addEventListener('change', (e) => {
    state.criteria.binderName = e.target.value;
    updateSheetDtoJson();
  });

  sheetSignedCheck?.addEventListener('change', (e) => {
    state.criteria.isSigned = e.target.checked;
    updateSheetDtoJson();
  });

  sheetAlteredCheck?.addEventListener('change', (e) => {
    state.criteria.isAltered = e.target.checked;
    updateSheetDtoJson();
  });

  sheetProxyCheck?.addEventListener('change', (e) => {
    state.criteria.isProxy = e.target.checked;
    updateSheetDtoJson();
  });

  function resetAllCriteria() {
    if (searchInput) searchInput.value = "";
    if (quickAddSearchInput) quickAddSearchInput.value = "";
    if (binderCardSearchInput) binderCardSearchInput.value = "";
    if (sheetTypeInput) sheetTypeInput.value = "";
    state.criteria.name = "";
    state.criteria.text = "";
    state.criteria.colors.clear();
    state.criteria.colorFilterMode = "AT_LEAST";
    state.criteria.useColorIdentity = false;
    state.criteria.mainTypes = "";
    state.criteria.typeTokens = [];
    state.criteria.mainTypesOperator = "OR";
    state.criteria.supertypes = "";
    state.criteria.subtypes = "";
    state.criteria.rarity = "";
    state.criteria.keywords.clear();
    state.criteria.keywordOperator = "AND";
    state.criteria.producedMana.clear();
    state.criteria.producedManaOperator = "OR";
    state.criteria.setTokens = [];
    state.criteria.setCode = "";
    state.criteria.setCodeOperator = "OR";
    state.criteria.artistTokens = [];
    state.criteria.artist = "";
    state.criteria.artistOperator = "OR";
    syncQuickTypeChips();
    syncRarityChips();
    state.criteria.numericGroups = [];
    state.criteria.numericFilters = [];
    state.criteria.power = [];
    state.criteria.powerOperator = "AND";
    state.criteria.toughness = [];
    state.criteria.toughnessOperator = "AND";
    state.criteria.manaValue = [];
    state.criteria.manaValueOperator = "OR";
    state.criteria.loyalty = [];
    state.criteria.loyaltyOperator = "OR";
    state.criteria.defense = [];
    state.criteria.defenseOperator = "OR";
    state.criteria.edhrecRank = [];
    state.criteria.edhrecRankOperator = "OR";
    state.criteria.edhrecSaltiness = [];
    state.criteria.edhrecSaltinessOperator = "OR";
    state.criteria.price = [];
    state.criteria.priceOperator = "OR";
    renderNumericFilterGroups();
    state.criteria.legalities = { format: "", status: "LEGAL" };
    state.criteria.setCode = "";
    state.criteria.artist = "";
    state.criteria.isReserved = false;
    state.criteria.hasMultipleFaces = false;
    state.criteria.isPromo = false;
    state.criteria.isGameChanger = false;
    state.criteria.isSigned = false;
    state.criteria.isAltered = false;
    state.criteria.isProxy = false;
    state.criteria.binderName = "";
    state.criteria.edhrecRank = { operator: "LESS_THAN_OR_EQUAL", value: null };
    state.criteria.edhrecSaltiness = { operator: "LESS_THAN_OR_EQUAL", value: null };

    state.searchFilterOwnership = "all";
    state.searchFilterFinish = "all";
    state.searchFilterCondition = "all";
    state.searchFilterCmc = "all";
    state.searchFilterPrice = "all";
    state.searchFilterArtist = "";
    state.searchFilterKeyword = "";
    state.searchSort = "name-asc";
    state.searchUniqueMode = "cards";
    syncSearchModeToggle();

    if (searchFilterRarity) searchFilterRarity.value = "";
    if (searchFilterOwnership) searchFilterOwnership.value = "all";
    if (searchFilterFinish) searchFilterFinish.value = "all";
    if (searchFilterCondition) searchFilterCondition.value = "all";
    if (searchFilterCmc) searchFilterCmc.value = "all";
    if (searchFilterPrice) searchFilterPrice.value = "all";
    if (searchFilterArtist) searchFilterArtist.value = "";
    if (searchFilterKeyword) searchFilterKeyword.value = "";
    if (searchSortSelect) searchSortSelect.value = "name-asc";
    if (btnClearSearchFilters) btnClearSearchFilters.style.display = "none";
    if (binderFilterRarity) binderFilterRarity.value = "";
    if (sheetArtistInput) sheetArtistInput.value = "";
    if (sheetKeywordSearch) sheetKeywordSearch.value = "";
    renderSelectedKeywords();

    syncFilterSheetInputs();

    if (window.resetInBinderFilters) window.resetInBinderFilters();
    if (window.resetInSetFilters) window.resetInSetFilters();
    updateCriteriaAndRender();
    showToast("Criteria reset");
  }

  sheetBtnReset?.addEventListener('click', resetAllCriteria);

  sheetBtnApply?.addEventListener('click', () => {
    filterSheetScrim?.classList.remove('open');
    updateCriteriaAndRender();
    showToast("Filters applied!");
  });

  function updateSheetDtoJson() {
    const dto = {};
    let count = 0;
    if (state.criteria.name) { dto.name = state.criteria.name; count++; }

    // 1. Rules text
    if (state.criteria.text) {
      const rawText = state.criteria.text.trim();
      if (rawText) {
        const hasOr = /\s+(?:OR|or|\|\|)\s+/.test(rawText);
        const parts = rawText.split(/\s+(?:OR|or|\|\||AND|and|&&)\s+|\s*,\s*/).map(p => p.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean);
        dto.text = parts.length > 0 ? parts : [rawText];
        if (parts.length > 1) {
          dto.textOperator = hasOr ? "OR" : "AND";
        }
        count++;
      }
    }

    // 2. Colors
    if (state.criteria.colors && state.criteria.colors.size > 0) {
      dto.colors = Array.from(state.criteria.colors);
      dto.colorFilterMode = state.criteria.colorFilterMode || "AT_LEAST";
      dto.useColorIdentity = Boolean(state.criteria.useColorIdentity);
      count++;
    }

    // 3. Card Types, Supertypes & Subtypes
    const currentTypeTokens = (state.criteria.typeTokens && state.criteria.typeTokens.length > 0)
      ? state.criteria.typeTokens
      : (state.criteria.mainTypes ? state.criteria.mainTypes.split(/\s+(?:OR|or|\|\||AND|and|&&)\s+|\s*,\s*/).map(t => t.trim().replace(/^['"]|['"]$/g, '')).filter(Boolean) : []);

    if (currentTypeTokens.length > 0) {
      const KNOWN_SUPERTYPES = ['basic', 'snow', 'legendary', 'world', 'ongoing'];
      const KNOWN_MAIN_TYPES = ['creature', 'artifact', 'enchantment', 'instant', 'sorcery', 'planeswalker', 'land', 'battle', 'kindred', 'tribal'];

      const inferredOp = state.criteria.mainTypesOperator || (/\s+(?:AND|and|&&)\s+/.test(state.criteria.mainTypes || '') ? "AND" : "OR");

      const foundMain = [];
      const foundSuper = [];
      const foundSub = [];

      currentTypeTokens.forEach(tok => {
        const low = tok.toLowerCase();
        const cap = tok.charAt(0).toUpperCase() + tok.slice(1).toLowerCase();
        if (KNOWN_SUPERTYPES.includes(low)) {
          if (!foundSuper.includes(cap)) foundSuper.push(cap);
        } else if (KNOWN_MAIN_TYPES.includes(low)) {
          if (!foundMain.includes(cap)) foundMain.push(cap);
        } else {
          if (!foundSub.includes(cap)) foundSub.push(cap);
        }
      });

      if (foundMain.length > 0) {
        dto.mainTypes = foundMain;
        if (foundMain.length > 1) dto.mainTypesOperator = inferredOp;
        count++;
      }
      if (foundSuper.length > 0) {
        dto.supertypes = foundSuper;
        if (foundSuper.length > 1) dto.supertypesOperator = inferredOp;
        count++;
      }
      if (foundSub.length > 0) {
        dto.subtypes = foundSub;
        if (foundSub.length > 1) dto.subtypesOperator = inferredOp;
        count++;
      }
      if (foundMain.length === 0 && foundSuper.length === 0 && foundSub.length === 0) {
        dto.mainTypes = currentTypeTokens;
        if (currentTypeTokens.length > 1) dto.mainTypesOperator = inferredOp;
        count++;
      }
    }

    // 4. Rarity
    if (state.criteria.rarity) {
      const rawRarity = state.criteria.rarity.trim();
      if (rawRarity) {
        const hasAnd = /\s+(?:AND|and|&&)\s+/.test(rawRarity);
        const parts = rawRarity.split(/\s+(?:OR|or|\|\||AND|and|&&)\s+|\s*,\s*/).map(p => p.trim().toLowerCase()).filter(Boolean);
        dto.rarity = parts.length > 0 ? parts : [rawRarity];
        if (parts.length > 1) {
          dto.rarityOperator = hasAnd ? "AND" : "OR";
        }
        count++;
      }
    }

    // 5. Keywords
    if (state.criteria.keywords && state.criteria.keywords.size > 0) {
      dto.keywords = Array.from(state.criteria.keywords);
      if (state.criteria.keywords.size > 1) {
        dto.keywordOperator = state.criteria.keywordOperator || "AND";
      }
      count++;
    }

    // 6. Produced Mana
    if (state.criteria.producedMana && state.criteria.producedMana.size > 0) {
      dto.producedMana = Array.from(state.criteria.producedMana);
      if (state.criteria.producedMana.size > 1) {
        dto.producedManaOperator = state.criteria.producedManaOperator || "OR";
      }
      count++;
    }

    // 7. Numeric Filters
    const groups = state.criteria.numericGroups || [];
    groups.forEach(group => {
      const activeConditions = (group.conditions || []).filter(
        c => c.value !== null && c.value !== undefined && String(c.value).trim() !== ""
      );
      if (activeConditions.length > 0) {
        dto[group.field] = activeConditions.map(c => ({
          value: c.value,
          operator: c.operator || "EQUAL"
        }));
        dto[group.field + "Operator"] = group.operator || "AND";
        count += activeConditions.length;
      }
    });

    if (state.criteria.legalities?.format) {
      dto.legalities = { [state.criteria.legalities.format]: state.criteria.legalities.status || "LEGAL" };
      count++;
    }

    // 8. Set Code
    const currentSetTokens = (state.criteria.setTokens && state.criteria.setTokens.length > 0)
      ? state.criteria.setTokens
      : (state.criteria.setCode ? state.criteria.setCode.split(/\s+(?:OR|or|\|\||AND|and|&&)\s+|\s*,\s*/).map(p => p.trim().toUpperCase()).filter(Boolean) : []);
    if (currentSetTokens.length > 0) {
      dto.setCode = currentSetTokens;
      if (currentSetTokens.length > 1) {
        dto.setCodeOperator = state.criteria.setCodeOperator || (/\s+(?:AND|and|&&)\s+/.test(state.criteria.setCode || '') ? "AND" : "OR");
      }
      count++;
    }

    // 9. Artist
    const currentArtistTokens = (state.criteria.artistTokens && state.criteria.artistTokens.length > 0)
      ? state.criteria.artistTokens
      : (state.criteria.artist ? state.criteria.artist.split(/\s+(?:OR|or|\|\||AND|and|&&)\s+|\s*,\s*/).map(p => p.trim()).filter(Boolean) : []);
    if (currentArtistTokens.length > 0) {
      dto.artist = currentArtistTokens;
      if (currentArtistTokens.length > 1) {
        dto.artistOperator = state.criteria.artistOperator || (/\s+(?:AND|and|&&)\s+/.test(state.criteria.artist || '') ? "AND" : "OR");
      }
      count++;
    }
    if (state.criteria.isReserved) { dto.isReserved = true; count++; }
    if (state.criteria.hasMultipleFaces) { dto.hasMultipleFaces = true; count++; }
    if (state.criteria.isPromo) { dto.isPromo = true; count++; }
    if (state.criteria.isGameChanger) { dto.isGameChanger = true; count++; }
    if (state.criteria.edhrecRank?.value !== null && state.criteria.edhrecRank?.value !== undefined) {
      dto.edhrecRank = [{ value: state.criteria.edhrecRank.value, operator: state.criteria.edhrecRank.operator || "LESS_THAN_OR_EQUAL" }];
      count++;
    }
    if (state.criteria.edhrecSaltiness?.value !== null && state.criteria.edhrecSaltiness?.value !== undefined) {
      dto.edhrecSaltiness = [{ value: state.criteria.edhrecSaltiness.value, operator: state.criteria.edhrecSaltiness.operator || "LESS_THAN_OR_EQUAL" }];
      count++;
    }
    if (state.searchFilterOwnership && state.searchFilterOwnership !== 'all') {
      dto.ownership = state.searchFilterOwnership;
      count++;
    }
    if (state.searchFilterFinish && state.searchFilterFinish !== 'all') {
      dto.finish = state.searchFilterFinish;
      count++;
    }
    if (state.searchFilterCondition && state.searchFilterCondition !== 'all') {
      dto.condition = state.searchFilterCondition;
      count++;
    }
    if (state.criteria.binderName) {
      dto.binderName = state.criteria.binderName;
      count++;
    }
    if (state.criteria.isSigned) { dto.isSigned = true; count++; }
    if (state.criteria.isAltered) { dto.isAltered = true; count++; }
    if (state.criteria.isProxy) { dto.isProxy = true; count++; }

    if (sheetDtoJson) sheetDtoJson.textContent = JSON.stringify(dto, null, 2);
    if (activeFilterBadge) {
      activeFilterBadge.textContent = count;
      activeFilterBadge.style.display = count > 0 ? 'inline-block' : 'none';
    }
    if (quickAddActiveFilterBadge) {
      quickAddActiveFilterBadge.textContent = count;
      quickAddActiveFilterBadge.style.display = count > 0 ? 'inline-block' : 'none';
    }
    if (binderActiveFilterBadge) {
      binderActiveFilterBadge.textContent = count;
      binderActiveFilterBadge.style.display = count > 0 ? 'inline-block' : 'none';
    }
    if (setActiveFilterBadge) {
      setActiveFilterBadge.textContent = count;
      setActiveFilterBadge.style.display = count > 0 ? 'inline-block' : 'none';
    }
  }

  function filterAndRenderCards() {
    updateCriteriaAndRender();
  }

  function updateCriteriaAndRender() {
    updateSheetDtoJson();
    syncTypeChips();
    syncColorButtons();
    renderSearchResults();
    if (window.renderQuickAddCards) window.renderQuickAddCards();
    if (window.renderCollection) window.renderCollection();
    if (window.renderSetCards) window.renderSetCards();
  }

  function hasActiveSearchFilters() {
    const c = state.criteria;
    const hasCriteria = Boolean(
      c.text ||
      c.supertypes ||
      c.subtypes ||
      (c.keywords && c.keywords.size > 0) ||
      (c.producedMana && c.producedMana.size > 0) ||
      ((c.numericFilters || []).some(f => f.value !== null && f.value !== undefined && f.value !== "")) ||
      (c.manaValue && c.manaValue.value !== null) ||
      (c.power && c.power.value !== null) ||
      (c.toughness && c.toughness.value !== null) ||
      (c.loyalty && c.loyalty.value !== null) ||
      (c.defense && c.defense.value !== null) ||
      (c.legalities && c.legalities.format) ||
      c.setCode ||
      c.artist ||
      c.isReserved ||
      c.hasMultipleFaces ||
      c.isPromo ||
      c.isGameChanger ||
      c.isSigned ||
      c.isAltered ||
      c.isProxy ||
      c.binderName ||
      (c.edhrecRank && c.edhrecRank.value !== null) ||
      (c.edhrecSaltiness && c.edhrecSaltiness.value !== null)
    );

    return Boolean(
      c.name ||
      c.colors.size > 0 ||
      c.mainTypes ||
      c.rarity ||
      (state.searchFilterOwnership && state.searchFilterOwnership !== 'all') ||
      (state.searchFilterFinish && state.searchFilterFinish !== 'all') ||
      (state.searchFilterCondition && state.searchFilterCondition !== 'all') ||
      (state.searchFilterCmc && state.searchFilterCmc !== 'all') ||
      (state.searchFilterPrice && state.searchFilterPrice !== 'all') ||
      (state.searchFilterArtist && state.searchFilterArtist !== '') ||
      (state.searchFilterKeyword && state.searchFilterKeyword !== '') ||
      (state.searchSort && state.searchSort !== 'name-asc') ||
      hasCriteria
    );
  }

  // Filter algorithm
  function filterCards(cardsToFilter) {
    const catalog = cardsToFilter || (window.getAllPrintingsCatalog ? window.getAllPrintingsCatalog() : state.cards);
    const c = state.criteria;
    const rawFiltered = catalog.filter(card => {
      // 1. Name & Rules text
      if (c.name && !card.name.toLowerCase().includes(c.name)) return false;
      if (c.text && !evaluateTextExpression(card.oracle_text, c.text)) return false;

      // 2. Colors & Color Identity
      if (c.colors.size > 0) {
        const cardColors = c.useColorIdentity ? (card.color_identity || []) : (card.colors || []);
        const selColors = Array.from(c.colors);
        if (c.colorFilterMode === 'EXACT') {
          if (cardColors.length !== selColors.length || !selColors.every(col => cardColors.includes(col))) return false;
        } else if (c.colorFilterMode === 'AT_LEAST') {
          if (!selColors.every(col => cardColors.includes(col))) return false;
        } else if (c.colorFilterMode === 'AT_MOST') {
          if (!cardColors.every(col => selColors.includes(col))) return false;
        } else if (c.colorFilterMode === 'COMMANDER') {
          if (!cardColors.every(col => selColors.includes(col))) return false;
        }
      }

      // 3. Types, Supertypes & Subtypes (Unified type line search)
      if (c.mainTypes && !evaluateTextExpression(card.type_line || card.main_types, c.mainTypes)) return false;
      if (c.supertypes && !evaluateTextExpression(card.type_line || card.supertypes, c.supertypes)) return false;
      if (c.subtypes && !evaluateTextExpression(card.type_line || card.subtypes, c.subtypes)) return false;

      // 4. Rarity
      if (c.rarity && !evaluateTextExpression(card.rarity, c.rarity)) return false;

      // 5. Keywords (Supports AND / OR chaining)
      if (c.keywords && c.keywords.size > 0) {
        const cardKws = (card.keywords || []).map(k => k.toLowerCase());
        const cardOracle = (card.oracle_text || '').toLowerCase();
        const kwOp = c.keywordOperator || 'AND';
        if (kwOp === 'OR') {
          let anyMatch = false;
          for (const kw of c.keywords) {
            const kwLow = kw.toLowerCase();
            if (cardKws.includes(kwLow) || cardOracle.includes(kwLow)) {
              anyMatch = true;
              break;
            }
          }
          if (!anyMatch) return false;
        } else {
          for (const kw of c.keywords) {
            const kwLow = kw.toLowerCase();
            if (!cardKws.includes(kwLow) && !cardOracle.includes(kwLow)) {
              return false;
            }
          }
        }
      }

      // 6. Produced Mana (Supports OR / AND chaining)
      if (c.producedMana && c.producedMana.size > 0) {
        const prod = card.produced_mana || card.producedMana || [];
        const pmanaOp = c.producedManaOperator || 'OR';
        if (pmanaOp === 'AND') {
          for (const pm of c.producedMana) {
            if (!prod.includes(pm)) return false;
          }
        } else {
          let anyMatch = false;
          for (const pm of c.producedMana) {
            if (prod.includes(pm)) {
              anyMatch = true;
              break;
            }
          }
          if (!anyMatch) return false;
        }
      }

      // 7. Quick Toolbar Filters:
      const own = state.searchFilterOwnership || 'all';
      if (own !== 'all') {
        const isOwned = (card.owned > 0 || card.owned_foil > 0);
        if (own === 'owned' && !isOwned) return false;
        if (own === 'missing' && isOwned) return false;
      }

      const finish = state.searchFilterFinish || 'all';
      if (finish === 'foil') {
        const isFoil = card.is_foil || (card.owned_foil && card.owned_foil > 0) || (card.finishes && card.finishes.includes('foil')) || (card.foil_price_usd !== undefined && card.foil_price_usd !== null);
        if (!isFoil) return false;
      } else if (finish === 'non-foil') {
        const isNonFoil = !card.is_foil || (card.owned - (card.owned_foil || 0) > 0) || (card.finishes && card.finishes.includes('nonfoil')) || (card.price_usd !== undefined && card.price_usd !== null);
        if (!isNonFoil) return false;
      }

      // Condition Filter (automatically scopes to owned cards)
      const cond = state.searchFilterCondition || 'all';
      if (cond !== 'all') {
        const isOwned = (card.owned > 0 || card.owned_foil > 0);
        if (!isOwned) return false;
        const condVal = (card.condition || 'NM').toUpperCase();
        if (cond === 'NM' && condVal !== 'NM') return false;
        if (cond === 'LP' && condVal !== 'NM' && condVal !== 'LP') return false;
        if (cond === 'MP' && condVal !== 'MP') return false;
        if (cond === 'HP' && condVal !== 'HP' && condVal !== 'DMG') return false;
      }

      const cmc = state.searchFilterCmc || 'all';
      if (cmc !== 'all') {
        if (cmc === '6+') {
          if ((card.cmc || 0) < 6) return false;
        } else {
          const targetCmc = parseFloat(cmc);
          if ((card.cmc !== undefined ? Math.floor(card.cmc) : 0) !== targetCmc) return false;
        }
      }

      const price = state.searchFilterPrice || 'all';
      if (price !== 'all') {
        const p = card.price_usd || 0;
        if (price === 'under1' && p >= 1.0) return false;
        if (price === '1to5' && (p < 1.0 || p > 5.0)) return false;
        if (price === '5to20' && (p <= 5.0 || p > 20.0)) return false;
        if (price === 'over20' && p <= 20.0) return false;
        if (price === 'over50' && p <= 50.0) return false;
      }

      // 8. Field-Grouped Numeric & Stats Filters (AND between fields, field-specific operator within each field)
      const activeGroups = (c.numericGroups || []).filter(group => 
        (group.conditions || []).some(cond => cond.value !== null && cond.value !== undefined && String(cond.value).trim() !== "")
      );
      if (activeGroups.length > 0) {
        const allGroupsMatch = activeGroups.every(group => evaluateFieldGroup(card, group));
        if (!allGroupsMatch) return false;
      }

      // 9. Legality, Set & Artist
      if (c.legalities && c.legalities.format) {
        const cardLeg = card.legalities?.[c.legalities.format] || "NOT_LEGAL";
        if (cardLeg !== c.legalities.status) return false;
      }
      if (c.setCode && !evaluateTextExpression(card.set_code, c.setCode)) return false;
      if (c.artist && !evaluateTextExpression(card.artist_name || card.artist, c.artist)) return false;
      if (state.searchFilterArtist && !evaluateTextExpression(card.artist_name || card.artist, state.searchFilterArtist)) return false;

      // Quick Toolbar Keyword Filter
      if (state.searchFilterKeyword) {
        const targetKw = state.searchFilterKeyword.toLowerCase();
        const cardKws = (card.keywords || []).map(k => k.toLowerCase());
        const cardOracle = (card.oracle_text || '').toLowerCase();
        if (!cardKws.includes(targetKw) && !cardOracle.includes(targetKw)) return false;
      }

      // 10. Card Flags
      if (c.isReserved && !card.is_reserved) return false;
      if (c.hasMultipleFaces && !card.has_multiple_faces) return false;
      if (c.isPromo && !card.is_promo) return false;
      if (c.isGameChanger && !card.is_game_changer) return false;

      // 11. Community & EDHREC
      if (c.edhrecRank && c.edhrecRank.value !== null && c.edhrecRank.value !== "") {
        if (!evaluateNumericExpression(card.edhrec_rank, c.edhrecRank.value, c.edhrecRank.operator)) return false;
      }
      if (c.edhrecSaltiness && c.edhrecSaltiness.value !== null && c.edhrecSaltiness.value !== "") {
        if (!evaluateNumericExpression(card.edhrec_saltiness, c.edhrecSaltiness.value, c.edhrecSaltiness.operator)) return false;
      }

      // 12. Physical Collection & Inventory
      if (c.binderName) {
        const bTarget = c.binderName.toLowerCase();
        const cBinder = (card.binder || card.binderId || '').toLowerCase();
        if (cBinder !== bTarget) return false;
        const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(card.id) : null;
        if (b ? b.inBinderCount <= 0 : ((card.owned || 0) <= 0)) return false;
      }
      if (c.isSigned && !card.is_signed) return false;
      if (c.isAltered && !card.is_altered) return false;
      if (c.isProxy && !card.is_proxy) return false;

      return true;
    });

    // 2. If 'prints' mode, return all printings directly
    if (state.searchUniqueMode === 'prints') {
      return rawFiltered.map(c => ({ ...c, _uniquePrintingsCount: 1 }));
    }

    // 3. If 'cards' mode (Default): Collapse all printings by card name
    const nameMap = new Map();
    rawFiltered.forEach(card => {
      const nameKey = card.name.trim().toLowerCase();
      if (!nameMap.has(nameKey)) {
        nameMap.set(nameKey, []);
      }
      nameMap.get(nameKey).push(card);
    });

    const collapsed = [];
    nameMap.forEach((printingsList) => {
      const allKnownPrintings = window.getCardPrintings ? window.getCardPrintings(printingsList[0].name) : printingsList;
      
      const sorted = [...printingsList].sort((a, b) => {
        const aOwned = (a.owned || 0) > 0 ? 1 : 0;
        const bOwned = (b.owned || 0) > 0 ? 1 : 0;
        if (aOwned !== bOwned) return bOwned - aOwned;
        return (b.price_usd || 0) - (a.price_usd || 0);
      });

      const rep = { ...sorted[0] };
      rep._uniquePrintingsCount = Math.max(printingsList.length, allKnownPrintings.length);
      rep._allPrintings = allKnownPrintings;
      rep._totalOwned = allKnownPrintings.reduce((sum, p) => sum + (p.owned || 0), 0);
      rep._totalFoil = allKnownPrintings.reduce((sum, p) => sum + (p.owned_foil || 0), 0);
      collapsed.push(rep);
    });

    return collapsed;
  }

  function renderSearchResults() {
    if (!searchCardGrid) return;
    const filtered = filterCards();

    // Sort cards
    const sortMode = state.searchSort || 'name-asc';
    if (sortMode === 'price-desc') {
      filtered.sort((a, b) => (b.price_usd || 0) - (a.price_usd || 0));
    } else if (sortMode === 'price-asc') {
      filtered.sort((a, b) => (a.price_usd || 0) - (b.price_usd || 0));
    } else if (sortMode === 'rarity') {
      const rRank = { mythic: 4, rare: 3, uncommon: 2, common: 1 };
      filtered.sort((a, b) => (rRank[(b.rarity || '').toLowerCase()] || 0) - (rRank[(a.rarity || '').toLowerCase()] || 0));
    } else if (sortMode === 'cmc') {
      filtered.sort((a, b) => (a.cmc || 0) - (b.cmc || 0));
    } else {
      filtered.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }

    const isPrintsMode = state.searchUniqueMode === 'prints';
    const fullCatalog = window.getAllPrintingsCatalog ? window.getAllPrintingsCatalog() : state.cards;
    const totalCount = isPrintsMode 
      ? fullCatalog.length 
      : new Set(fullCatalog.map(c => c.name.toLowerCase())).size;

    const isFiltered = hasActiveSearchFilters();
    if (btnClearSearchFilters) {
      btnClearSearchFilters.style.display = isFiltered ? 'inline-flex' : 'none';
    }

    const cardsQuickDot = document.getElementById('cards-quick-filter-dot');
    if (cardsQuickDot) {
      const c = state.criteria;
      const hasQuick = Boolean(
        c.colors.size > 0 ||
        c.mainTypes ||
        c.rarity ||
        (state.searchFilterOwnership && state.searchFilterOwnership !== 'all') ||
        (state.searchFilterFinish && state.searchFilterFinish !== 'all') ||
        (state.searchFilterCondition && state.searchFilterCondition !== 'all') ||
        (state.searchFilterCmc && state.searchFilterCmc !== 'all') ||
        (state.searchFilterPrice && state.searchFilterPrice !== 'all') ||
        (state.searchFilterArtist && state.searchFilterArtist !== '') ||
        (state.searchFilterKeyword && state.searchFilterKeyword !== '') ||
        c.artist ||
        (c.keywords && c.keywords.size > 0)
      );
      cardsQuickDot.style.display = hasQuick ? 'inline-block' : 'none';
    }

    if (searchMatchCountEl) {
      const isMobile = document.body.classList.contains('mobile-mode') || window.innerWidth <= 600;
      if (isMobile) {
        searchMatchCountEl.textContent = isFiltered ? `${filtered.length}/${totalCount}` : `${totalCount} ${isPrintsMode ? 'Prints' : 'Cards'}`;
      } else {
        if (isFiltered) {
          searchMatchCountEl.textContent = `Showing ${filtered.length} of ${totalCount} ${isPrintsMode ? 'Prints' : 'Unique Cards'}`;
        } else {
          searchMatchCountEl.textContent = `${totalCount} ${isPrintsMode ? 'Prints' : 'Unique Cards'}`;
        }
      }
    }

    searchCardGrid.innerHTML = '';

    if (filtered.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = 'binder-empty-search';
      emptyState.style.gridColumn = '1 / -1';
      emptyState.innerHTML = `
        <div style="font-size: 1rem; font-weight: 600; margin-bottom: 6px;">No cards match your filter</div>
        <p style="font-size: 0.8rem; margin-bottom: 14px;">Try adjusting your search criteria, mana colors, or filters.</p>
        <button class="m3-btn-outlined" id="btn-empty-search-reset" style="margin: 0 auto; height: 34px; padding: 0 14px; font-size: 0.78rem;">Clear Filters</button>
      `;
      emptyState.querySelector('#btn-empty-search-reset')?.addEventListener('click', () => {
        resetAllCriteria();
      });
      searchCardGrid.appendChild(emptyState);
      return;
    }

    filtered.forEach(card => {
      const cardEl = document.createElement('div');
      cardEl.className = 'm3-card';
      const isGroupedByCard = state.searchUniqueMode !== 'prints';

      let flagBadges = '';
      if (!isGroupedByCard && (card.is_foil || card.owned_foil > 0)) {
        flagBadges += '<span class="coll-badge owned">Foil</span>';
      }
      if (card.is_signed) flagBadges += '<span class="coll-badge cond">Signed</span>';
      if (card.is_altered) flagBadges += '<span class="coll-badge cond">Alter</span>';
      if (card.is_proxy) flagBadges += '<span class="coll-badge cond">Proxy</span>';

      let printsBadge = '';
      if (card._uniquePrintingsCount > 1) {
        printsBadge = `<button class="coll-badge prints-pill btn-card-prints-view" title="View all ${card._uniquePrintingsCount} printings across sets">${card._uniquePrintingsCount} Prints ▾</button>`;
      }

      // Hide set badge when 'Group by Card' (collapse printings) is active
      const setBadge = !isGroupedByCard ? `<span class="coll-badge cond">${card.set_code || 'SET'}</span>` : '';

      const displayOwned = card._totalOwned !== undefined ? card._totalOwned : (card.owned || 0);
      const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
      const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');

      cardEl.innerHTML = `
        <div class="m3-card-media">
          <img src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" loading="lazy" class="scryfall-card-img" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
        </div>
        <div class="m3-card-content">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 4px;">
            <div class="m3-card-title">${card.name}</div>
            <div class="mana-cost-display" style="flex-shrink: 0;">${formatManaSymbols(card.mana_cost)}</div>
          </div>
          <div class="m3-card-subtitle">${card.type_line}</div>
          <div class="tile-coll-badges" style="margin: 4px 0 6px 0;">
            <span class="coll-badge owned">${displayOwned}x</span>
            ${setBadge}
            ${printsBadge}
            ${flagBadges}
          </div>
          <div class="m3-card-actions">
            <span class="m3-price-tag">$${card.price_usd.toFixed(2)}</span>
            <button class="m3-icon-btn btn-add-card-deck" style="width: 28px; height: 28px;" title="Add to Deck">+</button>
          </div>
        </div>
      `;

      const cardImgEl = cardEl.querySelector('.scryfall-card-img');
      if (cardImgEl && window.Scryfall) {
        window.Scryfall.observe(cardImgEl);
      }

      cardEl.addEventListener('click', (e) => {
        if (e.target.closest('.btn-add-card-deck') || e.target.closest('.btn-card-prints-view')) return;
        window.openCardInspector(card);
      });

      cardEl.querySelector('.btn-card-prints-view')?.addEventListener('click', (e) => {
        e.stopPropagation();
        window.openCardInspector(card, 'inspector-tab-versions');
      });

      cardEl.querySelector('.btn-add-card-deck').addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.openChooseDeckModal) {
          window.openChooseDeckModal(card);
        } else if (window.addCardToActiveDeck) {
          window.addCardToActiveDeck(card.id);
        }
      });

      searchCardGrid.appendChild(cardEl);
    });
  }

  // Initialize dropdowns & filter rows
  populateKeywordDropdowns();
  populateArtistDropdowns();
  renderFilterRows();

  // Expose on window for other modules
  window.filterCards = filterCards;
  window.filterAndRenderCards = filterAndRenderCards;
  window.renderSearchResults = renderSearchResults;
  window.updateCriteriaAndRender = updateCriteriaAndRender;
  window.resetAllCriteria = resetAllCriteria;
  window.syncColorButtons = syncColorButtons;
  window.syncTypeChips = syncTypeChips;
  window.populateKeywordDropdowns = populateKeywordDropdowns;
  window.populateArtistDropdowns = populateArtistDropdowns;
  window.renderSelectedKeywords = renderSelectedKeywords;
  window.renderFilterRows = renderNumericFilterGroups;
  window.renderNumericFilterGroups = renderNumericFilterGroups;
  window.addFilterGroup = addFilterGroup;
  window.addFilterRow = addFilterGroup;
});
