// Manaforge Prototype: Deck Quick-Add Drawer (Card Catalog Side Sheet)

document.addEventListener('DOMContentLoaded', () => {
  const deckQuickAddDrawer = document.getElementById('deck-quick-add-drawer');
  const btnToggleQuickAdd = document.getElementById('btn-toggle-quick-add');
  const btnCloseQuickAdd = document.getElementById('btn-close-quick-add');
  const btnQuickAddFilters = document.getElementById('btn-quick-add-filters');
  const quickAddCardsList = document.getElementById('quick-add-cards-list');
  const quickAddResultsCount = document.getElementById('quick-add-results-count');
  const filterSheetScrim = document.getElementById('filter-sheet-scrim');
  const arenaCanvasMat = document.getElementById('arena-canvas-mat');
  const deckListView = document.getElementById('deck-list-view');

  function setQuickAddDrawerOpen(isOpen) {
    state.quickAddOpen = isOpen;
    if (deckQuickAddDrawer) {
      deckQuickAddDrawer.classList.toggle('collapsed', !isOpen);
    }
    if (btnToggleQuickAdd) {
      btnToggleQuickAdd.classList.toggle('active', isOpen);
    }
  }

  btnToggleQuickAdd?.addEventListener('click', () => {
    setQuickAddDrawerOpen(!state.quickAddOpen);
  });

  btnCloseQuickAdd?.addEventListener('click', () => {
    setQuickAddDrawerOpen(false);
  });

  btnQuickAddFilters?.addEventListener('click', () => {
    filterSheetScrim?.classList.add('open');
  });

  function renderQuickAddCards() {
    if (!quickAddCardsList) return;
    const filtered = window.filterCards ? window.filterCards() : [];
    const deck = getActiveDeck();

    if (quickAddResultsCount) {
      quickAddResultsCount.textContent = filtered.length;
    }

    quickAddCardsList.innerHTML = '';
    if (filtered.length === 0) {
      quickAddCardsList.innerHTML = `
        <div style="text-align: center; padding: 32px 12px; color: var(--md-sys-color-on-surface-variant); font-size: 0.82rem;">
          No cards match current filters.
        </div>
      `;
      return;
    }

    filtered.forEach(card => {
      const inDeckItem = deck.cards.find(c => {
        if (c.isSideboard) return false;
        if (c.cardId === card.id) return true;
        const cCard = (window.findCardById ? window.findCardById(c.cardId) : null) || state.cards.find(x => x.id === c.cardId);
        const cName = cCard ? cCard.name : (c.name || c.cardId);
        return cName.toLowerCase() === card.name.toLowerCase();
      });
      const inDeckCount = inDeckItem ? inDeckItem.count : 0;

      const tile = document.createElement('div');
      tile.className = 'quick-add-card-tile';
      tile.draggable = true;
      tile.dataset.cardId = card.id;

      const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
      const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');

      tile.innerHTML = `
        <img class="quick-add-card-thumb scryfall-card-img" src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" loading="lazy" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
        <div class="quick-add-card-info">
          <div class="quick-add-card-title-row">
            <span class="quick-add-card-name" title="${card.name}">${card.name}</span>
            <div class="mana-cost-display">${formatManaSymbols(card.mana_cost)}</div>
          </div>
          <div class="quick-add-card-meta-row">
            <span>${card.type_line.split('—')[0]}</span>
            <span style="color: var(--md-sys-color-tertiary); font-weight: 700;">$${(card.price_usd || 0).toFixed(2)}</span>
          </div>
          <div class="tile-coll-badges" style="margin-top: 3px;">
            <span class="coll-badge owned">${card.owned || 0}x owned</span>
            <span class="coll-badge cond">${card.condition || 'NM'}</span>
            ${card.binder ? `<span class="coll-badge binder">${card.binder}</span>` : ''}
          </div>
          ${inDeckCount > 0 ? `<div style="margin-top: 3px;"><span class="quick-add-in-deck-badge">${inDeckCount}x in deck</span></div>` : ''}
        </div>
        <button class="quick-add-btn" title="Add to a deck">+</button>
      `;

      const thumbEl = tile.querySelector('.quick-add-card-thumb');
      if (thumbEl && window.Scryfall) {
        window.Scryfall.observe(thumbEl);
      }

      tile.addEventListener('click', (e) => {
        if (e.target.closest('.quick-add-btn')) return;
        if (window.openCardInspector) window.openCardInspector(card);
      });

      tile.querySelector('.quick-add-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.openChooseDeckModal) {
          window.openChooseDeckModal(card, { defaultDeckId: deck.id });
        } else if (window.addCardToActiveDeck) {
          window.addCardToActiveDeck(card.id);
        }
      });

      tile.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', card.id);
        e.dataTransfer.effectAllowed = 'copy';
        tile.classList.add('dragging-from-drawer');
      });

      tile.addEventListener('dragend', () => {
        tile.classList.remove('dragging-from-drawer');
      });

      quickAddCardsList.appendChild(tile);
    });
  }

  // Drag and Drop targets for Quick Add Cards
  if (arenaCanvasMat) {
    arenaCanvasMat.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });

    arenaCanvasMat.addEventListener('drop', (e) => {
      e.preventDefault();
      const cardId = e.dataTransfer.getData('text/plain');
      if (!cardId) return;

      const rect = arenaCanvasMat.getBoundingClientRect();
      const dropX = Math.max(20, Math.round((e.clientX - rect.left) / state.arena.zoom));
      const dropY = Math.max(20, Math.round((e.clientY - rect.top) / state.arena.zoom));

      if (window.addCardToActiveDeck) {
        window.addCardToActiveDeck(cardId, null, { x: dropX, y: dropY });
      }
      const c = state.cards.find(x => x.id === cardId);
      showToast(`Placed ${c ? c.name : 'card'} on board`);
    });
  }

  if (deckListView) {
    deckListView.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });

    deckListView.addEventListener('drop', (e) => {
      e.preventDefault();
      const cardId = e.dataTransfer.getData('text/plain');
      if (!cardId) return;
      if (window.addCardToActiveDeck) {
        window.addCardToActiveDeck(cardId);
      }
      const c = state.cards.find(x => x.id === cardId);
      showToast(`Added ${c ? c.name : 'card'} to deck`);
    });
  }

  window.renderQuickAddCards = renderQuickAddCards;
  window.setQuickAddDrawerOpen = setQuickAddDrawerOpen;
});
