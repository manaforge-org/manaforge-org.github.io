// Manaforge Prototype: Global Application State & Utilities

const state = {
  deviceMode: "web", // 'web' or 'mobile'
  cards: [...SAMPLE_CARDS],
  decks: JSON.parse(JSON.stringify(INITIAL_DECKS)),
  binders: [...BINDERS],
  activeDeckId: "deck_modern_murktide",
  deckScreenMode: "overview", // 'overview' (all decks browser) or 'workspace' (active deck builder)
  deckOverviewTab: "my-decks", // 'my-decks' or 'precons'
  selectedPreconId: "precon_breed_lethality",
  preconScreenMode: "catalog", // 'catalog' or 'viewer'
  preconSearch: "",
  preconSetFilter: "all",
  preconColorFilter: new Set(),
  preconSort: "recent",
  preconViewerMode: "list", // 'list', 'grid', 'stats'
  preconViewerSearch: "",
  deckOverviewSearch: "",
  deckOverviewFormat: "all",
  deckOverviewSort: "recent",
  defaultDeckView: "arena", // 'arena' (Board) or 'list' (List)
  activeDeckMode: "arena", // 'arena' or 'list'
  deckListStyle: "art", // 'art' (Visual with card artworks) or 'compact' (Dense text list)
  deckGrouping: "type", // 'type', 'cmc', 'color', 'rarity', 'none'
  deckSorting: "cmc-asc", // 'cmc-asc', 'cmc-desc', 'name-asc', 'price-desc', 'color'
  activeTab: "view-home",
  cardsTab: "search", // 'search' or 'sets'
  selectedSetCode: "DMR",
  setsSearch: "",
  setsTypeFilter: "all",
  setCardSearch: "",
  setFilterColors: new Set(),
  setFilterType: "",
  setFilterRarity: "",
  setFilterOwnership: "all", // 'all', 'owned', 'missing'
  setFilterFinish: "all", // 'all', 'foil', 'non-foil'
  setFilterCondition: "all", // 'all', 'NM', 'LP', 'MP', 'HP'
  setFilterCmc: "all", // 'all', '0', '1', '2', '3', '4', '5', '6+'
  setFilterPrice: "all", // 'all', 'under1', '1to5', '5to20', 'over20', 'over50'
  setFilterArtist: "",
  setFilterKeyword: "",
  setSort: "collector", // 'collector', 'price-desc', 'price-asc', 'rarity', 'name-asc', 'cmc'
  setGrouping: "none", // 'none', 'color', 'type', 'rarity', 'ownership', 'cmc', 'price'
  selectedCard: null,
  selectedBinderId: "binder_1",
  binderScreenMode: "overview", // 'overview' (all binders hub) or 'viewer' (pocket page / continuous box viewer)
  binderOverviewSearch: "",
  binderOverviewSort: "recent",
  binderOverviewTypeFilter: "all", // 'all', 'binder', 'box'
  editingBinderId: null,
  binderPageIndex: 0,
  binderGrouping: "none", // 'none', 'type', 'color', 'rarity', 'cmc', 'price'
  binderCardSearch: "",
  binderFilterColors: new Set(),
  binderFilterType: "",
  binderFilterFinish: "all", // 'all', 'foil', 'non-foil'
  binderFilterCondition: "all", // 'all', 'NM', 'LP', etc.
  binderFilterCmc: "all",
  binderFilterPrice: "all",
  binderFilterAvailability: "in-binder", // 'in-binder' (present in binder), 'checked-out' (in decks), 'all' (both)
  binderFilterArtist: "",
  binderFilterKeyword: "",
  binderSort: "default",
  searchFilterOwnership: "all",
  searchFilterFinish: "all",
  searchFilterCondition: "all",
  searchFilterCmc: "all",
  searchFilterPrice: "all",
  searchFilterArtist: "",
  searchFilterKeyword: "",
  searchSort: "name-asc",
  searchUniqueMode: "cards", // 'cards' (collapse printings by name/oracleId) or 'prints' (show all printings across sets)
  quickAddOpen: false,

  // Multi-Currency & Price Source
  currency: "USD", // 'USD', 'EUR', 'TIX'
  priceSource: "tcgplayer", // 'tcgplayer' (USD Market), 'cardmarket' (EUR Trend), 'cardhoarder' (TIX)
  currencyRates: { USD: 1.0, EUR: 0.92, TIX: 1.25 },

  // Custom Deck Role Tagging
  cardTags: {}, // cardId -> array of string tags e.g. ['Ramp', 'Removal']

  // Trade Binder & Trade Calculator
  cardTradeFlags: {}, // cardId -> boolean
  tradeSideA: [], // Your offer: array of { card, count, price }
  tradeSideB: [], // Partner's offer: array of { card, count, price }

  // Offline Sync Status & Cache Metrics
  powerSyncStatus: "synced", // 'synced', 'syncing', 'offline'
  powerSyncPendingCount: 0,
  powerSyncLastSync: Date.now(),
  localDatabaseCards: 94093,
  localDatabaseBytes: 50541312, // 48.2 MB
  imageCacheCount: 1248,
  imageCacheBytes: 195450880, // 186.4 MB
  isSimulatingOffline: false,
  
  // Backend Criteria: CardSearchCriteriaDTO & CollectionCardSearchCriteriaDTO
  criteria: {
    name: "",
    text: "",
    colors: new Set(),
    colorFilterMode: "AT_LEAST", // EXACT, AT_LEAST, AT_MOST, COMMANDER
    useColorIdentity: false,
    mainTypes: "",
    typeTokens: [],
    mainTypesOperator: "OR",
    supertypes: "",
    subtypes: "",
    rarity: "",
    keywords: new Set(),
    keywordOperator: "AND",
    producedMana: new Set(),
    // Field-Grouped Numeric & Stats Filters (AND between fields, field-specific operator within each field)
    numericGroups: [
      {
        id: "group-power",
        field: "power",
        operator: "AND",
        conditions: [
          { id: "cond-p1", operator: "GREATER_THAN", value: null }
        ]
      },
      {
        id: "group-toughness",
        field: "toughness",
        operator: "AND",
        conditions: [
          { id: "cond-t1", operator: "GREATER_THAN", value: null }
        ]
      }
    ],
    numericFilters: [], // legacy compatibility
    numericFilterLogic: "AND",
    power: [],
    powerOperator: "AND",
    toughness: [],
    toughnessOperator: "AND",
    manaValue: [],
    manaValueOperator: "OR",
    loyalty: [],
    loyaltyOperator: "OR",
    defense: [],
    defenseOperator: "OR",
    edhrecRank: [],
    edhrecRankOperator: "OR",
    edhrecSaltiness: [],
    edhrecSaltinessOperator: "OR",
    price: [],
    priceOperator: "OR",
    legalities: { format: "", status: "LEGAL" },
    setCode: "",
    setTokens: [],
    setCodeOperator: "OR",
    artist: "",
    artistTokens: [],
    artistOperator: "OR",
    isReserved: false,
    hasMultipleFaces: false,
    isPromo: false,
    isGameChanger: false,
    isSigned: false,
    isAltered: false,
    isProxy: false,
    binderName: ""
  },

  arena: {
    zoom: 1.0,
    panX: 30,
    panY: 30,
    isPanning: false
  }
};

