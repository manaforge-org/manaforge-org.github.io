// Manaforge Prototype: Preconstructed Decks Module (Catalog, Viewer, & Importer)

document.addEventListener('DOMContentLoaded', () => {
  if (!window.PRECON_DECKS && typeof PRECON_DECKS !== 'undefined') {
    window.PRECON_DECKS = PRECON_DECKS;
  }

  // Elements: Main Decks Overview Screens
  const myDecksContainer = document.getElementById('my-decks-overview-container');
  const preconsContainer = document.getElementById('precons-overview-container');
  const preconViewerScreen = document.getElementById('deck-screen-precon-viewer');
  const deckOverviewScreen = document.getElementById('deck-screen-overview');
  const deckWorkspaceScreen = document.getElementById('deck-screen-workspace');

  // Elements: Segmented Tab Switcher
  const btnTabMyDecks = document.getElementById('btn-tab-my-decks');
  const btnTabPreconDecks = document.getElementById('btn-tab-precon-decks');
  const myDecksTabCount = document.getElementById('my-decks-tab-count');
  const preconDecksTabCount = document.getElementById('precon-decks-tab-count');

  // Elements: Precon Catalog Toolbar
  const preconSearchInput = document.getElementById('precon-overview-search');
  const preconSetSelect = document.getElementById('precon-set-select');
  const preconSortSelect = document.getElementById('precon-overview-sort');
  const preconCatalogGrid = document.getElementById('precon-catalog-grid');
  const preconCatalogCount = document.getElementById('precon-catalog-count');
  const preconColorBtns = document.querySelectorAll('.precon-color-btn');

  // Elements: Precon Deck Viewer
  const btnBackToPrecons = document.getElementById('btn-back-to-precons');
  const preconViewerHero = document.getElementById('precon-viewer-hero');
  const preconViewerTitle = document.getElementById('precon-viewer-title');
  const preconViewerSetCode = document.getElementById('precon-viewer-set-code');
  const preconViewerColors = document.getElementById('precon-viewer-colors');
  const preconViewerDesc = document.getElementById('precon-viewer-desc');
  const preconViewerPrice = document.getElementById('precon-viewer-price');
  const preconViewerCardCount = document.getElementById('precon-viewer-card-count');
  const btnAddPreconFromHero = document.getElementById('btn-add-precon-from-hero');
  const btnAddPreconFromHeader = document.getElementById('btn-add-precon-from-header');
  const preconCardSearch = document.getElementById('precon-card-search');
  const preconCardsContainer = document.getElementById('precon-cards-container');
  const preconCategoryChips = document.getElementById('precon-category-chips');
  const preconModeListBtn = document.getElementById('btn-precon-mode-list');
  const preconModeGridBtn = document.getElementById('btn-precon-mode-grid');
  const preconModeStatsBtn = document.getElementById('btn-precon-mode-stats');

  // Elements: Import Precon Modal
  const importModalScrim = document.getElementById('import-precon-modal-scrim');
  const btnCloseImportModal = document.getElementById('btn-close-import-precon');
  const btnCancelImportModal = document.getElementById('btn-cancel-import-precon');
  const btnConfirmImportPrecon = document.getElementById('btn-confirm-import-precon');
  const importDeckNameInput = document.getElementById('import-precon-deck-name');
  const importPreconThumb = document.getElementById('import-precon-thumb');
  const importPreconName = document.getElementById('import-precon-name');
  const importPreconSub = document.getElementById('import-precon-sub');
  const importAddCollectionCheck = document.getElementById('import-precon-add-collection');
  const importCreateBinderCheck = document.getElementById('import-precon-create-binder');

  let activeImportPrecon = null;
  let activePreconCategoryFilter = "all";

  // ============================================================
  // TAB NAVIGATION (MY DECKS vs PRECON DECKS)
  // ============================================================

  function updateTabCounts() {
    if (myDecksTabCount) {
      myDecksTabCount.textContent = state.decks ? state.decks.length : 0;
    }
    if (preconDecksTabCount && window.PRECON_DECKS) {
      preconDecksTabCount.textContent = window.PRECON_DECKS.length;
    }
  }

  function switchDecksTab(tab) {
    state.deckOverviewTab = tab;
    if (tab === 'my-decks') {
      btnTabMyDecks?.classList.add('active');
      btnTabPreconDecks?.classList.remove('active');
      if (myDecksContainer) myDecksContainer.style.display = 'block';
      if (preconsContainer) preconsContainer.style.display = 'none';
      if (preconViewerScreen) preconViewerScreen.style.display = 'none';
      if (deckOverviewScreen) deckOverviewScreen.style.display = 'flex';
      if (window.renderDecksOverview) window.renderDecksOverview();
    } else {
      btnTabPreconDecks?.classList.add('active');
      btnTabMyDecks?.classList.remove('active');
      if (myDecksContainer) myDecksContainer.style.display = 'none';
      if (preconsContainer) preconsContainer.style.display = 'flex';
      if (preconViewerScreen) preconViewerScreen.style.display = 'none';
      if (deckOverviewScreen) deckOverviewScreen.style.display = 'flex';
      renderPreconCatalog();
    }
  }

  btnTabMyDecks?.addEventListener('click', () => switchDecksTab('my-decks'));
  btnTabPreconDecks?.addEventListener('click', () => switchDecksTab('precons'));

  // ============================================================
  // PRECON CATALOG RENDERING & FILTERING
  // ============================================================

  function renderManaPips(colors) {
    if (!colors || colors.length === 0) return '';
    return colors.map(c => {
      const code = c.toLowerCase();
      return `<i class="ms ms-${code} ms-cost ms-shadow" title="${c}"></i>`;
    }).join('');
  }

  function renderPreconCatalog() {
    if (!preconCatalogGrid || !window.PRECON_DECKS) return;
    preconCatalogGrid.innerHTML = '';

    const searchTerm = (state.preconSearch || '').trim().toLowerCase();
    const setFilter = state.preconSetFilter || 'all';
    const sortBy = state.preconSort || 'recent';

    // 1. Filter precons
    let filtered = window.PRECON_DECKS.filter(precon => {
      // Set Filter
      if (setFilter !== 'all') {
        if (precon.setCode?.toUpperCase() !== setFilter.toUpperCase()) return false;
      }

      // Color Filter
      if (state.preconColorFilter && state.preconColorFilter.size > 0) {
        const preconColors = precon.colors || [];
        const matchesColors = Array.from(state.preconColorFilter).every(col => preconColors.includes(col));
        if (!matchesColors) return false;
      }

      // Search Query
      if (searchTerm) {
        const matchesName = precon.name.toLowerCase().includes(searchTerm);
        const matchesCommander = precon.commanderName?.toLowerCase().includes(searchTerm);
        const matchesSet = precon.setName?.toLowerCase().includes(searchTerm);
        const matchesDesc = precon.description?.toLowerCase().includes(searchTerm);
        if (!matchesName && !matchesCommander && !matchesSet && !matchesDesc) return false;
      }

      return true;
    });

    // 2. Sort precons
    filtered.sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'price-desc') {
        return (b.price_usd || 0) - (a.price_usd || 0);
      } else if (sortBy === 'year-desc') {
        return (b.releaseYear || 2024) - (a.releaseYear || 2024);
      }
      return 0; // 'recent'
    });

    // Update count indicator
    if (preconCatalogCount) {
      preconCatalogCount.textContent = `${filtered.length} Precons`;
    }

    if (filtered.length === 0) {
      preconCatalogGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px; color: var(--md-sys-color-on-surface-variant);">
          <div style="font-size: 1.05rem; font-weight: 600; margin-bottom: 8px;">No preconstructed decks match your filters</div>
          <p style="font-size: 0.82rem; margin-bottom: 16px;">Try adjusting your search query, set selection, or colors.</p>
          <button class="m3-btn-outlined" id="btn-clear-precon-filters" style="margin: 0 auto; height: 36px; padding: 0 16px;">Reset Filters</button>
        </div>
      `;
      preconCatalogGrid.querySelector('#btn-clear-precon-filters')?.addEventListener('click', () => {
        state.preconSearch = '';
        state.preconSetFilter = 'all';
        state.preconColorFilter.clear();
        if (preconSearchInput) preconSearchInput.value = '';
        if (preconSetSelect) preconSetSelect.value = 'all';
        preconColorBtns.forEach(btn => btn.classList.remove('active'));
        renderPreconCatalog();
      });
      return;
    }

    // 3. Group precons by set (removes long bar of set chips & organizes cleanly)
    const setGroups = new Map();
    filtered.forEach(precon => {
      const code = precon.setCode || 'OTHER';
      if (!setGroups.has(code)) {
        setGroups.set(code, {
          setCode: code,
          setName: precon.setName || code,
          releaseYear: precon.releaseYear || 2024,
          precons: []
        });
      }
      setGroups.get(code).precons.push(precon);
    });

    // 4. Sort Set Groups
    const sortedGroups = Array.from(setGroups.values());
    sortedGroups.sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.setName.localeCompare(b.setName);
      } else if (sortBy === 'price-desc') {
        const valA = a.precons.reduce((sum, p) => sum + (p.price_usd || 0), 0);
        const valB = b.precons.reduce((sum, p) => sum + (p.price_usd || 0), 0);
        return valB - valA;
      } else {
        // Default / 'recent' / 'year-desc': newest set release year first
        return (b.releaseYear || 2024) - (a.releaseYear || 2024);
      }
    });

    // 5. Render Each Set Section with Header & Subgrid
    sortedGroups.forEach(group => {
      const sectionEl = document.createElement('section');
      sectionEl.className = 'precon-set-section';

      sectionEl.innerHTML = `
        <div class="precon-set-section-header">
          <div class="precon-set-header-left">
            <span class="precon-set-header-badge">${group.setCode}</span>
            <h3 class="precon-set-header-title">${group.setName}</h3>
            <span class="precon-set-header-year">(${group.releaseYear})</span>
          </div>
          <span class="precon-set-header-count">${group.precons.length} ${group.precons.length === 1 ? 'Precon Deck' : 'Precon Decks'}</span>
        </div>
        <div class="precon-set-grid"></div>
      `;

      const subgrid = sectionEl.querySelector('.precon-set-grid');

      group.precons.forEach(precon => {
        const cardEl = createPreconCardElement(precon);
        subgrid.appendChild(cardEl);
      });

      preconCatalogGrid.appendChild(sectionEl);
    });
  }

  function createPreconCardElement(precon) {
    const cardEl = document.createElement('div');
    cardEl.className = 'm3-precon-card';
    const manaPips = renderManaPips(precon.colors);

    cardEl.innerHTML = `
      <div class="precon-card-banner" style="background-image: url('${precon.coverArt}');">
        <div class="precon-banner-top">
          <span class="precon-set-badge">${precon.setCode} · ${precon.releaseYear}</span>
          <span class="precon-official-badge">Official Precon</span>
        </div>
        <div class="precon-banner-bottom">
          <div class="precon-title-area">
            <div class="precon-name">${precon.name}</div>
            <div class="precon-commander-line">
              <i class="ms ms-b" style="font-size: 0.72rem;"></i>
              <span>${precon.commanderName}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="precon-card-body">
        <p class="precon-desc-text">${precon.description || ''}</p>
        
        <div class="precon-meta-row">
          <div class="precon-mana-pips">${manaPips}</div>
          <span class="precon-price-pill">$${(precon.price_usd || 0).toFixed(2)}</span>
        </div>

        <div style="font-size: 0.74rem; color: var(--md-sys-color-on-surface-variant); display: flex; justify-content: space-between;">
          <span>${precon.setName}</span>
          <span><b>100 Cards</b></span>
        </div>

        <div class="precon-card-actions">
          <button class="m3-btn-outlined btn-view-precon" data-precon-id="${precon.id}" style="height: 36px; font-size: 0.78rem;">
            <span>View Cards</span>
          </button>
          <button class="m3-btn-filled btn-import-precon" data-precon-id="${precon.id}" style="height: 36px; font-size: 0.78rem; gap: 4px;">
            <span>+ Add to My Decks</span>
          </button>
        </div>
      </div>
    `;

    cardEl.querySelector('.btn-view-precon')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openPreconViewer(precon.id);
    });

    cardEl.querySelector('.btn-import-precon')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openImportPreconModal(precon.id);
    });

    cardEl.addEventListener('click', () => {
      openPreconViewer(precon.id);
    });

    return cardEl;
  }

  // Precon Filter Event Listeners
  preconSearchInput?.addEventListener('input', (e) => {
    state.preconSearch = e.target.value;
    renderPreconCatalog();
  });

  preconSetSelect?.addEventListener('change', (e) => {
    state.preconSetFilter = e.target.value;
    renderPreconCatalog();
  });

  preconColorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.color;
      if (state.preconColorFilter.has(color)) {
        state.preconColorFilter.delete(color);
        btn.classList.remove('active');
      } else {
        state.preconColorFilter.add(color);
        btn.classList.add('active');
      }
      renderPreconCatalog();
    });
  });

  preconSortSelect?.addEventListener('change', (e) => {
    state.preconSort = e.target.value;
    renderPreconCatalog();
  });

  // ============================================================
  // PRECON DECK VIEWER (INSPECT CARDS & STATS)
  // ============================================================

  function openPreconViewer(preconId) {
    const precon = window.PRECON_DECKS?.find(p => p.id === preconId);
    if (!precon) return;

    state.selectedPreconId = preconId;
    state.preconViewerMode = "list";
    state.preconViewerSearch = "";
    activePreconCategoryFilter = "all";

    if (deckOverviewScreen) deckOverviewScreen.style.display = 'none';
    if (deckWorkspaceScreen) deckWorkspaceScreen.style.display = 'none';
    if (preconViewerScreen) preconViewerScreen.style.display = 'flex';

    // Populate Hero
    if (preconViewerTitle) preconViewerTitle.textContent = precon.name;
    if (preconViewerSetCode) preconViewerSetCode.textContent = `${precon.setName} (${precon.setCode} · ${precon.releaseYear})`;
    if (preconViewerColors) preconViewerColors.innerHTML = renderManaPips(precon.colors);
    if (preconViewerDesc) preconViewerDesc.textContent = precon.description || '';
    if (preconViewerPrice) preconViewerPrice.textContent = `$${(precon.price_usd || 0).toFixed(2)}`;
    if (preconViewerCardCount) preconViewerCardCount.textContent = `100 Cards (Commander)`;
    if (preconViewerHero) {
      preconViewerHero.style.backgroundImage = `url('${precon.coverArt}')`;
    }

    // Attach actions
    const handleAdd = () => openImportPreconModal(precon.id);
    if (btnAddPreconFromHero) {
      btnAddPreconFromHero.onclick = handleAdd;
    }
    if (btnAddPreconFromHeader) {
      btnAddPreconFromHeader.onclick = handleAdd;
    }

    renderPreconViewerContent();
  }

  function renderPreconViewerContent() {
    if (!preconCardsContainer || !state.selectedPreconId) return;
    const precon = window.PRECON_DECKS?.find(p => p.id === state.selectedPreconId);
    if (!precon) return;

    preconCardsContainer.innerHTML = '';
    const mode = state.preconViewerMode || 'list';
    const query = (state.preconViewerSearch || '').trim().toLowerCase();

    // Filter cards in precon
    let cards = (precon.cards || []).filter(c => {
      if (query && !c.name.toLowerCase().includes(query) && !c.type_line?.toLowerCase().includes(query)) {
        return false;
      }
      if (activePreconCategoryFilter !== 'all') {
        if (activePreconCategoryFilter === 'commander' && !c.isCommander) return false;
        if (activePreconCategoryFilter === 'creatures' && (!c.main_types.includes('Creature') || c.isCommander)) return false;
        if (activePreconCategoryFilter === 'spells' && !c.main_types.includes('Instant') && !c.main_types.includes('Sorcery')) return false;
        if (activePreconCategoryFilter === 'permanents' && !c.main_types.includes('Artifact') && !c.main_types.includes('Enchantment') && !c.main_types.includes('Planeswalker')) return false;
        if (activePreconCategoryFilter === 'lands' && !c.main_types.includes('Land')) return false;
      }
      return true;
    });

    if (mode === 'list') {
      renderPreconCategorizedList(cards);
    } else if (mode === 'grid') {
      renderPreconVisualGrid(cards);
    } else if (mode === 'stats') {
      renderPreconStats(precon);
    }
  }

  function renderPreconCategorizedList(cards) {
    // Categorize
    const categories = [
      { id: "commander", title: "Commander", cards: cards.filter(c => c.isCommander) },
      { id: "creatures", title: "Creatures", cards: cards.filter(c => c.main_types.includes("Creature") && !c.isCommander) },
      { id: "spells", title: "Instants & Sorceries", cards: cards.filter(c => (c.main_types.includes("Instant") || c.main_types.includes("Sorcery")) && !c.isCommander) },
      { id: "permanents", title: "Artifacts & Enchantments", cards: cards.filter(c => (c.main_types.includes("Artifact") || c.main_types.includes("Enchantment") || c.main_types.includes("Planeswalker")) && !c.isCommander && !c.main_types.includes("Creature")) },
      { id: "lands", title: "Lands", cards: cards.filter(c => c.main_types.includes("Land")) }
    ];

    // Consolidate duplicate named cards for display count
    categories.forEach(cat => {
      if (cat.cards.length === 0) return;

      const catEl = document.createElement('div');
      catEl.className = 'precon-category-section';

      // Group by card name
      const map = new Map();
      cat.cards.forEach(c => {
        if (!map.has(c.name)) {
          map.set(c.name, { ...c, totalCopies: 1 });
        } else {
          map.get(c.name).totalCopies += 1;
        }
      });

      const uniqueCards = Array.from(map.values());

      catEl.innerHTML = `
        <div class="precon-category-header">
          <span>${cat.title} (${cat.cards.length})</span>
          <span style="font-size: 0.72rem; color: var(--md-sys-color-on-surface-variant); font-weight: 500;">Click card to inspect</span>
        </div>
      `;

      uniqueCards.forEach(c => {
        const row = document.createElement('div');
        row.className = 'precon-card-row';

        // Mana pips HTML
        let costHtml = '';
        if (c.mana_cost) {
          costHtml = c.mana_cost.replace(/\{([A-Za-z0-9/]+)\}/g, (m, p) => {
            const sym = p.toLowerCase().replace('/', '');
            return `<i class="ms ms-${sym} ms-cost ms-shadow"></i>`;
          });
        }

        row.innerHTML = `
          <span class="precon-row-count">${c.totalCopies}x</span>
          <span class="precon-row-name">
            ${c.isCommander ? '<span style="font-size: 0.65rem; background: #6A55A3; color: #fff; padding: 1px 5px; border-radius: 3px; font-weight: 800;">CMD</span>' : ''}
            <span>${c.name}</span>
          </span>
          <span class="precon-row-type">${c.type_line || ''}</span>
          <span class="precon-row-cost">${costHtml}</span>
          <span class="precon-row-price">$${(c.price_usd || 0).toFixed(2)}</span>
        `;

        row.addEventListener('click', () => {
          if (window.openCardInspector) {
            c.id = c.id || c.cardId || ('card_' + c.name.toLowerCase().replace(/[^a-z0-9]/g, '_'));
            window.openCardInspector(c, 'inspector-tab-details');
          }
        });

        catEl.appendChild(row);
      });

      preconCardsContainer.appendChild(catEl);
    });
  }

  function renderPreconVisualGrid(cards) {
    const grid = document.createElement('div');
    grid.className = 'binder-m3-grid';
    grid.style.padding = '0';
    grid.style.maxWidth = '100%';

    // Consolidate for visual display
    const map = new Map();
    cards.forEach(c => {
      if (!map.has(c.name)) {
        map.set(c.name, { ...c, totalCopies: 1 });
      } else {
        map.get(c.name).totalCopies += 1;
      }
    });

    Array.from(map.values()).forEach(card => {
      const pocket = document.createElement('div');
      pocket.className = 'binder-m3-slot';
      const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
      const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');
      pocket.innerHTML = `
        <img src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" loading="lazy" class="scryfall-card-img" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
        <div class="binder-slot-badges">
          <span class="binder-condition-tag nm">NM</span>
          ${card.isCommander ? '<span class="binder-condition-tag" style="background: #6A55A3; color: #fff;">CMD</span>' : ''}
        </div>
        <div class="binder-slot-bottom-bar">
          <span class="binder-count-pill">${card.totalCopies}x</span>
          <span class="binder-price-pill">$${(card.price_usd || 0).toFixed(2)}</span>
        </div>
      `;

      const preconImgEl = pocket.querySelector('.scryfall-card-img');
      if (preconImgEl && window.Scryfall) {
        window.Scryfall.observe(preconImgEl);
      }
      pocket.addEventListener('click', () => {
        if (window.openCardInspector) {
          card.id = card.id || card.cardId || ('card_' + card.name.toLowerCase().replace(/[^a-z0-9]/g, '_'));
          window.openCardInspector(card, 'inspector-tab-details');
        }
      });
      grid.appendChild(pocket);
    });

    preconCardsContainer.appendChild(grid);
  }

  function renderPreconStats(precon) {
    const allCards = precon.cards || [];
    
    // Mana curve
    const curve = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, '7+': 0 };
    allCards.forEach(c => {
      if (c.main_types.includes('Land')) return;
      const cmc = c.cmc || 0;
      if (cmc >= 7) curve['7+']++;
      else curve[cmc] = (curve[cmc] || 0) + 1;
    });

    const maxCount = Math.max(1, ...Object.values(curve));

    const statsEl = document.createElement('div');
    statsEl.style.padding = '16px';
    statsEl.style.maxWidth = '700px';
    statsEl.style.margin = '0 auto';

    let curveHtml = Object.entries(curve).map(([cost, count]) => {
      const heightPercent = Math.round((count / maxCount) * 120);
      return `
        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px;">
          <span style="font-size: 0.72rem; font-weight: 700; color: var(--md-sys-color-primary);">${count}</span>
          <div style="height: 120px; width: 100%; display: flex; align-items: flex-end; justify-content: center; background: rgba(255,255,255,0.03); border-radius: 4px;">
            <div style="width: 75%; height: ${heightPercent}px; background: var(--md-sys-color-primary); border-radius: 3px 3px 0 0; min-height: ${count > 0 ? 4 : 0}px;"></div>
          </div>
          <span style="font-size: 0.75rem; font-weight: 600; color: var(--md-sys-color-on-surface-variant);">${cost}</span>
        </div>
      `;
    }).join('');

    statsEl.innerHTML = `
      <div style="background: var(--md-sys-color-surface-container); border-radius: 12px; padding: 18px; border: 1px solid var(--md-sys-color-outline-variant); margin-bottom: 16px;">
        <div style="font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 16px;">Mana Value Distribution (Excluding Lands)</div>
        <div style="display: flex; gap: 8px; align-items: flex-end;">${curveHtml}</div>
      </div>
      
      <div style="background: var(--md-sys-color-surface-container); border-radius: 12px; padding: 18px; border: 1px solid var(--md-sys-color-outline-variant);">
        <div style="font-size: 0.95rem; font-weight: 700; color: #fff; margin-bottom: 12px;">Deck Composition</div>
        <div style="font-size: 0.8rem; line-height: 1.8; color: var(--md-sys-color-on-surface-variant);">
          <div>Total Cards: <b style="color: #fff;">100</b></div>
          <div>Creatures: <b style="color: #fff;">${allCards.filter(c => c.main_types.includes('Creature')).length}</b></div>
          <div>Spells (Instants & Sorceries): <b style="color: #fff;">${allCards.filter(c => c.main_types.includes('Instant') || c.main_types.includes('Sorcery')).length}</b></div>
          <div>Artifacts & Enchantments: <b style="color: #fff;">${allCards.filter(c => (c.main_types.includes('Artifact') || c.main_types.includes('Enchantment')) && !c.main_types.includes('Creature')).length}</b></div>
          <div>Lands: <b style="color: #fff;">${allCards.filter(c => c.main_types.includes('Land')).length}</b></div>
          <div>Total Estimated Value: <b style="color: var(--md-sys-color-tertiary);">$${(precon.price_usd || 0).toFixed(2)}</b></div>
        </div>
      </div>
    `;

    preconCardsContainer.appendChild(statsEl);
  }

  // Precon Viewer View Mode Toggles
  preconModeListBtn?.addEventListener('click', () => {
    state.preconViewerMode = "list";
    preconModeListBtn.classList.add('active');
    preconModeGridBtn?.classList.remove('active');
    preconModeStatsBtn?.classList.remove('active');
    renderPreconViewerContent();
  });

  preconModeGridBtn?.addEventListener('click', () => {
    state.preconViewerMode = "grid";
    preconModeGridBtn.classList.add('active');
    preconModeListBtn?.classList.remove('active');
    preconModeStatsBtn?.classList.remove('active');
    renderPreconViewerContent();
  });

  preconModeStatsBtn?.addEventListener('click', () => {
    state.preconViewerMode = "stats";
    preconModeStatsBtn.classList.add('active');
    preconModeListBtn?.classList.remove('active');
    preconModeGridBtn?.classList.remove('active');
    renderPreconViewerContent();
  });

  // Precon Viewer Search
  preconCardSearch?.addEventListener('input', (e) => {
    state.preconViewerSearch = e.target.value;
    renderPreconViewerContent();
  });

  // Category filter chips in Precon Viewer
  preconCategoryChips?.querySelectorAll('.m3-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      preconCategoryChips.querySelectorAll('.m3-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activePreconCategoryFilter = chip.dataset.category || 'all';
      renderPreconViewerContent();
    });
  });

  // Back Button to Precons Catalog
  btnBackToPrecons?.addEventListener('click', () => {
    if (preconViewerScreen) preconViewerScreen.style.display = 'none';
    if (deckOverviewScreen) deckOverviewScreen.style.display = 'flex';
    switchDecksTab('precons');
  });

  // ============================================================
  // IMPORT PRECON TO MY DECKS (AND OPTIONALLY COLLECTION)
  // ============================================================

  function openImportPreconModal(preconId) {
    const precon = window.PRECON_DECKS?.find(p => p.id === preconId);
    if (!precon || !importModalScrim) return;

    activeImportPrecon = precon;
    if (importDeckNameInput) importDeckNameInput.value = `[Precon] ${precon.name}`;
    if (importPreconThumb) importPreconThumb.src = precon.coverArt || 'logo.svg';
    if (importPreconName) importPreconName.textContent = precon.name;
    if (importPreconSub) importPreconSub.textContent = `${precon.setName} · ${precon.commanderName} · 100 Cards`;
    if (importAddCollectionCheck) importAddCollectionCheck.checked = true;
    if (importCreateBinderCheck) importCreateBinderCheck.checked = false;

    importModalScrim.style.display = 'flex';
  }

  function closeImportPreconModal() {
    if (importModalScrim) importModalScrim.style.display = 'none';
    activeImportPrecon = null;
  }

  btnCloseImportModal?.addEventListener('click', closeImportPreconModal);
  btnCancelImportModal?.addEventListener('click', closeImportPreconModal);
  importModalScrim?.addEventListener('click', (e) => {
    if (e.target === importModalScrim) closeImportPreconModal();
  });

  btnConfirmImportPrecon?.addEventListener('click', () => {
    if (!activeImportPrecon) return;

    const precon = activeImportPrecon;
    const customName = importDeckNameInput?.value.trim() || `[Precon] ${precon.name}`;
    const addToCollection = importAddCollectionCheck?.checked !== false;
    const createDedicatedBinder = importCreateBinderCheck?.checked === true;

    // 1. Clone into state.decks
    const newDeckId = "deck_precon_" + Date.now();
    const newDeck = {
      id: newDeckId,
      name: customName,
      format: precon.format || "Commander",
      commanderId: precon.commanderCardId,
      coverCardId: precon.commanderCardId,
      colors: [...precon.colors],
      cards: JSON.parse(JSON.stringify(precon.cards)),
      piles: JSON.parse(JSON.stringify(precon.piles)),
      isPrecon: true,
      preconOrigin: precon.name,
      createdAt: new Date().toISOString()
    };

    state.decks.unshift(newDeck);
    updateTabCounts();

    // 2. Add to Collection if requested (i.e. if user physically bought the precon)
    if (addToCollection) {
      const targetBinderName = createDedicatedBinder ? `${precon.name} Precon` : "Modern Staples";

      if (createDedicatedBinder) {
        state.binders.push({
          id: "binder_" + Date.now(),
          name: targetBinderName,
          count: 100,
          value: precon.price_usd || 50.0,
          color: "#6A55A3"
        });
        if (window.renderBindersOverview) window.renderBindersOverview();
      }

      precon.cards.forEach(entry => {
        const existing = state.cards.find(c => c.name.toLowerCase() === entry.name.toLowerCase());
        if (existing) {
          existing.owned = (existing.owned || 0) + (entry.count || 1);
        } else {
          state.cards.push({
            id: entry.cardId || ("card_imported_" + Date.now() + "_" + Math.random().toString(36).substr(2, 6)),
            name: entry.name,
            mana_cost: entry.mana_cost,
            cmc: entry.cmc,
            mana_value: entry.cmc,
            type_line: entry.type_line,
            main_types: entry.main_types || [entry.type_line],
            supertypes: [],
            subtypes: [],
            oracle_text: entry.oracle_text || "",
            colors: entry.colors || [],
            color_identity: entry.colors || [],
            rarity: entry.rarity || "rare",
            set_code: precon.setCode,
            set_name: precon.setName,
            price_usd: entry.price_usd || 1.0,
            image_url: entry.image_url,
            art_crop_url: entry.art_crop_url,
            owned: entry.count || 1,
            owned_foil: 0,
            condition: "NM",
            binder: targetBinderName
          });
        }
      });

      // Update Global Stats in AppBar
      const totalCount = state.cards.reduce((sum, c) => sum + (c.owned || 1), 0);
      const totalVal = state.cards.reduce((sum, c) => sum + ((c.owned || 1) * (c.price_usd || 0)), 0);
      const globalCountEl = document.getElementById('global-card-count');
      const globalValEl = document.getElementById('global-card-val');
      if (globalCountEl) globalCountEl.textContent = totalCount.toLocaleString();
      if (globalValEl) globalValEl.textContent = `$${totalVal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }

    // Enforce strict physical exclusivity: claim physical copies into the imported deck so they do not also sit in binders
    if (window.ensureDeckCardPhysicalSlots) {
      (newDeck.cards || []).forEach(dc => window.ensureDeckCardPhysicalSlots(dc, newDeck));
    }
    if (window.refreshAllCollectionViews) {
      window.refreshAllCollectionViews();
    } else if (window.renderCollection) {
      window.renderCollection();
    }

    closeImportPreconModal();
    if (window.showToast) {
      window.showToast(`Imported '${customName}' into My Decks!${addToCollection ? ' 100 cards added to Collection.' : ''}`);
    }

    // Switch to Workspace to immediately view/edit the new deck
    if (preconViewerScreen) preconViewerScreen.style.display = 'none';
    if (window.openDeckWorkspace) {
      window.openDeckWorkspace(newDeckId);
    } else {
      switchDecksTab('my-decks');
    }
  });

  // Expose methods on window
  window.openPreconViewer = openPreconViewer;
  window.openImportPreconModal = openImportPreconModal;
  window.renderPreconCatalog = renderPreconCatalog;
  window.updateTabCounts = updateTabCounts;

  // Initialize
  updateTabCounts();
});
