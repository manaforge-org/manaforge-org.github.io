// Manaforge Prototype: Deck Analytics, Mana Curve, Probabilities & Sample Hand Simulator

document.addEventListener('DOMContentLoaded', () => {
  // ============================================================
  // OPENING HAND MODAL (Goldfish Simulator)
  // ============================================================
  const sampleHandScrim = document.getElementById('sample-hand-sheet-scrim');
  const btnTestHand = document.getElementById('btn-test-hand');
  const btnCloseSampleHand = document.getElementById('btn-close-sample-hand');
  const sampleHandCards = document.getElementById('sample-hand-cards');
  const btnMulligan = document.getElementById('btn-mulligan');
  const btnDrawOne = document.getElementById('btn-draw-one');

  let currentHand = [];
  let currentDeckLibrary = [];

  btnTestHand?.addEventListener('click', () => {
    const isWorkspaceActive = state.activeTab === 'view-deckbuilder' && state.deckScreenMode === 'workspace';
    if (!isWorkspaceActive) {
      showToast("Please open a deck first to test an opening hand");
      return;
    }
    initSampleHand();
    sampleHandScrim?.classList.add('open');
  });

  btnCloseSampleHand?.addEventListener('click', () => sampleHandScrim?.classList.remove('open'));
  sampleHandScrim?.addEventListener('click', (e) => {
    if (e.target === sampleHandScrim) sampleHandScrim.classList.remove('open');
  });

  function initSampleHand() {
    const deck = getActiveDeck();
    currentDeckLibrary = [];
    deck.cards.forEach(dc => {
      if (!dc.isSideboard) {
        for (let i = 0; i < dc.count; i++) currentDeckLibrary.push(dc.cardId);
      }
    });
    currentDeckLibrary.sort(() => Math.random() - 0.5);
    currentHand = currentDeckLibrary.splice(0, 7);
    renderSampleHand();
  }

  function renderSampleHand() {
    if (!sampleHandCards) return;
    sampleHandCards.innerHTML = '';
    currentHand.forEach(cardId => {
      const card = state.cards.find(c => c.id === cardId);
      if (!card) return;
      const slot = document.createElement('div');
      slot.style.width = '80px';
      slot.style.aspectRatio = '5/7';
      slot.style.borderRadius = '6px';
      slot.style.overflow = 'hidden';
      slot.style.cursor = 'pointer';
      slot.style.boxShadow = '0 2px 4px rgba(0,0,0,0.5)';
      const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
      const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');
      slot.innerHTML = `<img src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" class="scryfall-card-img" style="width:100%; height:100%; object-fit:cover;" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">`;
      const slotImg = slot.querySelector('.scryfall-card-img');
      if (slotImg && window.Scryfall) {
        window.Scryfall.observe(slotImg);
      }
      slot.addEventListener('click', () => {
        slot.style.transform = slot.style.transform === 'rotate(90deg)' ? 'rotate(0deg)' : 'rotate(90deg)';
      });
      sampleHandCards.appendChild(slot);
    });
  }

  btnMulligan?.addEventListener('click', () => {
    initSampleHand();
    showToast("London Mulligan: 7 new cards!");
  });

  btnDrawOne?.addEventListener('click', () => {
    if (currentDeckLibrary.length > 0) {
      currentHand.push(currentDeckLibrary.pop());
      renderSampleHand();
    }
  });

  // Export Decklist
  document.getElementById('btn-export-deck')?.addEventListener('click', () => {
    const deck = getActiveDeck();
    let text = `// ${deck.name} (${deck.format})\n`;
    deck.cards.forEach(dc => {
      const c = state.cards.find(card => card.id === dc.cardId);
      if (c) text += `${dc.count} ${c.name}\n`;
    });
    navigator.clipboard.writeText(text);
    showToast("Decklist copied to clipboard!");
  });

  // ============================================================
  // ANALYTICS MATH & SVG HELPERS
  // ============================================================
  const logFactCache = [0, 0];
  function logFact(n) {
    if (n < 0) return -Infinity;
    for (let i = logFactCache.length; i <= n; i++) {
      logFactCache[i] = logFactCache[i - 1] + Math.log(i);
    }
    return logFactCache[n];
  }

  function logChoose(n, k) {
    if (k < 0 || k > n) return -Infinity;
    return logFact(n) - logFact(k) - logFact(n - k);
  }

  function hypergeomExact(N, K, n, k) {
    if (N <= 0 || n <= 0) return k === 0 ? 1 : 0;
    const draw = Math.min(n, N);
    if (k < 0 || k > K || k > draw || (draw - k) > (N - K)) return 0;
    return Math.exp(logChoose(K, k) + logChoose(N - K, draw - k) - logChoose(N, draw));
  }

  function hypergeomAtLeast(N, K, n, minK) {
    if (minK <= 0) return 1;
    if (N <= 0 || K < minK) return 0;
    const draw = Math.min(n, N);
    if (draw < minK) return 0;
    let sum = 0;
    const maxK = Math.min(K, draw);
    for (let k = minK; k <= maxK; k++) {
      sum += hypergeomExact(N, K, draw, k);
    }
    return Math.min(1, Math.max(0, sum));
  }

  function fmtMoney(usd) {
    return window.formatPrice ? window.formatPrice(usd) : `$${(Number(usd) || 0).toFixed(2)}`;
  }

  function buildDonutSvg(segments, centerVal, centerLbl) {
    const total = segments.reduce((sum, s) => sum + s.value, 0);
    const radius = 38;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;
    let circlesHtml = '';

    if (total === 0) {
      circlesHtml = `<circle cx="50" cy="50" r="${radius}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="14"></circle>`;
    } else {
      segments.forEach(seg => {
        if (seg.value <= 0) return;
        const frac = seg.value / total;
        const dash = Math.max(0.5, frac * circumference - (segments.length > 1 ? 1.2 : 0));
        circlesHtml += `<circle cx="50" cy="50" r="${radius}" fill="none" stroke="${seg.color}" stroke-width="14" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 50 50)"><title>${seg.label}: ${seg.value} (${Math.round(frac * 100)}%)</title></circle>`;
        offset += frac * circumference;
      });
    }

    return `
      <svg viewBox="0 0 100 100" width="100%" height="100%" style="display: block;">
        <circle cx="50" cy="50" r="${radius}" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="14"></circle>
        ${circlesHtml}
      </svg>
      <div class="analytics-donut-center">
        <span class="analytics-donut-center-val">${centerVal}</span>
        <span class="analytics-donut-center-lbl">${centerLbl}</span>
      </div>
    `;
  }

  function inferProducedColors(card, deckColorSet) {
    const out = new Set();
    const valid = ['W', 'U', 'B', 'R', 'G', 'C'];
    const rawColors = new Set();
    if (Array.isArray(card.produced_mana) && card.produced_mana.length > 0) {
      card.produced_mana.forEach(c => {
        const up = String(c).toUpperCase();
        if (valid.includes(up)) rawColors.add(up);
      });
    }

    const isAnyColorRaw = ['W', 'U', 'B', 'R', 'G'].every(c => rawColors.has(c));
    if (isAnyColorRaw && deckColorSet.size > 0) {
      deckColorSet.forEach(c => out.add(c));
      if (rawColors.has('C')) out.add('C');
    } else {
      rawColors.forEach(c => out.add(c));
    }

    const tl = card.type_line || '';
    const ot = (card.oracle_text || '').toLowerCase();
    const name = (card.name || '').toLowerCase();

    // Basic land types & fetchlands
    if (tl.includes('Plains') || ot.includes('plains')) out.add('W');
    if (tl.includes('Island') || ot.includes('island')) out.add('U');
    if (tl.includes('Swamp') || ot.includes('swamp')) out.add('B');
    if (tl.includes('Mountain') || ot.includes('mountain')) out.add('R');
    if (tl.includes('Forest') || ot.includes('forest')) out.add('G');

    // Command Tower & "any color" lands/dorks/treasures
    if (
      name === 'command tower' ||
      ot.includes('mana of any color') ||
      ot.includes('commander\'s color identity')
    ) {
      if (deckColorSet.size > 0) {
        deckColorSet.forEach(c => out.add(c));
      } else {
        ['W', 'U', 'B', 'R', 'G'].forEach(c => out.add(c));
      }
    }

    // Explicit {X} mana production in oracle text
    if (ot.includes('add {')) {
      const addMatches = (card.oracle_text || '').match(/Add\s+(?:\{[WUBRGC]\}(?:\s*(?:or|and)?\s*)?)+/gi) || [];
      addMatches.forEach(chunk => {
        const syms = chunk.match(/\{([WUBRGC])\}/gi) || [];
        syms.forEach(s => out.add(s.replace(/[\{\}]/g, '').toUpperCase()));
      });
    }

    return out;
  }

  const ROLE_LABELS = {
    CardDraw: 'Card Draw',
    BoardWipe: 'Board Wipes',
    Counterspell: 'Counterspells',
    Ramp: 'Ramp & Fast Mana',
    Removal: 'Spot Removal',
    Tutor: 'Tutors',
    Finisher: 'Win Conditions',
    Synergy: 'Core Synergy',
    Land: 'Mana Lands'
  };

  function inferCardRoles(card) {
    const explicit = state.cardTags && state.cardTags[card.id];
    if (Array.isArray(explicit) && explicit.length > 0) {
      return explicit;
    }
    const roles = [];
    const tl = (card.type_line || '').toLowerCase();
    const ot = (card.oracle_text || '').toLowerCase();

    if (tl.includes('land')) {
      roles.push('Land');
      return roles;
    }
    if (ot.includes('counter target')) roles.push('Counterspell');
    if (ot.includes('destroy all') || ot.includes('exile all') || ot.includes('overload')) roles.push('BoardWipe');
    if (ot.includes('destroy target') || ot.includes('exile target') || ot.includes('deals ') && ot.includes('damage to any target')) roles.push('Removal');
    if (ot.includes('draw a card') || ot.includes('draw ') && ot.includes('cards') || ot.includes('surveil')) roles.push('CardDraw');
    if (ot.includes('add {') || ot.includes('treasure token') || ot.includes('mana of any color')) roles.push('Ramp');
    if (ot.includes('search your library') && !ot.includes('basic land')) roles.push('Tutor');
    if (roles.length === 0) roles.push('Synergy');
    return roles;
  }

  // ============================================================
  // DECK STATISTICS & ANALYTICS MODAL
  // ============================================================
  const deckStatsScrim = document.getElementById('deck-stats-sheet-scrim');
  const btnOpenGlobalStats = document.getElementById('btn-open-global-stats');
  const btnOpenDeckStats = document.getElementById('btn-open-deck-stats');
  const btnCloseDeckStats = document.getElementById('btn-close-deck-stats');
  const deckTabsBar = document.getElementById('deck-analytics-tabs');
  const curveModeToggle = document.getElementById('deck-curve-mode-toggle');
  const oddsOrderToggle = document.getElementById('deck-odds-turn-order');
  const cardOddsSelect = document.getElementById('stats-card-odds-select');

  let currentStatsDeck = null;
  let currentCurveMode = 'stacked'; // 'stacked' or 'total'
  let currentTurnOrder = 'play'; // 'play' or 'draw'
  let currentDeckAnalyticsData = null;

  // Tab switching
  deckTabsBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('.analytics-tab-btn');
    if (!btn || !btn.dataset.tab) return;
    const tab = btn.dataset.tab;
    deckTabsBar.querySelectorAll('.analytics-tab-btn').forEach(b => {
      const isAct = b.dataset.tab === tab;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    ['overview', 'mana', 'strategy'].forEach(t => {
      const panel = document.getElementById(`deck-analytics-panel-${t}`);
      if (panel) panel.classList.toggle('active', t === tab);
    });
  });

  curveModeToggle?.addEventListener('click', (e) => {
    const btn = e.target.closest('.analytics-mini-btn');
    if (!btn || !btn.dataset.curveMode) return;
    currentCurveMode = btn.dataset.curveMode;
    curveModeToggle.querySelectorAll('.analytics-mini-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.curveMode === currentCurveMode);
    });
    const legend = document.getElementById('stats-curve-legend');
    const sub = document.getElementById('stats-curve-subtitle');
    if (legend) legend.style.display = currentCurveMode === 'stacked' ? 'flex' : 'none';
    if (sub) sub.textContent = currentCurveMode === 'stacked' ? 'Creatures vs. Non-Creatures (Mainboard)' : 'Total Non-Land Spells (Mainboard)';
    if (currentDeckAnalyticsData) renderManaCurve(currentDeckAnalyticsData);
  });

  oddsOrderToggle?.addEventListener('click', (e) => {
    const btn = e.target.closest('.analytics-mini-btn');
    if (!btn || !btn.dataset.order) return;
    currentTurnOrder = btn.dataset.order;
    oddsOrderToggle.querySelectorAll('.analytics-mini-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.order === currentTurnOrder);
    });
    if (currentDeckAnalyticsData) {
      renderTurnOddsMatrix(currentDeckAnalyticsData);
      renderSelectedCardOdds(currentDeckAnalyticsData);
    }
  });

  cardOddsSelect?.addEventListener('change', () => {
    if (currentDeckAnalyticsData) renderSelectedCardOdds(currentDeckAnalyticsData);
  });

  function renderManaCurve(data) {
    const curveContainer = document.getElementById('stats-mana-curve');
    if (!curveContainer) return;
    curveContainer.innerHTML = '';

    const curveKeys = [0, 1, 2, 3, 4, 5, 6, '7+'];
    const totals = curveKeys.map(k => (data.cmcCreatures[k] || 0) + (data.cmcSpells[k] || 0));
    const maxCurveCount = Math.max(1, ...totals);

    curveKeys.forEach(k => {
      const cre = data.cmcCreatures[k] || 0;
      const spl = data.cmcSpells[k] || 0;
      const total = cre + spl;
      const totalPct = total > 0 ? Math.max(6, Math.round((total / maxCurveCount) * 100)) : 0;
      const crePct = total > 0 ? Math.round((cre / maxCurveCount) * 100) : 0;
      const splPct = total > 0 ? Math.round((spl / maxCurveCount) * 100) : 0;

      const col = document.createElement('div');
      col.className = 'mana-curve-col';
      col.title = `${k} CMC: ${total} total (${cre} Creatures, ${spl} Non-Creatures)`;

      let barInnerHtml = '';
      if (total > 0) {
        if (currentCurveMode === 'stacked') {
          barInnerHtml = `
            ${spl > 0 ? `<div class="curve-bar-seg-spell" style="height: ${Math.max(4, splPct)}%;"></div>` : ''}
            ${cre > 0 ? `<div class="curve-bar-seg-creature" style="height: ${Math.max(4, crePct)}%;"></div>` : ''}
          `;
        } else {
          barInnerHtml = `<div class="curve-bar-fill" style="height: ${totalPct}%;"></div>`;
        }
      }

      col.innerHTML = `
        <span class="curve-count-text">${total}</span>
        <div class="curve-bar-track">
          ${barInnerHtml}
        </div>
        <div class="curve-col-label">
          ${k === '7+' ? '<span style="font-size:0.74rem; font-weight:800;">7+</span>' : `<i class="ms ms-${k} ms-cost"></i>`}
        </div>
      `;
      curveContainer.appendChild(col);
    });
  }

  function renderTurnOddsMatrix(data) {
    const matrixEl = document.getElementById('stats-turn-odds');
    if (!matrixEl) return;
    matrixEl.innerHTML = '';

    const N = data.mainCards;
    const L = data.mainLandCount;
    const isDraw = currentTurnOrder === 'draw';
    const extra = isDraw ? 1 : 0;

    // Cards seen by Turn T: On Play = 6 + T (T1=7, T2=8, T3=9, T4=10, T5=11), On Draw = 7 + T (T1=8, T2=9, T3=10, T4=11, T5=12)
    const cells = [
      {
        title: 'Turn 1 Play',
        prob: hypergeomAtLeast(N, data.cmcLe1Count, 7 + extra, 1),
        sub: `${data.cmcLe1Count} spells (CMC 0-1)`
      },
      {
        title: 'Turn 2 Play',
        prob: hypergeomAtLeast(N, data.cmcLe2Count, 8 + extra, 1),
        sub: `${data.cmcLe2Count} spells (CMC 0-2)`
      },
      {
        title: '2+ Lands by T2',
        prob: hypergeomAtLeast(N, L, 8 + extra, 2),
        sub: `${8 + extra} cards seen`
      },
      {
        title: '3+ Lands by T3',
        prob: hypergeomAtLeast(N, L, 9 + extra, 3),
        sub: `${9 + extra} cards seen`
      },
      {
        title: '4+ Lands by T4',
        prob: hypergeomAtLeast(N, L, 10 + extra, 4),
        sub: `${10 + extra} cards seen`
      },
      {
        title: '5+ Lands by T5',
        prob: hypergeomAtLeast(N, L, 11 + extra, 5),
        sub: `${11 + extra} cards seen`
      }
    ];

    cells.forEach(c => {
      const pct = Math.round(c.prob * 1000) / 10;
      const cls = pct >= 75 ? 'good' : (pct >= 50 ? 'mid' : 'low');
      const div = document.createElement('div');
      div.className = 'odds-cell';
      div.innerHTML = `
        <span class="odds-cell-title">${c.title}</span>
        <span class="odds-cell-val ${cls}">${pct.toFixed(1)}%</span>
        <span class="odds-cell-sub">${c.sub}</span>
      `;
      matrixEl.appendChild(div);
    });
  }

  function renderSelectedCardOdds(data) {
    const outEl = document.getElementById('stats-card-odds-output');
    if (!outEl || !cardOddsSelect) return;

    const val = cardOddsSelect.value;
    if (!val) {
      outEl.innerHTML = '<div style="grid-column: 1 / -1; font-size: 0.74rem; color: var(--md-sys-color-on-surface-variant);">Choose a card or role above to calculate draw odds.</div>';
      return;
    }

    const [kind, key] = val.split('::');
    let copies = 0;
    if (kind === 'role') {
      copies = data.mainRoleCounts[key] || 0;
    } else if (kind === 'card') {
      const found = data.mainCardEntries.find(e => e.card.id === key);
      copies = found ? found.count : 0;
    }

    const N = data.mainCards;
    const extra = currentTurnOrder === 'draw' ? 1 : 0;
    const stages = [
      { label: 'Opening (7)', draws: 7 },
      { label: `Turn 2 (${8 + extra})`, draws: 8 + extra },
      { label: `Turn 4 (${10 + extra})`, draws: 10 + extra },
      { label: `Turn 6 (${12 + extra})`, draws: 12 + extra }
    ];

    outEl.innerHTML = stages.map(s => {
      const pct = Math.round(hypergeomAtLeast(N, copies, s.draws, 1) * 1000) / 10;
      return `
        <div class="card-odds-mini">
          <span class="card-odds-mini-lbl">${s.label}</span>
          <span class="card-odds-mini-val">${pct.toFixed(1)}%</span>
        </div>
      `;
    }).join('');
  }

  function openDeckStatsModal(targetDeck = null) {
    if (targetDeck && (targetDeck instanceof Event || targetDeck.target)) {
      targetDeck = null;
    }
    const isWorkspaceActive = state.activeTab === 'view-deckbuilder' && state.deckScreenMode === 'workspace';
    if (!isWorkspaceActive && !targetDeck) {
      showToast("Please open a deck first to view its analytics");
      return;
    }
    const deck = (targetDeck && targetDeck.cards) ? targetDeck : getActiveDeck();
    if (!deck || !deck.cards) {
      showToast("No active deck found");
      return;
    }
    currentStatsDeck = deck;

    const titleEl = document.getElementById('stats-deck-title');
    if (titleEl) titleEl.textContent = `${deck.name} (${deck.format || 'Custom'})`;

    // Determine deck's color identity / colors for Command Tower & fetch inference
    const deckColorSet = new Set(deck.colors || []);

    let totalCards = 0;
    let mainCards = 0;
    let sideCards = 0;
    let uniqueCount = 0;
    let totalVal = 0;
    let totalFoil = 0;
    let nonLandCount = 0;
    let mainLandCount = 0;
    let totalCmcSum = 0;
    const nonLandCmcs = [];

    // Ownership & physical binder sources
    let linkedOwnedCount = 0;
    let proxyMissingCount = 0;
    let missingCostUsd = 0;
    const binderSourceCounts = {};

    // Saltiness & special flags
    let saltWeightedSum = 0;
    let saltCardCount = 0;
    let gameChangersCount = 0;
    let reservedCount = 0;
    const saltEntries = [];

    // Curve split
    const cmcCreatures = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, '7+': 0 };
    const cmcSpells = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, '7+': 0 };
    let cmcLe1Count = 0;
    let cmcLe2Count = 0;

    // Speed profile
    let instantSpeedCount = 0;
    let sorcerySpeedCount = 0;

    // Color demand & production
    const colorPipCounts = { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0 };
    const colorSourceCounts = { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0 };

    // Land profile
    let basicLands = 0;
    let nonBasicLands = 0;
    let entersTappedLands = 0;
    let manaRampSpells = 0;

    // Types (mainboard)
    const typeCounts = {
      Creatures: 0,
      Planeswalkers: 0,
      Battles: 0,
      Instants: 0,
      Sorceries: 0,
      Artifacts: 0,
      Enchantments: 0,
      Lands: 0
    };

    // Rarity counts & values
    const rarityCounts = { mythic: 0, rare: 0, uncommon: 0, common: 0 };
    const rarityValues = { mythic: 0, rare: 0, uncommon: 0, common: 0 };

    // Roles (mainboard)
    const mainRoleCounts = {};
    const mainCardEntries = [];

    // Keywords & Subtypes
    const keywordCounts = {};
    const subtypeCounts = {};

    // Price Tiers
    const priceTiers = [
      { id: 'chase', label: 'Chase ($50+)', min: 50, max: Infinity, color: '#f8be43', count: 0, value: 0 },
      { id: 'high', label: 'High ($20-$50)', min: 20, max: 50, color: '#ce93d8', count: 0, value: 0 },
      { id: 'mid', label: 'Mid ($5-$20)', min: 5, max: 20, color: '#62D9D0', count: 0, value: 0 },
      { id: 'low', label: 'Low ($1-$5)', min: 1, max: 5, color: '#90caf9', count: 0, value: 0 },
      { id: 'budget', label: 'Budget (<$1)', min: -1, max: 1, color: '#8f9da8', count: 0, value: 0 }
    ];

    const valuableEntries = [];

    deck.cards.forEach(dc => {
      const card = (window.findCardById ? window.findCardById(dc.cardId) : null) || state.cards.find(c => c.id === dc.cardId);
      if (!card) return;
      const count = dc.count || 1;
      uniqueCount++;
      totalCards += count;
      if (dc.isSideboard) sideCards += count;
      else mainCards += count;

      const unitPrice = card.price_usd || 0;
      const lineValue = unitPrice * count;
      totalVal += lineValue;
      if (card.is_foil || dc.isFoil) totalFoil += count;

      // Ownership via physicalSlots
      if (window.ensureDeckCardPhysicalSlots) {
        window.ensureDeckCardPhysicalSlots(dc, deck);
      }
      if (Array.isArray(dc.physicalSlots) && dc.physicalSlots.length > 0) {
        dc.physicalSlots.forEach(slot => {
          if (slot.isUnlinked) {
            proxyMissingCount++;
            missingCostUsd += unitPrice;
          } else {
            linkedOwnedCount++;
            const bName = slot.binderName || card.binder || 'Unassigned';
            binderSourceCounts[bName] = (binderSourceCounts[bName] || 0) + 1;
          }
        });
      } else {
        const owned = Math.min(count, card.owned || 0);
        linkedOwnedCount += owned;
        proxyMissingCount += Math.max(0, count - owned);
        missingCostUsd += Math.max(0, count - owned) * unitPrice;
        if (owned > 0) {
          const bName = card.binder || 'Unassigned';
          binderSourceCounts[bName] = (binderSourceCounts[bName] || 0) + owned;
        }
      }

      // Saltiness & special flags
      if (typeof card.edhrec_saltiness === 'number') {
        saltWeightedSum += card.edhrec_saltiness * count;
        saltCardCount += count;
        saltEntries.push({ card, count, salt: card.edhrec_saltiness });
      }
      if (card.is_game_changer) gameChangersCount += count;
      if (card.is_reserved) reservedCount += count;

      // Price Tiers & Top Valuable
      const tier = priceTiers.find(t => unitPrice >= t.min && unitPrice < t.max) || priceTiers[priceTiers.length - 1];
      tier.count += count;
      tier.value += lineValue;
      valuableEntries.push({ card, count, unitPrice, lineValue, isSideboard: !!dc.isSideboard });

      // Rarity
      const r = (card.rarity || 'common').toLowerCase();
      if (rarityCounts[r] !== undefined) {
        rarityCounts[r] += count;
        rarityValues[r] += lineValue;
      }

      const tl = card.type_line || '';
      const ot = (card.oracle_text || '').toLowerCase();
      const isLand = tl.includes('Land');
      const isCreature = tl.includes('Creature');

      // Mainboard gameplay metrics
      if (!dc.isSideboard) {
        mainCardEntries.push({ card, count });

        // Types
        if (isCreature) typeCounts.Creatures += count;
        else if (tl.includes('Planeswalker')) typeCounts.Planeswalkers += count;
        else if (tl.includes('Battle')) typeCounts.Battles += count;
        else if (tl.includes('Instant')) typeCounts.Instants += count;
        else if (tl.includes('Sorcery')) typeCounts.Sorceries += count;
        else if (isLand) typeCounts.Lands += count;
        else if (tl.includes('Artifact')) typeCounts.Artifacts += count;
        else if (tl.includes('Enchantment')) typeCounts.Enchantments += count;

        // Curve & Speed
        if (!isLand) {
          nonLandCount += count;
          const cmcVal = Number(card.cmc || 0);
          totalCmcSum += cmcVal * count;
          for (let i = 0; i < count; i++) nonLandCmcs.push(cmcVal);

          const cmcBucket = Math.floor(cmcVal) >= 7 ? '7+' : Math.floor(cmcVal);
          if (isCreature) cmcCreatures[cmcBucket] = (cmcCreatures[cmcBucket] || 0) + count;
          else cmcSpells[cmcBucket] = (cmcSpells[cmcBucket] || 0) + count;

          if (cmcVal <= 1) cmcLe1Count += count;
          if (cmcVal <= 2) cmcLe2Count += count;

          const hasFlash = (card.keywords || []).some(k => k.toLowerCase() === 'flash') || /\bflash\b/.test(ot);
          if (tl.includes('Instant') || hasFlash) instantSpeedCount += count;
          else sorcerySpeedCount += count;
        } else {
          mainLandCount += count;
          if (tl.includes('Basic')) basicLands += count;
          else nonBasicLands += count;
          if (ot.includes('enters tapped') || ot.includes('enters the battlefield tapped')) {
            entersTappedLands += count;
          }
        }

        // Mana Pips Demand
        if (card.mana_cost) {
          const matches = card.mana_cost.match(/\{([A-Za-z0-9\/]+)\}/g) || [];
          matches.forEach(m => {
            const sym = m.replace(/[\{\}]/g, '').toUpperCase();
            if (['W', 'U', 'B', 'R', 'G', 'C'].includes(sym)) {
              colorPipCounts[sym] += count;
              if (sym !== 'C') deckColorSet.add(sym);
            } else if (sym.includes('/')) {
              sym.split('/').forEach(part => {
                if (['W', 'U', 'B', 'R', 'G'].includes(part)) {
                  colorPipCounts[part] += count * 0.5;
                  deckColorSet.add(part);
                }
              });
            }
          });
        }

        // Roles
        const roles = inferCardRoles(card);
        roles.forEach(role => {
          mainRoleCounts[role] = (mainRoleCounts[role] || 0) + count;
        });

        // Mana ramp spells (non-land)
        if (!isLand && (roles.includes('Ramp') || (Array.isArray(card.produced_mana) && card.produced_mana.length > 0))) {
          manaRampSpells += count;
        }

        // Keywords & Subtypes
        (card.keywords || []).forEach(kw => {
          if (kw) keywordCounts[kw] = (keywordCounts[kw] || 0) + count;
        });
        if (isCreature && Array.isArray(card.subtypes)) {
          card.subtypes.forEach(st => {
            if (st) subtypeCounts[st] = (subtypeCounts[st] || 0) + count;
          });
        }
      }
    });

    // Second pass for Mana Production Sources (using finalized deckColorSet)
    mainCardEntries.forEach(({ card, count }) => {
      const produced = inferProducedColors(card, deckColorSet);
      produced.forEach(col => {
        if (colorSourceCounts[col] !== undefined) {
          colorSourceCounts[col] += count;
        }
      });
    });

    // Median CMC calculation
    nonLandCmcs.sort((a, b) => a - b);
    let medianCmc = 0;
    if (nonLandCmcs.length > 0) {
      const mid = Math.floor(nonLandCmcs.length / 2);
      medianCmc = nonLandCmcs.length % 2 === 0
        ? (nonLandCmcs[mid - 1] + nonLandCmcs[mid]) / 2
        : nonLandCmcs[mid];
    }
    const avgCmcNum = nonLandCount > 0 ? (totalCmcSum / nonLandCount) : 0;

    // Recommended land count based on format & avg CMC
    const isCommander = (deck.format || '').toLowerCase() === 'commander';
    const recLandCenter = isCommander
      ? Math.max(32, Math.min(42, Math.round(31.42 + 3.13 * avgCmcNum)))
      : Math.max(18, Math.min(27, Math.round(19.59 + 1.90 * avgCmcNum)));
    const landRatioPct = mainCards > 0 ? Math.round((mainLandCount / mainCards) * 100) : 0;

    // Ownership %
    const ownPct = totalCards > 0 ? Math.round((linkedOwnedCount / totalCards) * 100) : 100;
    const avgSalt = saltCardCount > 0 ? (saltWeightedSum / saltCardCount) : 0;

    // Store data for interactive toggles
    currentDeckAnalyticsData = {
      deck,
      totalCards,
      mainCards,
      sideCards,
      mainLandCount,
      cmcCreatures,
      cmcSpells,
      cmcLe1Count,
      cmcLe2Count,
      mainRoleCounts,
      mainCardEntries
    };

    // ---- KPI SUMMARY CARDS ----
    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setEl('stat-total-cards', totalCards);
    setEl('stat-main-side', `${mainCards} Main / ${sideCards} Side (${uniqueCount} unique)`);
    setEl('stat-avg-cmc', avgCmcNum.toFixed(2));
    setEl('stat-median-cmc', `Median: ${medianCmc.toFixed(1)} (Non-land)`);
    setEl('stat-deck-price', fmtMoney(totalVal));
    setEl('stat-foil-count', `${totalFoil} Foil · Avg ${fmtMoney(totalCards > 0 ? totalVal / totalCards : 0)}`);
    setEl('stat-land-ratio', `${landRatioPct}%`);
    setEl('stat-land-rec', `${mainLandCount} Lands (Rec: ${recLandCenter - 1}-${recLandCenter + 1})`);
    setEl('stat-ownership-pct', `${ownPct}%`);
    setEl('stat-ownership-sub', proxyMissingCount > 0 ? `${proxyMissingCount} missing (${fmtMoney(missingCostUsd)})` : 'All copies owned');
    setEl('stat-salt-score', avgSalt.toFixed(2));
    const notableParts = [];
    if (gameChangersCount > 0) notableParts.push(`${gameChangersCount} Game Changer${gameChangersCount === 1 ? '' : 's'}`);
    if (reservedCount > 0) notableParts.push(`${reservedCount} Reserved`);
    setEl('stat-salt-sub', notableParts.length > 0 ? notableParts.join(' · ') : 'Average EDHREC Salt');

    // ---- TAB 1: STACKED MANA CURVE ----
    renderManaCurve(currentDeckAnalyticsData);

    // ---- TAB 1: SPELL SPEED PROFILE ----
    const speedContainer = document.getElementById('stats-speed-profile');
    if (speedContainer) {
      const totalSpells = instantSpeedCount + sorcerySpeedCount;
      if (totalSpells === 0) {
        speedContainer.innerHTML = '<div style="font-size: 0.76rem; color: var(--md-sys-color-on-surface-variant);">No non-land spells in mainboard.</div>';
      } else {
        const instPct = Math.round((instantSpeedCount / totalSpells) * 100);
        const sorcPct = 100 - instPct;
        speedContainer.innerHTML = `
          <div class="analytics-split-bar-wrap">
            <div class="analytics-split-bar">
              <div class="analytics-split-seg" style="width: ${instPct}%; background: linear-gradient(90deg, #4fc3f7, #62D9D0);" title="Instant Speed: ${instantSpeedCount} (${instPct}%)"></div>
              <div class="analytics-split-seg" style="width: ${sorcPct}%; background: linear-gradient(90deg, #9A7CEB, #D0BCFF);" title="Sorcery Speed: ${sorcerySpeedCount} (${sorcPct}%)"></div>
            </div>
            <div class="analytics-split-labels">
              <span class="analytics-split-stat">
                <span class="type-stat-dot" style="background: #62D9D0;"></span>
                Instant / Flash: <b>${instantSpeedCount} (${instPct}%)</b>
              </span>
              <span class="analytics-split-stat">
                <span class="type-stat-dot" style="background: #B69DF8;"></span>
                Sorcery Speed: <b>${sorcerySpeedCount} (${sorcPct}%)</b>
              </span>
            </div>
          </div>
        `;
      }
    }

    // ---- TAB 1: CARD TYPES + SVG DONUT ----
    const typePalette = {
      Creatures: '#62D9D0',
      Instants: '#4fc3f7',
      Sorceries: '#ef9a9a',
      Artifacts: '#b0bec5',
      Enchantments: '#ce93d8',
      Planeswalkers: '#ffb74d',
      Battles: '#ff8a65',
      Lands: '#81c784'
    };

    const donutSegments = [];
    const typeGrid = document.getElementById('stats-type-grid');
    if (typeGrid) {
      typeGrid.innerHTML = '';
      Object.entries(typeCounts)
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1])
        .forEach(([typeName, cnt]) => {
          const pct = mainCards > 0 ? Math.round((cnt / mainCards) * 100) : 0;
          const color = typePalette[typeName] || 'var(--md-sys-color-primary)';
          donutSegments.push({ label: typeName, value: cnt, color });

          const row = document.createElement('div');
          row.className = 'type-stat-row';
          row.innerHTML = `
            <span class="type-stat-label"><span class="type-stat-dot" style="background:${color};"></span>${typeName}</span>
            <div class="type-progress-track">
              <div class="type-progress-fill" style="width: ${pct}%; background: ${color};"></div>
            </div>
            <span class="type-stat-value">${cnt} <span class="muted">(${pct}%)</span></span>
          `;
          typeGrid.appendChild(row);
        });
    }
    const typeDonutEl = document.getElementById('stats-type-donut');
    if (typeDonutEl) {
      typeDonutEl.innerHTML = buildDonutSvg(donutSegments, mainCards, 'Main');
    }

    // ---- TAB 1: RARITIES ----
    const rarityRow = document.getElementById('stats-rarity-row');
    if (rarityRow) {
      rarityRow.innerHTML = '';
      const rarityDefs = [
        { key: 'mythic', name: 'Mythic', bg: 'rgba(248, 190, 67, 0.18)', border: 'rgba(248, 190, 67, 0.45)', color: '#f8be43' },
        { key: 'rare', name: 'Rare', bg: 'rgba(196, 168, 87, 0.16)', border: 'rgba(196, 168, 87, 0.4)', color: '#e2c97e' },
        { key: 'uncommon', name: 'Uncommon', bg: 'rgba(143, 157, 168, 0.16)', border: 'rgba(143, 157, 168, 0.35)', color: '#b8c7d4' },
        { key: 'common', name: 'Common', bg: 'rgba(255, 255, 255, 0.06)', border: 'rgba(255, 255, 255, 0.14)', color: '#e6e0e9' }
      ];
      rarityDefs.forEach(r => {
        const cnt = rarityCounts[r.key] || 0;
        const val = rarityValues[r.key] || 0;
        const chip = document.createElement('div');
        chip.className = 'rarity-stat-chip';
        chip.style.backgroundColor = r.bg;
        chip.style.border = `1px solid ${r.border}`;
        chip.style.color = r.color;
        chip.innerHTML = `
          <span><b>${r.name}</b> · ${cnt}</span>
          <span class="rarity-stat-chip-val">${fmtMoney(val)}</span>
        `;
        rarityRow.appendChild(chip);
      });
    }

    // ---- TAB 2: MANA DEMAND VS PRODUCTION ----
    const colorPipsContainer = document.getElementById('stats-color-pips');
    if (colorPipsContainer) {
      colorPipsContainer.innerHTML = '';
      const totalPips = Object.values(colorPipCounts).reduce((a, b) => a + b, 0);
      const totalSources = Object.values(colorSourceCounts).reduce((a, b) => a + b, 0);
      const colorDefs = [
        { key: 'W', name: 'White', color: '#f0f2c0' },
        { key: 'U', name: 'Blue', color: '#64b5f6' },
        { key: 'B', name: 'Black', color: '#a89ec9' },
        { key: 'R', name: 'Red', color: '#ef7b64' },
        { key: 'G', name: 'Green', color: '#81c784' },
        { key: 'C', name: 'Colorless', color: '#b0bec5' }
      ];

      const activeColors = colorDefs.filter(c => colorPipCounts[c.key] > 0 || colorSourceCounts[c.key] > 0);
      if (activeColors.length === 0) {
        colorPipsContainer.innerHTML = '<div style="font-size:0.8rem; color:var(--md-sys-color-on-surface-variant);">No colored mana pips or sources detected.</div>';
      } else {
        activeColors.forEach(col => {
          const pips = colorPipCounts[col.key] || 0;
          const srcs = colorSourceCounts[col.key] || 0;
          const pipPct = totalPips > 0 ? Math.round((pips / totalPips) * 100) : 0;
          const srcPct = totalSources > 0 ? Math.round((srcs / totalSources) * 100) : 0;

          let badgeText = 'Balanced';
          let badgeCls = 'balanced';
          if (pips > 0 && srcs === 0) {
            badgeText = 'No Sources';
            badgeCls = 'short';
          } else if (pipPct - srcPct > 10) {
            badgeText = 'Needs Sources';
            badgeCls = 'short';
          } else if (srcPct - pipPct > 15 || (pips === 0 && srcs > 0)) {
            badgeText = 'Surplus';
            badgeCls = 'surplus';
          }

          const row = document.createElement('div');
          row.className = 'color-dual-row';
          row.innerHTML = `
            <div class="color-dual-header">
              <span class="color-dual-identity">
                <i class="ms ms-${col.key.toLowerCase()} ms-cost"></i>
                <span>${col.name}</span>
              </span>
              <span class="color-balance-badge ${badgeCls}">${badgeText}</span>
            </div>
            <div class="color-dual-bar-line">
              <span class="color-dual-bar-tag">Demand</span>
              <div class="pip-progress-track">
                <div class="pip-progress-fill" style="width: ${pipPct}%; background: ${col.color};"></div>
              </div>
              <span class="color-dual-bar-num">${Math.round(pips)} (${pipPct}%)</span>
            </div>
            <div class="color-dual-bar-line">
              <span class="color-dual-bar-tag">Sources</span>
              <div class="pip-progress-track">
                <div class="pip-progress-fill" style="width: ${srcPct}%; background: var(--md-sys-color-tertiary);"></div>
              </div>
              <span class="color-dual-bar-num">${srcs} (${srcPct}%)</span>
            </div>
          `;
          colorPipsContainer.appendChild(row);
        });
      }
    }

    // ---- TAB 2: MANA BASE PROFILE ----
    const landProfileEl = document.getElementById('stats-land-profile');
    if (landProfileEl) {
      const untappedLands = Math.max(0, mainLandCount - entersTappedLands);
      const untappedPct = mainLandCount > 0 ? Math.round((untappedLands / mainLandCount) * 100) : 100;
      const metrics = [
        { val: basicLands, lbl: 'Basic Lands', sub: `${mainLandCount > 0 ? Math.round((basicLands / mainLandCount) * 100) : 0}% of mana base` },
        { val: nonBasicLands, lbl: 'Non-Basic', sub: 'Duals, Fetches & Utility' },
        { val: `${untappedPct}%`, lbl: 'Untapped Rate', sub: `${entersTappedLands} enters tapped` },
        { val: manaRampSpells, lbl: 'Mana Ramp', sub: 'Rocks, Dorks & Rituals' }
      ];
      landProfileEl.innerHTML = metrics.map(m => `
        <div class="analytics-metric-box">
          <span class="analytics-metric-box-val">${m.val}</span>
          <span class="analytics-metric-box-lbl">${m.lbl}</span>
          <span class="analytics-metric-box-sub">${m.sub}</span>
        </div>
      `).join('');
    }

    // ---- TAB 2: OPENING 7-CARD HAND LAND DISTRIBUTION ----
    const handOddsEl = document.getElementById('stats-opening-hand-lands');
    const keepablePill = document.getElementById('stats-keepable-pill');
    if (handOddsEl) {
      handOddsEl.innerHTML = '';
      const buckets = [
        { label: '0 Lands', prob: hypergeomExact(mainCards, mainLandCount, 7, 0), sweet: false },
        { label: '1 Land', prob: hypergeomExact(mainCards, mainLandCount, 7, 1), sweet: false },
        { label: '2 Lands', prob: hypergeomExact(mainCards, mainLandCount, 7, 2), sweet: true },
        { label: '3 Lands', prob: hypergeomExact(mainCards, mainLandCount, 7, 3), sweet: true },
        { label: '4 Lands', prob: hypergeomExact(mainCards, mainLandCount, 7, 4), sweet: true },
        { label: '5+ Lands', prob: hypergeomAtLeast(mainCards, mainLandCount, 7, 5), sweet: false }
      ];
      const keepablePct = Math.round((buckets[2].prob + buckets[3].prob + buckets[4].prob) * 1000) / 10;
      if (keepablePill) keepablePill.textContent = `Keepable (2-4): ${keepablePct.toFixed(1)}%`;

      const maxProb = Math.max(0.05, ...buckets.map(b => b.prob));
      buckets.forEach(b => {
        const pct = Math.round(b.prob * 1000) / 10;
        const heightPct = Math.max(4, Math.round((b.prob / maxProb) * 100));
        const col = document.createElement('div');
        col.className = 'odds-bar-col';
        col.innerHTML = `
          <span class="odds-bar-pct">${pct.toFixed(1)}%</span>
          <div class="odds-bar-track">
            <div class="odds-bar-fill ${b.sweet ? 'sweet-spot' : ''}" style="height: ${heightPct}%;"></div>
          </div>
          <span class="odds-bar-lbl">${b.label}</span>
        `;
        handOddsEl.appendChild(col);
      });
    }

    // ---- TAB 2: TURN-BY-TURN MATRIX & CARD DRAW SELECTOR ----
    renderTurnOddsMatrix(currentDeckAnalyticsData);

    if (cardOddsSelect) {
      const prevVal = cardOddsSelect.value;
      cardOddsSelect.innerHTML = '';
      const roleEntries = Object.entries(mainRoleCounts)
        .filter(([role, cnt]) => role !== 'Land' && cnt > 0)
        .sort((a, b) => b[1] - a[1]);

      if (roleEntries.length > 0) {
        const ogRoles = document.createElement('optgroup');
        ogRoles.label = 'Deck Roles (Any Match)';
        roleEntries.forEach(([role, cnt]) => {
          const opt = document.createElement('option');
          opt.value = `role::${role}`;
          opt.textContent = `Any ${ROLE_LABELS[role] || role} (${cnt} cards)`;
          ogRoles.appendChild(opt);
        });
        cardOddsSelect.appendChild(ogRoles);
      }

      const ogCards = document.createElement('optgroup');
      ogCards.label = 'Individual Mainboard Cards';
      [...mainCardEntries]
        .sort((a, b) => b.count - a.count || a.card.name.localeCompare(b.card.name))
        .forEach(({ card, count }) => {
          const opt = document.createElement('option');
          opt.value = `card::${card.id}`;
          opt.textContent = `${card.name} (${count}x)`;
          ogCards.appendChild(opt);
        });
      cardOddsSelect.appendChild(ogCards);

      if (prevVal && Array.from(cardOddsSelect.options).some(o => o.value === prevVal)) {
        cardOddsSelect.value = prevVal;
      } else if (cardOddsSelect.options.length > 0) {
        cardOddsSelect.selectedIndex = 0;
      }
      renderSelectedCardOdds(currentDeckAnalyticsData);
    }

    // ---- TAB 3: DECK ROLES & PACKAGES ----
    const rolesGrid = document.getElementById('stats-roles-grid');
    if (rolesGrid) {
      rolesGrid.innerHTML = '';
      const roleColors = {
        Ramp: '#81c784',
        CardDraw: '#4fc3f7',
        Removal: '#ef9a9a',
        Counterspell: '#64b5f6',
        BoardWipe: '#ff8a65',
        Tutor: '#ce93d8',
        Finisher: '#f8be43',
        Synergy: '#D0BCFF',
        Land: '#a5d6a7'
      };
      const roleLabels = {
        CardDraw: 'Card Draw',
        BoardWipe: 'Board Wipes',
        Counterspell: 'Counterspells',
        Ramp: 'Ramp & Fast Mana',
        Removal: 'Spot Removal',
        Tutor: 'Tutors',
        Finisher: 'Win Conditions',
        Synergy: 'Core Synergy',
        Land: 'Mana Lands'
      };

      const roleList = Object.entries(mainRoleCounts)
        .filter(([, cnt]) => cnt > 0)
        .sort((a, b) => b[1] - a[1]);

      if (roleList.length === 0) {
        rolesGrid.innerHTML = '<div style="font-size:0.78rem; color:var(--md-sys-color-on-surface-variant);">No role tags detected in mainboard.</div>';
      } else {
        const maxRole = Math.max(1, ...roleList.map(([, c]) => c));
        roleList.forEach(([role, cnt]) => {
          const widthPct = Math.round((cnt / maxRole) * 100);
          const sharePct = mainCards > 0 ? Math.round((cnt / mainCards) * 100) : 0;
          const color = roleColors[role] || 'var(--md-sys-color-primary)';
          const row = document.createElement('div');
          row.className = 'type-stat-row';
          row.innerHTML = `
            <span class="type-stat-label"><span class="type-stat-dot" style="background:${color};"></span>${roleLabels[role] || role}</span>
            <div class="type-progress-track">
              <div class="type-progress-fill" style="width: ${widthPct}%; background: ${color};"></div>
            </div>
            <span class="type-stat-value">${cnt} <span class="muted">(${sharePct}%)</span></span>
          `;
          rolesGrid.appendChild(row);
        });
      }
    }

    // ---- TAB 3: KEYWORDS & TRIBAL SYNERGIES ----
    const kwCloud = document.getElementById('stats-keywords-cloud');
    if (kwCloud) {
      kwCloud.innerHTML = '';
      const combinedTags = [];
      Object.entries(keywordCounts).forEach(([k, cnt]) => combinedTags.push({ label: k, count: cnt, kind: 'kw' }));
      Object.entries(subtypeCounts).forEach(([s, cnt]) => {
        if (cnt >= 2) combinedTags.push({ label: s, count: cnt, kind: 'tribe' });
      });
      combinedTags.sort((a, b) => b.count - a.count);

      if (combinedTags.length === 0) {
        kwCloud.innerHTML = '<span style="font-size: 0.76rem; color: var(--md-sys-color-on-surface-variant);">No recurring keywords or tribal subtypes detected.</span>';
      } else {
        combinedTags.slice(0, 14).forEach(tag => {
          const span = document.createElement('span');
          span.className = `analytics-tag-chip ${tag.kind === 'tribe' ? 'accent-teal' : ''}`;
          span.innerHTML = `<span>${tag.label}</span><span class="chip-count">${tag.count}</span>`;
          kwCloud.appendChild(span);
        });
      }
    }

    // ---- TAB 3: PRICE TIERS ----
    const priceTiersEl = document.getElementById('stats-price-tiers');
    const priceConcEl = document.getElementById('stats-price-concentration');
    const top5Val = [...valuableEntries]
      .sort((a, b) => b.lineValue - a.lineValue)
      .slice(0, 5)
      .reduce((s, e) => s + e.lineValue, 0);
    const top5Pct = totalVal > 0 ? Math.round((top5Val / totalVal) * 100) : 0;
    if (priceConcEl) {
      priceConcEl.textContent = `Top 5 cards = ${top5Pct}% of total value`;
    }

    if (priceTiersEl) {
      priceTiersEl.innerHTML = '';
      priceTiers.forEach(t => {
        const valPct = totalVal > 0 ? Math.round((t.value / totalVal) * 100) : 0;
        const row = document.createElement('div');
        row.className = 'type-stat-row';
        row.innerHTML = `
          <span class="type-stat-label"><span class="type-stat-dot" style="background:${t.color};"></span>${t.label}</span>
          <div class="type-progress-track">
            <div class="type-progress-fill" style="width: ${valPct}%; background: ${t.color};"></div>
          </div>
          <span class="type-stat-value">${t.count}x <span class="muted">(${fmtMoney(t.value)})</span></span>
        `;
        priceTiersEl.appendChild(row);
      });
    }

    // ---- TAB 3: TOP 5 MOST VALUABLE CARDS ----
    const topCardsEl = document.getElementById('stats-top-cards');
    if (topCardsEl) {
      topCardsEl.innerHTML = '';
      const top5 = [...valuableEntries]
        .sort((a, b) => b.lineValue - a.lineValue)
        .slice(0, 5);

      if (top5.length === 0) {
        topCardsEl.innerHTML = '<div style="font-size:0.78rem; color:var(--md-sys-color-on-surface-variant);">No cards in deck.</div>';
      } else {
        top5.forEach((entry, idx) => {
          const sharePct = totalVal > 0 ? Math.round((entry.lineValue / totalVal) * 100) : 0;
          const liveSrc = window.Scryfall ? window.Scryfall.getLiveImageUrl(entry.card, true) : (entry.card.art_crop_url || entry.card.image_url);
          const initSrc = window.Scryfall ? window.Scryfall.getInitialSrc(entry.card, true) : (entry.card.art_crop_url || entry.card.image_url);
          const row = document.createElement('div');
          row.className = 'analytics-top-card-row';
          row.innerHTML = `
            <span class="analytics-top-rank">#${idx + 1}</span>
            <img class="analytics-top-thumb scryfall-card-img" src="${initSrc}" data-scryfall-src="${liveSrc}" data-fallback="${entry.card.art_crop_url || entry.card.image_url || 'logo.svg'}" alt="${entry.card.name}" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
            <div class="analytics-top-info">
              <div class="analytics-top-name">${entry.card.name}</div>
              <div class="analytics-top-meta">
                <span>${entry.count}x ${fmtMoney(entry.unitPrice)}</span>
                <span>·</span>
                <span>${entry.card.set_code || 'MTG'}</span>
                ${entry.isSideboard ? '<span>· Sideboard</span>' : ''}
              </div>
            </div>
            <div class="analytics-top-price">
              <span class="analytics-top-price-total">${fmtMoney(entry.lineValue)}</span>
              <span class="analytics-top-price-sub">${sharePct}% of deck</span>
            </div>
          `;
          const img = row.querySelector('.scryfall-card-img');
          if (img && window.Scryfall) window.Scryfall.observe(img);
          row.addEventListener('click', () => {
            deckStatsScrim?.classList.remove('open');
            if (window.openCardInspector) window.openCardInspector(entry.card);
          });
          topCardsEl.appendChild(row);
        });
      }
    }

    // ---- TAB 3: PHYSICAL BINDER SOURCES ----
    const binderSourcesEl = document.getElementById('stats-binder-sources');
    if (binderSourcesEl) {
      const entries = Object.entries(binderSourceCounts).sort((a, b) => b[1] - a[1]);
      if (entries.length === 0 && proxyMissingCount === 0) {
        binderSourcesEl.innerHTML = '<div style="font-size:0.76rem; color:var(--md-sys-color-on-surface-variant);">No physical copies linked.</div>';
      } else {
        let html = '<div class="analytics-compact-list">';
        entries.forEach(([bName, cnt]) => {
          const bObj = state.binders.find(b => b.name === bName);
          const dotColor = bObj ? bObj.color : '#6A55A3';
          html += `
            <div class="analytics-compact-row">
              <span class="analytics-compact-row-left">
                <span class="type-stat-dot" style="background: ${dotColor};"></span>
                <span class="analytics-compact-row-name">${bName}</span>
              </span>
              <span class="analytics-compact-row-val" style="color: var(--md-sys-color-tertiary);">${cnt} copies</span>
            </div>
          `;
        });
        if (proxyMissingCount > 0) {
          html += `
            <div class="analytics-compact-row">
              <span class="analytics-compact-row-left">
                <span class="type-stat-dot" style="background: #ffb4ab;"></span>
                <span class="analytics-compact-row-name">Unlinked / Proxy</span>
              </span>
              <span class="analytics-compact-row-val" style="color: #ffb4ab;">${proxyMissingCount} copies</span>
            </div>
          `;
        }
        html += '</div>';
        binderSourcesEl.innerHTML = html;
      }
    }

    // ---- TAB 3: SALTIEST CARDS ----
    const saltiestEl = document.getElementById('stats-saltiest-cards');
    if (saltiestEl) {
      const topSalt = [...saltEntries]
        .sort((a, b) => b.salt - a.salt)
        .slice(0, 5);
      if (topSalt.length === 0) {
        saltiestEl.innerHTML = '<div style="font-size:0.76rem; color:var(--md-sys-color-on-surface-variant);">No EDHREC saltiness data available.</div>';
      } else {
        saltiestEl.innerHTML = `<div class="analytics-compact-list">${topSalt.map(item => {
          const col = item.salt >= 2.0 ? '#ffb4ab' : (item.salt >= 1.2 ? '#ffb74d' : '#81c784');
          return `
            <div class="analytics-compact-row">
              <span class="analytics-compact-row-left">
                <span class="analytics-compact-row-name">${item.card.name}</span>
              </span>
              <span class="analytics-compact-row-val" style="color: ${col};">${item.salt.toFixed(2)}</span>
            </div>
          `;
        }).join('')}</div>`;
      }
    }

    deckStatsScrim?.classList.add('open');
  }

  btnOpenGlobalStats?.addEventListener('click', () => openDeckStatsModal());
  btnOpenDeckStats?.addEventListener('click', () => openDeckStatsModal());
  btnCloseDeckStats?.addEventListener('click', () => deckStatsScrim?.classList.remove('open'));
  deckStatsScrim?.addEventListener('click', (e) => {
    if (e.target === deckStatsScrim) deckStatsScrim.classList.remove('open');
  });

  window.addEventListener('manaforge:currency-changed', () => {
    if (deckStatsScrim?.classList.contains('open') && currentStatsDeck) {
      openDeckStatsModal(currentStatsDeck);
    }
  });

  window.openDeckStatsModal = openDeckStatsModal;
  window.initSampleHand = initSampleHand;
  window.renderSampleHand = renderSampleHand;
});