if (typeof window !== 'undefined') {
  window.state = state;
}

// ============================================================
// AUDIO STUBS (Silent prototype per user request)
// ============================================================
function playBeep() {}
function playCardDropSound() {}
function playSuccessSound() {}

// ============================================================
// TOAST NOTIFICATION
// ============================================================
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2400);
}

// ============================================================
// CURRENCY & PRICE FORMATTING (Multi-Currency & Price Sources)
// ============================================================
function formatPrice(usdAmount, options = {}) {
  const amount = Number(usdAmount) || 0;
  const currency = state.currency || 'USD';
  if (currency === 'EUR') {
    const rate = state.currencyRates?.EUR || 0.92;
    return '€' + (amount * rate).toFixed(2);
  } else if (currency === 'TIX') {
    const rate = state.currencyRates?.TIX || 1.25;
    return (amount * rate).toFixed(2) + ' TIX';
  }
  return '$' + amount.toFixed(2);
}
window.formatPrice = formatPrice;

function setCurrency(currency) {
  if (!['USD', 'EUR', 'TIX'].includes(currency)) return;
  state.currency = currency;
  if (currency === 'USD') state.priceSource = 'tcgplayer';
  else if (currency === 'EUR') state.priceSource = 'cardmarket';
  else if (currency === 'TIX') state.priceSource = 'cardhoarder';
  window.dispatchEvent(new CustomEvent('manaforge:currency-changed', {
    detail: { currency, priceSource: state.priceSource }
  }));
}
window.setCurrency = setCurrency;

// ============================================================
// OFFICIAL GATHERER / SCRYFALL CARD RULINGS
// ============================================================
const CARD_RULINGS = {
  card_murktide: [
    { date: "2021-06-18", text: "Delve does not change the spell's mana cost or mana value. It only changes how you pay that cost." },
    { date: "2021-06-18", text: "If Murktide Regent is cast from a graveyard, the card itself is not in the graveyard as you exile cards with delve." },
    { date: "2021-06-18", text: "Murktide Regent's last ability triggers whenever one or more instant or sorcery cards leave your graveyard for any reason, not just via delve." }
  ],
  card_the_one_ring: [
    { date: "2023-06-23", text: "Protection from everything means that you cannot be damaged, enchanted, equipped, fortified, or targeted by anything." },
    { date: "2023-06-23", text: "Protection from everything does not stop non-targeting global effects like 'each player loses life' or Wrath of God." },
    { date: "2023-06-23", text: "The burden counters on The One Ring remain if it leaves and returns to the battlefield as a new object without counters." }
  ],
  card_blood_moon: [
    { date: "2018-03-16", text: "Nonbasic lands lose all other abilities they had and gain the basic land type Mountain. They produce {R}." },
    { date: "2018-03-16", text: "Nonbasic lands still retain their nonbasic supertype. They do not count as basic lands for effects that search for basic lands." }
  ],
  card_ragavan: [
    { date: "2021-06-18", text: "You must still follow normal timing permissions and pay all costs for the exiled card you cast." },
    { date: "2021-06-18", text: "If you cast Ragavan for its dash cost, you return it to its owner's hand at the beginning of the next end step." }
  ],
  card_sheoldred: [
    { date: "2022-09-09", text: "Whenever you draw a card (including your normal draw step draw), you gain 2 life." },
    { date: "2022-09-09", text: "Whenever an opponent draws multiple cards, Sheoldred triggers once for each card drawn." }
  ],
  card_stp: [
    { date: "2016-06-08", text: "The amount of life gained is equal to the creature's power as that creature last existed on the battlefield." },
    { date: "2016-06-08", text: "If the creature's power was negative when it left, its controller gains 0 life." }
  ],
  card_force_of_will: [
    { date: "2020-08-07", text: "You may pay 1 life and exile a blue card from your hand only when you cast Force of Will, not after." },
    { date: "2020-08-07", text: "The mana value of Force of Will is still 5 even if you cast it by paying its alternate cost." }
  ],
  card_atraxa: [
    { date: "2020-08-07", text: "Proliferate allows you to choose any number of permanents and/or players with counters, and give each another counter of each kind already there." },
    { date: "2020-08-07", text: "You can choose yourself to gain another experience counter, or choose planeswalkers for additional loyalty counters." }
  ],
  card_counterspell: [
    { date: "2021-06-18", text: "Counter target spell puts the countered spell directly into its owner's graveyard from the stack without resolving." }
  ],
  card_invasion_gobakhan: [
    { date: "2023-04-14", text: "When Invasion of Gobakhan enters the battlefield, target opponent reveals their hand and you exile a nonland card from it." },
    { date: "2023-04-14", text: "When the last defense counter is removed from Invasion of Gobakhan, exile it, then cast it transformed as Lightshield Array." }
  ]
};
window.CARD_RULINGS = CARD_RULINGS;

// ============================================================
// TOKENS, EMBLEMS & COUNTER TRACKERS
// ============================================================
const CARD_TOKENS = {
  card_ragavan: [
    {
      name: "Treasure Token",
      type_line: "Token Artifact — Treasure",
      text: "{T}, Sacrifice this artifact: Add one mana of any color.",
      image_url: "https://cards.scryfall.io/normal/front/1/7/17ff987d-0d67-4a0b-934c-1ec78b66e3fa.jpg"
    }
  ],
  card_sheoldred: [
    {
      name: "Zombie Token",
      type_line: "Token Creature — Zombie",
      power: "2",
      toughness: "2",
      text: "A 2/2 black Zombie creature token.",
      image_url: "https://cards.scryfall.io/normal/front/d/e/de468d60-7052-47ef-a5c9-9477028fa75e.jpg"
    }
  ],
  card_the_one_ring: [
    {
      name: "Burden Counter Tracker",
      type_line: "Status Counter",
      text: "Tracks burden counters. At upkeep, lose 1 life per burden counter; tap to draw that many cards.",
      image_url: "https://cards.scryfall.io/normal/front/a/7/a73297d2-580c-4174-a427-265f6916d09f.jpg"
    }
  ],
  card_atraxa: [
    {
      name: "+1/+1 & Loyalty Counters",
      type_line: "Counter Tracker",
      text: "Counters affected by Proliferate: +1/+1 counters, Loyalty counters, Poison counters, Charge counters.",
      image_url: "https://cards.scryfall.io/normal/front/b/2/b2e330dd-7cd3-445d-9c05-56e4a57526e9.jpg"
    }
  ],
  card_nicol_bolas: [
    {
      name: "Nicol Bolas Emblem",
      type_line: "Emblem — Nicol Bolas",
      text: "At the beginning of your end step, each opponent who doesn't control a legendary creature or planeswalker loses the game.",
      image_url: "https://cards.scryfall.io/normal/front/2/c/2c3d5102-c305-4461-8360-534aba0f5c02.jpg"
    }
  ]
};
window.CARD_TOKENS = CARD_TOKENS;

