// Manaforge Prototype: Collection Pocket Viewer (Separate Pages) & Continuous Card Box

document.addEventListener('DOMContentLoaded', () => {
  const viewerScreen = document.getElementById('binder-screen-viewer');
  const viewerBinderTitle = document.getElementById('viewer-binder-title');
  const viewerColorDot = document.getElementById('viewer-binder-color-dot');
  const viewerTypeBadge = document.getElementById('viewer-binder-type-badge');
  const pageNavGroup = document.getElementById('binder-page-nav-group');
  const btnBinderPrev = document.getElementById('btn-binder-prev');
  const btnBinderNext = document.getElementById('btn-binder-next');
  const binderPageJumpSelect = document.getElementById('binder-page-jump-select');
  const viewerLayoutControl = document.getElementById('viewer-binder-layout-control');
  const viewerLayoutQuickselect = document.getElementById('viewer-binder-layout-quickselect');
  const btnBinderQuickDump = document.getElementById('btn-binder-quick-dump');
  const btnBinderDumpLabel = document.getElementById('btn-binder-dump-label');
  const btnBinderCustomize = document.getElementById('btn-binder-customize');

  const binderPocketsGrid = document.getElementById('binder-pockets-9');
  const binderStatCards = document.getElementById('binder-stat-cards');
  const binderStatVal = document.getElementById('binder-stat-val');
  const binderStatFoils = document.getElementById('binder-stat-foils');
  const binderStatLayoutPill = document.getElementById('binder-stat-layout-pill');

  // In-Binder Filter Controls
  const binderCardSearchInput = document.getElementById('binder-card-search');
  const binderColorBtns = document.querySelectorAll('.binder-color-btn');
  const binderTypeChips = document.querySelectorAll('.binder-type-chip');
  const binderFilterRarity = document.getElementById('binder-filter-rarity');
  const binderFinishSelect = document.getElementById('binder-filter-finish');
  const binderConditionSelect = document.getElementById('binder-filter-condition');
  const binderFilterCmc = document.getElementById('binder-filter-cmc');
  const binderFilterPrice = document.getElementById('binder-filter-price');
  const binderFilterArtist = document.getElementById('binder-filter-artist');
  const binderFilterKeyword = document.getElementById('binder-filter-keyword');
  const binderSortSelect = document.getElementById('binder-sort-select');
  const binderGroupingSelect = document.getElementById('binder-grouping-select');
  const binderFilterAvailabilitySelect = document.getElementById('binder-filter-availability');
  const btnClearBinderFilters = document.getElementById('btn-clear-binder-filters');
  const binderMatchCountEl = document.getElementById('binder-match-count');

  // Dump Cards Modal Elements
  const dumpModalScrim = document.getElementById('dump-cards-modal-scrim');
  const dumpModalTitle = document.getElementById('dump-cards-modal-title');
  const dumpModalSubtitle = document.getElementById('dump-cards-modal-subtitle');
  const btnCloseDumpCardsX = document.getElementById('btn-close-dump-cards-x');
  const btnCloseDumpCards = document.getElementById('btn-close-dump-cards');
  const dumpCardsSearchInput = document.getElementById('dump-cards-search-input');
  const dumpCardsSetFilter = document.getElementById('dump-cards-set-filter');
  const dumpCardsCatalogList = document.getElementById('dump-cards-catalog-list');
  const dumpCardsAddedCounter = document.getElementById('dump-cards-added-counter');

  let sessionCardsAdded = 0;

  // ============================================================
  // IN-BINDER SEARCH & FILTER HELPERS
  // ============================================================

  function resetInBinderFilters() {
    state.binderFilterColors = new Set();
    state.binderFilterType = "";
    state.binderCardSearch = "";
    state.binderFilterFinish = "all";
    state.binderFilterCondition = "all";
    state.binderFilterCmc = "all";
    state.binderFilterPrice = "all";
    state.binderFilterArtist = "";
    state.binderFilterKeyword = "";
    state.binderSort = "default";
    state.binderGrouping = "none";
    state.binderFilterAvailability = "in-binder";

    if (binderCardSearchInput) binderCardSearchInput.value = "";
    binderColorBtns.forEach(btn => btn.classList.remove('active'));
    binderTypeChips.forEach(chip => {
      chip.classList.toggle('active', (chip.dataset.type || '') === '');
    });
    if (binderFilterRarity) binderFilterRarity.value = "";
    if (binderFinishSelect) binderFinishSelect.value = "all";
    if (binderConditionSelect) binderConditionSelect.value = "all";
    if (binderFilterCmc) binderFilterCmc.value = "all";
    if (binderFilterPrice) binderFilterPrice.value = "all";
    if (binderFilterArtist) binderFilterArtist.value = "";
    if (binderFilterKeyword) binderFilterKeyword.value = "";
    if (binderSortSelect) binderSortSelect.value = "default";
    if (binderGroupingSelect) binderGroupingSelect.value = "none";
    if (binderFilterAvailabilitySelect) binderFilterAvailabilitySelect.value = "in-binder";
    if (btnClearBinderFilters) btnClearBinderFilters.style.display = "none";
  }

  function hasActiveInBinderFilters() {
    return Boolean(
      (state.binderCardSearch && state.binderCardSearch.trim()) ||
      (state.binderFilterColors && state.binderFilterColors.size > 0) ||
      state.binderFilterType ||
      (binderFilterRarity && binderFilterRarity.value) ||
      (state.binderFilterFinish && state.binderFilterFinish !== 'all') ||
      (state.binderFilterCondition && state.binderFilterCondition !== 'all') ||
      (state.binderFilterCmc && state.binderFilterCmc !== 'all') ||
      (state.binderFilterPrice && state.binderFilterPrice !== 'all') ||
      (state.binderFilterArtist && state.binderFilterArtist !== '') ||
      (state.binderFilterKeyword && state.binderFilterKeyword !== '') ||
      (state.criteria.artist && state.criteria.artist.trim()) ||
      (state.criteria.keywords && state.criteria.keywords.size > 0) ||
      (state.binderSort && state.binderSort !== 'default') ||
      (state.binderGrouping && state.binderGrouping !== 'none') ||
      (state.binderFilterAvailability && state.binderFilterAvailability !== 'in-binder')
    );
  }

  function getFilteredBinderCards(allCards) {
    let matched = [...allCards];

    // 0. Physical Availability Filter (in-binder vs checked-out vs all)
    const avail = state.binderFilterAvailability || 'in-binder';
    if (avail === 'in-binder') {
      matched = matched.filter(card => (card.inBinderCount || 0) > 0);
    } else if (avail === 'checked-out') {
      matched = matched.filter(card => (card.inDecksCount || 0) > 0);
    }

    // 1. Text Search
    if (state.binderCardSearch && state.binderCardSearch.trim()) {
      const q = state.binderCardSearch.trim().toLowerCase();
      matched = matched.filter(card => {
        const nameMatch = card.name && card.name.toLowerCase().includes(q);
        const textMatch = card.oracle_text && card.oracle_text.toLowerCase().includes(q);
        const typeMatch = card.type_line && card.type_line.toLowerCase().includes(q);
        return nameMatch || textMatch || typeMatch;
      });
    }

    // 2. Color Filter
    if (state.binderFilterColors && state.binderFilterColors.size > 0) {
      matched = matched.filter(card => {
        const colors = card.colors || [];
        if (state.binderFilterColors.has('C')) {
          if (colors.length === 0) return true;
        }
        return Array.from(state.binderFilterColors).some(col => colors.includes(col));
      });
    }

    // 3. Card Type Filter
    if (state.binderFilterType) {
      const t = state.binderFilterType.toLowerCase();
      matched = matched.filter(card => {
        return (card.type_line && card.type_line.toLowerCase().includes(t)) ||
               (card.main_types && card.main_types.some(mt => mt.toLowerCase().includes(t)));
      });
    }

    // 4. Rarity Filter
    if (binderFilterRarity && binderFilterRarity.value) {
      const r = binderFilterRarity.value.toLowerCase();
      matched = matched.filter(card => card.rarity && card.rarity.toLowerCase() === r);
    }

    // 5. Finish Filter
    const finish = state.binderFilterFinish || 'all';
    if (finish === 'foil') {
      matched = matched.filter(card => card.is_foil || (card.owned_foil && card.owned_foil > 0));
    } else if (finish === 'non-foil') {
      matched = matched.filter(card => !card.is_foil || (card.owned - (card.owned_foil || 0) > 0));
    }

    // 6. Condition Filter
    const cond = state.binderFilterCondition || 'all';
    if (cond !== 'all') {
      matched = matched.filter(card => {
        const c = (card.condition || 'NM').toUpperCase();
        if (cond === 'NM') return c === 'NM';
        if (cond === 'LP') return c === 'NM' || c === 'LP';
        if (cond === 'MP') return c === 'MP';
        if (cond === 'HP') return c === 'HP' || c === 'DMG';
        return true;
      });
    }

    // 7. Mana Value (CMC) Filter
    const cmc = state.binderFilterCmc || 'all';
    if (cmc !== 'all') {
      if (cmc === '6+') {
        matched = matched.filter(card => (card.cmc || 0) >= 6);
      } else {
        const targetCmc = parseFloat(cmc);
        matched = matched.filter(card => (card.cmc !== undefined ? Math.floor(card.cmc) : 0) === targetCmc);
      }
    }

    // 8. Price Filter
    const price = state.binderFilterPrice || 'all';
    if (price !== 'all') {
      matched = matched.filter(card => {
        const p = card.price_usd || 0;
        if (price === 'under1') return p < 1.0;
        if (price === '1to5') return p >= 1.0 && p <= 5.0;
        if (price === '5to20') return p > 5.0 && p <= 20.0;
        if (price === 'over20') return p > 20.0;
        if (price === 'over50') return p > 50.0;
        return true;
      });
    }

    // 9. Artist Filter (Quick Toolbar & Criteria)
    const targetArtist = (state.binderFilterArtist || state.criteria.artist || '').toLowerCase();
    if (targetArtist) {
      matched = matched.filter(card => {
        const art = (card.artist_name || card.artist || '').toLowerCase();
        return art.includes(targetArtist);
      });
    }

    // 10. Keyword Filter (Quick Toolbar & Criteria)
    const targetKw = (state.binderFilterKeyword || '').toLowerCase();
    if (targetKw) {
      matched = matched.filter(card => {
        const kws = (card.keywords || []).map(k => k.toLowerCase());
        const orac = (card.oracle_text || '').toLowerCase();
        return kws.includes(targetKw) || orac.includes(targetKw);
      });
    }
    if (state.criteria.keywords && state.criteria.keywords.size > 0) {
      matched = matched.filter(card => {
        const kws = (card.keywords || []).map(k => k.toLowerCase());
        const orac = (card.oracle_text || '').toLowerCase();
        for (const kw of state.criteria.keywords) {
          const kwLow = kw.toLowerCase();
          if (!kws.includes(kwLow) && !orac.includes(kwLow)) return false;
        }
        return true;
      });
    }

    // 11. Sorting
    const sortMode = state.binderSort || 'default';
    if (sortMode === 'price-desc') {
      matched.sort((a, b) => (b.price_usd || 0) - (a.price_usd || 0));
    } else if (sortMode === 'price-asc') {
      matched.sort((a, b) => (a.price_usd || 0) - (b.price_usd || 0));
    } else if (sortMode === 'rarity') {
      const rRank = { mythic: 4, rare: 3, uncommon: 2, common: 1 };
      matched.sort((a, b) => (rRank[(b.rarity || '').toLowerCase()] || 0) - (rRank[(a.rarity || '').toLowerCase()] || 0));
    } else if (sortMode === 'name-asc') {
      matched.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (sortMode === 'cmc') {
      matched.sort((a, b) => (a.cmc || 0) - (b.cmc || 0));
    }

    return matched;
  }

  // ============================================================
  // BINDER & BOX GROUPING HELPER
  // ============================================================

  function getBinderCardGroupInfo(card, groupingMode) {
    if (groupingMode === 'type') {
      const tl = (card.type_line || '').toLowerCase();
      if (tl.includes('creature')) return { id: 'creature', title: 'Creatures', order: 1, badge: 'Creature' };
      if (tl.includes('planeswalker')) return { id: 'planeswalker', title: 'Planeswalkers', order: 2, badge: 'Planeswalker' };
      if (tl.includes('battle')) return { id: 'battle', title: 'Battles', order: 3, badge: 'Battle' };
      if (tl.includes('instant')) return { id: 'instant', title: 'Instants', order: 4, badge: 'Instant' };
      if (tl.includes('sorcery')) return { id: 'sorcery', title: 'Sorceries', order: 5, badge: 'Sorcery' };
      if (tl.includes('land')) return { id: 'land', title: 'Lands', order: 6, badge: 'Land' };
      if (tl.includes('artifact')) return { id: 'artifact', title: 'Artifacts', order: 7, badge: 'Artifact' };
      if (tl.includes('enchantment')) return { id: 'enchantment', title: 'Enchantments', order: 8, badge: 'Enchantment' };
      return { id: 'other', title: 'Other Spells', order: 9, badge: 'Other' };
    } else if (groupingMode === 'color') {
      const colors = card.colors || [];
      const isLand = (card.type_line && card.type_line.includes('Land')) || (card.main_types && card.main_types.includes('Land'));
      if (isLand) return { id: 'lands', title: 'Lands', order: 8, badge: 'Land' };
      if (colors.length === 0) return { id: 'colorless', title: 'Colorless / Artifacts', order: 7, badge: 'Colorless' };
      if (colors.length > 1) return { id: 'multicolor', title: 'Multicolor', order: 6, badge: 'Gold' };
      if (colors[0] === 'W') return { id: 'white', title: 'White', order: 1, mana: 'w', badge: 'White' };
      if (colors[0] === 'U') return { id: 'blue', title: 'Blue', order: 2, mana: 'u', badge: 'Blue' };
      if (colors[0] === 'B') return { id: 'black', title: 'Black', order: 3, mana: 'b', badge: 'Black' };
      if (colors[0] === 'R') return { id: 'red', title: 'Red', order: 4, mana: 'r', badge: 'Red' };
      if (colors[0] === 'G') return { id: 'green', title: 'Green', order: 5, mana: 'g', badge: 'Green' };
      return { id: 'other', title: 'Other', order: 9, badge: 'Other' };
    } else if (groupingMode === 'rarity') {
      const r = (card.rarity || 'common').toLowerCase();
      if (r === 'mythic') return { id: 'mythic', title: 'Mythic Rare', order: 1, badge: 'Mythic' };
      if (r === 'rare') return { id: 'rare', title: 'Rare', order: 2, badge: 'Rare' };
      if (r === 'uncommon') return { id: 'uncommon', title: 'Uncommon', order: 3, badge: 'Uncommon' };
      return { id: 'common', title: 'Common', order: 4, badge: 'Common' };
    } else if (groupingMode === 'cmc') {
      if (card.type_line && card.type_line.includes('Land')) {
        return { id: 'land', title: 'Lands (No CMC)', order: 99, badge: 'Land' };
      }
      const cmc = card.cmc !== undefined ? Math.floor(card.cmc) : 0;
      if (cmc >= 6) return { id: 'cmc_6plus', title: '6+ Mana Value', order: 6, badge: '6+ CMC' };
      return { id: `cmc_${cmc}`, title: `${cmc} Mana Value`, order: cmc, badge: `${cmc} CMC` };
    } else if (groupingMode === 'price') {
      const price = card.price_usd || 0;
      if (price >= 50) return { id: 'high', title: 'High Value ($50+)', order: 1, badge: '$50+' };
      if (price >= 15) return { id: 'mid', title: 'Mid Tier ($15 - $50)', order: 2, badge: '$15-$50' };
      if (price >= 3) return { id: 'playable', title: 'Playable ($3 - $15)', order: 3, badge: '$3-$15' };
      return { id: 'bulk', title: 'Bulk (< $3)', order: 4, badge: '<$3' };
    }
    return { id: 'all', title: 'All Cards', order: 1, badge: '' };
  }

  // ============================================================
  // VIEWER RENDERING (SEPARATE PAGES OR CONTINUOUS BOX)
  // ============================================================

  function renderCollection() {
    if (!binderPocketsGrid) return;

    const currentBinder = state.binders.find(b => b.id === state.selectedBinderId) || state.binders[0];
    const isBox = currentBinder.type === 'box';

    // Header identity
    if (viewerBinderTitle) viewerBinderTitle.textContent = currentBinder.name;
    if (viewerColorDot) viewerColorDot.style.background = currentBinder.color || '#6A55A3';

    if (viewerTypeBadge) {
      if (isBox) {
        viewerTypeBadge.textContent = 'Card Box / Dump';
        viewerTypeBadge.className = 'binder-type-badge-pill badge-box';
      } else {
        const pSize = currentBinder.pageSize || 9;
        const layoutText = currentBinder.layout || '3x3';
        viewerTypeBadge.textContent = `${layoutText} Binder (${pSize}-Pocket)`;
        viewerTypeBadge.className = 'binder-type-badge-pill';
      }
    }

    // Retrieve matching cards for this container with live physical status breakdown
    const rawBinderCards = state.cards.filter(c => c.binder === currentBinder.name || c.binderId === currentBinder.id);
    const allBinderCards = rawBinderCards.map(c => {
      const breakdown = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      const inBinderCount = breakdown ? breakdown.inBinderCount : (c.owned || 1);
      const inDecksCount = breakdown ? breakdown.inDecksCount : 0;
      const inDecksList = breakdown ? breakdown.inDecksList : [];
      return {
        ...c,
        inBinderCount,
        inDecksCount,
        inDecksList,
        isCheckedOut: inBinderCount === 0 && inDecksCount > 0
      };
    });

    const filteredCards = getFilteredBinderCards(allBinderCards);

    const isFiltered = hasActiveInBinderFilters();
    if (btnClearBinderFilters) {
      btnClearBinderFilters.style.display = isFiltered ? 'inline-flex' : 'none';
    }

    const binderQuickDot = document.getElementById('binder-quick-filter-dot');
    if (binderQuickDot) {
      binderQuickDot.style.display = isFiltered ? 'inline-block' : 'none';
    }

    const avail = state.binderFilterAvailability || 'in-binder';
    const presentCount = allBinderCards.filter(c => c.inBinderCount > 0).length;
    if (binderMatchCountEl) {
      const isMobile = document.body.classList.contains('mobile-mode') || window.innerWidth <= 600;
      if (isMobile) {
        binderMatchCountEl.textContent = isFiltered ? `${filteredCards.length}/${allBinderCards.length}` : `${allBinderCards.length} Cards`;
      } else {
        if (isFiltered) {
          binderMatchCountEl.textContent = `Showing ${filteredCards.length} of ${allBinderCards.length}`;
        } else {
          binderMatchCountEl.textContent = `${presentCount} in binder (${allBinderCards.length} total)`;
        }
      }
    }

    if (binderFilterAvailabilitySelect) {
      binderFilterAvailabilitySelect.value = avail;
    }

    // Update Stats Bar (strictly cards physically present in the binder)
    const totalCardsCount = allBinderCards.reduce((sum, c) => sum + (c.inBinderCount || 0), 0);
    const totalValue = allBinderCards.reduce((sum, c) => sum + ((c.inBinderCount || 0) * (c.price_usd || 0)), 0);
    const totalFoils = allBinderCards.reduce((sum, c) => sum + Math.min(c.inBinderCount || 0, (c.owned_foil || (c.is_foil ? (c.owned || 1) : 0))), 0);
    const totalCheckedOut = allBinderCards.reduce((sum, c) => sum + (c.inDecksCount || 0), 0);

    if (binderStatCards) binderStatCards.textContent = totalCardsCount;
    if (binderStatVal) binderStatVal.textContent = `$${totalValue.toFixed(2)}`;
    if (binderStatFoils) binderStatFoils.textContent = totalFoils;

    // Grouping mode
    const grouping = state.binderGrouping || 'none';
    if (binderGroupingSelect) {
      binderGroupingSelect.value = grouping;
    }

    const groupTitleMap = {
      type: 'Card Type',
      color: 'Color (WUBRG)',
      rarity: 'Rarity',
      cmc: 'Mana Value (CMC)',
      price: 'Price Tier'
    };

    if (binderStatLayoutPill) {
      const checkedOutSuffix = totalCheckedOut > 0 ? ` · <span style="color:#ffb74d;"><b>${totalCheckedOut} Sleeved in Decks</b></span>` : '';
      if (isBox) {
        const groupSuffix = grouping !== 'none' ? ` · Group: <b>${groupTitleMap[grouping] || grouping}</b>` : '';
        binderStatLayoutPill.innerHTML = `Format: <b>Card Box · Continuous Flow (Single Page)</b>${groupSuffix}${checkedOutSuffix}`;
      } else {
        const pSize = currentBinder.pageSize || 9;
        const layoutText = currentBinder.layout || '3x3';
        const groupSuffix = grouping !== 'none' ? ` · Group: <b>${groupTitleMap[grouping] || grouping}</b>` : '';
        binderStatLayoutPill.innerHTML = `Format: <b>${layoutText} (${pSize} Pockets / Page)</b>${groupSuffix}${checkedOutSuffix}`;
      }
    }

    // Clear grid
    binderPocketsGrid.innerHTML = '';
    binderPocketsGrid.className = 'binder-m3-grid';

    // Helper to generate the Dump Action Card inside Card Boxes
    const createDumpActionCard = () => {
      const dumpActionCard = document.createElement('div');
      dumpActionCard.className = 'binder-dump-action-card';
      dumpActionCard.innerHTML = `
        <div style="width: 40px; height: 40px; border-radius: 50%; background: rgba(76, 175, 80, 0.15); display: flex; align-items: center; justify-content: center; margin-bottom: 4px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        </div>
        <div style="font-weight: 700; font-size: 0.85rem;">Dump More Cards</div>
        <div style="font-size: 0.72rem; opacity: 0.8;">No grid limit</div>
      `;
      dumpActionCard.addEventListener('click', openDumpCardsModal);
      return dumpActionCard;
    };

    // ------------------------------------------------------------
    // MODE 1: CARD BOX / DUMP (NO GRID RESTRICTIONS, CONTINUOUS SINGLE PAGE)
    // ------------------------------------------------------------
    if (isBox) {
      // Hide page navigation
      if (pageNavGroup) pageNavGroup.style.display = 'none';
      if (viewerLayoutControl) viewerLayoutControl.style.display = 'none';
      if (btnBinderDumpLabel) btnBinderDumpLabel.textContent = '+ Dump Cards';

      if (filteredCards.length === 0) {
        binderPocketsGrid.classList.add('binder-unrestricted-grid');
        const emptyBox = document.createElement('div');
        emptyBox.className = 'binder-empty-search';
        emptyBox.innerHTML = `
          <div style="font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; color: var(--md-sys-color-on-surface);">This Card Box is Empty</div>
          <p style="font-size: 0.82rem; margin-bottom: 16px;">Dump cards into this box to organize your loose collection without pocket limits.</p>
          <button class="m3-btn-filled" id="btn-empty-box-dump" style="margin: 0 auto; height: 36px; padding: 0 16px;">+ Dump Cards Now</button>
        `;
        emptyBox.querySelector('#btn-empty-box-dump')?.addEventListener('click', openDumpCardsModal);
        binderPocketsGrid.appendChild(emptyBox);
        return;
      }

      if (grouping === 'none') {
        // Apply unrestricted flowing grid
        binderPocketsGrid.classList.add('binder-unrestricted-grid');

        // Render all cards on this single page
        filteredCards.forEach((card, idx) => {
          const slotEl = createCardSlotElement(card, idx + 1);
          binderPocketsGrid.appendChild(slotEl);
        });

        // Append "+ Dump More Cards" action card at end
        binderPocketsGrid.appendChild(createDumpActionCard());
      } else {
        // Render Grouped Box Flow
        binderPocketsGrid.classList.add('binder-grouped-container');

        const groupsMap = new Map();
        filteredCards.forEach(card => {
          const info = getBinderCardGroupInfo(card, grouping);
          if (!groupsMap.has(info.id)) {
            groupsMap.set(info.id, { ...info, cards: [] });
          }
          groupsMap.get(info.id).cards.push(card);
        });

        const sortedGroups = Array.from(groupsMap.values()).sort((a, b) => a.order - b.order);
        let globalIndex = 0;

        sortedGroups.forEach((grp, grpIdx) => {
          const sectionEl = document.createElement('div');
          sectionEl.className = 'binder-group-section';

          const grpVal = grp.cards.reduce((sum, c) => sum + ((c.owned || 1) * (c.price_usd || 0)), 0);
          const grpCount = grp.cards.reduce((sum, c) => sum + (c.owned || 1), 0);
          let manaHtml = grp.mana ? `<i class="ms ms-${grp.mana} ms-cost ms-shadow" style="font-size:0.9rem;"></i>` : '';

          sectionEl.innerHTML = `
            <div class="binder-group-header">
              <div class="binder-group-header-left">
                <h4 class="binder-group-header-title">${manaHtml}<span>${grp.title}</span></h4>
              </div>
              <div class="binder-group-header-right">
                <span class="binder-group-header-val">$${grpVal.toFixed(2)}</span>
                <span class="binder-group-header-count">${grpCount} ${grpCount === 1 ? 'Card' : 'Cards'}</span>
              </div>
            </div>
            <div class="binder-group-subgrid"></div>
          `;

          const subgrid = sectionEl.querySelector('.binder-group-subgrid');
          grp.cards.forEach(card => {
            globalIndex++;
            subgrid.appendChild(createCardSlotElement(card, globalIndex, grp.badge));
          });

          // In the last group, append the dump action card
          if (grpIdx === sortedGroups.length - 1) {
            subgrid.appendChild(createDumpActionCard());
          }

          binderPocketsGrid.appendChild(sectionEl);
        });
      }

      return;
    }

    // ------------------------------------------------------------
    // MODE 2: POCKET BINDER (INDIVIDUAL SIZES & SEPARATE PAGES)
    // ------------------------------------------------------------
    if (pageNavGroup) pageNavGroup.style.display = 'flex';
    if (viewerLayoutControl) viewerLayoutControl.style.display = 'flex';
    if (btnBinderDumpLabel) btnBinderDumpLabel.textContent = '+ Add Card';

    const pageSize = currentBinder.pageSize || 9;
    if (viewerLayoutQuickselect) {
      viewerLayoutQuickselect.value = String(pageSize);
    }

    // Apply specific grid size class
    if (pageSize === 4) {
      binderPocketsGrid.classList.add('binder-grid-2x2');
    } else if (pageSize === 12) {
      binderPocketsGrid.classList.add('binder-grid-4x3');
    } else if (pageSize === 16) {
      binderPocketsGrid.classList.add('binder-grid-4x4');
    } else {
      binderPocketsGrid.classList.add('binder-grid-3x3');
    }

    // Sort cards if grouping is active
    let cardsToRender = [...filteredCards];
    if (grouping !== 'none') {
      cardsToRender.sort((a, b) => {
        const infoA = getBinderCardGroupInfo(a, grouping);
        const infoB = getBinderCardGroupInfo(b, grouping);
        if (infoA.order !== infoB.order) return infoA.order - infoB.order;
        return (a.name || '').localeCompare(b.name || '');
      });
    }

    // Calculate total pages
    const totalPages = Math.max(1, Math.ceil(cardsToRender.length / pageSize));
    state.binderPageIndex = Math.max(0, Math.min(state.binderPageIndex, totalPages - 1));

    // Update Page Navigation controls
    if (btnBinderPrev) btnBinderPrev.disabled = state.binderPageIndex <= 0;
    if (btnBinderNext) btnBinderNext.disabled = state.binderPageIndex >= totalPages - 1;

    if (binderPageJumpSelect) {
      binderPageJumpSelect.innerHTML = '';
      for (let p = 0; p < totalPages; p++) {
        const opt = document.createElement('option');
        opt.value = p;
        if (grouping !== 'none') {
          const pCards = cardsToRender.slice(p * pageSize, (p + 1) * pageSize);
          const pGroups = Array.from(new Set(pCards.map(c => getBinderCardGroupInfo(c, grouping).badge))).filter(Boolean);
          const grpHint = pGroups.length > 0 ? ` (${pGroups.slice(0, 2).join(', ')}${pGroups.length > 2 ? '...' : ''})` : '';
          opt.textContent = `Page ${p + 1} of ${totalPages}${grpHint}`;
        } else {
          opt.textContent = `Page ${p + 1} of ${totalPages}`;
        }
        if (p === state.binderPageIndex) opt.selected = true;
        binderPageJumpSelect.appendChild(opt);
      }
    }

    if (cardsToRender.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.className = 'binder-empty-search';
      emptyState.innerHTML = `
        <div style="font-size: 1rem; font-weight: 600; margin-bottom: 6px;">No cards match your filter</div>
        <p style="font-size: 0.8rem; margin-bottom: 14px;">Try adjusting your criteria, mana colors, or card types.</p>
        <button class="m3-btn-outlined" id="btn-empty-reset-filters" style="margin: 0 auto; height: 34px; padding: 0 14px; font-size: 0.78rem;">Clear Filters</button>
      `;
      emptyState.querySelector('#btn-empty-reset-filters')?.addEventListener('click', () => {
        resetInBinderFilters();
        renderCollection();
      });
      binderPocketsGrid.appendChild(emptyState);
      return;
    }

    // Slice cards strictly for the active page
    const startIdx = state.binderPageIndex * pageSize;
    const pageCards = cardsToRender.slice(startIdx, startIdx + pageSize);

    // Update layout pill with active on-page group indicators
    if (binderStatLayoutPill && grouping !== 'none') {
      const pageGroups = Array.from(new Set(pageCards.map(c => getBinderCardGroupInfo(c, grouping).badge))).filter(Boolean);
      const onPageText = pageGroups.length > 0 ? ` · Page: <b>${pageGroups.join(', ')}</b>` : '';
      const layoutText = currentBinder.layout || '3x3';
      binderStatLayoutPill.innerHTML = `Format: <b>${layoutText} (${pageSize} Pockets)</b> · Group: <b>${groupTitleMap[grouping] || grouping}</b>${onPageText}`;
    }

    // 1. Render cards on this page
    pageCards.forEach((card, idx) => {
      const pocketNumber = startIdx + idx + 1;
      const groupBadge = grouping !== 'none' ? getBinderCardGroupInfo(card, grouping).badge : '';
      const slotEl = createCardSlotElement(card, pocketNumber, groupBadge);
      binderPocketsGrid.appendChild(slotEl);
    });

    // 2. Render authentic empty pockets to fill the page grid
    if (pageCards.length < pageSize) {
      for (let i = pageCards.length; i < pageSize; i++) {
        const pocketNumber = startIdx + i + 1;
        const emptySlot = document.createElement('div');
        emptySlot.className = 'binder-empty-slot';
        emptySlot.innerHTML = `
          <span class="binder-slot-index-pill" style="position: absolute; top: 4px; left: 4px;">#${pocketNumber}</span>
          <div class="binder-empty-slot-plus">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </div>
          <span class="binder-empty-slot-label">Empty Pocket</span>
        `;
        emptySlot.addEventListener('click', openDumpCardsModal);
        binderPocketsGrid.appendChild(emptySlot);
      }
    }
  }

  function createCardSlotElement(card, pocketNumber, groupBadge = '') {
    const pocket = document.createElement('div');
    pocket.className = 'binder-m3-slot';
    const isCheckedOut = (card.inBinderCount === 0 && (card.inDecksCount || 0) > 0);
    if (isCheckedOut) {
      pocket.classList.add('is-checked-out');
    }

    const condClass = (card.condition || 'NM').toLowerCase();
    let flagsHtml = '';
    if (card.is_foil || card.owned_foil > 0) flagsHtml += `<span class="binder-condition-tag" style="color: #f8be43; border-color: #f8be43;">Foil</span>`;
    if (card.is_signed) flagsHtml += `<span class="binder-condition-tag">Signed</span>`;
    if (card.is_altered) flagsHtml += `<span class="binder-condition-tag">Alter</span>`;
    if (card.is_proxy) flagsHtml += `<span class="binder-condition-tag">Proxy</span>`;

    let groupPillHtml = '';
    if (groupBadge) {
      groupPillHtml = `<span class="binder-group-tag">${groupBadge}</span>`;
    }

    let statusPillHtml = '';
    if (isCheckedOut) {
      const deckName = card.inDecksList && card.inDecksList[0] ? card.inDecksList[0].deckName : 'Deck';
      statusPillHtml = `
        <span class="binder-checked-out-tag">Checked Out</span>
        <span class="binder-in-deck-tag" title="In deck: ${deckName}">In: ${deckName}</span>
      `;
    }

    let bottomBarHtml = '';
    if (isCheckedOut) {
      bottomBarHtml = `
        <span class="binder-count-pill" style="background:#e65100;">0 in binder (${card.inDecksCount} in deck)</span>
        <button class="btn-binder-return-slot" title="Return 1 physical copy to this binder" data-card-id="${card.id}">Return</button>
      `;
    } else {
      const deckCountBadge = (card.inDecksCount || 0) > 0 
        ? `<span class="binder-in-deck-pill" title="${card.inDecksCount} copies sleeved in decks">+${card.inDecksCount} in deck</span>` 
        : '';
      bottomBarHtml = `
        <div style="display: flex; align-items: center; gap: 2px;">
          <span class="binder-count-pill">${card.inBinderCount || card.owned || 1}x in binder</span>
          ${deckCountBadge}
        </div>
        <span class="binder-price-pill">$${(card.price_usd || 0).toFixed(2)}</span>
      `;
    }

    const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
    const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');

    pocket.innerHTML = `
      <img src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" loading="lazy" class="scryfall-card-img" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
      <div class="binder-slot-badges">
        <div class="binder-slot-badges-left">
          <span class="binder-slot-index-pill">#${pocketNumber}</span>
          <span class="binder-condition-tag ${condClass}">${card.condition || 'NM'}</span>
          ${groupPillHtml}
          ${statusPillHtml}
        </div>
        <div style="display: flex; gap: 2px;">${flagsHtml}</div>
      </div>
      <div class="binder-slot-bottom-bar">
        ${bottomBarHtml}
      </div>
    `;

    const returnBtn = pocket.querySelector('.btn-binder-return-slot');
    if (returnBtn) {
      returnBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.returnCardCopyFromDeck) {
          window.returnCardCopyFromDeck(card.id);
        }
      });
    }

    const pocketImgEl = pocket.querySelector('.scryfall-card-img');
    if (pocketImgEl && window.Scryfall) {
      window.Scryfall.observe(pocketImgEl);
    }

    pocket.addEventListener('click', () => {
      if (window.openCardInspector) {
        window.openCardInspector(card, 'inspector-tab-collection');
      }
    });

    return pocket;
  }

  // ============================================================
  // EVENT LISTENERS: IN-BINDER FILTERS
  // ============================================================

  binderCardSearchInput?.addEventListener('input', (e) => {
    state.binderCardSearch = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderColorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const color = btn.dataset.color;
      if (state.binderFilterColors.has(color)) {
        state.binderFilterColors.delete(color);
        btn.classList.remove('active');
      } else {
        state.binderFilterColors.add(color);
        btn.classList.add('active');
      }
      state.binderPageIndex = 0;
      renderCollection();
    });
  });

  binderTypeChips.forEach(chip => {
    chip.addEventListener('click', () => {
      binderTypeChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.binderFilterType = chip.dataset.type || '';
      state.binderPageIndex = 0;
      renderCollection();
    });
  });

  binderFilterRarity?.addEventListener('change', () => {
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderFinishSelect?.addEventListener('change', (e) => {
    state.binderFilterFinish = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderConditionSelect?.addEventListener('change', (e) => {
    state.binderFilterCondition = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderFilterCmc?.addEventListener('change', (e) => {
    state.binderFilterCmc = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderFilterPrice?.addEventListener('change', (e) => {
    state.binderFilterPrice = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderFilterArtist?.addEventListener('change', (e) => {
    state.binderFilterArtist = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderFilterKeyword?.addEventListener('change', (e) => {
    state.binderFilterKeyword = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderSortSelect?.addEventListener('change', (e) => {
    state.binderSort = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderGroupingSelect?.addEventListener('change', (e) => {
    state.binderGrouping = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  binderFilterAvailabilitySelect?.addEventListener('change', (e) => {
    state.binderFilterAvailability = e.target.value;
    state.binderPageIndex = 0;
    renderCollection();
  });

  btnClearBinderFilters?.addEventListener('click', () => {
    resetInBinderFilters();
    state.binderPageIndex = 0;
    renderCollection();
    showToast('Filters cleared');
  });

  // ============================================================
  // PAGE NAVIGATION & QUICK LAYOUT SWITCHER
  // ============================================================

  btnBinderPrev?.addEventListener('click', () => {
    if (state.binderPageIndex > 0) {
      state.binderPageIndex--;
      renderCollection();
      const sheet = document.querySelector('.binder-sheet-container');
      if (sheet) sheet.scrollTop = 0;
    }
  });

  btnBinderNext?.addEventListener('click', () => {
    const currentBinder = state.binders.find(b => b.id === state.selectedBinderId) || state.binders[0];
    const allBinderCards = state.cards.filter(c => c.binder === currentBinder.name || c.binderId === currentBinder.id);
    const filteredCards = getFilteredBinderCards(allBinderCards);
    const pageSize = currentBinder.pageSize || 9;
    const totalPages = Math.max(1, Math.ceil(filteredCards.length / pageSize));

    if (state.binderPageIndex < totalPages - 1) {
      state.binderPageIndex++;
      renderCollection();
      const sheet = document.querySelector('.binder-sheet-container');
      if (sheet) sheet.scrollTop = 0;
    }
  });

  binderPageJumpSelect?.addEventListener('change', (e) => {
    state.binderPageIndex = parseInt(e.target.value, 10) || 0;
    renderCollection();
    const sheet = document.querySelector('.binder-sheet-container');
    if (sheet) sheet.scrollTop = 0;
  });

  // Keyboard Arrow Page Navigation
  window.addEventListener('keydown', (e) => {
    if (state.activeTab !== 'view-collection' || state.binderScreenMode !== 'viewer') return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;

    const currentBinder = state.binders.find(b => b.id === state.selectedBinderId);
    if (!currentBinder || currentBinder.type === 'box') return;

    if (e.key === 'ArrowLeft') {
      btnBinderPrev?.click();
    } else if (e.key === 'ArrowRight') {
      btnBinderNext?.click();
    }
  });

  // Quick Layout Switcher for Pocket Binders (2x2, 3x3, 4x3, 4x4)
  viewerLayoutQuickselect?.addEventListener('change', (e) => {
    const currentBinder = state.binders.find(b => b.id === state.selectedBinderId);
    if (!currentBinder) return;

    const val = parseInt(e.target.value, 10);
    if (val === 4) {
      currentBinder.layout = '2x2';
      currentBinder.columns = 2;
      currentBinder.rows = 2;
      currentBinder.pageSize = 4;
    } else if (val === 12) {
      currentBinder.layout = '4x3';
      currentBinder.columns = 4;
      currentBinder.rows = 3;
      currentBinder.pageSize = 12;
    } else if (val === 16) {
      currentBinder.layout = '4x4';
      currentBinder.columns = 4;
      currentBinder.rows = 4;
      currentBinder.pageSize = 16;
    } else {
      currentBinder.layout = '3x3';
      currentBinder.columns = 3;
      currentBinder.rows = 3;
      currentBinder.pageSize = 9;
    }

    state.binderPageIndex = 0;
    showToast(`Binder layout updated to ${currentBinder.layout} (${currentBinder.pageSize}-Pocket)`);
    renderCollection();
    if (window.renderBindersOverview) window.renderBindersOverview();
  });

  // Customize Button in Header
  btnBinderCustomize?.addEventListener('click', () => {
    const currentBinder = state.binders.find(b => b.id === state.selectedBinderId);
    if (currentBinder && window.openEditBinderModal) {
      window.openEditBinderModal(currentBinder);
    }
  });

  // ============================================================
  // DUMP / ADD CARDS MODAL LOGIC
  // ============================================================

  function getAllAvailableCards() {
    // Unique catalog cards from SAMPLE_CARDS and MTG_SETS
    const catalog = [...SAMPLE_CARDS];
    if (window.MTG_SETS) {
      window.MTG_SETS.forEach(set => {
        set.cards.forEach(card => {
          if (!catalog.some(c => c.name === card.name && c.set_code === card.set_code)) {
            catalog.push(card);
          }
        });
      });
    }
    return catalog;
  }

  function renderDumpCardsCatalog() {
    if (!dumpCardsCatalogList) return;
    dumpCardsCatalogList.innerHTML = '';

    const q = (dumpCardsSearchInput?.value || '').trim().toLowerCase();
    const setF = dumpCardsSetFilter?.value || 'all';

    const allCards = getAllAvailableCards();
    let matches = allCards.filter(c => {
      if (setF !== 'all' && c.set_code?.toUpperCase() !== setF.toUpperCase()) return false;
      if (q) {
        const nameMatch = c.name && c.name.toLowerCase().includes(q);
        const typeMatch = c.type_line && c.type_line.toLowerCase().includes(q);
        const textMatch = c.oracle_text && c.oracle_text.toLowerCase().includes(q);
        if (!nameMatch && !typeMatch && !textMatch) return false;
      }
      return true;
    });

    matches = matches.slice(0, 40); // Cap to 40 for optimal rendering

    if (matches.length === 0) {
      dumpCardsCatalogList.innerHTML = `
        <div style="text-align: center; padding: 24px; color: var(--md-sys-color-on-surface-variant); font-size: 0.85rem;">
          No cards found matching your query.
        </div>
      `;
      return;
    }

    const currentBinder = state.binders.find(b => b.id === state.selectedBinderId) || state.binders[0];

    matches.forEach(card => {
      const itemEl = document.createElement('div');
      itemEl.className = 'dump-card-item';
      const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
      const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');
      itemEl.innerHTML = `
        <img class="dump-card-thumb scryfall-card-img" src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
        <div class="dump-card-info">
          <div class="dump-card-name">${card.name}</div>
          <div class="dump-card-meta">
            <span>${card.type_line}</span>
            <span>·</span>
            <span>${card.set_code} #${card.collector_number || '001'}</span>
            <span>·</span>
            <span style="color: var(--md-sys-color-tertiary); font-weight: 700;">$${(card.price_usd || 0).toFixed(2)}</span>
          </div>
        </div>
        <div class="dump-card-actions">
          <button class="m3-btn-outlined btn-dump-1x" style="height: 30px; padding: 0 10px; font-size: 0.74rem;">+1x</button>
          <button class="m3-btn-filled btn-dump-4x" style="height: 30px; padding: 0 10px; font-size: 0.74rem;">+4x</button>
        </div>
      `;

      const dumpThumb = itemEl.querySelector('.dump-card-thumb');
      if (dumpThumb && window.Scryfall) {
        window.Scryfall.observe(dumpThumb);
      }

      itemEl.querySelector('.btn-dump-1x')?.addEventListener('click', () => {
        dumpCardIntoContainer(card, currentBinder, 1);
      });

      itemEl.querySelector('.btn-dump-4x')?.addEventListener('click', () => {
        dumpCardIntoContainer(card, currentBinder, 4);
      });

      dumpCardsCatalogList.appendChild(itemEl);
    });
  }

  function dumpCardIntoContainer(card, binder, count) {
    // Check if card is already in collection assigned to this container
    const existing = state.cards.find(c => c.name === card.name && (c.binder === binder.name || c.binderId === binder.id));
    if (existing) {
      existing.owned = (existing.owned || 1) + count;
    } else {
      const newCard = {
        ...card,
        id: 'card_dump_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        owned: count,
        owned_foil: 0,
        condition: 'NM',
        binder: binder.name,
        binderId: binder.id
      };
      state.cards.push(newCard);
    }

    sessionCardsAdded += count;
    if (dumpCardsAddedCounter) {
      dumpCardsAddedCounter.textContent = `${sessionCardsAdded} ${sessionCardsAdded === 1 ? 'card' : 'cards'} added in this session`;
    }

    showToast(`Added ${count}x "${card.name}" to ${binder.name}`);
    renderCollection();
    if (window.renderBindersOverview) window.renderBindersOverview();
  }

  function openDumpCardsModal() {
    sessionCardsAdded = 0;
    const currentBinder = state.binders.find(b => b.id === state.selectedBinderId) || state.binders[0];

    if (dumpModalTitle) {
      dumpModalTitle.textContent = currentBinder.type === 'box'
        ? `Dump Cards into "${currentBinder.name}"`
        : `Add Cards to "${currentBinder.name}"`;
    }
    if (dumpModalSubtitle) {
      dumpModalSubtitle.textContent = currentBinder.type === 'box'
        ? 'Select cards to dump into your unrestricted collection box'
        : 'Select cards to fill your binder pocket pages';
    }
    if (dumpCardsAddedCounter) dumpCardsAddedCounter.textContent = '0 cards added in this session';
    if (dumpCardsSearchInput) dumpCardsSearchInput.value = '';
    if (dumpCardsSetFilter) dumpCardsSetFilter.value = 'all';

    renderDumpCardsCatalog();

    if (dumpModalScrim) dumpModalScrim.style.display = 'flex';
    setTimeout(() => dumpCardsSearchInput?.focus(), 50);
  }

  function closeDumpCardsModal() {
    if (dumpModalScrim) dumpModalScrim.style.display = 'none';
  }

  btnBinderQuickDump?.addEventListener('click', openDumpCardsModal);
  btnCloseDumpCardsX?.addEventListener('click', closeDumpCardsModal);
  btnCloseDumpCards?.addEventListener('click', closeDumpCardsModal);

  dumpModalScrim?.addEventListener('click', (e) => {
    if (e.target === dumpModalScrim) closeDumpCardsModal();
  });

  dumpCardsSearchInput?.addEventListener('input', () => {
    renderDumpCardsCatalog();
  });

  dumpCardsSetFilter?.addEventListener('change', () => {
    renderDumpCardsCatalog();
  });

  // Expose on window
  window.renderCollection = renderCollection;
  window.resetInBinderFilters = resetInBinderFilters;
  window.getFilteredBinderCards = getFilteredBinderCards;
  window.openDumpCardsModal = openDumpCardsModal;

  // Initial render if in viewer mode
  if (state.binderScreenMode === 'viewer') {
    renderCollection();
  }
});