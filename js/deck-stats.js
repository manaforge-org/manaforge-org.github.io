// Manaforge Prototype: Deck Analytics, Mana Curve & Sample Hand Simulator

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
  // DECK STATISTICS & MANA CURVE MODAL
  // ============================================================
  const deckStatsScrim = document.getElementById('deck-stats-sheet-scrim');
  const btnOpenGlobalStats = document.getElementById('btn-open-global-stats');
  const btnOpenDeckStats = document.getElementById('btn-open-deck-stats');
  const btnCloseDeckStats = document.getElementById('btn-close-deck-stats');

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
    const titleEl = document.getElementById('stats-deck-title');
    if (titleEl) titleEl.textContent = `${deck.name} (${deck.format}) — Analytics`;

    let totalCards = 0;
    let mainCards = 0;
    let sideCards = 0;
    let totalVal = 0;
    let totalFoil = 0;
    let nonLandCount = 0;
    let totalCmcSum = 0;

    const cmcCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, '7+': 0 };
    const colorPipCounts = { W: 0, U: 0, B: 0, R: 0, G: 0, C: 0 };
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
    const rarityCounts = { mythic: 0, rare: 0, uncommon: 0, common: 0 };

    deck.cards.forEach(dc => {
      const card = state.cards.find(c => c.id === dc.cardId);
      if (!card) return;
      const count = dc.count || 1;
      totalCards += count;
      if (dc.isSideboard) sideCards += count;
      else mainCards += count;

      totalVal += (card.price_usd || 0) * count;
      if (card.is_foil || dc.isFoil) totalFoil += count;

      const isLand = card.type_line?.includes('Land');
      if (!isLand && !dc.isSideboard) {
        nonLandCount += count;
        totalCmcSum += (card.cmc || 0) * count;

        const cmc = Math.floor(card.cmc || 0);
        if (cmc >= 7) cmcCounts['7+'] += count;
        else cmcCounts[cmc] = (cmcCounts[cmc] || 0) + count;
      }

      // Count mana pips in casting cost
      if (card.mana_cost) {
        const matches = card.mana_cost.match(/\{([A-Za-z0-9\/]+)\}/g) || [];
        matches.forEach(m => {
          const sym = m.replace(/[\{\}]/g, '').toUpperCase();
          if (['W', 'U', 'B', 'R', 'G', 'C'].includes(sym)) {
            colorPipCounts[sym] += count;
          }
        });
      }

      // Types
      const tl = card.type_line || '';
      if (tl.includes('Creature')) typeCounts.Creatures += count;
      else if (tl.includes('Planeswalker')) typeCounts.Planeswalkers += count;
      else if (tl.includes('Battle')) typeCounts.Battles += count;
      else if (tl.includes('Instant')) typeCounts.Instants += count;
      else if (tl.includes('Sorcery')) typeCounts.Sorceries += count;
      else if (isLand) typeCounts.Lands += count;
      else if (tl.includes('Artifact')) typeCounts.Artifacts += count;
      else if (tl.includes('Enchantment')) typeCounts.Enchantments += count;

      // Rarity
      const r = (card.rarity || 'common').toLowerCase();
      if (rarityCounts[r] !== undefined) rarityCounts[r] += count;
    });

    // Summary Cards
    const statTotalCards = document.getElementById('stat-total-cards');
    const statMainSide = document.getElementById('stat-main-side');
    const statAvgCmc = document.getElementById('stat-avg-cmc');
    const statDeckPrice = document.getElementById('stat-deck-price');
    const statFoilCount = document.getElementById('stat-foil-count');

    if (statTotalCards) statTotalCards.textContent = totalCards;
    if (statMainSide) statMainSide.textContent = `${mainCards} Main / ${sideCards} Side`;
    const avgCmc = nonLandCount > 0 ? (totalCmcSum / nonLandCount).toFixed(2) : '0.00';
    if (statAvgCmc) statAvgCmc.textContent = avgCmc;
    if (statDeckPrice) statDeckPrice.textContent = `$${totalVal.toFixed(2)}`;
    if (statFoilCount) statFoilCount.textContent = `${totalFoil} Foil card${totalFoil === 1 ? '' : 's'}`;

    // 1. Mana Curve
    const curveContainer = document.getElementById('stats-mana-curve');
    if (curveContainer) {
      curveContainer.innerHTML = '';
      const maxCurveCount = Math.max(1, ...Object.values(cmcCounts));
      const curveKeys = [0, 1, 2, 3, 4, 5, 6, '7+'];

      curveKeys.forEach(k => {
        const cnt = cmcCounts[k] || 0;
        const pct = Math.round((cnt / maxCurveCount) * 100);
        const col = document.createElement('div');
        col.className = 'mana-curve-col';
        col.innerHTML = `
          <span class="curve-count-text">${cnt}</span>
          <div class="curve-bar-track">
            <div class="curve-bar-fill" style="height: ${Math.max(4, pct)}%;"></div>
          </div>
          <div class="curve-col-label">
            ${k === '7+' ? '<span style="font-size:0.75rem; font-weight:800;">7+</span>' : `<i class="ms ms-${k} ms-cost"></i>`}
          </div>
        `;
        curveContainer.appendChild(col);
      });
    }

    // 2. Color Pips Breakdown
    const colorPipsContainer = document.getElementById('stats-color-pips');
    if (colorPipsContainer) {
      colorPipsContainer.innerHTML = '';
      const totalPips = Object.values(colorPipCounts).reduce((a, b) => a + b, 0);
      const colorDefs = [
        { key: 'W', name: 'White', color: '#f0f2c0' },
        { key: 'U', name: 'Blue', color: '#b5cde3' },
        { key: 'B', name: 'Black', color: '#aca29a' },
        { key: 'R', name: 'Red', color: '#db8664' },
        { key: 'G', name: 'Green', color: '#93b483' },
        { key: 'C', name: 'Colorless', color: '#beb9b2' }
      ];

      if (totalPips === 0) {
        colorPipsContainer.innerHTML = '<div style="font-size:0.8rem; color:var(--md-sys-color-on-surface-variant);">No colored mana pips in deck.</div>';
      } else {
        colorDefs.forEach(col => {
          const pips = colorPipCounts[col.key];
          if (pips === 0) return;
          const pct = Math.round((pips / totalPips) * 100);
          const row = document.createElement('div');
          row.className = 'color-pip-row';
          row.innerHTML = `
            <i class="ms ms-${col.key.toLowerCase()} ms-cost"></i>
            <span style="font-size: 0.8rem; min-width: 55px; font-weight:600;">${col.name}</span>
            <div class="pip-progress-track">
              <div class="pip-progress-fill" style="width: ${pct}%; background: ${col.color};"></div>
            </div>
            <span style="font-size: 0.78rem; font-weight: 700; min-width: 55px; text-align: right;">${pips} (${pct}%)</span>
          `;
          colorPipsContainer.appendChild(row);
        });
      }
    }

    // 3. Types
    const typeGrid = document.getElementById('stats-type-grid');
    if (typeGrid) {
      typeGrid.innerHTML = '';
      Object.entries(typeCounts).forEach(([typeName, cnt]) => {
        if (cnt === 0) return;
        const pct = Math.round((cnt / totalCards) * 100);
        const row = document.createElement('div');
        row.className = 'type-stat-row';
        row.innerHTML = `
          <span style="font-size: 0.8rem; min-width: 120px;">${typeName}</span>
          <div class="type-progress-track">
            <div class="type-progress-fill" style="width: ${pct}%;"></div>
          </div>
          <span style="font-size: 0.78rem; font-weight: 700; min-width: 40px; text-align: right;">${cnt}</span>
        `;
        typeGrid.appendChild(row);
      });
    }

    // 4. Rarities
    const rarityRow = document.getElementById('stats-rarity-row');
    if (rarityRow) {
      rarityRow.innerHTML = '';
      const rarityDefs = [
        { key: 'mythic', name: 'Mythic', bg: '#f8be43', color: '#1a1820' },
        { key: 'rare', name: 'Rare', bg: '#c4a857', color: '#1a1820' },
        { key: 'uncommon', name: 'Uncommon', bg: '#8f9da8', color: '#1a1820' },
        { key: 'common', name: 'Common', bg: '#3a3844', color: '#ffffff' }
      ];
      rarityDefs.forEach(r => {
        const cnt = rarityCounts[r.key] || 0;
        const chip = document.createElement('div');
        chip.className = 'rarity-stat-chip';
        chip.style.backgroundColor = r.bg;
        chip.style.color = r.color;
        chip.innerHTML = `<b>${r.name}:</b> ${cnt}`;
        rarityRow.appendChild(chip);
      });
    }

    deckStatsScrim?.classList.add('open');
  }

  btnOpenGlobalStats?.addEventListener('click', () => openDeckStatsModal());
  btnOpenDeckStats?.addEventListener('click', () => openDeckStatsModal());
  btnCloseDeckStats?.addEventListener('click', () => deckStatsScrim?.classList.remove('open'));
  deckStatsScrim?.addEventListener('click', (e) => {
    if (e.target === deckStatsScrim) deckStatsScrim.classList.remove('open');
  });

  window.openDeckStatsModal = openDeckStatsModal;
  window.initSampleHand = initSampleHand;
  window.renderSampleHand = renderSampleHand;
});