// ============================================================
// DOUBLE-FACED CARDS (DFC) TRANSFORM MAPPINGS
// ============================================================
const CARD_DFC_FACES = {
  card_invasion_gobakhan: {
    front: {
      name: "Invasion of Gobakhan",
      mana_cost: "{1}{W}",
      type_line: "Battle — Siege",
      defense: "3",
      text: "When Invasion of Gobakhan enters, target opponent reveals their hand. You may exile a nonland card from it. For as long as that card remains exiled, its owner may play it, but it costs {2} more to cast.\nWhen the last defense counter is removed from Invasion of Gobakhan, exile it, then cast it transformed.",
      image_url: "https://cards.scryfall.io/normal/front/6/7/6703c130-df6b-44dd-9611-3867084defc6.jpg",
      art_crop_url: "https://cards.scryfall.io/art_crop/front/6/7/6703c130-df6b-44dd-9611-3867084defc6.jpg"
    },
    back: {
      name: "Lightshield Array",
      mana_cost: "",
      type_line: "Enchantment",
      text: "At the beginning of your end step, put a +1/+1 counter on each creature that attacked this turn.\nSacrifice Lightshield Array: Permanents you control gain hexproof and indestructible until end of turn.",
      image_url: "https://cards.scryfall.io/normal/back/6/7/6703c130-df6b-44dd-9611-3867084defc6.jpg",
      art_crop_url: "https://cards.scryfall.io/art_crop/back/6/7/6703c130-df6b-44dd-9611-3867084defc6.jpg"
    }
  },
  card_mh3_237: {
    front: {
      name: "Ajani, Nacatl Pariah",
      mana_cost: "{1}{W}",
      type_line: "Legendary Creature — Cat Warrior",
      power: "1",
      toughness: "2",
      text: "When Ajani enters, create a 2/1 white Cat Warrior creature token.\nWhenever one or more other Cats you control die, you may exile Ajani, then return him to the battlefield transformed under his owner's control.",
      image_url: "https://cards.scryfall.io/normal/front/0/d/0d16e8e0-31b2-4389-afd6-783c501f6fa0.jpg",
      art_crop_url: "https://cards.scryfall.io/art_crop/front/0/d/0d16e8e0-31b2-4389-afd6-783c501f6fa0.jpg"
    },
    back: {
      name: "Ajani, Nacatl Avenger",
      mana_cost: "",
      type_line: "Legendary Planeswalker — Ajani",
      loyalty: "3",
      text: "+2: Put a +1/+1 counter on each Cat you control.\n0: Create a 2/1 white Cat Warrior creature token. If you control a red permanent other than Ajani, he deals damage equal to the number of creatures you control to any target.\n-4: Each opponent chooses an artifact, a creature, an enchantment, and a planeswalker they control, then sacrifices the rest.",
      image_url: "https://cards.scryfall.io/normal/back/0/d/0d16e8e0-31b2-4389-afd6-783c501f6fa0.jpg",
      art_crop_url: "https://cards.scryfall.io/art_crop/back/0/d/0d16e8e0-31b2-4389-afd6-783c501f6fa0.jpg"
    }
  }
};
window.CARD_DFC_FACES = CARD_DFC_FACES;

// ============================================================
// CUSTOM DECK ROLE TAGS
// ============================================================
const INITIAL_CARD_TAGS = {
  card_stp: ["Removal", "Counterspell"],
  card_cyclonic_rift: ["BoardWipe", "Removal"],
  card_counterspell: ["Counterspell"],
  card_force_of_will: ["Counterspell"],
  card_wrath_of_god: ["BoardWipe"],
  card_teferis_prot: ["Counterspell", "Synergy"],
  card_sol_ring: ["Ramp"],
  card_dark_rit: ["Ramp"],
  card_rhystic_study: ["CardDraw", "Synergy"],
  card_smothering_tithe: ["Ramp", "Synergy"],
  card_the_one_ring: ["CardDraw", "Synergy"],
  card_demonic_tutor: ["Tutor"],
  card_vamp_tutor: ["Tutor"],
  card_brainstorm: ["CardDraw"],
  card_ragavan: ["Ramp", "CardDraw"],
  card_sheoldred: ["Finisher", "Synergy"],
  card_craterhoof: ["Finisher"],
  card_murktide: ["Finisher"],
  card_lightning_bolt: ["Removal"],
  card_blood_moon: ["Synergy"],
  card_esper_sentinel: ["CardDraw"],
  card_birds_of_par: ["Ramp"],
  card_command_tower: ["Land"],
  card_steam_vents: ["Land"],
  card_scalding_tarn: ["Land"],
  card_island: ["Land"],
  card_mountain: ["Land"]
};
state.cardTags = { ...INITIAL_CARD_TAGS };
window.INITIAL_CARD_TAGS = INITIAL_CARD_TAGS;

// ============================================================
// FORMAT MANA SYMBOLS
// ============================================================
function formatManaSymbols(str) {
  if (!str) return '';
  return str.replace(/\{([A-Za-z0-9\/\+]+)\}/g, (match, rawSym) => {
    let sym = rawSym.toLowerCase().replace(/[\/]/g, '');
    if (sym === 't') sym = 'tap';
    else if (sym === 'q') sym = 'untap';
    return `<i class="ms ms-${sym} ms-cost ms-shadow" title="{${rawSym}}"></i>`;
  });
}

function getActiveDeck() {
  return state.decks.find(d => d.id === state.activeDeckId) || state.decks[0];
}

function parseNumericClause(str, defaultOp) {
  if (!str) return null;
  str = String(str).trim();
  // Strip optional field name prefix if user typed 'edhrank <5' or 'rank <5'
  str = str.replace(/^(?:edh(?:rec)?_?(?:rank|saltiness)?|power|toughness|cmc|mana_?value|loyalty|defense|price)\s*/i, '');

  // Range like 1..5 or 1-5 or 1 to 5
  const rangeMatch = str.match(/^(\d+(?:\.\d+)?)\s*(?:\.\.|\s+to\s+|-)\s*(\d+(?:\.\d+)?)$/i);
  if (rangeMatch) {
    const min = parseFloat(rangeMatch[1]);
    const max = parseFloat(rangeMatch[2]);
    return (val) => val !== undefined && val !== null && !isNaN(val) && parseFloat(val) >= min && parseFloat(val) <= max;
  }

  // Operator + number, or bare number
  const opMatch = str.match(/^([<>!=]=?|≠|≤|≥)?\s*(\d+(?:\.\d+)?)$/);
  if (opMatch) {
    const opSym = opMatch[1];
    const target = parseFloat(opMatch[2]);
    let op = defaultOp || 'EQUAL';
    if (opSym === '<') op = 'LESS_THAN';
    else if (opSym === '<=' || opSym === '≤') op = 'LESS_THAN_OR_EQUAL';
    else if (opSym === '>') op = 'GREATER_THAN';
    else if (opSym === '>=' || opSym === '≥') op = 'GREATER_THAN_OR_EQUAL';
    else if (opSym === '!=' || opSym === '≠') op = 'NOT_EQUAL';
    else if (opSym === '=' || opSym === '==') op = 'EQUAL';

    return (val) => {
      if (val === undefined || val === null || isNaN(val)) return false;
      const v = parseFloat(val);
      if (isNaN(v)) return false;
      switch (op) {
        case 'EQUAL': return v === target;
        case 'NOT_EQUAL': return v !== target;
        case 'LESS_THAN': return v < target;
        case 'LESS_THAN_OR_EQUAL': return v <= target;
        case 'GREATER_THAN': return v > target;
        case 'GREATER_THAN_OR_EQUAL': return v >= target;
        default: return false;
      }
    };
  }
  return null;
}

