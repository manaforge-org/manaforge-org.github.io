// Manaforge Prototype: Simple Homepage Dashboard

document.addEventListener('DOMContentLoaded', () => {
  const quickSearchForm = document.getElementById('home-quick-search-form');
  const quickSearchInput = document.getElementById('home-quick-search-input');

  const statValueEl = document.getElementById('home-stat-value');
  const statCopiesEl = document.getElementById('home-stat-copies');
  const statDecksEl = document.getElementById('home-stat-decks');
  const statDecksSubEl = document.getElementById('home-stat-decks-sub');
  const statBindersEl = document.getElementById('home-stat-binders');
  const statFoilsEl = document.getElementById('home-stat-foils');
  const statCatalogEl = document.getElementById('home-stat-catalog');
  const statSetsEl = document.getElementById('home-stat-sets');

  const decksGridEl = document.getElementById('home-decks-grid');
  const bindersGridEl = document.getElementById('home-binders-grid');

  function fmtMoney(usd) {
    return window.formatPrice ? window.formatPrice(usd) : `$${(Number(usd) || 0).toFixed(2)}`;
  }

  function getDeckTarget(format) {
    return (format || '').toLowerCase() === 'commander' ? 100 : 60;
  }

  function getDeckCover(deck) {
    if (deck.coverCardId) {
      const c = state.cards.find(x => x.id === deck.coverCardId);
      if (c) return c;
    }
    if (deck.commanderId) {
      const c = state.cards.find(x => x.id === deck.commanderId);
      if (c) return c;
    }
    const firstEntry = (deck.cards || [])[0];
    if (firstEntry) {
      const c = state.cards.find(x => x.id === firstEntry.cardId);
      if (c) return c;
    }
    return null;
  }

  function renderHomeView() {
    // 1. Collection & Catalog KPIs
    let totalValue = 0;
    let totalOwnedCopies = 0;
    let inBinderTotalCopies = 0;
    let inDecksTotalCopies = 0;
    let totalFoils = 0;
    const uniqueSets = new Set();

    state.cards.forEach(c => {
      const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      const owned = b ? b.totalOwned : (c.owned || 0);
      const inB = b ? b.inBinderCount : (c.owned || 0);
      const inD = b ? b.inDecksCount : 0;
      if (owned > 0) {
        totalOwnedCopies += owned;
        inBinderTotalCopies += inB;
        inDecksTotalCopies += inD;
        totalValue += owned * (c.price_usd || 0);
        totalFoils += Math.min(owned, c.owned_foil || (c.is_foil ? owned : 0));
      }
      if (c.set_code) uniqueSets.add(c.set_code);
    });

    const totalDeckCards = state.decks.reduce((sum, d) => {
      return sum + (d.cards || []).reduce((s, dc) => s + (dc.count || 1), 0);
    }, 0);

    if (statValueEl) statValueEl.textContent = fmtMoney(totalValue);
    if (statCopiesEl) statCopiesEl.textContent = `${inBinderTotalCopies} in binders · ${inDecksTotalCopies} in decks`;
    if (statDecksEl) statDecksEl.textContent = state.decks.length;
    if (statDecksSubEl) statDecksSubEl.textContent = `${totalDeckCards} cards across decks`;
    if (statBindersEl) statBindersEl.textContent = state.binders.length;
    if (statFoilsEl) statFoilsEl.textContent = `${totalFoils} foil copies`;
    if (statCatalogEl) statCatalogEl.textContent = state.cards.length;
    if (statSetsEl) statSetsEl.textContent = `${uniqueSets.size} sets in database`;

    // 2. Your Decks Grid
    if (decksGridEl) {
      decksGridEl.innerHTML = '';
      if (state.decks.length === 0) {
        decksGridEl.innerHTML = '<div style="font-size: 0.82rem; color: var(--md-sys-color-on-surface-variant);">No decks yet. Create your first deck to get started.</div>';
      } else {
        state.decks.slice(0, 4).forEach(deck => {
          let mainCount = 0;
          let deckVal = 0;
          (deck.cards || []).forEach(dc => {
            const cnt = dc.count || 1;
            if (!dc.isSideboard) mainCount += cnt;
            const c = state.cards.find(x => x.id === dc.cardId);
            if (c) deckVal += cnt * (c.price_usd || 0);
          });

          const coverCard = getDeckCover(deck);
          const liveSrc = coverCard && window.Scryfall
            ? window.Scryfall.getLiveImageUrl(coverCard, true)
            : (coverCard ? (coverCard.art_crop_url || coverCard.image_url) : 'logo.svg');
          const initSrc = coverCard && window.Scryfall
            ? window.Scryfall.getInitialSrc(coverCard, true)
            : (coverCard ? (coverCard.art_crop_url || coverCard.image_url) : 'logo.svg');

          const target = getDeckTarget(deck.format);
          const pipsHtml = (deck.colors || [])
            .map(col => `<i class="ms ms-${col.toLowerCase()} ms-cost" style="font-size: 0.72rem;"></i>`)
            .join('');

          const cardEl = document.createElement('div');
          cardEl.className = 'home-deck-card';
          cardEl.innerHTML = `
            <img class="home-deck-thumb scryfall-card-img" src="${initSrc}" data-scryfall-src="${liveSrc}" data-fallback="${coverCard?.art_crop_url || coverCard?.image_url || 'logo.svg'}" alt="${deck.name}" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
            <div class="home-deck-info">
              <div class="home-deck-name">${deck.name || 'Untitled Deck'}</div>
              <div class="home-deck-meta">
                <span class="home-deck-format">${deck.format || 'Custom'}</span>
                ${pipsHtml ? `<span style="display:inline-flex; gap:2px; align-items:center;">${pipsHtml}</span>` : ''}
              </div>
              <div class="home-deck-meta">
                <span>${mainCount}/${target} cards</span>
                <span>·</span>
                <span class="home-deck-val">${fmtMoney(deckVal)}</span>
              </div>
            </div>
          `;

          const img = cardEl.querySelector('.scryfall-card-img');
          if (img && window.Scryfall) window.Scryfall.observe(img);

          cardEl.addEventListener('click', () => {
            if (window.switchTab) window.switchTab('view-deckbuilder');
            if (window.openDeckWorkspace) window.openDeckWorkspace(deck.id);
          });

          decksGridEl.appendChild(cardEl);
        });
      }
    }

    // 3. Your Binders Grid
    if (bindersGridEl) {
      bindersGridEl.innerHTML = '';
      if (state.binders.length === 0) {
        bindersGridEl.innerHTML = '<div style="font-size: 0.82rem; color: var(--md-sys-color-on-surface-variant);">No binders or boxes yet.</div>';
      } else {
        state.binders.forEach(binder => {
          const cards = state.cards.filter(c => c.binder === binder.name || c.binderId === binder.id);
          let inBinderCopies = 0;
          let inBinderValue = 0;

          cards.forEach(c => {
            const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
            const inB = b ? b.inBinderCount : (c.owned || 0);
            if (inB > 0) {
              inBinderCopies += inB;
              inBinderValue += inB * (c.price_usd || 0);
            }
          });

          const isBox = binder.type === 'box';
          const cardEl = document.createElement('div');
          cardEl.className = 'home-binder-card';
          cardEl.style.borderLeftColor = binder.color || '#6A55A3';
          cardEl.innerHTML = `
            <div class="home-binder-left">
              <div class="home-binder-name">${binder.name}</div>
              <div class="home-binder-sub">${inBinderCopies} ${inBinderCopies === 1 ? 'card' : 'cards'}</div>
            </div>
            <div class="home-binder-right">
              <span class="home-binder-val">${fmtMoney(inBinderValue)}</span>
              <span class="home-binder-type">${isBox ? 'Card Box' : `${binder.layout || '3x3'} Binder`}</span>
            </div>
          `;

          cardEl.addEventListener('click', () => {
            if (window.switchTab) window.switchTab('view-collection');
            if (window.openBinderViewer) window.openBinderViewer(binder.id);
          });

          bindersGridEl.appendChild(cardEl);
        });
      }
    }
  }

  // Quick Search -> Jump to Cards tab with query
  quickSearchForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = (quickSearchInput?.value || '').trim();
    if (window.switchTab) window.switchTab('view-search');

    const btnAllCards = document.getElementById('btn-tab-cards-search');
    if (btnAllCards && !btnAllCards.classList.contains('active')) {
      btnAllCards.click();
    }

    const mainSearch = document.getElementById('main-search-input');
    if (mainSearch) {
      mainSearch.value = query;
      mainSearch.dispatchEvent(new Event('input', { bubbles: true }));
      mainSearch.focus();
    }
  });

  // KPI Card Clicks
  document.getElementById('home-kpi-collection')?.addEventListener('click', () => {
    if (window.openBinderStatsModal) {
      window.openBinderStatsModal('all');
    } else if (window.switchTab) {
      window.switchTab('view-collection');
    }
  });

  document.getElementById('home-kpi-decks')?.addEventListener('click', () => {
    state.deckScreenMode = 'overview';
    if (window.switchTab) window.switchTab('view-deckbuilder');
  });

  document.getElementById('home-kpi-binders')?.addEventListener('click', () => {
    state.binderScreenMode = 'overview';
    if (window.switchTab) window.switchTab('view-collection');
  });

  document.getElementById('home-kpi-catalog')?.addEventListener('click', () => {
    if (window.switchTab) window.switchTab('view-search');
  });

  // Quick Actions
  document.getElementById('home-action-new-deck')?.addEventListener('click', () => {
    state.deckScreenMode = 'overview';
    if (window.switchTab) window.switchTab('view-deckbuilder');
    if (window.openCreateDeckModal) window.openCreateDeckModal();
  });

  document.getElementById('home-action-new-binder')?.addEventListener('click', () => {
    state.binderScreenMode = 'overview';
    if (window.switchTab) window.switchTab('view-collection');
    if (window.openCreateBinderModal) window.openCreateBinderModal();
  });

  document.getElementById('home-action-analytics')?.addEventListener('click', () => {
    if (window.openBinderStatsModal) window.openBinderStatsModal('all');
  });

  document.getElementById('home-action-trade')?.addEventListener('click', () => {
    if (window.openTradeModal) window.openTradeModal();
    else document.getElementById('btn-open-trade-calc')?.click();
  });

  // Homepage Mobile Utility Buttons (Trade, Portfolio, Sync)
  document.getElementById('home-btn-trade')?.addEventListener('click', () => {
    if (window.openTradeModal) window.openTradeModal();
    else document.getElementById('btn-open-trade-calc')?.click();
  });

  document.getElementById('home-btn-portfolio')?.addEventListener('click', () => {
    if (window.openPortfolioModal) window.openPortfolioModal();
    else document.getElementById('btn-open-portfolio')?.click();
  });

  document.getElementById('home-btn-powersync')?.addEventListener('click', () => {
    if (window.openPowerSyncModal) window.openPowerSyncModal();
    else document.getElementById('btn-powersync-status')?.click();
  });

  // Section "View all" Links
  document.getElementById('home-link-all-decks')?.addEventListener('click', () => {
    state.deckScreenMode = 'overview';
    if (window.switchTab) window.switchTab('view-deckbuilder');
  });

  document.getElementById('home-link-all-binders')?.addEventListener('click', () => {
    state.binderScreenMode = 'overview';
    if (window.switchTab) window.switchTab('view-collection');
  });

  // Refresh on currency change
  window.addEventListener('manaforge:currency-changed', () => {
    renderHomeView();
  });

  window.renderHomeView = renderHomeView;
});
