// Manaforge Prototype: Binder & Collection Analytics Engine

document.addEventListener('DOMContentLoaded', () => {
  const binderStatsScrim = document.getElementById('binder-stats-sheet-scrim');
  const btnCloseBinderStats = document.getElementById('btn-close-binder-stats');
  const btnOpenAllBindersStats = document.getElementById('btn-open-all-binders-stats');
  const btnOpenBinderStats = document.getElementById('btn-open-binder-stats');
  const btnBinderBarAnalytics = document.getElementById('btn-binder-bar-analytics');
  const containerSelect = document.getElementById('binder-stats-container-select');
  const binderTabsBar = document.getElementById('binder-analytics-tabs');

  let currentScopeId = 'all'; // 'all' or binder.id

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

  function getCardCounts(card) {
    const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(card.id) : null;
    const totalOwned = b ? b.totalOwned : (card.owned || 0);
    const inBinderCount = b ? b.inBinderCount : (card.owned || 0);
    const inDecksCount = b ? b.inDecksCount : 0;
    const inDecksList = b ? b.inDecksList : [];
    return { totalOwned, inBinderCount, inDecksCount, inDecksList };
  }

  function computeSingleBinderTotals(binder) {
    const cards = state.cards.filter(c => c.binder === binder.name || c.binderId === binder.id);
    let totalOwnedCopies = 0;
    let inBinderCopies = 0;
    let inDecksCopies = 0;
    let totalValue = 0;
    let inBinderValue = 0;
    let presentUnique = 0;

    cards.forEach(c => {
      const cnt = getCardCounts(c);
      const price = c.price_usd || 0;
      totalOwnedCopies += cnt.totalOwned;
      inBinderCopies += cnt.inBinderCount;
      inDecksCopies += cnt.inDecksCount;
      totalValue += cnt.totalOwned * price;
      inBinderValue += cnt.inBinderCount * price;
      if (cnt.inBinderCount > 0) presentUnique++;
    });

    const isBox = binder.type === 'box';
    const pageSize = isBox ? 0 : (binder.pageSize || 9);
    const pages = isBox ? 1 : Math.max(1, Math.ceil(presentUnique / pageSize));

    return {
      binder,
      cards,
      totalOwnedCopies,
      inBinderCopies,
      inDecksCopies,
      totalValue,
      inBinderValue,
      presentUnique,
      pages,
      pageSize,
      isBox
    };
  }

  // Tab Switching
  binderTabsBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('.analytics-tab-btn');
    if (!btn || !btn.dataset.tab) return;
    const tab = btn.dataset.tab;
    binderTabsBar.querySelectorAll('.analytics-tab-btn').forEach(b => {
      const isAct = b.dataset.tab === tab;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    ['overview', 'value', 'inventory'].forEach(t => {
      const panel = document.getElementById(`binder-analytics-panel-${t}`);
      if (panel) panel.classList.toggle('active', t === tab);
    });
  });

  function populateContainerSelect(selectedId) {
    if (!containerSelect) return;
    containerSelect.innerHTML = '';

    const allOpt = document.createElement('option');
    allOpt.value = 'all';
    allOpt.textContent = `All Containers (${state.binders.length})`;
    containerSelect.appendChild(allOpt);

    state.binders.forEach(b => {
      const opt = document.createElement('option');
      opt.value = b.id;
      opt.textContent = b.name;
      containerSelect.appendChild(opt);
    });

    containerSelect.value = selectedId || 'all';
  }

  function renderBinderAnalytics(scopeId = 'all') {
    currentScopeId = scopeId || 'all';
    const isAll = currentScopeId === 'all';
    const activeBinder = isAll ? null : (state.binders.find(b => b.id === currentScopeId) || state.binders[0]);
    if (!isAll && !activeBinder) {
      currentScopeId = 'all';
    }

    populateContainerSelect(currentScopeId);

    const titleEl = document.getElementById('binder-stats-title');
    const dotEl = document.getElementById('bstats-accent-dot');
    if (titleEl) {
      titleEl.textContent = isAll ? 'All Binders & Boxes' : `${activeBinder.name}`;
    }
    if (dotEl) {
      dotEl.style.background = isAll ? 'var(--md-sys-color-tertiary)' : (activeBinder.color || '#6A55A3');
    }

    // Gather all binder totals for collection share & multi-container comparison (strictly cards physically in binders)
    const allBinderSummaries = state.binders.map(b => computeSingleBinderTotals(b));
    const grandInBinderValue = allBinderSummaries.reduce((s, b) => s + b.inBinderValue, 0);
    const grandInBinderCopies = allBinderSummaries.reduce((s, b) => s + b.inBinderCopies, 0);

    // Filter cards for active scope
    const scopeCards = isAll
      ? state.cards.filter(c => (c.owned || 0) > 0 || (c.owned_foil || 0) > 0 || Boolean(c.binder))
      : state.cards.filter(c => c.binder === activeBinder.name || c.binderId === activeBinder.id);

    // Aggregate Metrics (strictly cards physically present in binder(s); deck cards tracked separately as excluded)
    let totalOwnedCopies = 0;
    let inBinderCopies = 0;
    let inDecksCopies = 0;
    let presentUniqueSlots = 0;

    let inBinderValue = 0;
    let inDecksValue = 0;

    let foilCopies = 0;
    let regularCopies = 0;
    let foilEstValue = 0;

    let reservedCopies = 0;
    let gameChangerCopies = 0;
    let promoCopies = 0;
    let signedCopies = 0;
    let alteredCopies = 0;
    let multiFaceCopies = 0;

    let tradeFlagCopies = 0;
    let tradeFlagValue = 0;
    let tradeFlagUnique = 0;

    // Color Distribution
    const colorBuckets = {
      W: { key: 'W', label: 'White', icon: 'w', color: '#f0f2c0', count: 0, value: 0 },
      U: { key: 'U', label: 'Blue', icon: 'u', color: '#64b5f6', count: 0, value: 0 },
      B: { key: 'B', label: 'Black', icon: 'b', color: '#a89ec9', count: 0, value: 0 },
      R: { key: 'R', label: 'Red', icon: 'r', color: '#ef7b64', count: 0, value: 0 },
      G: { key: 'G', label: 'Green', icon: 'g', color: '#81c784', count: 0, value: 0 },
      M: { key: 'M', label: 'Multicolor', icon: 'multicolor', color: '#f8be43', count: 0, value: 0 },
      C: { key: 'C', label: 'Colorless', icon: 'c', color: '#b0bec5', count: 0, value: 0 },
      L: { key: 'L', label: 'Lands', icon: 'land', color: '#a5d6a7', count: 0, value: 0 }
    };

    // Card Types
    const typeCounts = {
      Creatures: 0,
      Instants: 0,
      Sorceries: 0,
      Artifacts: 0,
      Enchantments: 0,
      Planeswalkers: 0,
      Battles: 0,
      Lands: 0
    };

    // Rarities
    const rarityCounts = { mythic: 0, rare: 0, uncommon: 0, common: 0 };
    const rarityValues = { mythic: 0, rare: 0, uncommon: 0, common: 0 };

    // Price Tiers
    const priceTiers = [
      { id: 'chase', label: 'Chase ($50+)', min: 50, max: Infinity, color: '#f8be43', count: 0, value: 0 },
      { id: 'high', label: 'High ($20-$50)', min: 20, max: 50, color: '#ce93d8', count: 0, value: 0 },
      { id: 'mid', label: 'Playable ($5-$20)', min: 5, max: 20, color: '#62D9D0', count: 0, value: 0 },
      { id: 'low', label: 'Budget ($1-$5)', min: 1, max: 5, color: '#90caf9', count: 0, value: 0 },
      { id: 'bulk', label: 'Bulk (<$1)', min: -1, max: 1, color: '#8f9da8', count: 0, value: 0 }
    ];

    // Sets & Artists
    const setMap = {};
    const artistMap = {};

    // Conditions
    const condBuckets = {
      NM: { label: 'Near Mint (NM)', color: '#81c784', count: 0, value: 0 },
      LP: { label: 'Lightly Played (LP)', color: '#62D9D0', count: 0, value: 0 },
      MP: { label: 'Moderately Played (MP)', color: '#ffb74d', count: 0, value: 0 },
      HP: { label: 'Heavily Played (HP)', color: '#ffb4ab', count: 0, value: 0 }
    };

    // Playsets (by unique card name)
    const nameCopyTotals = {};
    const valuableCards = [];
    const checkedOutCards = [];

    scopeCards.forEach(card => {
      const cnt = getCardCounts(card);
      if (cnt.totalOwned <= 0) return;

      const unitPrice = card.price_usd || 0;
      const lineBinderVal = cnt.inBinderCount * unitPrice;
      const lineDeckVal = cnt.inDecksCount * unitPrice;

      totalOwnedCopies += cnt.totalOwned;
      inBinderCopies += cnt.inBinderCount;
      inDecksCopies += cnt.inDecksCount;
      inBinderValue += lineBinderVal;
      inDecksValue += lineDeckVal;

      if (cnt.inDecksCount > 0) {
        checkedOutCards.push({
          card,
          inDecksCount: cnt.inDecksCount,
          inDecksList: cnt.inDecksList,
          lineDeckVal
        });
      }

      // Strictly exclude cards that have no physical copies remaining in the binder
      const qty = cnt.inBinderCount;
      if (qty <= 0) return;

      presentUniqueSlots++;

      // Foils (strictly copies physically in the binder)
      const cFoils = Math.min(qty, card.owned_foil || (card.is_foil ? qty : 0));
      const cRegs = Math.max(0, qty - cFoils);
      foilCopies += cFoils;
      regularCopies += cRegs;
      foilEstValue += cFoils * (card.foil_price_usd || unitPrice);

      // Special Flags
      if (card.is_reserved) reservedCopies += qty;
      if (card.is_game_changer) gameChangerCopies += qty;
      if (card.is_promo) promoCopies += qty;
      if (card.is_signed) signedCopies += qty;
      if (card.is_altered) alteredCopies += qty;
      if (card.has_multiple_faces) multiFaceCopies += qty;

      // Trade Flag (only physical copies in binder are available to trade)
      if (state.cardTradeFlags && state.cardTradeFlags[card.id]) {
        tradeFlagUnique++;
        tradeFlagCopies += qty;
        tradeFlagValue += lineBinderVal;
      }

      // Color Bucket
      const tl = card.type_line || '';
      const isLand = tl.includes('Land');
      const colors = card.colors || [];
      let cKey = 'C';
      if (isLand) cKey = 'L';
      else if (colors.length > 1) cKey = 'M';
      else if (colors.length === 1 && colorBuckets[colors[0]]) cKey = colors[0];
      colorBuckets[cKey].count += qty;
      colorBuckets[cKey].value += lineBinderVal;

      // Types
      if (tl.includes('Creature')) typeCounts.Creatures += qty;
      else if (tl.includes('Planeswalker')) typeCounts.Planeswalkers += qty;
      else if (tl.includes('Battle')) typeCounts.Battles += qty;
      else if (tl.includes('Instant')) typeCounts.Instants += qty;
      else if (tl.includes('Sorcery')) typeCounts.Sorceries += qty;
      else if (isLand) typeCounts.Lands += qty;
      else if (tl.includes('Artifact')) typeCounts.Artifacts += qty;
      else if (tl.includes('Enchantment')) typeCounts.Enchantments += qty;

      // Rarity
      const r = (card.rarity || 'common').toLowerCase();
      if (rarityCounts[r] !== undefined) {
        rarityCounts[r] += qty;
        rarityValues[r] += lineBinderVal;
      }

      // Price Tiers
      const tier = priceTiers.find(t => unitPrice >= t.min && unitPrice < t.max) || priceTiers[priceTiers.length - 1];
      tier.count += qty;
      tier.value += lineBinderVal;

      // Sets
      const sCode = card.set_code || 'UNK';
      if (!setMap[sCode]) {
        setMap[sCode] = { code: sCode, name: card.set_name || sCode, count: 0, value: 0 };
      }
      setMap[sCode].count += qty;
      setMap[sCode].value += lineBinderVal;

      // Artists
      const artist = card.artist_name || card.artist;
      if (artist) {
        artistMap[artist] = (artistMap[artist] || 0) + 1;
      }

      // Condition
      const condRaw = (card.condition || 'NM').toUpperCase();
      const condKey = condBuckets[condRaw] ? condRaw : 'NM';
      condBuckets[condKey].count += qty;
      condBuckets[condKey].value += lineBinderVal;

      // Playsets (copies physically in binder)
      const lowerName = (card.name || card.id).toLowerCase();
      nameCopyTotals[lowerName] = (nameCopyTotals[lowerName] || 0) + qty;

      // Valuable Cards in Binder
      valuableCards.push({
        card,
        inBinderCount: qty,
        unitPrice,
        lineBinderVal,
        cFoils
      });
    });

    // ---- KPI SUMMARY CARDS ----
    const setEl = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    const avgCardVal = inBinderCopies > 0 ? inBinderValue / inBinderCopies : 0;
    const foilPct = inBinderCopies > 0 ? Math.round((foilCopies / inBinderCopies) * 100) : 0;
    const utilPct = totalOwnedCopies > 0 ? Math.round((inDecksCopies / totalOwnedCopies) * 100) : 0;
    const notableTotal = reservedCopies + gameChangerCopies + promoCopies;

    setEl('bstat-total-copies', inBinderCopies);
    setEl('bstat-unique-cards', `${presentUniqueSlots} unique ${presentUniqueSlots === 1 ? 'card' : 'cards'} stored`);
    setEl('bstat-binder-value', fmtMoney(inBinderValue));
    setEl('bstat-total-owned-val', `Avg ${fmtMoney(avgCardVal)} / card`);
    setEl('bstat-foil-count', foilCopies);
    setEl('bstat-foil-val', `${foilPct}% foil · Est. ${fmtMoney(foilEstValue)}`);

    if (isAll) {
      const binderCount = state.binders.filter(b => b.type !== 'box').length;
      const boxCount = state.binders.filter(b => b.type === 'box').length;
      const totalPages = allBinderSummaries.reduce((s, b) => s + (b.isBox ? 0 : b.pages), 0);
      setEl('bstat-capacity-label', 'Containers');
      setEl('bstat-capacity-val', state.binders.length);
      setEl('bstat-capacity-sub', `${binderCount} Binders (${totalPages} pgs) · ${boxCount} Box`);
    } else if (activeBinder.type === 'box') {
      setEl('bstat-capacity-label', 'Storage Mode');
      setEl('bstat-capacity-val', 'Card Box');
      setEl('bstat-capacity-sub', `Unrestricted (${presentUniqueSlots} active slots)`);
    } else {
      const pSize = activeBinder.pageSize || 9;
      const pages = Math.max(1, Math.ceil(presentUniqueSlots / pSize));
      const totalPockets = pages * pSize;
      const fillPct = totalPockets > 0 ? Math.round((presentUniqueSlots / totalPockets) * 100) : 0;
      setEl('bstat-capacity-label', 'Pages & Fill');
      setEl('bstat-capacity-val', `${pages} ${pages === 1 ? 'Pg' : 'Pgs'}`);
      setEl('bstat-capacity-sub', `${presentUniqueSlots}/${totalPockets} pockets (${fillPct}%)`);
    }

    setEl('bstat-utilization-pct', inDecksCopies);
    setEl('bstat-utilization-sub', `${utilPct}% of owned (${fmtMoney(inDecksValue)} in decks)`);
    setEl('bstat-special-count', notableTotal);
    const spParts = [];
    if (gameChangerCopies > 0) spParts.push(`${gameChangerCopies} Game Changers`);
    if (reservedCopies > 0) spParts.push(`${reservedCopies} Reserved`);
    if (promoCopies > 0) spParts.push(`${promoCopies} Promos`);
    setEl('bstat-special-sub', spParts.length > 0 ? spParts.join(' · ') : 'No special printings');

    // ---- TAB 1: CONTAINER COMPARISON OR COLLECTION SHARE ----
    const compTitle = document.getElementById('bstats-container-comparison-title');
    const compSub = document.getElementById('bstats-container-comparison-sub');
    const compContainer = document.getElementById('bstats-container-comparison');

    if (compContainer) {
      compContainer.innerHTML = '';
      if (isAll) {
        if (compTitle) compTitle.textContent = 'Binders & Boxes Comparison';
        if (compSub) compSub.textContent = 'Cards currently stored in each container';
        const list = document.createElement('div');
        list.style.display = 'flex';
        list.style.flexDirection = 'column';
        list.style.gap = '7px';

        [...allBinderSummaries]
          .sort((a, b) => b.inBinderValue - a.inBinderValue)
          .forEach(summary => {
            const valPct = grandInBinderValue > 0 ? Math.round((summary.inBinderValue / grandInBinderValue) * 100) : 0;
            const row = document.createElement('div');
            row.className = 'binder-compare-row';
            row.innerHTML = `
              <div class="binder-compare-top">
                <span class="binder-compare-name">
                  <span class="type-stat-dot" style="background: ${summary.binder.color || '#6A55A3'};"></span>
                  <span>${summary.binder.name}</span>
                  <span style="font-size: 0.66rem; font-weight: 500; color: var(--md-sys-color-on-surface-variant);">${summary.isBox ? 'Box' : (summary.binder.layout || '3x3')}</span>
                </span>
                <span class="binder-compare-vals">
                  <span style="color: var(--md-sys-color-on-surface-variant);">${summary.inBinderCopies} ${summary.inBinderCopies === 1 ? 'card' : 'cards'}</span>
                  <span style="color: var(--md-sys-color-tertiary);">${fmtMoney(summary.inBinderValue)} (${valPct}%)</span>
                </span>
              </div>
              <div class="pip-progress-track">
                <div class="pip-progress-fill" style="width: ${summary.inBinderValue > 0 ? Math.max(2, valPct) : 0}%; background: ${summary.binder.color || '#6A55A3'};"></div>
              </div>
            `;
            row.addEventListener('click', () => renderBinderAnalytics(summary.binder.id));
            list.appendChild(row);
          });
        compContainer.appendChild(list);
      } else {
        if (compTitle) compTitle.textContent = 'Share of Stored Binders';
        if (compSub) compSub.textContent = `Compared across all ${state.binders.length} containers`;

        const valShare = grandInBinderValue > 0 ? Math.round((inBinderValue / grandInBinderValue) * 100) : 0;
        const copyShare = grandInBinderCopies > 0 ? Math.round((inBinderCopies / grandInBinderCopies) * 100) : 0;
        const accent = activeBinder.color || '#6A55A3';

        compContainer.innerHTML = `
          <div class="type-distribution-grid">
            <div class="type-stat-row">
              <span class="type-stat-label">Value Share</span>
              <div class="type-progress-track">
                <div class="type-progress-fill" style="width: ${valShare}%; background: ${accent};"></div>
              </div>
              <span class="type-stat-value">${valShare}% <span class="muted">of ${fmtMoney(grandInBinderValue)}</span></span>
            </div>
            <div class="type-stat-row">
              <span class="type-stat-label">Copy Share</span>
              <div class="type-progress-track">
                <div class="type-progress-fill" style="width: ${copyShare}%; background: var(--md-sys-color-tertiary);"></div>
              </div>
              <span class="type-stat-value">${copyShare}% <span class="muted">(${inBinderCopies}/${grandInBinderCopies})</span></span>
            </div>
          </div>
          <div style="margin-top: 8px; display: flex; justify-content: flex-end;">
            <button type="button" class="m3-btn-text" id="btn-bstats-compare-all" style="height: 26px; font-size: 0.72rem; padding: 0 8px; color: var(--md-sys-color-primary);">Compare All Binders</button>
          </div>
        `;
        compContainer.querySelector('#btn-bstats-compare-all')?.addEventListener('click', () => renderBinderAnalytics('all'));
      }
    }

    // ---- TAB 1: COLOR DISTRIBUTION DONUT + BARS ----
    const colorBarsEl = document.getElementById('bstats-color-bars');
    const colorDonutEl = document.getElementById('bstats-color-donut');
    const activeColorBuckets = Object.values(colorBuckets).filter(b => b.count > 0);
    const donutSegs = activeColorBuckets.map(b => ({ label: b.label, value: b.count, color: b.color }));

    if (colorDonutEl) {
      colorDonutEl.innerHTML = buildDonutSvg(donutSegs, inBinderCopies, 'In Binder');
    }

    if (colorBarsEl) {
      colorBarsEl.innerHTML = '';
      if (activeColorBuckets.length === 0) {
        colorBarsEl.innerHTML = '<div style="font-size: 0.78rem; color: var(--md-sys-color-on-surface-variant);">No cards currently stored in this container.</div>';
      } else {
        activeColorBuckets
          .sort((a, b) => b.count - a.count)
          .forEach(b => {
            const pct = inBinderCopies > 0 ? Math.round((b.count / inBinderCopies) * 100) : 0;
            const iconHtml = ['w', 'u', 'b', 'r', 'g', 'c'].includes(b.icon)
              ? `<i class="ms ms-${b.icon} ms-cost"></i>`
              : `<span class="type-stat-dot color-pip-dot" style="background: ${b.color};"></span>`;
            const row = document.createElement('div');
            row.className = 'color-pip-row';
            row.innerHTML = `
              ${iconHtml}
              <span class="color-pip-label">${b.label}</span>
              <div class="pip-progress-track">
                <div class="pip-progress-fill" style="width: ${pct}%; background: ${b.color};"></div>
              </div>
              <span class="color-pip-val">${b.count}x <span style="color: var(--md-sys-color-tertiary);">${fmtMoney(b.value)}</span></span>
            `;
            colorBarsEl.appendChild(row);
          });
      }
    }

    // ---- TAB 1: CARD TYPES ----
    const typeGrid = document.getElementById('bstats-type-grid');
    if (typeGrid) {
      typeGrid.innerHTML = '';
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
      const entries = Object.entries(typeCounts).filter(([, c]) => c > 0).sort((a, b) => b[1] - a[1]);
      if (entries.length === 0) {
        typeGrid.innerHTML = '<div style="font-size: 0.78rem; color: var(--md-sys-color-on-surface-variant);">No cards stored in this container.</div>';
      } else {
        entries.forEach(([tName, cnt]) => {
          const pct = inBinderCopies > 0 ? Math.round((cnt / inBinderCopies) * 100) : 0;
          const col = typePalette[tName] || 'var(--md-sys-color-primary)';
          const row = document.createElement('div');
          row.className = 'type-stat-row';
          row.innerHTML = `
            <span class="type-stat-label"><span class="type-stat-dot" style="background:${col};"></span>${tName}</span>
            <div class="type-progress-track">
              <div class="type-progress-fill" style="width: ${pct}%; background: ${col};"></div>
            </div>
            <span class="type-stat-value">${cnt} <span class="muted">(${pct}%)</span></span>
          `;
          typeGrid.appendChild(row);
        });
      }
    }

    // ---- TAB 1: RARITIES ----
    const rarityRow = document.getElementById('bstats-rarity-row');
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

    // ---- TAB 2: PRICE TIERS & VALUE CONCENTRATION ----
    const top5List = [...valuableCards].sort((a, b) => b.lineBinderVal - a.lineBinderVal).slice(0, 5);
    const top5Sum = top5List.reduce((s, x) => s + x.lineBinderVal, 0);
    const top5SharePct = inBinderValue > 0 ? Math.round((top5Sum / inBinderValue) * 100) : 0;
    const concBadge = document.getElementById('bstats-concentration-badge');
    if (concBadge) concBadge.textContent = `Top 5: ${top5SharePct}% of Value`;

    const priceTiersEl = document.getElementById('bstats-price-tiers');
    if (priceTiersEl) {
      priceTiersEl.innerHTML = '';
      priceTiers.forEach(t => {
        const valPct = inBinderValue > 0 ? Math.round((t.value / inBinderValue) * 100) : 0;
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

    // ---- TAB 2: CROWN JEWELS (TOP 5 VALUABLE CARDS) ----
    const topCardsEl = document.getElementById('bstats-top-cards');
    if (topCardsEl) {
      topCardsEl.innerHTML = '';
      if (top5List.length === 0) {
        topCardsEl.innerHTML = '<div style="font-size: 0.78rem; color: var(--md-sys-color-on-surface-variant);">No cards currently stored in this container.</div>';
      } else {
        top5List.forEach((entry, idx) => {
          const share = inBinderValue > 0 ? Math.round((entry.lineBinderVal / inBinderValue) * 100) : 0;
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
                <span>${entry.inBinderCount}x ${fmtMoney(entry.unitPrice)}</span>
                <span>·</span>
                <span>${entry.card.set_code || 'MTG'}</span>
                <span>·</span>
                <span>${entry.card.condition || 'NM'}</span>
                ${entry.cFoils > 0 ? `<span style="color: #f8be43; font-weight: 700;">· ${entry.cFoils} Foil</span>` : ''}
                ${isAll && entry.card.binder ? `<span>· ${entry.card.binder}</span>` : ''}
              </div>
            </div>
            <div class="analytics-top-price">
              <span class="analytics-top-price-total">${fmtMoney(entry.lineBinderVal)}</span>
              <span class="analytics-top-price-sub">${share}% share</span>
            </div>
          `;
          const img = row.querySelector('.scryfall-card-img');
          if (img && window.Scryfall) window.Scryfall.observe(img);
          row.addEventListener('click', () => {
            binderStatsScrim?.classList.remove('open');
            if (window.openCardInspector) window.openCardInspector(entry.card);
          });
          topCardsEl.appendChild(row);
        });
      }
    }

    // ---- TAB 2: SET / EXPANSION DISTRIBUTION ----
    const setsGrid = document.getElementById('bstats-sets-grid');
    const setsCountSub = document.getElementById('bstats-sets-count-sub');
    const setList = Object.values(setMap).sort((a, b) => b.value - a.value || b.count - a.count);
    if (setsCountSub) setsCountSub.textContent = `${setList.length} ${setList.length === 1 ? 'Set' : 'Sets'} Represented`;

    if (setsGrid) {
      setsGrid.innerHTML = '';
      if (setList.length === 0) {
        setsGrid.innerHTML = '<div style="font-size: 0.78rem; color: var(--md-sys-color-on-surface-variant);">No sets represented.</div>';
      } else {
        const maxSetVal = Math.max(1, ...setList.map(s => s.value));
        setList.slice(0, 8).forEach(s => {
          const pct = Math.max(4, Math.round((s.value / maxSetVal) * 100));
          const row = document.createElement('div');
          row.className = 'type-stat-row';
          row.innerHTML = `
            <span class="type-stat-label" style="min-width: 145px;" title="${s.name}">
              <span class="set-code-pill">${s.code}</span>
              <span style="overflow: hidden; text-overflow: ellipsis;">${s.name}</span>
            </span>
            <div class="type-progress-track">
              <div class="type-progress-fill" style="width: ${pct}%; background: var(--md-sys-color-primary);"></div>
            </div>
            <span class="type-stat-value">${s.count}x <span class="muted">(${fmtMoney(s.value)})</span></span>
          `;
          setsGrid.appendChild(row);
        });
      }
    }

    // ---- TAB 2: TOP ARTISTS ----
    const artistsCloud = document.getElementById('bstats-artists-cloud');
    if (artistsCloud) {
      artistsCloud.innerHTML = '';
      const artists = Object.entries(artistMap).sort((a, b) => b[1] - a[1]).slice(0, 10);
      if (artists.length === 0) {
        artistsCloud.innerHTML = '<span style="font-size: 0.76rem; color: var(--md-sys-color-on-surface-variant);">No artist metadata available.</span>';
      } else {
        artists.forEach(([artistName, cnt]) => {
          const chip = document.createElement('span');
          chip.className = 'analytics-tag-chip';
          chip.innerHTML = `<span>${artistName}</span><span class="chip-count">${cnt}</span>`;
          artistsCloud.appendChild(chip);
        });
      }
    }

    // ---- TAB 3: PHYSICAL LOCATION (STORED IN BINDERS VS. MOVED TO DECKS) ----
    const availBarEl = document.getElementById('bstats-availability-bar');
    if (availBarEl) {
      const presentPct = totalOwnedCopies > 0 ? Math.round((inBinderCopies / totalOwnedCopies) * 100) : 100;
      const outPct = 100 - presentPct;
      availBarEl.innerHTML = `
        <div class="analytics-split-bar-wrap">
          <div class="analytics-split-bar">
            <div class="analytics-split-seg" style="width: ${presentPct}%; background: linear-gradient(90deg, #2FAEA5, #62D9D0);"></div>
            <div class="analytics-split-seg" style="width: ${outPct}%; background: linear-gradient(90deg, #f57c00, #ffb74d);"></div>
          </div>
          <div class="analytics-split-labels">
            <span class="analytics-split-stat">
              <span class="type-stat-dot" style="background: #62D9D0;"></span>
              Stored in ${isAll ? 'Binders' : 'Binder'}: <b>${inBinderCopies} (${presentPct}%)</b> · ${fmtMoney(inBinderValue)}
            </span>
            <span class="analytics-split-stat">
              <span class="type-stat-dot" style="background: #ffb74d;"></span>
              Moved to Decks (not in binder): <b>${inDecksCopies} (${outPct}%)</b> · ${fmtMoney(inDecksValue)}
            </span>
          </div>
        </div>
      `;
    }

    const checkedOutListEl = document.getElementById('bstats-checked-out-list');
    if (checkedOutListEl) {
      checkedOutListEl.innerHTML = '';
      if (checkedOutCards.length === 0) {
        checkedOutListEl.innerHTML = '<div style="font-size: 0.75rem; color: var(--md-sys-color-on-surface-variant); padding-top: 4px;">All owned copies from this container are physically stored in the binder.</div>';
      } else {
        const listWrap = document.createElement('div');
        listWrap.className = 'checked-out-tracker-list';
        checkedOutCards
          .sort((a, b) => b.lineDeckVal - a.lineDeckVal)
          .forEach(item => {
            const deckCountMap = new Map();
            (item.inDecksList || []).forEach(entry => {
              const name = entry.deckName || 'Deck';
              deckCountMap.set(name, (deckCountMap.get(name) || 0) + (entry.count || 1));
            });
            const deckBadges = Array.from(deckCountMap.entries())
              .map(([deckName, count]) => `<span class="checked-out-deck-badge">${deckName} (${count}x)</span>`)
              .join(' ');
            const row = document.createElement('div');
            row.className = 'checked-out-row';
            row.innerHTML = `
              <div style="display: flex; flex-direction: column; gap: 2px; min-width: 0;">
                <span style="font-weight: 700; color: var(--md-sys-color-on-surface); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.card.name}</span>
                <span style="font-size: 0.68rem; color: var(--md-sys-color-on-surface-variant);">${item.inDecksCount}x in decks (removed from binder) · ${fmtMoney(item.lineDeckVal)}</span>
              </div>
              <div style="display: flex; gap: 6px; align-items: center; flex-wrap: wrap; justify-content: flex-end;">
                ${deckBadges}
                <button type="button" class="m3-btn-outlined btn-bstats-return" style="height: 24px; padding: 0 8px; font-size: 0.68rem;">Return 1x</button>
              </div>
            `;
            row.querySelector('.btn-bstats-return')?.addEventListener('click', (e) => {
              e.stopPropagation();
              if (window.returnCardCopyFromDeck) {
                window.returnCardCopyFromDeck(item.card.id);
              }
            });
            row.addEventListener('click', () => {
              binderStatsScrim?.classList.remove('open');
              if (window.openCardInspector) window.openCardInspector(item.card);
            });
            listWrap.appendChild(row);
          });
        checkedOutListEl.appendChild(listWrap);
      }
    }

    // ---- TAB 3: CONDITION BREAKDOWN ----
    const condGrid = document.getElementById('bstats-condition-grid');
    if (condGrid) {
      condGrid.innerHTML = '';
      Object.values(condBuckets).forEach(cb => {
        const pct = inBinderCopies > 0 ? Math.round((cb.count / inBinderCopies) * 100) : 0;
        const row = document.createElement('div');
        row.className = 'type-stat-row';
        row.innerHTML = `
          <span class="type-stat-label" style="min-width: 140px;"><span class="type-stat-dot" style="background:${cb.color};"></span>${cb.label}</span>
          <div class="type-progress-track">
            <div class="type-progress-fill" style="width: ${pct}%; background: ${cb.color};"></div>
          </div>
          <span class="type-stat-value">${cb.count}x <span class="muted">(${pct}%)</span></span>
        `;
        condGrid.appendChild(row);
      });
    }

    // ---- TAB 3: PLAYSET & DUPLICATE ANALYSIS ----
    const playsetGrid = document.getElementById('bstats-playset-grid');
    if (playsetGrid) {
      let fullPlaysets = 0;
      let excessOver4 = 0;
      let multiples = 0;
      let singletons = 0;

      Object.values(nameCopyTotals).forEach(qty => {
        if (qty > 4) excessOver4++;
        else if (qty === 4) fullPlaysets++;
        else if (qty >= 2) multiples++;
        else if (qty === 1) singletons++;
      });

      const items = [
        { val: fullPlaysets, lbl: 'Full Playsets', sub: 'Exactly 4 copies', color: '#81c784' },
        { val: excessOver4, lbl: 'Excess (>4x)', sub: 'Trade surplus', color: '#f8be43' },
        { val: multiples, lbl: 'Multiples', sub: '2 to 3 copies', color: '#62D9D0' },
        { val: singletons, lbl: 'Singletons', sub: '1 copy owned', color: '#D0BCFF' }
      ];
      playsetGrid.innerHTML = items.map(i => `
        <div class="analytics-metric-box">
          <span class="analytics-metric-box-val" style="color: ${i.color};">${i.val}</span>
          <span class="analytics-metric-box-lbl">${i.lbl}</span>
          <span class="analytics-metric-box-sub">${i.sub}</span>
        </div>
      `).join('');
    }

    // ---- TAB 3: ATTRIBUTES & TRADE READINESS ----
    const attrRow = document.getElementById('bstats-attributes-row');
    if (attrRow) {
      const attrs = [
        { label: 'Regular Finish', count: regularCopies, cls: '' },
        { label: 'Foil Finish', count: foilCopies, cls: 'accent-gold' },
        { label: 'Game Changers', count: gameChangerCopies, cls: 'accent-teal' },
        { label: 'Reserved List', count: reservedCopies, cls: 'accent-gold' },
        { label: 'Promos', count: promoCopies, cls: '' },
        { label: 'Double-Faced', count: multiFaceCopies, cls: '' },
        { label: 'Signed', count: signedCopies, cls: '' },
        { label: 'Altered', count: alteredCopies, cls: '' }
      ];
      attrRow.innerHTML = attrs
        .filter(a => a.count > 0 || a.label === 'Regular Finish' || a.label === 'Foil Finish')
        .map(a => `<span class="analytics-tag-chip ${a.cls}"><span>${a.label}</span><span class="chip-count">${a.count}</span></span>`)
        .join('');
    }

    const tradeSummaryEl = document.getElementById('bstats-trade-summary');
    if (tradeSummaryEl) {
      const surplusCopies = Object.values(nameCopyTotals).reduce((s, q) => s + Math.max(0, q - 4), 0);
      tradeSummaryEl.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 2px;">
          <span style="font-size: 0.78rem; font-weight: 700; color: var(--md-sys-color-on-surface);">
            Trade Pool: ${tradeFlagCopies > 0 ? `${tradeFlagCopies} flagged (${fmtMoney(tradeFlagValue)})` : `${surplusCopies} surplus copies (>4x)`}
          </span>
          <span style="font-size: 0.7rem; color: var(--md-sys-color-on-surface-variant);">
            ${tradeFlagUnique > 0 ? `${tradeFlagUnique} unique cards marked For Trade` : 'Mark cards as For Trade in the Card Inspector to build your trade list'}
          </span>
        </div>
        <button type="button" class="m3-btn-outlined" id="btn-bstats-open-trade" style="height: 30px; padding: 0 12px; font-size: 0.74rem;">Trade Calculator</button>
      `;
      tradeSummaryEl.querySelector('#btn-bstats-open-trade')?.addEventListener('click', () => {
        binderStatsScrim?.classList.remove('open');
        document.getElementById('btn-open-trade-calc')?.click();
      });
    }

    binderStatsScrim?.classList.add('open');
  }

  // Event Listeners
  containerSelect?.addEventListener('change', (e) => {
    renderBinderAnalytics(e.target.value);
  });

  btnOpenAllBindersStats?.addEventListener('click', () => {
    renderBinderAnalytics('all');
  });

  btnOpenBinderStats?.addEventListener('click', () => {
    renderBinderAnalytics(state.selectedBinderId || 'all');
  });

  btnBinderBarAnalytics?.addEventListener('click', () => {
    renderBinderAnalytics(state.selectedBinderId || 'all');
  });

  btnCloseBinderStats?.addEventListener('click', () => {
    binderStatsScrim?.classList.remove('open');
  });

  binderStatsScrim?.addEventListener('click', (e) => {
    if (e.target === binderStatsScrim) binderStatsScrim.classList.remove('open');
  });

  window.addEventListener('manaforge:currency-changed', () => {
    if (binderStatsScrim?.classList.contains('open')) {
      renderBinderAnalytics(currentScopeId);
    }
  });

  window.openBinderStatsModal = renderBinderAnalytics;
  window.refreshBinderStatsIfOpen = function() {
    if (binderStatsScrim?.classList.contains('open')) {
      renderBinderAnalytics(currentScopeId);
    }
  };
});