function evaluateNumericExpression(fieldValue, expr, defaultOp = 'EQUAL') {
  if (expr === null || expr === undefined || expr === '') return true;
  if (typeof expr === 'number') {
    const fn = parseNumericClause(String(expr), defaultOp);
    return fn ? fn(fieldValue) : true;
  }
  const s = String(expr).trim();
  if (!s) return true;

  // Split into OR groups (OR, ||, or comma if comma-separated list of clauses)
  const orParts = s.split(/\s+(?:OR|or|\|\|)\s+|\s*,\s*/);
  return orParts.some(orPart => {
    // Inside each OR part, split into AND parts (AND, &&)
    const andParts = orPart.split(/\s+(?:AND|and|&&)\s+/);
    return andParts.every(andPart => {
      const fn = parseNumericClause(andPart, defaultOp);
      return fn ? fn(fieldValue) : true;
    });
  });
}

function evaluateTextExpression(fieldValue, expr) {
  if (expr === null || expr === undefined || expr === '') return true;
  const s = String(expr).trim();
  if (!s) return true;

  let values = [];
  if (Array.isArray(fieldValue)) {
    values = fieldValue.map(v => String(v).toLowerCase().trim());
  } else if (typeof fieldValue === 'string') {
    values = [fieldValue.toLowerCase().trim()];
  } else if (fieldValue) {
    values = [String(fieldValue).toLowerCase().trim()];
  }
  if (values.length === 0) return false;
  const fullCombined = values.join(' ');

  const orParts = s.split(/\s+(?:OR|or|\|\|)\s+|\s*,\s*/);
  return orParts.some(orPart => {
    const andParts = orPart.split(/\s+(?:AND|and|&&)\s+/);
    return andParts.every(andPart => {
      const target = andPart.trim().toLowerCase().replace(/^['"]|['"]$/g, '');
      if (!target) return true;
      return values.some(v => v === target || v.includes(target)) || fullCombined.includes(target);
    });
  });
}

function matchesNumeric(fieldValue, operator, targetValue) {
  if (targetValue === null || targetValue === undefined || targetValue === "") return true;
  return evaluateNumericExpression(fieldValue, targetValue, operator);
}

if (typeof window !== 'undefined') {
  window.state = state;
  window.parseNumericClause = parseNumericClause;
  window.evaluateNumericExpression = evaluateNumericExpression;
  window.evaluateTextExpression = evaluateTextExpression;
  window.matchesNumeric = matchesNumeric;
}

// ============================================================
// CARD SORTING COMPARATOR
// ============================================================
function compareDeckCards(itemA, itemB, sortType) {
  const cardA = state.cards.find(c => c.id === itemA.cardId) || {};
  const cardB = state.cards.find(c => c.id === itemB.cardId) || {};

  switch (sortType) {
    case 'cmc-asc': {
      const cmcA = cardA.cmc ?? 0;
      const cmcB = cardB.cmc ?? 0;
      if (cmcA !== cmcB) return cmcA - cmcB;
      return (cardA.name || '').localeCompare(cardB.name || '');
    }
    case 'cmc-desc': {
      const cmcA = cardA.cmc ?? 0;
      const cmcB = cardB.cmc ?? 0;
      if (cmcA !== cmcB) return cmcB - cmcA;
      return (cardA.name || '').localeCompare(cardB.name || '');
    }
    case 'name-asc': {
      return (cardA.name || '').localeCompare(cardB.name || '');
    }
    case 'price-desc': {
      const pA = cardA.price_usd ?? 0;
      const pB = cardB.price_usd ?? 0;
      if (pA !== pB) return pB - pA;
      return (cardA.name || '').localeCompare(cardB.name || '');
    }
    case 'color': {
      const getColRank = (c) => {
        const cols = c.colors || [];
        if (cols.length === 0) return 70; // Colorless
        if (cols.length > 1) return 60; // Multicolored
        const colMap = { 'W': 10, 'U': 20, 'B': 30, 'R': 40, 'G': 50 };
        return colMap[cols[0]] || 90;
      };
      const rA = getColRank(cardA);
      const rB = getColRank(cardB);
      if (rA !== rB) return rA - rB;
      return (cardA.name || '').localeCompare(cardB.name || '');
    }
    default:
      return 0;
  }
}

// ============================================================
// CURATED ALTERNATE PRINTINGS DATABASE (ACROSS SETS)
// ============================================================
const ADDITIONAL_PRINTINGS = [
  {
    "id": "card_bolt_2x2",
    "name": "Lightning Bolt",
    "mana_cost": "{R}",
    "cmc": 1,
    "mana_value": 1,
    "type_line": "Instant",
    "main_types": [
      "Instant"
    ],
    "oracle_text": "Lightning Bolt deals 3 damage to any target.",
    "colors": [
      "R"
    ],
    "color_identity": [
      "R"
    ],
    "rarity": "uncommon",
    "set_code": "2X2",
    "set_name": "Double Masters 2022",
    "releaseYear": 2022,
    "artist_name": "Christopher Moeller",
    "price_usd": 1.95,
    "foil_price_usd": 3.5,
    "scryfall_card_id": "f29ba16f-c8fb-42fe-aabf-87089cb214a7",
    "image_url": "https://cards.scryfall.io/normal/front/f/2/f29ba16f-c8fb-42fe-aabf-87089cb214a7.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/2/f29ba16f-c8fb-42fe-aabf-87089cb214a7.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/f/2/f29ba16f-c8fb-42fe-aabf-87089cb214a7.jpg",
    "collector_number": "117"
  },
  {
    "id": "card_bolt_lea",
    "name": "Lightning Bolt",
    "mana_cost": "{R}",
    "cmc": 1,
    "mana_value": 1,
    "type_line": "Instant",
    "main_types": [
      "Instant"
    ],
    "oracle_text": "Lightning Bolt deals 3 damage to any target.",
    "colors": [
      "R"
    ],
    "color_identity": [
      "R"
    ],
    "rarity": "common",
    "set_code": "LEA",
    "set_name": "Limited Edition Alpha",
    "releaseYear": 1993,
    "artist_name": "Christopher Rush",
    "price_usd": 250,
    "foil_price_usd": 450,
    "scryfall_card_id": "d573ef03-4730-45aa-93dd-e45ac1dbaf4a",
    "image_url": "https://cards.scryfall.io/normal/front/d/5/d573ef03-4730-45aa-93dd-e45ac1dbaf4a.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/5/d573ef03-4730-45aa-93dd-e45ac1dbaf4a.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/d/5/d573ef03-4730-45aa-93dd-e45ac1dbaf4a.jpg",
    "collector_number": "161"
  },
  {
    "id": "card_fow_dmr",
    "name": "Force of Will",
    "mana_cost": "{3}{U}{U}",
    "cmc": 5,
    "mana_value": 5,
    "type_line": "Instant",
    "main_types": [
      "Instant"
    ],
    "oracle_text": "You may pay 1 life and exile a blue card from your hand rather than pay this spell's mana cost.\\nCounter target spell.",
    "colors": [
      "U"
    ],
    "color_identity": [
      "U"
    ],
    "rarity": "mythic",
    "set_code": "DMR",
    "set_name": "Dominaria Remastered",
    "releaseYear": 2023,
    "artist_name": "Richard Kane Ferguson",
    "price_usd": 68,
    "foil_price_usd": 95,
    "scryfall_card_id": "6e7b0e29-09d9-4b3e-ab94-f1f4a61d9159",
    "image_url": "https://cards.scryfall.io/normal/front/6/e/6e7b0e29-09d9-4b3e-ab94-f1f4a61d9159.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/6/e/6e7b0e29-09d9-4b3e-ab94-f1f4a61d9159.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/6/e/6e7b0e29-09d9-4b3e-ab94-f1f4a61d9159.jpg",
    "collector_number": "418"
  },
  {
    "id": "card_fow_all",
    "name": "Force of Will",
    "mana_cost": "{3}{U}{U}",
    "cmc": 5,
    "mana_value": 5,
    "type_line": "Instant",
    "main_types": [
      "Instant"
    ],
    "oracle_text": "You may pay 1 life and exile a blue card from your hand rather than pay this spell's mana cost.\\nCounter target spell.",
    "colors": [
      "U"
    ],
    "color_identity": [
      "U"
    ],
    "rarity": "uncommon",
    "set_code": "ALL",
    "set_name": "Alliances",
    "releaseYear": 1996,
    "artist_name": "Terese Nielsen",
    "price_usd": 110,
    "foil_price_usd": 180,
    "scryfall_card_id": "9a879b60-4381-447d-8a5a-8e0b6a1d49ca",
    "image_url": "https://cards.scryfall.io/normal/front/9/a/9a879b60-4381-447d-8a5a-8e0b6a1d49ca.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/a/9a879b60-4381-447d-8a5a-8e0b6a1d49ca.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/9/a/9a879b60-4381-447d-8a5a-8e0b6a1d49ca.jpg",
    "collector_number": "28"
  },
  {
    "id": "card_counterspell_mh2",
    "name": "Counterspell",
    "mana_cost": "{U}{U}",
    "cmc": 2,
    "mana_value": 2,
    "type_line": "Instant",
    "main_types": [
      "Instant"
    ],
    "oracle_text": "Counter target spell.",
    "colors": [
      "U"
    ],
    "color_identity": [
      "U"
    ],
    "rarity": "uncommon",
    "set_code": "MH2",
    "set_name": "Modern Horizons 2",
    "releaseYear": 2021,
    "artist_name": "Zack Stella",
    "price_usd": 2.5,
    "foil_price_usd": 4.5,
    "scryfall_card_id": "1920dae4-fb92-4f19-ae4b-eb3276b8dac7",
    "image_url": "https://cards.scryfall.io/normal/front/1/9/1920dae4-fb92-4f19-ae4b-eb3276b8dac7.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/9/1920dae4-fb92-4f19-ae4b-eb3276b8dac7.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/1/9/1920dae4-fb92-4f19-ae4b-eb3276b8dac7.jpg",
    "collector_number": "267"
  },
  {
    "id": "card_thoughtseize_2xm",
    "name": "Thoughtseize",
    "mana_cost": "{B}",
    "cmc": 1,
    "mana_value": 1,
    "type_line": "Sorcery",
    "main_types": [
      "Sorcery"
    ],
    "oracle_text": "Target player reveals their hand. You choose a nonland card from it. That player discards that card. You lose 2 life.",
    "colors": [
      "B"
    ],
    "color_identity": [
      "B"
    ],
    "rarity": "rare",
    "set_code": "2XM",
    "set_name": "Double Masters",
    "releaseYear": 2020,
    "artist_name": "Chuck Lukacs",
    "price_usd": 22,
    "foil_price_usd": 45,
    "scryfall_card_id": "95702503-8f2d-46c8-abdb-6edd6c431d19",
    "image_url": "https://cards.scryfall.io/normal/front/9/5/95702503-8f2d-46c8-abdb-6edd6c431d19.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/5/95702503-8f2d-46c8-abdb-6edd6c431d19.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/9/5/95702503-8f2d-46c8-abdb-6edd6c431d19.jpg",
    "collector_number": "344"
  },
  {
    "id": "card_stp_blc",
    "name": "Swords to Plowshares",
    "mana_cost": "{W}",
    "cmc": 1,
    "mana_value": 1,
    "type_line": "Instant",
    "main_types": [
      "Instant"
    ],
    "oracle_text": "Exile target creature. Its controller gains life equal to its power.",
    "colors": [
      "W"
    ],
    "color_identity": [
      "W"
    ],
    "rarity": "uncommon",
    "set_code": "BLC",
    "set_name": "Bloomburrow Commander",
    "releaseYear": 2024,
    "artist_name": "Liiga Smilshkalne",
    "price_usd": 3.5,
    "foil_price_usd": 5.5,
    "scryfall_card_id": "948cdb9d-adae-4161-a233-7f7d28b3e1a7",
    "image_url": "https://cards.scryfall.io/normal/front/9/4/948cdb9d-adae-4161-a233-7f7d28b3e1a7.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/9/4/948cdb9d-adae-4161-a233-7f7d28b3e1a7.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/9/4/948cdb9d-adae-4161-a233-7f7d28b3e1a7.jpg",
    "collector_number": "109"
  },
  {
    "id": "card_ragavan_mul",
    "name": "Ragavan, Nimble Pilferer",
    "mana_cost": "{R}",
    "cmc": 1,
    "mana_value": 1,
    "type_line": "Legendary Creature — Monkey Pirate",
    "main_types": [
      "Creature"
    ],
    "power": "2",
    "toughness": "1",
    "oracle_text": "Whenever Ragavan, Nimble Pilferer deals combat damage to a player, create a Treasure token and exile the top card of that player's library. Until end of turn, you may cast that card.\\nDash {1}{R}",
    "colors": [
      "R"
    ],
    "color_identity": [
      "R"
    ],
    "rarity": "mythic",
    "set_code": "MUL",
    "set_name": "Multiverse Legends",
    "releaseYear": 2023,
    "artist_name": "Magali Villeneuve",
    "price_usd": 48,
    "foil_price_usd": 75,
    "scryfall_card_id": "fc898fec-4cc6-4587-b556-c5a8d38ccbd0",
    "image_url": "https://cards.scryfall.io/normal/front/f/c/fc898fec-4cc6-4587-b556-c5a8d38ccbd0.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/f/c/fc898fec-4cc6-4587-b556-c5a8d38ccbd0.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/f/c/fc898fec-4cc6-4587-b556-c5a8d38ccbd0.jpg",
    "collector_number": "21"
  },
  {
    "id": "card_murktide_retro",
    "name": "Murktide Regent",
    "mana_cost": "{5}{U}{U}",
    "cmc": 7,
    "mana_value": 7,
    "type_line": "Creature — Dragon",
    "main_types": [
      "Creature"
    ],
    "power": "3",
    "toughness": "3",
    "oracle_text": "Delve\\nFlying\\nMurktide Regent enters the battlefield with a +1/+1 counter on it for each instant and sorcery card exiled with it.\\nWhenever an instant or sorcery card leaves your graveyard, put a +1/+1 counter on Murktide Regent.",
    "colors": [
      "U"
    ],
    "color_identity": [
      "U"
    ],
    "rarity": "mythic",
    "set_code": "MH2",
    "set_name": "Modern Horizons 2 Retro",
    "releaseYear": 2021,
    "artist_name": "Lucas Graciano",
    "price_usd": 28,
    "foil_price_usd": 48,
    "scryfall_card_id": "ad586c86-6d5b-49ac-8908-098eddae26e6",
    "image_url": "https://cards.scryfall.io/normal/front/a/d/ad586c86-6d5b-49ac-8908-098eddae26e6.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/a/d/ad586c86-6d5b-49ac-8908-098eddae26e6.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/a/d/ad586c86-6d5b-49ac-8908-098eddae26e6.jpg",
    "collector_number": "337"
  },
  {
    "id": "card_ring_borderless",
    "name": "The One Ring",
    "mana_cost": "{4}",
    "cmc": 4,
    "mana_value": 4,
    "type_line": "Legendary Artifact",
    "main_types": [
      "Artifact"
    ],
    "oracle_text": "Indestructible\\nWhen The One Ring enters the battlefield, if you cast it, you gain protection from everything until your next turn.\\nAt the beginning of your upkeep, you lose 1 life for each burden counter on The One Ring.\\n{T}: Put a burden counter on The One Ring, then draw a card for each burden counter on The One Ring.",
    "colors": [],
    "color_identity": [],
    "rarity": "mythic",
    "set_code": "LTR",
    "set_name": "The Lord of the Rings Scene",
    "releaseYear": 2023,
    "artist_name": "Marta Nael",
    "price_usd": 75,
    "foil_price_usd": 120,
    "scryfall_card_id": "126ea71a-9a64-4d1e-a8ca-1efce3b8346f",
    "image_url": "https://cards.scryfall.io/normal/front/1/2/126ea71a-9a64-4d1e-a8ca-1efce3b8346f.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/2/126ea71a-9a64-4d1e-a8ca-1efce3b8346f.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/1/2/126ea71a-9a64-4d1e-a8ca-1efce3b8346f.jpg",
    "collector_number": "451"
  },
  {
    "id": "card_tarn_retro",
    "name": "Scalding Tarn",
    "mana_cost": "",
    "cmc": 0,
    "mana_value": 0,
    "type_line": "Land",
    "main_types": [
      "Land"
    ],
    "oracle_text": "{T}, Pay 1 life, Sacrifice Scalding Tarn: Search your library for an Island or Mountain card, put it onto the battlefield, then shuffle.",
    "colors": [],
    "color_identity": [],
    "rarity": "rare",
    "set_code": "MH2",
    "set_name": "Modern Horizons 2 Retro",
    "releaseYear": 2021,
    "artist_name": "Philip Straub",
    "price_usd": 32,
    "foil_price_usd": 55,
    "scryfall_card_id": "17c6ba55-2470-4dde-a7fa-137a60716c96",
    "image_url": "https://cards.scryfall.io/normal/front/1/7/17c6ba55-2470-4dde-a7fa-137a60716c96.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/1/7/17c6ba55-2470-4dde-a7fa-137a60716c96.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/1/7/17c6ba55-2470-4dde-a7fa-137a60716c96.jpg",
    "collector_number": "439"
  },
  {
    "id": "card_blood_moon_2xm",
    "name": "Blood Moon",
    "mana_cost": "{2}{R}",
    "cmc": 3,
    "mana_value": 3,
    "type_line": "Enchantment",
    "main_types": [
      "Enchantment"
    ],
    "oracle_text": "Nonbasic lands are Mountains.",
    "colors": [
      "R"
    ],
    "color_identity": [
      "R"
    ],
    "rarity": "rare",
    "set_code": "2XM",
    "set_name": "Double Masters",
    "releaseYear": 2020,
    "artist_name": "Franz Vohwinkel",
    "price_usd": 14.5,
    "foil_price_usd": 24,
    "scryfall_card_id": "d072e9ca-aae7-45dc-8025-3ce590bae63f",
    "image_url": "https://cards.scryfall.io/normal/front/d/0/d072e9ca-aae7-45dc-8025-3ce590bae63f.jpg",
    "art_crop_url": "https://cards.scryfall.io/art_crop/front/d/0/d072e9ca-aae7-45dc-8025-3ce590bae63f.jpg",
    "cdn_url": "https://cards.scryfall.io/normal/front/d/0/d072e9ca-aae7-45dc-8025-3ce590bae63f.jpg",
    "collector_number": "118"
  }
];

// Ensure ADDITIONAL_PRINTINGS are registered in state.cards if not already present
ADDITIONAL_PRINTINGS.forEach(p => {
  if (!state.cards.some(c => c.id === p.id)) {
    state.cards.push({
      ...p,
      owned: p.owned || 0,
      owned_foil: p.owned_foil || 0,
      binder: p.binder || null
    });
  }
});

function findCardById(id) {
  if (!id) return null;
  const direct = state.cards.find(c => c.id === id);
  if (direct) return direct;
  const fromAdditional = ADDITIONAL_PRINTINGS.find(c => c.id === id);
  if (fromAdditional) return fromAdditional;
  if (window.MTG_SETS) {
    for (const set of window.MTG_SETS) {
      const match = (set.cards || []).find(c => c.id === id);
      if (match) return match;
    }
  }
  return null;
}

// ============================================================
// GLOBAL PRINTINGS & DECK SLOT LINKING HELPERS
// ============================================================

/**
 * Retrieve all printings of a card name across collection, sets, and extra catalog.
 */
function getCardPrintings(cardName) {
  if (!cardName) return [];
  const targetName = cardName.trim().toLowerCase();
  const printings = [];
  const seenKeys = new Set();

  // Helper to add printing safely
  const addP = (p) => {
    if (!p || !p.name || p.name.trim().toLowerCase() !== targetName) return;
    const key = `${(p.set_code || '').toUpperCase()}_${p.collector_number || p.id}`;
    if (seenKeys.has(key)) return;
    seenKeys.add(key);

    // Check if user owns copies of this card or printing in state.cards
    const ownedMatch = state.cards.find(c => 
      c.id === p.id || 
      (c.name && c.name.toLowerCase() === targetName && c.set_code === p.set_code)
    );

    const merged = {
      ...p,
      id: p.id || `print_${p.set_code}_${p.collector_number || Math.random().toString(36).substr(2, 5)}`,
      owned: ownedMatch ? (ownedMatch.owned || 0) : (p.owned || 0),
      owned_foil: ownedMatch ? (ownedMatch.owned_foil || 0) : (p.owned_foil || 0),
      condition: ownedMatch ? (ownedMatch.condition || 'NM') : (p.condition || 'NM'),
      binder: ownedMatch ? (ownedMatch.binder || null) : (p.binder || null),
      is_foil: ownedMatch ? (ownedMatch.is_foil || false) : (p.is_foil || false),
      price_usd: p.price_usd || (ownedMatch ? ownedMatch.price_usd : 1.0),
      foil_price_usd: p.foil_price_usd || ((p.price_usd || 1.0) * 1.5)
    };
    printings.push(merged);
  };

  // 1. Check state.cards
  (state.cards || []).forEach(addP);

  // 2. Check ADDITIONAL_PRINTINGS
  ADDITIONAL_PRINTINGS.forEach(addP);

  // 3. Check MTG_SETS
  if (window.MTG_SETS) {
    window.MTG_SETS.forEach(set => {
      (set.cards || []).forEach(c => {
        addP({
          ...c,
          set_code: set.code,
          set_name: set.name,
          releaseYear: set.releaseYear
        });
      });
    });
  }

  // Sort: owned printings first, then by price desc
  printings.sort((a, b) => {
    const aOwned = (a.owned || 0) > 0 ? 1 : 0;
    const bOwned = (b.owned || 0) > 0 ? 1 : 0;
    if (aOwned !== bOwned) return bOwned - aOwned;
    return (b.price_usd || 0) - (a.price_usd || 0);
  });

  return printings;
}

/**
 * Returns a combined catalog of all printings across collection and all sets.
 */
function getAllPrintingsCatalog() {
  const catalog = [...state.cards];
  const seenIds = new Set(catalog.map(c => c.id));

  // Add additional printings
  ADDITIONAL_PRINTINGS.forEach(p => {
    if (!seenIds.has(p.id)) {
      seenIds.add(p.id);
      catalog.push(p);
    }
  });

  // Add from MTG_SETS
  if (window.MTG_SETS) {
    window.MTG_SETS.forEach(set => {
      (set.cards || []).forEach(c => {
        if (!seenIds.has(c.id)) {
          seenIds.add(c.id);
          catalog.push({
            ...c,
            set_code: set.code,
            set_name: set.name,
            releaseYear: set.releaseYear,
            owned: 0,
            owned_foil: 0
          });
        }
      });
    });
  }

  return catalog;
}

/**
 * Consolidate deck entries by card name (e.g. "4x Lightning Bolt")
 */
function consolidateDeckCardsByName(deck) {
  if (!deck || !deck.cards) return;
  const map = new Map();

  deck.cards.forEach(dc => {
    const card = state.cards.find(c => c.id === dc.cardId);
    const cardName = card ? card.name : (dc.name || dc.cardId);
    const key = `${cardName.toLowerCase()}_${Boolean(dc.isSideboard)}`;

    if (!map.has(key)) {
      map.set(key, {
        ...dc,
        name: cardName,
        count: dc.count || 1,
        physicalSlots: dc.physicalSlots || []
      });
    } else {
      const existing = map.get(key);
      existing.count += (dc.count || 1);
      if (dc.physicalSlots && dc.physicalSlots.length > 0) {
        existing.physicalSlots = (existing.physicalSlots || []).concat(dc.physicalSlots);
      }
    }
  });

  deck.cards = Array.from(map.values());

  // Ensure physical slots match count
  deck.cards.forEach(dc => ensureDeckCardPhysicalSlots(dc, deck));
}

// ============================================================
// PHYSICAL CARD EXCLUSIVITY & INVENTORY MANAGEMENT
// ============================================================

/**
 * Calculates physical inventory breakdown for a card:
 * - totalOwned: total physical copies in user collection
 * - inDecksCount: copies currently sleeved/assigned to decks
 * - inBinderCount: copies physically sitting in the home binder (totalOwned - inDecksCount)
 * - inDecksList: details of decks currently holding copies
 */
function getCardPhysicalBreakdown(cardOrId) {
  const cardId = typeof cardOrId === 'string' ? cardOrId : cardOrId?.id;
  const card = state.cards.find(c => c.id === cardId);
  if (!card) return null;
  const totalOwned = card.owned || 0;
  let inDecksCount = 0;
  const inDecksList = [];

  state.decks.forEach(d => {
    (d.cards || []).forEach(dc => {
      (dc.physicalSlots || []).forEach(slot => {
        if (!slot.isUnlinked && slot.linkedCardId === card.id) {
          inDecksCount++;
          inDecksList.push({
            deckId: d.id,
            deckName: d.name,
            slotIndex: slot.slotIndex,
            isSideboard: Boolean(dc.isSideboard)
          });
        }
      });
    });
  });

  const inBinderCount = Math.max(0, totalOwned - inDecksCount);
  return {
    cardId: card.id,
    name: card.name,
    totalOwned,
    inDecksCount,
    inBinderCount,
    inDecksList,
    homeBinder: card.binder || null
  };
}

/**
 * Find all physical card printings in state.cards matching cardName,
 * along with how many copies are currently available in binders (not claimed by deck slots).
 */
function getPhysicalCardsAvailableForName(cardName, excludeSlotRef = null) {
  if (!cardName) return [];
  const target = cardName.trim().toLowerCase();
  const matching = state.cards.filter(c => c.name && c.name.toLowerCase() === target && (c.owned > 0 || c.owned_foil > 0));

  return matching.map(card => {
    let claimedCount = 0;
    state.decks.forEach(deck => {
      (deck.cards || []).forEach(dc => {
        (dc.physicalSlots || []).forEach(slot => {
          if (!slot.isUnlinked && slot.linkedCardId === card.id) {
            if (excludeSlotRef && slot === excludeSlotRef) return;
            claimedCount++;
          }
        });
      });
    });
    const available = Math.max(0, (card.owned || 0) - claimedCount);
    return {
      card,
      totalOwned: card.owned || 0,
      claimedCount,
      available
    };
  });
}

/**
 * Ensure deck card has physicalSlots array matching dc.count,
 * strictly enforcing that a physical card can only be in one place at a time.
 * If available in a binder, it is checked out into the deck slot.
 * If no physical copies are available, the slot is marked as an unlinked Proxy.
 */
function ensureDeckCardPhysicalSlots(deckCard, deck) {
  if (!deckCard) return [];
  const card = state.cards.find(c => c.id === deckCard.cardId);
  const cardName = card ? card.name : (deckCard.name || deckCard.cardId);
  deckCard.name = cardName;

  if (!deckCard.physicalSlots) {
    deckCard.physicalSlots = [];
  }

  const neededCount = deckCard.count || 1;

  // Trim if count decreased (prefer removing unlinked proxies before releasing real physical copies back to binders)
  if (deckCard.physicalSlots.length > neededCount) {
    let toRemove = deckCard.physicalSlots.length - neededCount;
    while (toRemove > 0 && deckCard.physicalSlots.length > 0) {
      let unlinkedIdx = -1;
      for (let i = deckCard.physicalSlots.length - 1; i >= 0; i--) {
        if (deckCard.physicalSlots[i].isUnlinked) {
          unlinkedIdx = i;
          break;
        }
      }
      if (unlinkedIdx !== -1) {
        deckCard.physicalSlots.splice(unlinkedIdx, 1);
      } else {
        deckCard.physicalSlots.pop();
      }
      toRemove--;
    }
    deckCard.physicalSlots.forEach((s, i) => { s.slotIndex = i + 1; });
  }

  // Validate existing slots: if a slot is linked to a card that is over-claimed, unclaim it
  deckCard.physicalSlots.forEach(slot => {
    if (!slot.isUnlinked && slot.linkedCardId) {
      const candidates = getPhysicalCardsAvailableForName(cardName, slot);
      const match = candidates.find(c => c.card.id === slot.linkedCardId);
      if (!match || match.available <= 0) {
        slot.isUnlinked = true;
        slot.linkedCardId = null;
        slot.binderName = null;
        slot.pocketNumber = null;
        slot.pageNumber = null;
      }
    }
  });

  // Expand if count increased
  while (deckCard.physicalSlots.length < neededCount) {
    const slotIdx = deckCard.physicalSlots.length + 1;
    const candidates = getPhysicalCardsAvailableForName(cardName);
    const availableCandidate = candidates.find(c => c.available > 0);

    if (availableCandidate) {
      const cand = availableCandidate.card;
      const binderCards = state.cards.filter(c => c.binder === cand.binder);
      const cardIdx = binderCards.findIndex(c => c.id === cand.id);
      const binderObj = state.binders.find(b => b.name === cand.binder || b.id === cand.binderId);
      const pageSize = (binderObj && binderObj.pageSize) ? binderObj.pageSize : 9;
      const pageNum = cardIdx >= 0 ? Math.floor(cardIdx / pageSize) + 1 : 1;
      const pocketNum = cardIdx >= 0 ? (cardIdx % pageSize) + 1 : slotIdx;

      deckCard.physicalSlots.push({
        slotIndex: slotIdx,
        linkedCardId: cand.id,
        cardName: cardName,
        set_code: cand.set_code || 'SET',
        binderName: cand.binder,
        pocketNumber: pocketNum,
        pageNumber: pageNum,
        condition: cand.condition || 'NM',
        finish: (cand.is_foil || cand.owned_foil > 0) ? 'Foil' : 'Regular',
        price: cand.price_usd || 0,
        isUnlinked: false
      });
    } else {
      // Mark as unlinked / proxy
      deckCard.physicalSlots.push({
        slotIndex: slotIdx,
        linkedCardId: null,
        cardName: cardName,
        set_code: card ? card.set_code : 'SET',
        binderName: null,
        pocketNumber: null,
        pageNumber: null,
        condition: 'NM',
        finish: 'Regular',
        price: card ? card.price_usd : 0,
        isUnlinked: true
      });
    }
  }

  return deckCard.physicalSlots;
}

/**
 * Remove countToRemove slots from a deck card entry, releasing unlinked proxies first
 * and returning linked physical copies back to their binders.
 * Returns { releasedBinders: string[], releasedProxies: number }.
 */
function releaseDeckCardSlots(deckCard, countToRemove = 1) {
  const releasedBinders = [];
  let releasedProxies = 0;
  if (!deckCard || !Array.isArray(deckCard.physicalSlots)) {
    return { releasedBinders, releasedProxies };
  }

  let remaining = Math.min(countToRemove, deckCard.physicalSlots.length);
  while (remaining > 0 && deckCard.physicalSlots.length > 0) {
    let removeIdx = -1;
    for (let i = deckCard.physicalSlots.length - 1; i >= 0; i--) {
      if (deckCard.physicalSlots[i].isUnlinked) {
        removeIdx = i;
        break;
      }
    }
    if (removeIdx === -1) {
      removeIdx = deckCard.physicalSlots.length - 1;
    }
    const [removed] = deckCard.physicalSlots.splice(removeIdx, 1);
    if (removed && !removed.isUnlinked) {
      releasedBinders.push(removed.binderName || 'Binder');
    } else {
      releasedProxies++;
    }
    remaining--;
  }
  deckCard.physicalSlots.forEach((s, i) => { s.slotIndex = i + 1; });
  return { releasedBinders, releasedProxies };
}

/**
 * Refresh all collection, binder, deck, quick-add, search, and home views
 * so physical card movements between binders and decks stay strictly in sync.
 */
function refreshAllCollectionViews() {
  if (window.renderDeckBuilder) window.renderDeckBuilder();
  if (window.renderDecksOverview) window.renderDecksOverview();
  if (window.renderCollection) window.renderCollection();
  if (window.renderBindersOverview) window.renderBindersOverview();
  if (window.renderQuickAddCards) window.renderQuickAddCards();
  if (window.renderHomeView) window.renderHomeView();
  if (window.renderSearchResults) window.renderSearchResults();
  if (window.updateDeckHeaderPills) window.updateDeckHeaderPills();
  if (window.refreshBinderStatsIfOpen) window.refreshBinderStatsIfOpen();
}

/**
 * Return a copy of a card from a deck back to its home binder.
 * Unlinks the physical slot in the deck, keeping the deck intact as a proxy.
 */
function returnCardCopyFromDeck(cardOrId, deckId = null) {
  const cardId = typeof cardOrId === 'string' ? cardOrId : cardOrId?.id;
  const card = state.cards.find(c => c.id === cardId);
  const cardName = card ? card.name : cardId;

  let foundSlot = null;
  let targetDeck = null;

  const decksToCheck = deckId ? state.decks.filter(d => d.id === deckId) : state.decks;

  for (const d of decksToCheck) {
    for (const dc of (d.cards || [])) {
      for (const slot of (dc.physicalSlots || [])) {
        if (!slot.isUnlinked && (slot.linkedCardId === cardId || (slot.cardName && slot.cardName.toLowerCase() === cardName.toLowerCase()))) {
          foundSlot = slot;
          targetDeck = d;
          break;
        }
      }
      if (foundSlot) break;
    }
    if (foundSlot) break;
  }

  if (foundSlot && targetDeck) {
    const destBinder = foundSlot.binderName || card?.binder || 'Binder';
    foundSlot.isUnlinked = true;
    foundSlot.linkedCardId = null;
    foundSlot.binderName = null;
    foundSlot.pocketNumber = null;
    foundSlot.pageNumber = null;

    showToast(`Returned 1x ${cardName} to ${destBinder}`);

    refreshAllCollectionViews();
    if (state.selectedCard && window.openCardInspector) {
      window.openCardInspector(state.selectedCard);
    }
    return true;
  }

  showToast(`No physical copies found in decks`);
  return false;
}

/**
 * Synchronize all physical slots across all decks
 */
function syncAllDecksPhysicalSlots() {
  state.decks.forEach(d => {
    (d.cards || []).forEach(dc => ensureDeckCardPhysicalSlots(dc, d));
  });
}

// Initial sync of all decks
syncAllDecksPhysicalSlots();

// Expose on window
window.getCardPrintings = getCardPrintings;
window.getAllPrintingsCatalog = getAllPrintingsCatalog;
window.consolidateDeckCardsByName = consolidateDeckCardsByName;
window.ensureDeckCardPhysicalSlots = ensureDeckCardPhysicalSlots;
window.releaseDeckCardSlots = releaseDeckCardSlots;
window.refreshAllCollectionViews = refreshAllCollectionViews;
window.findCardById = findCardById;
window.getCardPhysicalBreakdown = getCardPhysicalBreakdown;
window.getPhysicalCardsAvailableForName = getPhysicalCardsAvailableForName;
window.returnCardCopyFromDeck = returnCardCopyFromDeck;
window.syncAllDecksPhysicalSlots = syncAllDecksPhysicalSlots;
