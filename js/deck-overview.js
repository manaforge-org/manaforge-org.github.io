// Manaforge Prototype: Decks Overview Screen & Deck Management

document.addEventListener('DOMContentLoaded', () => {
  const overviewScreen = document.getElementById('deck-screen-overview');
  const workspaceScreen = document.getElementById('deck-screen-workspace');
  const decksGrid = document.getElementById('decks-catalog-grid');
  const decksCountEl = document.getElementById('decks-overview-count');
  const searchInput = document.getElementById('deck-overview-search');
  const formatChipsContainer = document.getElementById('deck-overview-format-chips');
  const sortSelect = document.getElementById('deck-overview-sort');
  const btnCreateDeckModal = document.getElementById('btn-create-deck-modal');
  const btnBackToDecks = document.getElementById('btn-back-to-decks');

  // Create Deck Dialog Elements
  const createDeckScrim = document.getElementById('create-deck-modal-scrim');
  const btnCloseCreateDeckX = document.getElementById('btn-close-create-deck-x');
  const btnCancelCreateDeck = document.getElementById('btn-cancel-create-deck');
  const btnConfirmCreateDeck = document.getElementById('btn-confirm-create-deck');
  const createDeckNameInput = document.getElementById('create-deck-name-input');
  const createDeckFormatSelect = document.getElementById('create-deck-format-select');
  const createDeckColorBtns = document.querySelectorAll('.create-deck-color-btn');

  let newDeckColors = new Set();

  // ============================================================
  // DECK DATA HELPERS
  // ============================================================

  function getDeckCardCount(deck) {
    if (!deck.cards || !Array.isArray(deck.cards)) return { main: 0, side: 0, total: 0 };
    let main = 0;
    let side = 0;
    deck.cards.forEach(c => {
      const cnt = c.count || 1;
      if (c.isSideboard) side += cnt;
      else main += cnt;
    });
    return { main, side, total: main + side };
  }

  function getDeckTargetCount(format) {
    if (!format) return 60;
    const f = format.toLowerCase();
    if (f === 'commander' || f === 'edh') return 100;
    return 60;
  }

  function getDeckMarketValue(deck) {
    if (!deck.cards || !Array.isArray(deck.cards)) return 0;
    let total = 0;
    deck.cards.forEach(entry => {
      const card = state.cards.find(c => c.id === entry.cardId) || 
                   (window.SAMPLE_CARDS && window.SAMPLE_CARDS.find(c => c.id === entry.cardId));
      if (card && card.price_usd) {
        total += card.price_usd * (entry.count || 1);
      }
    });
    return total;
  }

  function getDeckCoverArt(deck) {
    let targetCardId = deck.coverCardId || deck.commanderId;
    if (!targetCardId && deck.cards && deck.cards.length > 0) {
      targetCardId = deck.cards[0].cardId;
    }
    if (targetCardId) {
      const card = state.cards.find(c => c.id === targetCardId) ||
                   (window.SAMPLE_CARDS && window.SAMPLE_CARDS.find(c => c.id === targetCardId));
      if (card) {
        if (window.Scryfall) {
          return window.Scryfall.getLiveImageUrl(card, true);
        }
        return card.art_crop_url || card.image_url || card.cdn_url || '';
      }
    }
    return '';
  }

  function renderManaPips(colors) {
    if (!colors || colors.length === 0) return '';
    return colors.map(c => {
      const code = c.toLowerCase();
      return `<i class="ms ms-${code} ms-cost ms-shadow" title="${c}"></i>`;
    }).join('');
  }

  // ============================================================
  // NAVIGATION BETWEEN OVERVIEW & WORKSPACE
  // ============================================================

  function openDeckWorkspace(deckId) {
    if (deckId) {
      state.activeDeckId = deckId;
    }
    state.deckScreenMode = "workspace";
    document.body.classList.add('deck-workspace-active');
    document.getElementById('flutter-scaffold')?.classList.add('deck-workspace-active');
    if (overviewScreen) overviewScreen.style.display = 'none';
    if (workspaceScreen) workspaceScreen.style.display = 'flex';

    if (window.setQuickAddDrawerOpen) {
      window.setQuickAddDrawerOpen(false);
    }

    const defaultView = state.defaultDeckView || 'arena';
    if (window.setDeckMode) {
      window.setDeckMode(defaultView);
    } else {
      state.activeDeckMode = defaultView;
    }

    if (window.renderDeckBuilder) {
      window.renderDeckBuilder();
    }
  }

  function openDecksOverview() {
    state.deckScreenMode = "overview";
    document.body.classList.remove('deck-workspace-active');
    document.getElementById('flutter-scaffold')?.classList.remove('deck-workspace-active');
    if (workspaceScreen) workspaceScreen.style.display = 'none';
    const preconViewer = document.getElementById('deck-screen-precon-viewer');
    if (preconViewer) preconViewer.style.display = 'none';
    if (overviewScreen) overviewScreen.style.display = 'flex';

    const myDecksCont = document.getElementById('my-decks-overview-container');
    const preconsCont = document.getElementById('precons-overview-container');

    if (state.deckOverviewTab === 'precons') {
      if (myDecksCont) myDecksCont.style.display = 'none';
      if (preconsCont) preconsCont.style.display = 'flex';
      if (window.renderPreconCatalog) window.renderPreconCatalog();
    } else {
      if (myDecksCont) myDecksCont.style.display = 'flex';
      if (preconsCont) preconsCont.style.display = 'none';
      renderDecksOverview();
    }
  }

  // ============================================================
  // DECK OVERVIEW RENDERING
  // ============================================================

  function renderDecksOverview() {
    if (!decksGrid) return;
    decksGrid.innerHTML = '';

    const searchTerm = (state.deckOverviewSearch || '').trim().toLowerCase();
    const formatFilter = state.deckOverviewFormat || 'all';
    const sortBy = state.deckOverviewSort || 'recent';

    // 1. Filter decks
    let filtered = state.decks.filter(deck => {
      // Format filter
      if (formatFilter !== 'all') {
        if (!deck.format || deck.format.toLowerCase() !== formatFilter.toLowerCase()) {
          return false;
        }
      }

      // Search filter
      if (searchTerm) {
        const matchesName = deck.name && deck.name.toLowerCase().includes(searchTerm);
        const matchesFormat = deck.format && deck.format.toLowerCase().includes(searchTerm);
        const matchesCard = deck.cards && deck.cards.some(entry => {
          const card = state.cards.find(c => c.id === entry.cardId);
          return card && card.name.toLowerCase().includes(searchTerm);
        });
        if (!matchesName && !matchesFormat && !matchesCard) return false;
      }

      return true;
    });

    // 2. Sort decks
    filtered.sort((a, b) => {
      if (sortBy === 'name-asc') {
        return (a.name || '').localeCompare(b.name || '');
      } else if (sortBy === 'count-desc') {
        return getDeckCardCount(b).total - getDeckCardCount(a).total;
      } else if (sortBy === 'value-desc') {
        return getDeckMarketValue(b) - getDeckMarketValue(a);
      }
      return 0; // 'recent' keeps original order
    });

    // Update count indicator
    if (decksCountEl) {
      const count = filtered.length;
      decksCountEl.textContent = `${count} ${count === 1 ? 'Deck' : 'Decks'}`;
    }
    if (window.updateTabCounts) {
      window.updateTabCounts();
    }

    // 3. Render Cards
    if (filtered.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.style.gridColumn = '1 / -1';
      emptyState.style.textAlign = 'center';
      emptyState.style.padding = '48px 16px';
      emptyState.style.color = 'var(--md-sys-color-on-surface-variant)';
      emptyState.innerHTML = `
        <div style="font-size: 1.1rem; font-weight: 600; margin-bottom: 8px;">No decks found</div>
        <p style="font-size: 0.85rem; margin-bottom: 16px;">Try adjusting your search query or format filter.</p>
        <button class="m3-btn-outlined" id="btn-clear-deck-filters" style="margin: 0 auto; height: 36px; padding: 0 16px; font-size: 0.82rem;">Reset Filters</button>
      `;
      decksGrid.appendChild(emptyState);
      emptyState.querySelector('#btn-clear-deck-filters')?.addEventListener('click', () => {
        state.deckOverviewSearch = '';
        state.deckOverviewFormat = 'all';
        if (searchInput) searchInput.value = '';
        formatChipsContainer?.querySelectorAll('.decks-format-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.format === 'all');
        });
        renderDecksOverview();
      });
      return;
    }

    filtered.forEach(deck => {
      const counts = getDeckCardCount(deck);
      const targetCount = getDeckTargetCount(deck.format);
      const isComplete = counts.main >= targetCount;
      const deckValue = getDeckMarketValue(deck);
      const coverArt = getDeckCoverArt(deck);
      const manaPipsHtml = renderManaPips(deck.colors);

      const cardEl = document.createElement('div');
      cardEl.className = 'm3-deck-card';
      cardEl.dataset.deckId = deck.id;

      cardEl.innerHTML = `
        <div class="deck-card-banner" style="${coverArt ? `background-image: url('${coverArt}');` : 'background: #2a2736;'}">
          <div class="deck-banner-top-row">
            <span class="deck-format-badge">${deck.format || 'Custom'}</span>
            ${manaPipsHtml ? `<div class="deck-banner-mana">${manaPipsHtml}</div>` : ''}
          </div>
          <div class="deck-banner-bottom-row">
            <h3 class="deck-card-title">${deck.name || 'Untitled Deck'}</h3>
          </div>
        </div>

        <div class="deck-card-body">
          <div class="deck-card-stats-row">
            <span class="deck-card-count-pill ${isComplete ? 'complete' : 'incomplete'}">
              <span>${counts.main} / ${targetCount} Cards</span>
              ${counts.side > 0 ? `<span style="font-weight: 500; opacity: 0.8;">(+${counts.side} SB)</span>` : ''}
            </span>
            <span class="deck-card-value">$${deckValue.toFixed(2)}</span>
          </div>

          <div class="deck-card-meta-text">
            ${deck.commanderId ? `Commander: ${getCardNameById(deck.commanderId)}` : `${counts.total} Total Registered Cards`}
          </div>

          <div class="deck-card-actions-row">
            <button class="m3-btn-filled btn-open-deck" data-deck-id="${deck.id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>
              <span>Open Deck</span>
            </button>
            <button class="m3-icon-btn btn-quick-test-hand" data-deck-id="${deck.id}" title="Test Sample Hand" style="width: 36px; height: 36px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><circle cx="15.5" cy="15.5" r="1.5"></circle></svg>
            </button>
            <button class="m3-icon-btn btn-quick-stats" data-deck-id="${deck.id}" title="Mana Curve & Stats" style="width: 36px; height: 36px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
            </button>
            <button class="m3-icon-btn btn-quick-export" data-deck-id="${deck.id}" title="Export Decklist" style="width: 36px; height: 36px;">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
            </button>
            <button class="m3-icon-btn btn-quick-delete" data-deck-id="${deck.id}" title="Delete Deck" style="width: 36px; height: 36px; color: var(--md-sys-color-error);">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        </div>
      `;

      // Click on banner or card title -> open deck workspace
      cardEl.querySelector('.deck-card-banner')?.addEventListener('click', () => {
        openDeckWorkspace(deck.id);
      });

      // "Open Deck" button
      cardEl.querySelector('.btn-open-deck')?.addEventListener('click', (e) => {
        e.stopPropagation();
        openDeckWorkspace(deck.id);
      });

      // Quick Test Hand
      cardEl.querySelector('.btn-quick-test-hand')?.addEventListener('click', (e) => {
        e.stopPropagation();
        openDeckWorkspace(deck.id);
        const btnTestHand = document.getElementById('btn-test-hand');
        if (btnTestHand) {
          btnTestHand.click();
        } else if (window.openSampleHandModal) {
          window.openSampleHandModal();
        }
      });

      // Quick Stats
      cardEl.querySelector('.btn-quick-stats')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.openDeckStatsModal) {
          window.openDeckStatsModal(deck);
        } else {
          openDeckWorkspace(deck.id);
          const btnOpenStats = document.getElementById('btn-open-deck-stats');
          if (btnOpenStats) {
            btnOpenStats.click();
          }
        }
      });

      // Quick Export
      cardEl.querySelector('.btn-quick-export')?.addEventListener('click', (e) => {
        e.stopPropagation();
        exportDeckToClipboard(deck);
      });

      // Quick Delete
      cardEl.querySelector('.btn-quick-delete')?.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteDeck(deck);
      });

      decksGrid.appendChild(cardEl);
    });

    // Append "+ Create New Deck" tile at the end of grid
    const addNewTile = document.createElement('div');
    addNewTile.className = 'deck-card-add-new';
    addNewTile.innerHTML = `
      <div class="deck-add-icon-circle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="22" height="22"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      </div>
      <div style="font-weight: 700; font-size: 0.95rem;">Create New Deck</div>
      <div style="font-size: 0.78rem; opacity: 0.75;">Build from scratch or import</div>
    `;
    addNewTile.addEventListener('click', openCreateDeckModal);
    decksGrid.appendChild(addNewTile);
  }

  function getCardNameById(id) {
    const card = state.cards.find(c => c.id === id);
    return card ? card.name : id;
  }

  // ============================================================
  // DECK ACTIONS (EXPORT & DELETE)
  // ============================================================

  function exportDeckToClipboard(deck) {
    let text = `// Deck: ${deck.name} (${deck.format || 'Custom'})\n`;
    const mainCards = [];
    const sideCards = [];

    (deck.cards || []).forEach(entry => {
      const card = state.cards.find(c => c.id === entry.cardId);
      const name = card ? card.name : entry.cardId;
      const line = `${entry.count || 1} ${name}`;
      if (entry.isSideboard) sideCards.push(line);
      else mainCards.push(line);
    });

    text += mainCards.join('\n');
    if (sideCards.length > 0) {
      text += '\n\n// Sideboard\n' + sideCards.join('\n');
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`Decklist for "${deck.name}" copied to clipboard!`);
      }).catch(() => {
        showToast(`Decklist copied`);
      });
    } else {
      showToast(`Exported "${deck.name}" (${mainCards.length} cards)`);
    }
  }

  function deleteDeck(deck) {
    if (state.decks.length <= 1) {
      showToast('Cannot delete the last remaining deck.');
      return;
    }
    const confirmed = confirm(`Are you sure you want to delete "${deck.name}"?`);
    if (!confirmed) return;

    state.decks = state.decks.filter(d => d.id !== deck.id);
    if (state.activeDeckId === deck.id) {
      state.activeDeckId = state.decks[0].id;
    }
    showToast(`Deck "${deck.name}" deleted (physical cards returned to binders)`);
    if (window.refreshAllCollectionViews) {
      window.refreshAllCollectionViews();
    } else {
      renderDecksOverview();
      if (window.renderCollection) window.renderCollection();
      if (window.renderBindersOverview) window.renderBindersOverview();
    }
  }

  // ============================================================
  // CREATE DECK MODAL
  // ============================================================

  function openCreateDeckModal() {
    newDeckColors.clear();
    if (createDeckNameInput) createDeckNameInput.value = '';
    if (createDeckFormatSelect) createDeckFormatSelect.value = 'Modern';
    createDeckColorBtns.forEach(btn => btn.classList.remove('active'));
    if (createDeckScrim) createDeckScrim.style.display = 'flex';
    setTimeout(() => createDeckNameInput?.focus(), 50);
  }

  function closeCreateDeckModal() {
    if (createDeckScrim) createDeckScrim.style.display = 'none';
  }

  btnCreateDeckModal?.addEventListener('click', openCreateDeckModal);
  btnCloseCreateDeckX?.addEventListener('click', closeCreateDeckModal);
  btnCancelCreateDeck?.addEventListener('click', closeCreateDeckModal);

  createDeckScrim?.addEventListener('click', (e) => {
    if (e.target === createDeckScrim) closeCreateDeckModal();
  });

  createDeckColorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.color;
      if (newDeckColors.has(color)) {
        newDeckColors.delete(color);
        btn.classList.remove('active');
      } else {
        newDeckColors.add(color);
        btn.classList.add('active');
      }
    });
  });

  btnConfirmCreateDeck?.addEventListener('click', () => {
    const name = createDeckNameInput?.value.trim() || 'New Deck';
    const format = createDeckFormatSelect?.value || 'Modern';
    const colors = Array.from(newDeckColors);
    const newId = 'deck_' + Date.now();

    const newDeck = {
      id: newId,
      name,
      format,
      colors: colors.length > 0 ? colors : ['C'],
      coverCardId: null,
      commanderId: null,
      cards: [],
      piles: [
        { id: 'pile_main', title: 'Mainboard', x: 40, y: 50 },
        { id: 'pile_sideboard', title: 'Sideboard', x: 400, y: 50 }
      ],
      customGroups: []
    };

    state.decks.push(newDeck);
    closeCreateDeckModal();
    if (chooseDeckPendingCallback) {
      chooseDeckPendingCallback(newDeck);
      chooseDeckPendingCallback = null;
    } else {
      showToast(`Created deck "${name}"`);
    }
    openDeckWorkspace(newId);
  });

  createDeckNameInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      btnConfirmCreateDeck?.click();
    } else if (e.key === 'Escape') {
      closeCreateDeckModal();
    }
  });

  // ============================================================
  // SEARCH, FILTER & SORT CONTROLS
  // ============================================================

  searchInput?.addEventListener('input', (e) => {
    state.deckOverviewSearch = e.target.value;
    renderDecksOverview();
  });

  formatChipsContainer?.querySelectorAll('.decks-format-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      formatChipsContainer.querySelectorAll('.decks-format-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.deckOverviewFormat = chip.dataset.format || 'all';
      renderDecksOverview();
    });
  });

  sortSelect?.addEventListener('change', (e) => {
    state.deckOverviewSort = e.target.value;
    renderDecksOverview();
  });

  btnBackToDecks?.addEventListener('click', () => {
    openDecksOverview();
  });

  // ============================================================
  // CHOOSE DECK MODAL & CARD ADDITION LOGIC
  // ============================================================
  const chooseDeckScrim = document.getElementById('choose-deck-modal-scrim');
  const chooseDeckCardName = document.getElementById('choose-deck-card-name');
  const chooseDeckCardTitle = document.getElementById('choose-deck-card-title');
  const chooseDeckCardImg = document.getElementById('choose-deck-card-img');
  const chooseDeckCardMana = document.getElementById('choose-deck-card-mana');
  const chooseDeckCardType = document.getElementById('choose-deck-card-type');
  const chooseDeckSearchInput = document.getElementById('choose-deck-search-input');
  const chooseDeckList = document.getElementById('choose-deck-list');
  const chooseDeckBoardToggle = document.getElementById('choose-deck-board-toggle');
  const chooseDeckQtyVal = document.getElementById('choose-deck-qty-val');
  const btnChooseDeckQtyMinus = document.getElementById('btn-choose-deck-qty-minus');
  const btnChooseDeckQtyPlus = document.getElementById('btn-choose-deck-qty-plus');
  const btnCloseChooseDeckX = document.getElementById('btn-close-choose-deck-x');
  const btnCancelChooseDeck = document.getElementById('btn-cancel-choose-deck');
  const btnChooseDeckCreateNew = document.getElementById('btn-choose-deck-create-new');

  let activeTargetCard = null;
  let activeTargetBoard = 'main'; // 'main' or 'side'
  let activeTargetQty = 1;
  let chooseDeckPendingCallback = null;

  function addCardToDeck(deckId, cardId, options = {}) {
    const deck = state.decks.find(d => d.id === deckId);
    if (!deck) {
      showToast('Deck not found');
      return null;
    }
    const card = (window.findCardById ? window.findCardById(cardId) : null) || 
                 state.cards.find(c => c.id === cardId) ||
                 (window.SAMPLE_CARDS && window.SAMPLE_CARDS.find(c => c.id === cardId));
    const cardName = card ? card.name : cardId;
    const isSideboard = Boolean(options.isSideboard);
    const countToAdd = options.count || 1;

    if (!deck.cards) deck.cards = [];

    const existing = deck.cards.find(c => {
      if (Boolean(c.isSideboard) !== isSideboard) return false;
      const cCard = (window.findCardById ? window.findCardById(c.cardId) : null) || state.cards.find(x => x.id === c.cardId);
      const cName = cCard ? cCard.name : (c.name || c.cardId);
      return cName.toLowerCase() === cardName.toLowerCase();
    });

    let targetEntry = null;
    let prevSlotLen = 0;

    if (existing) {
      prevSlotLen = (existing.physicalSlots || []).length;
      existing.count = (existing.count || 1) + countToAdd;
      if (window.ensureDeckCardPhysicalSlots) {
        window.ensureDeckCardPhysicalSlots(existing, deck);
      }
      targetEntry = existing;
    } else {
      let targetPile = isSideboard ? 'pile_sideboard' : 'pile_main';
      if (deck.piles && deck.piles.length > 0) {
        const foundPile = deck.piles.find(p => isSideboard ? (p.id && p.id.includes('side')) : (!p.id || !p.id.includes('side')));
        if (foundPile) targetPile = foundPile.id;
        else targetPile = deck.piles[0].id;
      }
      const maxZ = Math.max(10, ...(deck.cards.map(c => c.zIndex || 10)));
      const newEntry = {
        cardId: card ? card.id : cardId,
        name: cardName,
        count: countToAdd,
        isCommander: Boolean(options.isCommander),
        isSideboard: isSideboard,
        pileId: targetPile,
        position: options.customPos || { x: 40 + (deck.cards.length % 6) * 40, y: 50 + Math.floor(deck.cards.length / 6) * 30 },
        zIndex: maxZ + 1,
        physicalSlots: []
      };
      if (window.ensureDeckCardPhysicalSlots) {
        window.ensureDeckCardPhysicalSlots(newEntry, deck);
      }
      deck.cards.push(newEntry);
      targetEntry = newEntry;
    }

    const newSlots = (targetEntry && targetEntry.physicalSlots) ? targetEntry.physicalSlots.slice(prevSlotLen) : [];
    const movedSlots = newSlots.filter(s => !s.isUnlinked);
    const proxySlotsCount = newSlots.length - movedSlots.length;
    const sourceBinders = Array.from(new Set(movedSlots.map(s => s.binderName || 'Binder')));

    if (window.refreshAllCollectionViews) {
      window.refreshAllCollectionViews();
    } else {
      if (state.deckScreenMode === 'workspace' && state.activeDeckId === deckId) {
        if (window.renderDeckBuilder) window.renderDeckBuilder();
      }
      if (window.renderDecksOverview) window.renderDecksOverview();
      if (window.renderCollection) window.renderCollection();
      if (window.renderBindersOverview) window.renderBindersOverview();
    }
    return { deck, movedCount: movedSlots.length, proxyCount: proxySlotsCount, sourceBinders };
  }

  function openChooseDeckModal(cardOrId, options = {}) {
    let card = typeof cardOrId === 'string' 
      ? ((window.findCardById ? window.findCardById(cardOrId) : null) || state.cards.find(c => c.id === cardOrId)) 
      : cardOrId;
    if (!card) return;

    activeTargetCard = card;
    activeTargetBoard = options.isSideboard ? 'side' : 'main';
    activeTargetQty = options.count || 1;

    if (chooseDeckCardName) chooseDeckCardName.textContent = card.name;
    if (chooseDeckCardTitle) chooseDeckCardTitle.textContent = card.name;
    if (chooseDeckCardImg) {
      if (window.Scryfall) {
        chooseDeckCardImg.src = window.Scryfall.getInitialSrc(card, true);
        window.Scryfall.loadInto(chooseDeckCardImg, card, true);
      } else {
        chooseDeckCardImg.src = card.art_crop_url || card.image_url || card.cdn_url || 'logo.svg';
      }
      chooseDeckCardImg.alt = card.name;
    }
    if (chooseDeckCardMana) {
      chooseDeckCardMana.innerHTML = window.formatManaSymbols ? window.formatManaSymbols(card.mana_cost) : (card.mana_cost || '');
    }
    if (chooseDeckCardType) {
      chooseDeckCardType.textContent = `${card.type_line || 'Card'} · ${(card.set_code || 'SET').toUpperCase()}`;
    }
    if (chooseDeckQtyVal) {
      chooseDeckQtyVal.textContent = activeTargetQty;
    }

    // Reset board destination toggle
    chooseDeckBoardToggle?.querySelectorAll('.m3-segment-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.board === activeTargetBoard);
    });

    if (chooseDeckSearchInput) chooseDeckSearchInput.value = '';

    renderChooseDeckList('');

    if (chooseDeckScrim) {
      chooseDeckScrim.style.display = 'flex';
      chooseDeckScrim.classList.add('open');
      setTimeout(() => chooseDeckSearchInput?.focus(), 50);
    }
  }

  function closeChooseDeckModal() {
    if (chooseDeckScrim) {
      chooseDeckScrim.classList.remove('open');
      chooseDeckScrim.style.display = 'none';
    }
    activeTargetCard = null;
  }

  function renderChooseDeckList(searchQuery = '') {
    if (!chooseDeckList) return;
    chooseDeckList.innerHTML = '';
    const q = (searchQuery || '').trim().toLowerCase();

    const filteredDecks = state.decks.filter(d => {
      if (!q) return true;
      return (d.name && d.name.toLowerCase().includes(q)) || 
             (d.format && d.format.toLowerCase().includes(q));
    });

    if (filteredDecks.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.style.cssText = 'padding: 24px 16px; text-align: center; color: var(--md-sys-color-on-surface-variant); font-size: 0.82rem;';
      emptyEl.innerHTML = `No decks matching "${q}" found.<br><button type="button" class="m3-btn-outlined" id="btn-empty-create-deck" style="margin-top: 10px; height: 32px; padding: 0 12px; font-size: 0.74rem;">+ Create New Deck</button>`;
      emptyEl.querySelector('#btn-empty-create-deck')?.addEventListener('click', () => {
        closeChooseDeckModal();
        openCreateDeckModal();
      });
      chooseDeckList.appendChild(emptyEl);
      return;
    }

    const sortedDecks = [...filteredDecks].sort((a, b) => {
      const aActive = (a.id === state.activeDeckId && state.deckScreenMode === 'workspace') ? 1 : 0;
      const bActive = (b.id === state.activeDeckId && state.deckScreenMode === 'workspace') ? 1 : 0;
      if (aActive !== bActive) return bActive - aActive;
      return (a.name || '').localeCompare(b.name || '');
    });

    sortedDecks.forEach(deck => {
      const countInfo = getDeckCardCount(deck);
      const targetCount = getDeckTargetCount(deck.format);
      const coverArt = getDeckCoverArt(deck);
      const isCurrentlyOpen = (deck.id === state.activeDeckId && state.deckScreenMode === 'workspace');

      const targetCardName = (activeTargetCard ? activeTargetCard.name : '').toLowerCase();
      let copiesInMain = 0;
      let copiesInSide = 0;
      (deck.cards || []).forEach(c => {
        const cCard = (window.findCardById ? window.findCardById(c.cardId) : null) || state.cards.find(x => x.id === c.cardId);
        const cName = cCard ? cCard.name : (c.name || c.cardId);
        if (cName.toLowerCase() === targetCardName) {
          if (c.isSideboard) copiesInSide += (c.count || 1);
          else copiesInMain += (c.count || 1);
        }
      });
      const totalInDeck = copiesInMain + copiesInSide;
      let inDeckBadgeHtml = '';
      if (totalInDeck > 0) {
        let copyDetail = `${totalInDeck}x in deck`;
        if (copiesInSide > 0 && copiesInMain > 0) copyDetail = `${totalInDeck}x (${copiesInMain} Main, ${copiesInSide} Side)`;
        else if (copiesInSide > 0) copyDetail = `${copiesInSide}x Sideboard`;
        inDeckBadgeHtml = `<span class="choose-deck-badge in-deck">${copyDetail}</span>`;
      } else {
        inDeckBadgeHtml = `<span class="choose-deck-badge">0 in deck</span>`;
      }

      const activeBadgeHtml = isCurrentlyOpen ? `<span class="choose-deck-badge active">Currently Open</span>` : '';

      const deckRow = document.createElement('div');
      deckRow.className = 'choose-deck-item';
      deckRow.innerHTML = `
        <div class="choose-deck-item-cover" style="${coverArt ? `background-image: url('${coverArt}'); background-size: cover; background-position: center;` : ''}">
          ${!coverArt ? (deck.name ? deck.name.charAt(0).toUpperCase() : 'D') : ''}
        </div>
        <div class="choose-deck-item-info">
          <div style="display: flex; align-items: center; gap: 6px;">
            <span class="choose-deck-item-title">${deck.name}</span>
            ${activeBadgeHtml}
          </div>
          <div class="choose-deck-item-meta">
            <span class="deck-format-pill">${deck.format || 'Casual'}</span>
            <span class="deck-card-count-pill">${countInfo.total}/${targetCount}</span>
            <span class="deck-color-pips">${renderManaPips(deck.colors)}</span>
            ${inDeckBadgeHtml}
          </div>
        </div>
        <div class="choose-deck-item-action">
          <button type="button" class="m3-btn-filled btn-add-to-this-deck" style="height: 32px; padding: 0 12px; font-size: 0.74rem; font-weight: 600;">+ Add</button>
        </div>
      `;

      deckRow.addEventListener('click', () => {
        executeAddCardToDeck(deck);
      });

      chooseDeckList.appendChild(deckRow);
    });
  }

  function executeAddCardToDeck(deck) {
    if (!activeTargetCard || !deck) return;
    const isSideboard = (activeTargetBoard === 'side');
    const result = addCardToDeck(deck.id, activeTargetCard.id, { isSideboard, count: activeTargetQty });
    playCardDropSound();
    const boardLabel = isSideboard ? 'Sideboard' : 'Mainboard';
    if (result && result.movedCount > 0 && result.proxyCount === 0) {
      showToast(`Moved ${result.movedCount}x ${activeTargetCard.name} from ${result.sourceBinders.join(', ')} to "${deck.name}" (${boardLabel})`);
    } else if (result && result.movedCount > 0 && result.proxyCount > 0) {
      showToast(`Moved ${result.movedCount}x from ${result.sourceBinders.join(', ')} + ${result.proxyCount}x proxy to "${deck.name}"`);
    } else {
      const qtyText = activeTargetQty > 1 ? `${activeTargetQty}x ` : '';
      showToast(`Added ${qtyText}${activeTargetCard.name} as Proxy to "${deck.name}" (no physical copies in binders)`);
    }
    closeChooseDeckModal();
  }

  // Choose Deck Event Listeners
  btnCloseChooseDeckX?.addEventListener('click', closeChooseDeckModal);
  btnCancelChooseDeck?.addEventListener('click', closeChooseDeckModal);

  chooseDeckScrim?.addEventListener('click', (e) => {
    if (e.target === chooseDeckScrim) closeChooseDeckModal();
  });

  chooseDeckSearchInput?.addEventListener('input', (e) => {
    renderChooseDeckList(e.target.value);
  });

  chooseDeckBoardToggle?.querySelectorAll('.m3-segment-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      chooseDeckBoardToggle.querySelectorAll('.m3-segment-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeTargetBoard = btn.dataset.board || 'main';
      renderChooseDeckList(chooseDeckSearchInput ? chooseDeckSearchInput.value : '');
    });
  });

  btnChooseDeckQtyMinus?.addEventListener('click', () => {
    activeTargetQty = Math.max(1, activeTargetQty - 1);
    if (chooseDeckQtyVal) chooseDeckQtyVal.textContent = activeTargetQty;
  });

  btnChooseDeckQtyPlus?.addEventListener('click', () => {
    activeTargetQty = Math.min(99, activeTargetQty + 1);
    if (chooseDeckQtyVal) chooseDeckQtyVal.textContent = activeTargetQty;
  });

  btnChooseDeckCreateNew?.addEventListener('click', () => {
    const cardToCarryOver = activeTargetCard;
    const boardToCarryOver = activeTargetBoard;
    const qtyToCarryOver = activeTargetQty;
    closeChooseDeckModal();
    openCreateDeckModal();

    chooseDeckPendingCallback = (newDeck) => {
      addCardToDeck(newDeck.id, cardToCarryOver.id, { isSideboard: boardToCarryOver === 'side', count: qtyToCarryOver });
      const qtyText = qtyToCarryOver > 1 ? `${qtyToCarryOver}x ` : '';
      showToast(`Created "${newDeck.name}" and added ${qtyText}${cardToCarryOver.name}`);
    };
  });

  // Expose functions globally
  window.renderDecksOverview = renderDecksOverview;
  window.openDeckWorkspace = openDeckWorkspace;
  window.openDecksOverview = openDecksOverview;
  window.openCreateDeckModal = openCreateDeckModal;
  window.addCardToDeck = addCardToDeck;
  window.openChooseDeckModal = openChooseDeckModal;
  window.closeChooseDeckModal = closeChooseDeckModal;

  // Initial render if in overview mode
  if (state.deckScreenMode === 'overview') {
    renderDecksOverview();
  }
});
