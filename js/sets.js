// Manaforge Prototype: Sets & Expansions Module (Browser, Explorer, & In-Set Filtering)

document.addEventListener('DOMContentLoaded', () => {
  if (!window.MTG_SETS && typeof MTG_SETS !== 'undefined') {
    window.MTG_SETS = MTG_SETS;
  }

  // Elements: Tab Switcher in Cards screen
  const btnTabCardsSearch = document.getElementById('btn-tab-cards-search');
  const btnTabCardsSets = document.getElementById('btn-tab-cards-sets');
  const cardsSearchContainer = document.getElementById('cards-search-container');
  const setsCatalogContainer = document.getElementById('sets-catalog-container');
  const setExplorerContainer = document.getElementById('set-explorer-container');
  const cardsSearchCountBadge = document.getElementById('cards-search-tab-count');
  const cardsSetsCountBadge = document.getElementById('cards-sets-tab-count');

  // Elements: Sets Catalog
  const setsSearchInput = document.getElementById('sets-search-input');
  const setsTypeChips = document.getElementById('sets-type-chips');
  const setsCatalogGrid = document.getElementById('sets-catalog-grid');
  const setsCatalogCount = document.getElementById('sets-catalog-count');

  // Elements: Set Explorer
  const btnBackToSets = document.getElementById('btn-back-to-sets');
  const setExplorerTitle = document.getElementById('set-explorer-title');
  const setExplorerCode = document.getElementById('set-explorer-code');
  const setExplorerYear = document.getElementById('set-explorer-year');
  const setExplorerType = document.getElementById('set-explorer-type');
  const setExplorerProgressText = document.getElementById('set-explorer-progress-text');
  const setExplorerAvgValue = document.getElementById('set-explorer-avg-value');
  const setExplorerValue = document.getElementById('set-explorer-value');
  const btnToggleSetStats = document.getElementById('btn-toggle-set-stats');
  const btnToggleSetStatsText = document.getElementById('btn-toggle-set-stats-text');
  const setSlimColorStrip = document.getElementById('set-slim-color-strip');
  const setStatsDashboard = document.getElementById('set-stats-dashboard');
  const setStatsModalScrim = document.getElementById('set-stats-modal-scrim');
  const modalSetStatsCode = document.getElementById('modal-set-stats-code');
  const modalSetStatsTitle = document.getElementById('modal-set-stats-title');
  const modalSetStatsSubtitle = document.getElementById('modal-set-stats-subtitle');
  const modalSetStatsFooterSummary = document.getElementById('modal-set-stats-footer-summary');
  const btnCloseSetStats = document.getElementById('btn-close-set-stats');
  const btnDoneSetStats = document.getElementById('btn-done-set-stats');
  const setCardSearch = document.getElementById('set-card-search');
  const btnOpenSetFilters = document.getElementById('btn-open-set-filters');
  const setActiveFilterBadge = document.getElementById('set-active-filter-badge');
  const setFilterRarity = document.getElementById('set-filter-rarity');
  const setFilterOwnership = document.getElementById('set-filter-ownership');
  const setFilterFinish = document.getElementById('set-filter-finish');
  const setFilterCondition = document.getElementById('set-filter-condition');
  const setFilterCmc = document.getElementById('set-filter-cmc');
  const setFilterPrice = document.getElementById('set-filter-price');
  const setFilterArtist = document.getElementById('set-filter-artist');
  const setFilterKeyword = document.getElementById('set-filter-keyword');
  const setSortSelect = document.getElementById('set-sort-select');
  const setGroupingSelect = document.getElementById('set-grouping-select');
  const btnClearSetFilters = document.getElementById('btn-clear-set-filters');
  const setMatchCountEl = document.getElementById('set-match-count');
  const setCardsGrid = document.getElementById('set-cards-grid');
  const setColorBtns = document.querySelectorAll('.set-color-btn');
  const setTypeChips = document.querySelectorAll('.set-type-chip');

  // ============================================================
  // TAB NAVIGATION (CARDS SEARCH vs SETS BROWSER)
  // ============================================================

  function updateCardsTabCounts() {
    if (cardsSearchCountBadge) {
      cardsSearchCountBadge.textContent = state.cards ? state.cards.length : 32;
    }
    if (cardsSetsCountBadge && window.MTG_SETS) {
      cardsSetsCountBadge.textContent = window.MTG_SETS.length;
    }
  }

  function switchCardsTab(tab) {
    state.cardsTab = tab;
    if (tab === 'search') {
      btnTabCardsSearch?.classList.add('active');
      btnTabCardsSets?.classList.remove('active');
      if (cardsSearchContainer) cardsSearchContainer.style.display = 'block';
      if (setsCatalogContainer) setsCatalogContainer.style.display = 'none';
      if (setExplorerContainer) setExplorerContainer.style.display = 'none';
    } else {
      btnTabCardsSets?.classList.add('active');
      btnTabCardsSearch?.classList.remove('active');
      if (cardsSearchContainer) cardsSearchContainer.style.display = 'none';
      if (setsCatalogContainer) setsCatalogContainer.style.display = 'flex';
      if (setExplorerContainer) setExplorerContainer.style.display = 'none';
      renderSetsCatalog();
    }
  }

  btnTabCardsSearch?.addEventListener('click', () => switchCardsTab('search'));
  btnTabCardsSets?.addEventListener('click', () => switchCardsTab('sets'));

  // ============================================================
  // SETS CATALOG RENDERING
  // ============================================================

  function getSetStatistics(set) {
    const setCards = set.cards || [];
    const totalCount = setCards.length;
    let ownedCount = 0;
    let ownedCopies = 0;
    let ownedFoilCopies = 0;
    let ownedValue = 0;
    let totalSetValue = 0;

    const prices = [];
    let maxCard = null;

    const colors = { W: 0, U: 0, B: 0, R: 0, G: 0, M: 0, C: 0 };
    const rarities = { mythic: 0, rare: 0, uncommon: 0, common: 0 };
    const types = { creature: 0, instant: 0, sorcery: 0, artifact: 0, enchantment: 0, planeswalker: 0, land: 0 };
    let cmcSum = 0;
    let cmcCount = 0;

    setCards.forEach(card => {
      const price = Number(card.price_usd) || 0;
      totalSetValue += price;
      prices.push(price);

      if (!maxCard || price > (Number(maxCard.price_usd) || 0)) {
        maxCard = card;
      }

      // Check if user owns this card
      const ownedCard = state.cards ? state.cards.find(c => 
        (c.name && card.name && c.name.toLowerCase() === card.name.toLowerCase()) ||
        (c.id && card.id && c.id === card.id)
      ) : null;

      if (ownedCard && (ownedCard.owned > 0 || ownedCard.owned_foil > 0)) {
        ownedCount++;
        const copies = ownedCard.owned || 1;
        const foils = ownedCard.owned_foil || 0;
        ownedCopies += copies;
        ownedFoilCopies += foils;
        ownedValue += price * copies;
      }

      // Color distribution
      const cardColors = card.colors || [];
      if (cardColors.length === 0) {
        colors.C++;
      } else if (cardColors.length === 1) {
        const col = cardColors[0];
        if (colors[col] !== undefined) colors[col]++;
        else colors.C++;
      } else {
        colors.M++;
      }

      // Rarity
      const r = (card.rarity || 'common').toLowerCase();
      if (rarities[r] !== undefined) rarities[r]++;
      else rarities.common++;

      // Type line
      const tl = (card.type_line || '').toLowerCase();
      if (tl.includes('creature')) types.creature++;
      if (tl.includes('instant')) types.instant++;
      if (tl.includes('sorcery')) types.sorcery++;
      if (tl.includes('artifact')) types.artifact++;
      if (tl.includes('enchantment')) types.enchantment++;
      if (tl.includes('planeswalker')) types.planeswalker++;
      if (tl.includes('land')) types.land++;

      // CMC (excluding lands)
      if (!tl.includes('land') && card.cmc !== undefined) {
        cmcSum += Number(card.cmc);
        cmcCount++;
      }
    });

    prices.sort((a, b) => a - b);
    let medianCardValue = 0;
    if (prices.length > 0) {
      const mid = Math.floor(prices.length / 2);
      medianCardValue = prices.length % 2 !== 0 ? prices[mid] : (prices[mid - 1] + prices[mid]) / 2;
    }

    const averageCardValue = totalCount > 0 ? (totalSetValue / totalCount) : 0;
    const percent = totalCount > 0 ? Math.round((ownedCount / totalCount) * 100) : 0;
    const avgCmc = cmcCount > 0 ? (cmcSum / cmcCount).toFixed(1) : '0.0';

    return {
      ownedCount,
      totalCount,
      percent,
      ownedCopies,
      ownedFoilCopies,
      ownedValue,
      totalSetValue,
      averageCardValue,
      medianCardValue,
      maxCard,
      colors,
      rarities,
      types,
      avgCmc
    };
  }

  function getSetCompletionStats(set) {
    return getSetStatistics(set);
  }

  function renderSetsCatalog() {
    if (!setsCatalogGrid || !window.MTG_SETS) return;
    setsCatalogGrid.innerHTML = '';

    const query = (state.setsSearch || '').trim().toLowerCase();
    const typeFilter = state.setsTypeFilter || 'all';

    let filtered = window.MTG_SETS.filter(set => {
      if (typeFilter !== 'all' && set.setType !== typeFilter) return false;
      if (query) {
        const matchesName = set.name.toLowerCase().includes(query);
        const matchesCode = set.code.toLowerCase().includes(query);
        const matchesYear = (set.releaseYear || '').toString().includes(query);
        if (!matchesName && !matchesCode && !matchesYear) return false;
      }
      return true;
    });

    if (setsCatalogCount) {
      setsCatalogCount.textContent = `${filtered.length} Sets`;
    }

    if (filtered.length === 0) {
      setsCatalogGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px; color: var(--md-sys-color-on-surface-variant);">
          <div style="font-size: 1.05rem; font-weight: 600; margin-bottom: 8px;">No sets match your criteria</div>
          <p style="font-size: 0.82rem; margin-bottom: 16px;">Try adjusting your search query or set type filter.</p>
          <button class="m3-btn-outlined" id="btn-clear-sets-search" style="margin: 0 auto; height: 36px; padding: 0 16px;">Reset</button>
        </div>
      `;
      setsCatalogGrid.querySelector('#btn-clear-sets-search')?.addEventListener('click', () => {
        state.setsSearch = '';
        state.setsTypeFilter = 'all';
        if (setsSearchInput) setsSearchInput.value = '';
        setsTypeChips?.querySelectorAll('.decks-format-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.type === 'all');
        });
        renderSetsCatalog();
      });
      return;
    }

    filtered.forEach(set => {
      const stats = getSetStatistics(set);
      const total = stats.totalCount || 1;
      const wPct = ((stats.colors.W / total) * 100).toFixed(1);
      const uPct = ((stats.colors.U / total) * 100).toFixed(1);
      const bPct = ((stats.colors.B / total) * 100).toFixed(1);
      const rPct = ((stats.colors.R / total) * 100).toFixed(1);
      const gPct = ((stats.colors.G / total) * 100).toFixed(1);
      const mPct = ((stats.colors.M / total) * 100).toFixed(1);
      const cPct = ((stats.colors.C / total) * 100).toFixed(1);

      let miniDotsHtml = '';
      if (stats.colors.W > 0) miniDotsHtml += `<span class="set-mini-color-badge"><i class="ms ms-w ms-cost ms-shadow"></i> ${stats.colors.W}</span>`;
      if (stats.colors.U > 0) miniDotsHtml += `<span class="set-mini-color-badge"><i class="ms ms-u ms-cost ms-shadow"></i> ${stats.colors.U}</span>`;
      if (stats.colors.B > 0) miniDotsHtml += `<span class="set-mini-color-badge"><i class="ms ms-b ms-cost ms-shadow"></i> ${stats.colors.B}</span>`;
      if (stats.colors.R > 0) miniDotsHtml += `<span class="set-mini-color-badge"><i class="ms ms-r ms-cost ms-shadow"></i> ${stats.colors.R}</span>`;
      if (stats.colors.G > 0) miniDotsHtml += `<span class="set-mini-color-badge"><i class="ms ms-g ms-cost ms-shadow"></i> ${stats.colors.G}</span>`;
      if (stats.colors.M > 0) miniDotsHtml += `<span class="set-mini-color-badge"><i class="ms ms-m ms-cost ms-shadow"></i> ${stats.colors.M}</span>`;
      if (stats.colors.C > 0) miniDotsHtml += `<span class="set-mini-color-badge"><i class="ms ms-c ms-cost ms-shadow"></i> ${stats.colors.C}</span>`;

      const topCardName = stats.maxCard
        ? `${stats.maxCard.name} ($${stats.maxCard.price_usd.toFixed(2)})`
        : 'None';

      const cardEl = document.createElement('div');
      cardEl.className = 'm3-set-card';

      cardEl.innerHTML = `
        <div class="set-card-banner" style="background-image: url('${set.bannerArt}');">
          <div class="set-banner-top">
            <span class="set-code-badge">${set.code}</span>
            <span class="set-type-tag">${set.setType || 'Set'}</span>
          </div>
          <div class="set-banner-bottom">
            <div class="set-name-text">${set.name}</div>
            <div class="set-year-text">${set.releaseYear} · ${stats.totalCount} Cards</div>
          </div>
        </div>

        <div class="set-card-body">
          <p class="set-desc-text">${set.description || ''}</p>

          <!-- Key Set Statistics Pills (Streamlined) -->
          <div class="set-quick-stats-row">
            <span class="set-quick-stat-pill highlight" title="Average Card Value">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="11" height="11"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              Avg $${stats.averageCardValue.toFixed(2)}
            </span>
            <span class="set-quick-stat-pill" title="Top Valuable Card">
              Top: ${topCardName}
            </span>
            <span class="set-quick-stat-pill" title="Average Mana Value">
              Avg CMC ${stats.avgCmc}
            </span>
            <button type="button" class="m3-btn-text btn-open-set-modal-from-catalog" data-set-code="${set.code}" style="height: 22px; padding: 0 6px; font-size: 0.68rem; margin-left: auto; color: var(--md-sys-color-primary);" title="Open Set Analytics Modal">Analytics →</button>
          </div>

          <!-- Color Distribution Mini Bar & Counts -->
          <div class="set-mini-color-section">
            <div class="set-mini-color-bar" title="Color Breakdown (W: ${stats.colors.W}, U: ${stats.colors.U}, B: ${stats.colors.B}, R: ${stats.colors.R}, G: ${stats.colors.G}, M: ${stats.colors.M}, C: ${stats.colors.C})">
              ${stats.colors.W > 0 ? `<div class="set-mini-color-seg seg-w" style="width: ${wPct}%;"></div>` : ''}
              ${stats.colors.U > 0 ? `<div class="set-mini-color-seg seg-u" style="width: ${uPct}%;"></div>` : ''}
              ${stats.colors.B > 0 ? `<div class="set-mini-color-seg seg-b" style="width: ${bPct}%;"></div>` : ''}
              ${stats.colors.R > 0 ? `<div class="set-mini-color-seg seg-r" style="width: ${rPct}%;"></div>` : ''}
              ${stats.colors.G > 0 ? `<div class="set-mini-color-seg seg-g" style="width: ${gPct}%;"></div>` : ''}
              ${stats.colors.M > 0 ? `<div class="set-mini-color-seg seg-m" style="width: ${mPct}%;"></div>` : ''}
              ${stats.colors.C > 0 ? `<div class="set-mini-color-seg seg-c" style="width: ${cPct}%;"></div>` : ''}
            </div>
            <div class="set-mini-color-dots">
              ${miniDotsHtml}
            </div>
          </div>

          <!-- Collection Completion Progress -->
          <div class="set-progress-box">
            <div class="set-progress-label-row">
              <span>Collection Progress</span>
              <b>${stats.ownedCount} / ${stats.totalCount} (${stats.percent}%)</b>
            </div>
            <div class="set-progress-track">
              <div class="set-progress-fill" style="width: ${stats.percent}%;"></div>
            </div>
          </div>

          <div class="set-card-footer">
            <div style="display: flex; flex-direction: column;">
              <span style="font-size: 0.74rem; color: var(--md-sys-color-on-surface-variant);">
                Total: <b style="color: var(--md-sys-color-tertiary);">$${stats.totalSetValue.toFixed(2)}</b>
              </span>
              <span style="font-size: 0.68rem; color: var(--md-sys-color-on-surface-variant);">
                Owned: $${stats.ownedValue.toFixed(2)}
              </span>
            </div>
            <button class="m3-btn-filled" style="height: 32px; padding: 0 12px; font-size: 0.76rem; font-weight: 600;">
              <span>Explore Set →</span>
            </button>
          </div>
        </div>
      `;

      cardEl.querySelector('.btn-open-set-modal-from-catalog')?.addEventListener('click', (e) => {
        e.stopPropagation();
        openSetStatsModal(set.code);
      });

      cardEl.addEventListener('click', () => {
        openSetExplorer(set.code);
      });

      setsCatalogGrid.appendChild(cardEl);
    });
  }

  setsSearchInput?.addEventListener('input', (e) => {
    state.setsSearch = e.target.value;
    renderSetsCatalog();
  });

  setsTypeChips?.querySelectorAll('.decks-format-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      setsTypeChips.querySelectorAll('.decks-format-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.setsTypeFilter = chip.dataset.type || 'all';
      renderSetsCatalog();
    });
  });

  // ============================================================
  // SET EXPLORER (VIEW ALL CARDS OF AN ENTIRE SET & FILTER ONLY THOSE)
  // ============================================================

  function resetInSetFilters() {
    state.setCardSearch = "";
    state.setFilterColors.clear();
    state.setFilterType = "";
    state.setFilterRarity = "";
    state.setFilterOwnership = "all";
    state.setFilterFinish = "all";
    state.setFilterCondition = "all";
    state.setFilterCmc = "all";
    state.setFilterPrice = "all";
    state.setFilterArtist = "";
    state.setFilterKeyword = "";
    state.setSort = "collector";
    state.setGrouping = "none";

    if (setCardSearch) setCardSearch.value = "";
    if (setFilterRarity) setFilterRarity.value = "";
    if (setFilterOwnership) setFilterOwnership.value = "all";
    if (setFilterFinish) setFilterFinish.value = "all";
    if (setFilterCondition) setFilterCondition.value = "all";
    if (setFilterCmc) setFilterCmc.value = "all";
    if (setFilterPrice) setFilterPrice.value = "all";
    if (setFilterArtist) setFilterArtist.value = "";
    if (setFilterKeyword) setFilterKeyword.value = "";
    if (setSortSelect) setSortSelect.value = "collector";
    if (setGroupingSelect) setGroupingSelect.value = "none";

    setColorBtns.forEach(b => b.classList.remove('active'));
    setTypeChips.forEach(c => c.classList.toggle('active', (c.dataset.type || '') === ''));
    if (btnClearSetFilters) btnClearSetFilters.style.display = "none";

    if (state.selectedSetCode && window.MTG_SETS) {
      const set = window.MTG_SETS.find(s => s.code.toUpperCase() === state.selectedSetCode.toUpperCase());
      if (set && setStatsDashboard && setStatsDashboard.innerHTML) {
        const stats = getSetStatistics(set);
        renderSetStatsDashboard(set, stats);
      }
    }
  }

  function hasActiveInSetFilters() {
    const c = state.criteria || {};
    const hasCriteria = Boolean(
      (c.text && c.text.trim()) ||
      (c.manaValue && c.manaValue.value !== null) ||
      (c.power && c.power.value !== null) ||
      (c.toughness && c.toughness.value !== null) ||
      (c.legalities && c.legalities.format) ||
      (c.artist && c.artist.trim()) ||
      (c.keywords && c.keywords.size > 0) ||
      c.isReserved ||
      c.hasMultipleFaces
    );

    return Boolean(
      (state.setCardSearch && state.setCardSearch.trim()) ||
      (state.setFilterColors && state.setFilterColors.size > 0) ||
      state.setFilterType ||
      state.setFilterRarity ||
      (state.setFilterOwnership && state.setFilterOwnership !== 'all') ||
      (state.setFilterFinish && state.setFilterFinish !== 'all') ||
      (state.setFilterCondition && state.setFilterCondition !== 'all') ||
      (state.setFilterCmc && state.setFilterCmc !== 'all') ||
      (state.setFilterPrice && state.setFilterPrice !== 'all') ||
      (state.setFilterArtist && state.setFilterArtist !== '') ||
      (state.setFilterKeyword && state.setFilterKeyword !== '') ||
      (state.setGrouping && state.setGrouping !== 'none') ||
      (state.setSort && state.setSort !== 'collector') ||
      hasCriteria
    );
  }

  function openSetStatsModal(targetSetCode = null) {
    const code = targetSetCode || state.selectedSetCode;
    if (!code || !window.MTG_SETS) return;
    const set = window.MTG_SETS.find(s => s.code.toUpperCase() === code.toUpperCase());
    if (!set) return;

    const stats = getSetStatistics(set);
    if (modalSetStatsCode) modalSetStatsCode.textContent = set.code;
    if (modalSetStatsTitle) modalSetStatsTitle.textContent = `${set.name} — Set Analytics`;
    if (modalSetStatsSubtitle) modalSetStatsSubtitle.textContent = `Market valuation, color breakdown, mana curve, and collection progress (${set.releaseYear} · ${stats.totalCount} cards)`;
    if (modalSetStatsFooterSummary) modalSetStatsFooterSummary.textContent = `${set.name} (${set.code}) · Total Market Value: $${stats.totalSetValue.toFixed(2)}`;

    renderSetStatsDashboard(set, stats);
    if (setStatsModalScrim) {
      setStatsModalScrim.style.display = 'flex';
      setStatsModalScrim.classList.add('open');
    }
  }

  function closeSetStatsModal() {
    if (setStatsModalScrim) {
      setStatsModalScrim.style.display = 'none';
      setStatsModalScrim.classList.remove('open');
    }
  }

  btnToggleSetStats?.addEventListener('click', () => {
    openSetStatsModal();
  });

  setSlimColorStrip?.addEventListener('click', () => {
    openSetStatsModal();
  });

  btnCloseSetStats?.addEventListener('click', closeSetStatsModal);
  btnDoneSetStats?.addEventListener('click', closeSetStatsModal);
  setStatsModalScrim?.addEventListener('click', (e) => {
    if (e.target === setStatsModalScrim) closeSetStatsModal();
  });

  function renderSlimColorStrip(stats) {
    if (!setSlimColorStrip) return;
    const total = stats.totalCount || 1;
    const wPct = ((stats.colors.W / total) * 100).toFixed(1);
    const uPct = ((stats.colors.U / total) * 100).toFixed(1);
    const bPct = ((stats.colors.B / total) * 100).toFixed(1);
    const rPct = ((stats.colors.R / total) * 100).toFixed(1);
    const gPct = ((stats.colors.G / total) * 100).toFixed(1);
    const mPct = ((stats.colors.M / total) * 100).toFixed(1);
    const cPct = ((stats.colors.C / total) * 100).toFixed(1);

    setSlimColorStrip.innerHTML = `
      ${stats.colors.W > 0 ? `<div class="set-mini-color-seg seg-w" style="width: ${wPct}%;"></div>` : ''}
      ${stats.colors.U > 0 ? `<div class="set-mini-color-seg seg-u" style="width: ${uPct}%;"></div>` : ''}
      ${stats.colors.B > 0 ? `<div class="set-mini-color-seg seg-b" style="width: ${bPct}%;"></div>` : ''}
      ${stats.colors.R > 0 ? `<div class="set-mini-color-seg seg-r" style="width: ${rPct}%;"></div>` : ''}
      ${stats.colors.G > 0 ? `<div class="set-mini-color-seg seg-g" style="width: ${gPct}%;"></div>` : ''}
      ${stats.colors.M > 0 ? `<div class="set-mini-color-seg seg-m" style="width: ${mPct}%;"></div>` : ''}
      ${stats.colors.C > 0 ? `<div class="set-mini-color-seg seg-c" style="width: ${cPct}%;"></div>` : ''}
    `;
    setSlimColorStrip.title = `Color breakdown: W:${stats.colors.W} U:${stats.colors.U} B:${stats.colors.B} R:${stats.colors.R} G:${stats.colors.G} M:${stats.colors.M} C:${stats.colors.C} (Click for full Analytics)`;
  }

  function renderSetStatsDashboard(set, stats) {
    if (!setStatsDashboard) return;

    const total = stats.totalCount || 1;
    const wPct = ((stats.colors.W / total) * 100).toFixed(1);
    const uPct = ((stats.colors.U / total) * 100).toFixed(1);
    const bPct = ((stats.colors.B / total) * 100).toFixed(1);
    const rPct = ((stats.colors.R / total) * 100).toFixed(1);
    const gPct = ((stats.colors.G / total) * 100).toFixed(1);
    const mPct = ((stats.colors.M / total) * 100).toFixed(1);
    const cPct = ((stats.colors.C / total) * 100).toFixed(1);

    const colorItems = [
      { code: 'W', name: 'White', icon: 'ms ms-w ms-cost ms-shadow', count: stats.colors.W, pct: wPct, seg: 'seg-w' },
      { code: 'U', name: 'Blue', icon: 'ms ms-u ms-cost ms-shadow', count: stats.colors.U, pct: uPct, seg: 'seg-u' },
      { code: 'B', name: 'Black', icon: 'ms ms-b ms-cost ms-shadow', count: stats.colors.B, pct: bPct, seg: 'seg-b' },
      { code: 'R', name: 'Red', icon: 'ms ms-r ms-cost ms-shadow', count: stats.colors.R, pct: rPct, seg: 'seg-r' },
      { code: 'G', name: 'Green', icon: 'ms ms-g ms-cost ms-shadow', count: stats.colors.G, pct: gPct, seg: 'seg-g' },
      { code: 'M', name: 'Gold / Multi', icon: 'ms ms-m ms-cost ms-shadow', count: stats.colors.M, pct: mPct, seg: 'seg-m' },
      { code: 'C', name: 'Colorless', icon: 'ms ms-c ms-cost ms-shadow', count: stats.colors.C, pct: cPct, seg: 'seg-c' }
    ];

    const colorPillsHtml = colorItems.map(item => {
      const isActive = state.setFilterColors && state.setFilterColors.has(item.code);
      return `
        <button type="button" class="set-color-stat-btn ${isActive ? 'active' : ''}" data-color="${item.code}" title="Filter by ${item.name} (${item.count} cards)">
          <i class="${item.icon}"></i>
          <span>${item.name}</span>
          <b style="opacity: 0.95;">${item.count}</b>
          <span style="font-size: 0.65rem; opacity: 0.7;">(${item.pct}%)</span>
        </button>
      `;
    }).join('');

    const rarities = [
      { key: 'mythic', label: 'Mythic', count: stats.rarities.mythic },
      { key: 'rare', label: 'Rare', count: stats.rarities.rare },
      { key: 'uncommon', label: 'Uncommon', count: stats.rarities.uncommon },
      { key: 'common', label: 'Common', count: stats.rarities.common }
    ];

    const rarityPillsHtml = rarities.map(r => {
      const pct = ((r.count / total) * 100).toFixed(0);
      const isActive = (state.setFilterRarity || '').toLowerCase() === r.key;
      return `
        <button type="button" class="set-rarity-stat-pill ${r.key} ${isActive ? 'active' : ''}" data-rarity="${r.key}" title="Filter by ${r.label}">
          <span>${r.label}:</span>
          <b>${r.count}</b>
          <span style="font-size: 0.64rem; opacity: 0.8;">(${pct}%)</span>
        </button>
      `;
    }).join('');

    const typeItems = [
      { key: 'Creature', label: 'Creatures', count: stats.types.creature },
      { key: 'Instant', label: 'Instants', count: stats.types.instant },
      { key: 'Sorcery', label: 'Sorceries', count: stats.types.sorcery },
      { key: 'Artifact', label: 'Artifacts', count: stats.types.artifact },
      { key: 'Enchantment', label: 'Enchantments', count: stats.types.enchantment },
      { key: 'Planeswalker', label: 'Planeswalkers', count: stats.types.planeswalker },
      { key: 'Land', label: 'Lands', count: stats.types.land }
    ];

    const typePillsHtml = typeItems.filter(t => t.count > 0).map(t => {
      const isActive = (state.setFilterType || '').toLowerCase() === t.key.toLowerCase();
      return `
        <button type="button" class="set-type-stat-pill ${isActive ? 'active' : ''}" data-type="${t.key}" title="Filter by ${t.label}">
          <span>${t.label}</span>
          <b>${t.count}</b>
        </button>
      `;
    }).join('');

    const topCardTitle = stats.maxCard
      ? `${stats.maxCard.name} ($${(stats.maxCard.price_usd || 0).toFixed(2)})`
      : 'None';
    const topCardSub = stats.maxCard
      ? `#${stats.maxCard.collector_number || '001'} · ${(stats.maxCard.rarity || 'rare').toUpperCase()}`
      : 'No pricing data';

    setStatsDashboard.innerHTML = `
      <!-- 1. Key Metrics Cards -->
      <div class="set-stats-grid">
        <div class="set-stat-card">
          <span class="set-stat-card-label">Set Market Value</span>
          <span class="set-stat-card-val accent">$${stats.totalSetValue.toFixed(2)}</span>
          <span class="set-stat-card-sub">Avg: <b>$${stats.averageCardValue.toFixed(2)}</b> · Median: <b>$${stats.medianCardValue.toFixed(2)}</b></span>
        </div>

        <div class="set-stat-card">
          <span class="set-stat-card-label">Collection Progress</span>
          <span class="set-stat-card-val">${stats.ownedCount} / ${stats.totalCount} <span style="font-size: 0.82rem; font-weight: 500; opacity: 0.8;">(${stats.percent}%)</span></span>
          <span class="set-stat-card-sub">Owned: <b>$${stats.ownedValue.toFixed(2)}</b> (${stats.ownedCopies} copies${stats.ownedFoilCopies > 0 ? `, ${stats.ownedFoilCopies} foils` : ''})</span>
        </div>

        <div class="set-stat-card" style="cursor: pointer;" id="set-stat-card-top-card" title="Click to inspect most valuable card">
          <span class="set-stat-card-label">Most Valuable Card</span>
          <span class="set-stat-card-val" style="font-size: 0.98rem; color: #facc15;">${topCardTitle}</span>
          <span class="set-stat-card-sub">${topCardSub}</span>
        </div>

        <div class="set-stat-card">
          <span class="set-stat-card-label">Mana Curve & Density</span>
          <span class="set-stat-card-val">${stats.avgCmc} <span style="font-size: 0.8rem; font-weight: 500; opacity: 0.8;">Avg CMC</span></span>
          <span class="set-stat-card-sub">${stats.types.instant + stats.types.sorcery + stats.types.creature + stats.types.enchantment} Spells · ${stats.types.land} Lands · ${stats.types.artifact} Artifacts</span>
        </div>
      </div>

      <!-- 2. Color Distribution Bar & Interactive Chips -->
      <div class="set-color-dist-row">
        <div class="set-color-dist-header">
          <div style="display: flex; align-items: center; gap: 6px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
            <span style="font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; font-size: 0.72rem;">Color Distribution</span>
          </div>
          <span style="font-size: 0.7rem; color: var(--md-sys-color-on-surface-variant);">Click a color to toggle filter</span>
        </div>

        <!-- Segmented Bar -->
        <div class="set-color-bar-interactive" title="W: ${stats.colors.W} | U: ${stats.colors.U} | B: ${stats.colors.B} | R: ${stats.colors.R} | G: ${stats.colors.G} | M: ${stats.colors.M} | C: ${stats.colors.C}">
          ${stats.colors.W > 0 ? `<div class="set-mini-color-seg seg-w" style="width: ${wPct}%;"></div>` : ''}
          ${stats.colors.U > 0 ? `<div class="set-mini-color-seg seg-u" style="width: ${uPct}%;"></div>` : ''}
          ${stats.colors.B > 0 ? `<div class="set-mini-color-seg seg-b" style="width: ${bPct}%;"></div>` : ''}
          ${stats.colors.R > 0 ? `<div class="set-mini-color-seg seg-r" style="width: ${rPct}%;"></div>` : ''}
          ${stats.colors.G > 0 ? `<div class="set-mini-color-seg seg-g" style="width: ${gPct}%;"></div>` : ''}
          ${stats.colors.M > 0 ? `<div class="set-mini-color-seg seg-m" style="width: ${mPct}%;"></div>` : ''}
          ${stats.colors.C > 0 ? `<div class="set-mini-color-seg seg-c" style="width: ${cPct}%;"></div>` : ''}
        </div>

        <!-- Interactive Color Pills -->
        <div class="set-color-pills-wrap">
          ${colorPillsHtml}
        </div>
      </div>

      <!-- 3. Secondary Breakdown: Rarities & Types -->
      <div class="set-sub-dist-grid">
        <div class="set-sub-dist-box">
          <div class="set-sub-dist-title">Rarity Distribution</div>
          <div class="set-sub-dist-chips">
            ${rarityPillsHtml}
          </div>
        </div>

        <div class="set-sub-dist-box">
          <div class="set-sub-dist-title">Card Types Breakdown</div>
          <div class="set-sub-dist-chips">
            ${typePillsHtml}
          </div>
        </div>
      </div>
    `;

    // 1. Click on top card opens inspector
    if (stats.maxCard) {
      setStatsDashboard.querySelector('#set-stat-card-top-card')?.addEventListener('click', () => {
        if (window.openCardInspector) {
          window.openCardInspector(stats.maxCard, 'inspector-tab-overview');
        }
      });
    }

    // 2. Color buttons toggle filter
    setStatsDashboard.querySelectorAll('.set-color-stat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const color = btn.dataset.color;
        if (state.setFilterColors.has(color)) {
          state.setFilterColors.delete(color);
        } else {
          state.setFilterColors.add(color);
        }
        setColorBtns.forEach(tbBtn => {
          tbBtn.classList.toggle('active', state.setFilterColors.has(tbBtn.dataset.color));
        });
        renderSetCards();
        renderSetStatsDashboard(set, stats);
      });
    });

    // 3. Rarity buttons toggle filter
    setStatsDashboard.querySelectorAll('.set-rarity-stat-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const rarity = btn.dataset.rarity;
        if (state.setFilterRarity === rarity) {
          state.setFilterRarity = '';
          if (setFilterRarity) setFilterRarity.value = '';
        } else {
          state.setFilterRarity = rarity;
          if (setFilterRarity) setFilterRarity.value = rarity;
        }
        renderSetCards();
        renderSetStatsDashboard(set, stats);
      });
    });

    // 4. Type buttons toggle filter
    setStatsDashboard.querySelectorAll('.set-type-stat-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.type;
        if (state.setFilterType === type) {
          state.setFilterType = '';
        } else {
          state.setFilterType = type;
        }
        setTypeChips.forEach(chip => {
          chip.classList.toggle('active', (chip.dataset.type || '') === state.setFilterType);
        });
        renderSetCards();
        renderSetStatsDashboard(set, stats);
      });
    });
  }

  function openSetExplorer(setCode) {
    const set = window.MTG_SETS?.find(s => s.code.toUpperCase() === setCode.toUpperCase());
    if (!set) return;

    state.selectedSetCode = set.code;
    resetInSetFilters();

    if (cardsSearchContainer) cardsSearchContainer.style.display = 'none';
    if (setsCatalogContainer) setsCatalogContainer.style.display = 'none';
    if (setExplorerContainer) setExplorerContainer.style.display = 'flex';

    // Populate Header & Stats
    const stats = getSetStatistics(set);
    if (setExplorerTitle) setExplorerTitle.textContent = set.name;
    if (setExplorerCode) setExplorerCode.textContent = set.code;
    if (setExplorerYear) setExplorerYear.textContent = set.releaseYear;
    if (setExplorerType) setExplorerType.textContent = (set.setType || 'Set').toUpperCase();
    if (setExplorerProgressText) setExplorerProgressText.textContent = `${stats.ownedCount} / ${stats.totalCount} Cards (${stats.percent}%)`;
    if (setExplorerAvgValue) setExplorerAvgValue.textContent = `$${stats.averageCardValue.toFixed(2)}`;
    if (setExplorerValue) setExplorerValue.textContent = `$${stats.totalSetValue.toFixed(2)}`;

    renderSlimColorStrip(stats);
    renderSetCards();
  }

  function renderSetCards() {
    if (!setCardsGrid || !state.selectedSetCode) return;
    const set = window.MTG_SETS?.find(s => s.code.toUpperCase() === state.selectedSetCode.toUpperCase());
    if (!set) return;

    setCardsGrid.innerHTML = '';
    const allSetCards = set.cards || [];
    const isFiltered = hasActiveInSetFilters();

    if (btnClearSetFilters) {
      btnClearSetFilters.style.display = isFiltered ? 'inline-flex' : 'none';
    }

    const setQuickDot = document.getElementById('set-quick-filter-dot');
    if (setQuickDot) {
      setQuickDot.style.display = isFiltered ? 'inline-block' : 'none';
    }

    // 1. Filter cards ONLY within this set
    const query = (state.setCardSearch || '').trim().toLowerCase();
    const typeFilter = state.setFilterType || '';
    const rarityFilter = (state.setFilterRarity || '').toLowerCase();
    const ownershipFilter = state.setFilterOwnership || 'all';
    const finishFilter = state.setFilterFinish || 'all';
    const condFilter = state.setFilterCondition || 'all';
    const cmcFilter = state.setFilterCmc || 'all';
    const priceFilter = state.setFilterPrice || 'all';
    const c = state.criteria || {};

    let filtered = allSetCards.filter(card => {
      // Find owned card in user collection (if any)
      const ownedCard = state.cards.find(o => 
        (o.name && card.name && o.name.toLowerCase() === card.name.toLowerCase()) ||
        (o.id && card.id && o.id === card.id)
      );
      const isOwned = Boolean(ownedCard && (ownedCard.owned > 0 || ownedCard.owned_foil > 0));

      // Search inside set
      if (query) {
        const matchesName = card.name && card.name.toLowerCase().includes(query);
        const matchesText = card.oracle_text && card.oracle_text.toLowerCase().includes(query);
        const matchesType = card.type_line && card.type_line.toLowerCase().includes(query);
        if (!matchesName && !matchesText && !matchesType) return false;
      }

      // Color filter
      if (state.setFilterColors && state.setFilterColors.size > 0) {
        const cardColors = card.colors || [];
        if (state.setFilterColors.has('C')) {
          if (cardColors.length === 0) {
            // matches colorless
          } else {
            const hasOther = Array.from(state.setFilterColors).filter(col => col !== 'C').some(col => cardColors.includes(col));
            if (!hasOther) return false;
          }
        } else {
          const match = Array.from(state.setFilterColors).some(col => cardColors.includes(col));
          if (!match) return false;
        }
      }

      // Type filter
      if (typeFilter) {
        const t = typeFilter.toLowerCase();
        const hasType = (card.main_types && card.main_types.some(mt => mt.toLowerCase().includes(t))) ||
                        (card.type_line && card.type_line.toLowerCase().includes(t));
        if (!hasType) return false;
      }

      // Rarity filter
      if (rarityFilter) {
        if (!card.rarity || card.rarity.toLowerCase() !== rarityFilter) return false;
      }

      // Ownership filter
      if (ownershipFilter !== 'all') {
        if (ownershipFilter === 'owned' && !isOwned) return false;
        if (ownershipFilter === 'missing' && isOwned) return false;
      }

      // Finish filter
      if (finishFilter !== 'all') {
        if (finishFilter === 'foil') {
          const isFoil = card.is_foil || (ownedCard && ownedCard.owned_foil > 0);
          if (!isFoil) return false;
        } else if (finishFilter === 'non-foil') {
          const isNonFoil = !card.is_foil || (ownedCard && (ownedCard.owned - (ownedCard.owned_foil || 0) > 0));
          if (!isNonFoil) return false;
        }
      }

      // Mana Value / CMC filter
      if (cmcFilter !== 'all') {
        const cmc = card.cmc !== undefined ? Math.floor(card.cmc) : 0;
        if (cmcFilter === '6+') {
          if (cmc < 6) return false;
        } else {
          if (cmc !== parseInt(cmcFilter, 10)) return false;
        }
      }

      // Price filter
      if (priceFilter !== 'all') {
        const price = card.price_usd || 0;
        if (priceFilter === 'under1' && price >= 1.00) return false;
        if (priceFilter === '1to5' && (price < 1.00 || price > 5.00)) return false;
        if (priceFilter === '5to20' && (price < 5.00 || price > 20.00)) return false;
        if (priceFilter === 'over20' && price <= 20.00) return false;
        if (priceFilter === 'over50' && price <= 50.00) return false;
      }

      // Advanced Backend Criteria (from #filter-sheet-scrim)
      if (c.text && !card.oracle_text?.toLowerCase().includes(c.text)) return false;
      if (c.manaValue && c.manaValue.value !== null) {
        if (window.matchesNumeric && !window.matchesNumeric(card.cmc, c.manaValue.operator, c.manaValue.value)) return false;
      }
      if (c.power && c.power.value !== null) {
        if (window.matchesNumeric && !window.matchesNumeric(card.power, c.power.operator, c.power.value)) return false;
      }
      if (c.toughness && c.toughness.value !== null) {
        if (window.matchesNumeric && !window.matchesNumeric(card.toughness, c.toughness.operator, c.toughness.value)) return false;
      }
      if (c.legalities && c.legalities.format) {
        const cardLeg = card.legalities?.[c.legalities.format] || "NOT_LEGAL";
        if (cardLeg !== c.legalities.status) return false;
      }
      
      // Artist filter (Criteria & Quick Toolbar)
      const cardArtist = (card.artist_name || ownedCard?.artist_name || card.artist || '').toLowerCase();
      if (c.artist && !cardArtist.includes(c.artist.toLowerCase())) return false;
      if (state.setFilterArtist && !cardArtist.includes(state.setFilterArtist.toLowerCase())) return false;

      // Keyword filter (Criteria & Quick Toolbar)
      const cardKws = (card.keywords || ownedCard?.keywords || []).map(k => k.toLowerCase());
      const cardOracle = (card.oracle_text || ownedCard?.oracle_text || '').toLowerCase();
      if (state.setFilterKeyword) {
        const targetKw = state.setFilterKeyword.toLowerCase();
        if (!cardKws.includes(targetKw) && !cardOracle.includes(targetKw)) return false;
      }
      if (c.keywords && c.keywords.size > 0) {
        for (const kw of c.keywords) {
          const kwLow = kw.toLowerCase();
          if (!cardKws.includes(kwLow) && !cardOracle.includes(kwLow)) return false;
        }
      }

      if (c.isReserved && !card.is_reserved) return false;
      if (c.hasMultipleFaces && !card.has_multiple_faces) return false;

      return true;
    });

    // 2. Sort cards
    const sortBy = state.setSort || 'collector';
    filtered.sort((a, b) => {
      if (sortBy === 'collector') {
        return (parseInt(a.collector_number, 10) || 0) - (parseInt(b.collector_number, 10) || 0);
      } else if (sortBy === 'price-desc') {
        return (b.price_usd || 0) - (a.price_usd || 0);
      } else if (sortBy === 'price-asc') {
        return (a.price_usd || 0) - (b.price_usd || 0);
      } else if (sortBy === 'rarity') {
        const rOrder = { mythic: 1, rare: 2, uncommon: 3, common: 4 };
        const rA = rOrder[(a.rarity || 'common').toLowerCase()] || 5;
        const rB = rOrder[(b.rarity || 'common').toLowerCase()] || 5;
        return rA - rB;
      } else if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'cmc') {
        return (a.cmc || 0) - (b.cmc || 0);
      }
      return 0;
    });

    // Update match count
    if (setMatchCountEl) {
      const isMobile = document.body.classList.contains('mobile-mode') || window.innerWidth <= 600;
      if (isMobile) {
        setMatchCountEl.textContent = isFiltered ? `${filtered.length}/${allSetCards.length}` : `${allSetCards.length} Cards`;
      } else {
        if (isFiltered) {
          setMatchCountEl.textContent = `Showing ${filtered.length} of ${allSetCards.length}`;
        } else {
          setMatchCountEl.textContent = `${allSetCards.length} Cards`;
        }
      }
    }

    if (filtered.length === 0) {
      setCardsGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 48px 16px; color: var(--md-sys-color-on-surface-variant);">
          <div style="font-size: 1.05rem; font-weight: 600; margin-bottom: 8px;">No cards in this set match your filters</div>
          <p style="font-size: 0.82rem; margin-bottom: 16px;">Try adjusting your criteria, colors, or ownership setting.</p>
          <button class="m3-btn-outlined" id="btn-empty-reset-set-filters" style="margin: 0 auto; height: 36px; padding: 0 16px;">Clear Filters</button>
        </div>
      `;
      setCardsGrid.querySelector('#btn-empty-reset-set-filters')?.addEventListener('click', () => {
        resetInSetFilters();
        renderSetCards();
      });
      return;
    }

    // 3. Render Set Card Tiles (Grouped or Flat)
    const grouping = state.setGrouping || 'none';

    if (grouping === 'none') {
      filtered.forEach(card => {
        setCardsGrid.appendChild(createSetCardItem(card));
      });
    } else {
      const groupsMap = new Map();
      filtered.forEach(card => {
        const info = getSetCardGroupInfo(card, grouping);
        if (!groupsMap.has(info.id)) {
          groupsMap.set(info.id, { ...info, cards: [] });
        }
        groupsMap.get(info.id).cards.push(card);
      });

      const sortedGroups = Array.from(groupsMap.values()).sort((a, b) => a.order - b.order);

      sortedGroups.forEach(grp => {
        const sectionEl = document.createElement('div');
        sectionEl.className = 'set-group-section';

        const grpVal = grp.cards.reduce((sum, c) => sum + (c.price_usd || 0), 0);
        let manaHtml = grp.mana ? `<i class="ms ms-${grp.mana} ms-cost ms-shadow" style="font-size:0.9rem;"></i>` : '';

        sectionEl.innerHTML = `
          <div class="set-group-header">
            <div class="set-group-header-left">
              <h4 class="set-group-header-title">${manaHtml}<span>${grp.title}</span></h4>
            </div>
            <div class="set-group-header-right">
              <span class="set-group-header-val">$${grpVal.toFixed(2)}</span>
              <span class="set-group-header-count">${grp.cards.length} ${grp.cards.length === 1 ? 'Card' : 'Cards'}</span>
            </div>
          </div>
          <div class="set-group-subgrid"></div>
        `;

        const subgrid = sectionEl.querySelector('.set-group-subgrid');
        grp.cards.forEach(card => {
          subgrid.appendChild(createSetCardItem(card));
        });

        setCardsGrid.appendChild(sectionEl);
      });
    }
  }

  function getSetCardGroupInfo(card, groupingMode) {
    if (groupingMode === 'color') {
      const colors = card.colors || [];
      const isLand = (card.type_line && card.type_line.includes('Land')) || (card.main_types && card.main_types.includes('Land'));
      if (isLand) return { id: 'lands', title: 'Lands', order: 8 };
      if (colors.length === 0) return { id: 'colorless', title: 'Colorless / Artifacts', order: 7 };
      if (colors.length > 1) return { id: 'multicolor', title: 'Multicolor', order: 6 };
      if (colors[0] === 'W') return { id: 'white', title: 'White', order: 1, mana: 'w' };
      if (colors[0] === 'U') return { id: 'blue', title: 'Blue', order: 2, mana: 'u' };
      if (colors[0] === 'B') return { id: 'black', title: 'Black', order: 3, mana: 'b' };
      if (colors[0] === 'R') return { id: 'red', title: 'Red', order: 4, mana: 'r' };
      if (colors[0] === 'G') return { id: 'green', title: 'Green', order: 5, mana: 'g' };
      return { id: 'other', title: 'Other', order: 9 };
    } else if (groupingMode === 'type') {
      const tl = (card.type_line || '').toLowerCase();
      if (tl.includes('creature')) return { id: 'creature', title: 'Creatures', order: 1 };
      if (tl.includes('planeswalker')) return { id: 'planeswalker', title: 'Planeswalkers', order: 2 };
      if (tl.includes('instant')) return { id: 'instant', title: 'Instants', order: 3 };
      if (tl.includes('sorcery')) return { id: 'sorcery', title: 'Sorceries', order: 4 };
      if (tl.includes('artifact')) return { id: 'artifact', title: 'Artifacts', order: 5 };
      if (tl.includes('enchantment')) return { id: 'enchantment', title: 'Enchantments', order: 6 };
      if (tl.includes('land')) return { id: 'land', title: 'Lands', order: 7 };
      return { id: 'other', title: 'Other Spells', order: 8 };
    } else if (groupingMode === 'rarity') {
      const r = (card.rarity || 'common').toLowerCase();
      if (r === 'mythic') return { id: 'mythic', title: 'Mythic Rare', order: 1 };
      if (r === 'rare') return { id: 'rare', title: 'Rare', order: 2 };
      if (r === 'uncommon') return { id: 'uncommon', title: 'Uncommon', order: 3 };
      return { id: 'common', title: 'Common', order: 4 };
    } else if (groupingMode === 'ownership') {
      const ownedCard = state.cards.find(c => 
        (c.name && card.name && c.name.toLowerCase() === card.name.toLowerCase()) ||
        (c.id && card.id && c.id === card.id)
      );
      const isOwned = Boolean(ownedCard && (ownedCard.owned > 0 || ownedCard.owned_foil > 0));
      if (isOwned) return { id: 'owned', title: 'Owned in Collection', order: 1 };
      return { id: 'missing', title: 'Missing from Collection', order: 2 };
    } else if (groupingMode === 'cmc') {
      if (card.type_line && card.type_line.includes('Land')) {
        return { id: 'land', title: 'Lands (No CMC)', order: 99 };
      }
      const cmc = card.cmc !== undefined ? Math.floor(card.cmc) : 0;
      if (cmc >= 6) return { id: 'cmc_6plus', title: '6+ Mana Value', order: 6 };
      return { id: `cmc_${cmc}`, title: `${cmc} Mana Value`, order: cmc };
    } else if (groupingMode === 'price') {
      const price = card.price_usd || 0;
      if (price >= 50) return { id: 'high', title: 'High Value ($50+)', order: 1 };
      if (price >= 15) return { id: 'mid', title: 'Mid Tier ($15 - $50)', order: 2 };
      if (price >= 3) return { id: 'playable', title: 'Playable ($3 - $15)', order: 3 };
      return { id: 'bulk', title: 'Bulk (< $3)', order: 4 };
    }
    return { id: 'all', title: 'All Cards', order: 1 };
  }

  function createSetCardItem(card) {
    const ownedCard = state.cards.find(c => 
      (c.name && card.name && c.name.toLowerCase() === card.name.toLowerCase()) ||
      (c.id && card.id && c.id === card.id)
    );
    const isOwned = Boolean(ownedCard && (ownedCard.owned > 0 || ownedCard.owned_foil > 0));
    const ownedQty = ownedCard ? (ownedCard.owned || 1) : 0;

    const cardEl = document.createElement('div');
    cardEl.className = 'set-card-item';

    const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
    const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');

    cardEl.innerHTML = `
      <img src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" loading="lazy" class="scryfall-card-img" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
      <span class="set-col-num-badge">#${card.collector_number || '000'}</span>
      <span class="set-owned-status-badge ${isOwned ? 'owned' : 'unowned'}">
        ${isOwned ? `${ownedQty}x Owned` : 'Unowned'}
      </span>
      <div class="binder-slot-bottom-bar">
        <span class="binder-count-pill" style="text-transform: capitalize;">${card.rarity || 'Rare'}</span>
        <span class="binder-price-pill">$${(card.price_usd || 0).toFixed(2)}</span>
      </div>
    `;

    const setImgEl = cardEl.querySelector('.scryfall-card-img');
    if (setImgEl && window.Scryfall) {
      window.Scryfall.observe(setImgEl);
    }

    cardEl.addEventListener('click', () => {
      if (window.openCardInspector) {
        card.id = card.id || ('card_' + card.name.toLowerCase().replace(/[^a-z0-9]/g, '_'));
        window.openCardInspector(card, 'inspector-tab-overview');
      }
    });

    return cardEl;
  }

  // Set Explorer Event Listeners
  setCardSearch?.addEventListener('input', (e) => {
    state.setCardSearch = e.target.value;
    renderSetCards();
  });

  btnOpenSetFilters?.addEventListener('click', () => {
    const filterSheetScrim = document.getElementById('filter-sheet-scrim');
    filterSheetScrim?.classList.add('open');
  });

  function syncSetStatsDashboardState() {
    if (!state.selectedSetCode || !window.MTG_SETS || !setStatsDashboard) return;
    const set = window.MTG_SETS.find(s => s.code.toUpperCase() === state.selectedSetCode.toUpperCase());
    if (set) {
      const stats = getSetStatistics(set);
      renderSetStatsDashboard(set, stats);
    }
  }

  setColorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.color;
      if (state.setFilterColors.has(color)) {
        state.setFilterColors.delete(color);
        btn.classList.remove('active');
      } else {
        state.setFilterColors.add(color);
        btn.classList.add('active');
      }
      renderSetCards();
      syncSetStatsDashboardState();
    });
  });

  setTypeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      setTypeChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.setFilterType = chip.dataset.type || '';
      renderSetCards();
      syncSetStatsDashboardState();
    });
  });

  setFilterRarity?.addEventListener('change', (e) => {
    state.setFilterRarity = e.target.value;
    renderSetCards();
    syncSetStatsDashboardState();
  });

  setFilterOwnership?.addEventListener('change', (e) => {
    state.setFilterOwnership = e.target.value;
    renderSetCards();
  });

  setFilterFinish?.addEventListener('change', (e) => {
    state.setFilterFinish = e.target.value;
    renderSetCards();
  });

  setFilterCondition?.addEventListener('change', (e) => {
    state.setFilterCondition = e.target.value;
    renderSetCards();
  });

  setFilterCmc?.addEventListener('change', (e) => {
    state.setFilterCmc = e.target.value;
    renderSetCards();
  });

  setFilterPrice?.addEventListener('change', (e) => {
    state.setFilterPrice = e.target.value;
    renderSetCards();
  });

  setFilterArtist?.addEventListener('change', (e) => {
    state.setFilterArtist = e.target.value;
    renderSetCards();
  });

  setFilterKeyword?.addEventListener('change', (e) => {
    state.setFilterKeyword = e.target.value;
    renderSetCards();
  });

  setSortSelect?.addEventListener('change', (e) => {
    state.setSort = e.target.value;
    renderSetCards();
  });

  setGroupingSelect?.addEventListener('change', (e) => {
    state.setGrouping = e.target.value;
    renderSetCards();
  });

  btnClearSetFilters?.addEventListener('click', () => {
    resetInSetFilters();
    renderSetCards();
    if (typeof showToast === 'function') {
      showToast('Set filters cleared');
    }
  });

  btnBackToSets?.addEventListener('click', () => {
    if (setExplorerContainer) setExplorerContainer.style.display = 'none';
    if (setsCatalogContainer) setsCatalogContainer.style.display = 'flex';
    renderSetsCatalog();
  });

  // Expose on window
  window.openSetExplorer = openSetExplorer;
  window.openSetStatsModal = openSetStatsModal;
  window.closeSetStatsModal = closeSetStatsModal;
  window.renderSetCards = renderSetCards;
  window.resetInSetFilters = resetInSetFilters;
  window.renderSetsCatalog = renderSetsCatalog;
  window.updateCardsTabCounts = updateCardsTabCounts;

  updateCardsTabCounts();
});
