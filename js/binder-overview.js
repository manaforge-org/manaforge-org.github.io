// Manaforge Prototype: Binders Overview Hub & Binder Management

document.addEventListener('DOMContentLoaded', () => {
  const overviewScreen = document.getElementById('binder-screen-overview');
  const viewerScreen = document.getElementById('binder-screen-viewer');
  const bindersGrid = document.getElementById('binders-catalog-grid');
  const bindersCountEl = document.getElementById('binders-overview-count');
  const overviewSearchInput = document.getElementById('binder-overview-search');
  const overviewSortSelect = document.getElementById('binder-overview-sort');
  const overviewTypeChips = document.getElementById('binder-overview-type-chips');
  const btnCreateBinderModal = document.getElementById('btn-create-binder-modal');
  const btnBackToBinders = document.getElementById('btn-back-to-binders');

  // Create & Edit Binder Dialog Elements
  const createBinderScrim = document.getElementById('create-binder-modal-scrim');
  const createBinderTitle = document.getElementById('create-binder-modal-title');
  const createBinderSubtitle = document.getElementById('create-binder-modal-subtitle');
  const btnCloseCreateBinderX = document.getElementById('btn-close-create-binder-x');
  const btnCancelCreateBinder = document.getElementById('btn-cancel-create-binder');
  const btnConfirmCreateBinder = document.getElementById('btn-confirm-create-binder');
  const createBinderNameInput = document.getElementById('create-binder-name-input');
  const createBinderLayoutGroup = document.getElementById('create-binder-layout-group');
  const createBinderLayoutSelect = document.getElementById('create-binder-layout-select');
  const createBinderBoxNote = document.getElementById('create-binder-box-note');
  const createBinderColorBtns = document.querySelectorAll('.create-binder-color-btn');
  const createBinderTypeChoices = document.querySelectorAll('.container-type-choice');

  let newBinderSelectedColor = '#6A55A3';
  let newBinderSelectedType = 'binder'; // 'binder' or 'box'
  let editingBinderTarget = null; // null for create, or binder object for edit

  // ============================================================
  // BINDER DATA HELPERS
  // ============================================================

  function getBinderStats(binder) {
    const cards = state.cards.filter(c => c.binder === binder.name || c.binderId === binder.id);
    const totalCards = cards.reduce((sum, c) => {
      const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      return sum + (b ? b.inBinderCount : (c.owned || 1));
    }, 0);
    const totalValue = cards.reduce((sum, c) => {
      const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      const count = b ? b.inBinderCount : (c.owned || 1);
      return sum + (count * (c.price_usd || 0));
    }, 0);
    const totalFoils = cards.reduce((sum, c) => {
      const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      const count = b ? b.inBinderCount : (c.owned || 1);
      return sum + Math.min(count, (c.owned_foil || (c.is_foil ? (c.owned || 1) : 0)));
    }, 0);
    const totalCheckedOut = cards.reduce((sum, c) => {
      const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      return sum + (b ? b.inDecksCount : 0);
    }, 0);
    const presentCards = cards.filter(c => {
      const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      return b ? b.inBinderCount > 0 : (c.owned > 0);
    });
    const pageSize = binder.type === 'box' ? 0 : (binder.pageSize || 9);
    const pages = binder.type === 'box' ? 1 : Math.max(1, Math.ceil(presentCards.length / pageSize));
    return { cards, presentCards, totalCards, totalValue, totalFoils, totalCheckedOut, pages, pageSize };
  }

  function getBinderPreviewCards(binder) {
    const cards = state.cards.filter(c => {
      if (c.binder !== binder.name && c.binderId !== binder.id) return false;
      const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
      return b ? b.inBinderCount > 0 : ((c.owned || 0) > 0);
    });
    return cards.slice(0, 4);
  }

  // ============================================================
  // NAVIGATION BETWEEN OVERVIEW & VIEWER
  // ============================================================

  function openBinderViewer(binderId) {
    if (binderId) {
      state.selectedBinderId = binderId;
    }
    state.binderScreenMode = "viewer";
    state.binderPageIndex = 0;
    if (window.resetInBinderFilters) {
      window.resetInBinderFilters();
    }

    if (overviewScreen) overviewScreen.style.display = 'none';
    if (viewerScreen) viewerScreen.style.display = 'flex';

    const sheetContainer = document.querySelector('.binder-sheet-container');
    if (sheetContainer) sheetContainer.scrollTop = 0;

    if (window.renderCollection) {
      window.renderCollection();
    }
  }

  function openBindersOverview() {
    state.binderScreenMode = "overview";
    if (viewerScreen) viewerScreen.style.display = 'none';
    if (overviewScreen) overviewScreen.style.display = 'flex';

    renderBindersOverview();
  }

  // ============================================================
  // BINDERS OVERVIEW RENDERING
  // ============================================================

  function renderBindersOverview() {
    if (!bindersGrid) return;
    bindersGrid.innerHTML = '';

    const searchTerm = (state.binderOverviewSearch || '').trim().toLowerCase();
    const sortBy = state.binderOverviewSort || 'recent';
    const typeFilter = state.binderOverviewTypeFilter || 'all';

    // 1. Filter containers (binders & boxes)
    let filtered = state.binders.filter(binder => {
      // Type Filter
      if (typeFilter === 'binder' && binder.type === 'box') return false;
      if (typeFilter === 'box' && binder.type !== 'box') return false;

      // Search Query (only match cards physically inside this binder)
      if (searchTerm) {
        const matchesName = binder.name && binder.name.toLowerCase().includes(searchTerm);
        const matchesCard = state.cards.some(c => {
          if (c.binder !== binder.name && c.binderId !== binder.id) return false;
          const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
          const present = b ? b.inBinderCount > 0 : ((c.owned || 0) > 0);
          return present && c.name.toLowerCase().includes(searchTerm);
        });
        if (!matchesName && !matchesCard) return false;
      }
      return true;
    });

    // 2. Sort containers
    filtered.sort((a, b) => {
      const statsA = getBinderStats(a);
      const statsB = getBinderStats(b);
      if (sortBy === 'name-asc') {
        return (a.name || '').localeCompare(b.name || '');
      } else if (sortBy === 'count-desc') {
        return statsB.totalCards - statsA.totalCards;
      } else if (sortBy === 'value-desc') {
        return statsB.totalValue - statsA.totalValue;
      }
      return 0; // 'recent'
    });

    // Update count indicator
    if (bindersCountEl) {
      const count = filtered.length;
      bindersCountEl.textContent = `${count} ${count === 1 ? 'Container' : 'Containers'}`;
    }

    // 3. Render Cards
    if (filtered.length === 0) {
      const emptyState = document.createElement('div');
      emptyState.style.gridColumn = '1 / -1';
      emptyState.style.textAlign = 'center';
      emptyState.style.padding = '48px 16px';
      emptyState.style.color = 'var(--md-sys-color-on-surface-variant)';
      emptyState.innerHTML = `
        <div style="font-size: 1.1rem; font-weight: 600; margin-bottom: 8px;">No containers found</div>
        <p style="font-size: 0.85rem; margin-bottom: 16px;">Try adjusting your search query or type filter.</p>
        <button class="m3-btn-outlined" id="btn-clear-overview-filters" style="margin: 0 auto; height: 36px; padding: 0 16px; font-size: 0.82rem;">Reset Filters</button>
      `;
      bindersGrid.appendChild(emptyState);
      emptyState.querySelector('#btn-clear-overview-filters')?.addEventListener('click', () => {
        state.binderOverviewSearch = '';
        state.binderOverviewTypeFilter = 'all';
        if (overviewSearchInput) overviewSearchInput.value = '';
        overviewTypeChips?.querySelectorAll('.binder-overview-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.type === 'all');
        });
        renderBindersOverview();
      });
      return;
    }

    filtered.forEach(binder => {
      const stats = getBinderStats(binder);
      const previews = getBinderPreviewCards(binder);
      const accentColor = binder.color || '#6A55A3';
      const isBox = binder.type === 'box';

      const cardEl = document.createElement('div');
      cardEl.className = 'm3-binder-card';
      cardEl.dataset.binderId = binder.id;

      // Badge & Spine Icon
      let layoutBadge = '';
      let spineIcon = '';
      if (isBox) {
        layoutBadge = `<span class="binder-layout-badge badge-box">Card Box / Dump</span>`;
        spineIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M21 8V21H3V8"></path><path d="M1 3H23V8H1z"></path><path d="M10 12H14"></path></svg>`;
      } else {
        const layoutText = binder.layout ? `${binder.layout} (${binder.pageSize || 9}-Pocket)` : '9-Pocket';
        layoutBadge = `<span class="binder-layout-badge">${layoutText}</span>`;
        spineIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>`;
      }

      // Generate preview mini-thumbnails HTML
      let previewsHtml = '';
      if (previews.length > 0) {
        previewsHtml = previews.map(c => {
          const liveSrc = window.Scryfall ? window.Scryfall.getLiveImageUrl(c, true) : (c.art_crop_url || c.image_url);
          const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(c, true) : (c.art_crop_url || c.image_url);
          return `<img class="binder-preview-thumb scryfall-card-img" src="${initialSrc}" data-scryfall-src="${liveSrc}" data-fallback="${c.art_crop_url || c.image_url || 'logo.svg'}" alt="${c.name}" title="${c.name}" loading="lazy" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">`;
        }).join('');
      }

      // Meta text line
      const metaText = isBox
        ? `<span>Continuous Single Page</span><span>·</span><span>Unrestricted Grid</span>`
        : `<span>${stats.pages} ${stats.pages === 1 ? 'Page' : 'Pages'} (${binder.layout || '3x3'} Grid)</span><span>·</span><span>${previews.length > 0 ? `${previews[0].name} & more` : 'Empty Binder'}</span>`;

      cardEl.innerHTML = `
        <div class="binder-card-banner" style="border-left-color: ${accentColor}; background: linear-gradient(135deg, ${accentColor}33 0%, rgba(20, 18, 30, 0.95) 100%); cursor: pointer;">
          <div class="binder-banner-top-row">
            ${layoutBadge}
            <div class="binder-spine-icon">
              ${spineIcon}
            </div>
          </div>
          <div class="binder-preview-thumbnails">
            ${previewsHtml}
          </div>
        </div>

        <div class="binder-card-body">
          <div class="binder-card-title-row">
            <span class="binder-color-dot" style="background: ${accentColor};"></span>
            <h3 class="binder-card-title">${binder.name}</h3>
            ${isBox ? '<span class="binder-type-badge-pill badge-box">Box</span>' : '<span class="binder-type-badge-pill">Binder</span>'}
          </div>

          <div class="binder-card-stats-row">
            <span class="binder-card-count-pill">${stats.totalCards} ${stats.totalCards === 1 ? 'Card' : 'Cards'}</span>
            <span class="binder-card-value">$${stats.totalValue.toFixed(2)}</span>
            <span style="font-size: 0.76rem; color: #f8be43; font-weight: 700;">${stats.totalFoils} Foils</span>
          </div>

          <div class="binder-card-meta-text">
            ${metaText}
          </div>

          <div class="binder-card-actions-row">
            <button class="m3-btn-filled btn-open-binder" data-binder-id="${binder.id}">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
              <span>${isBox ? 'Open Box' : 'Open Binder'}</span>
            </button>
            <button class="m3-icon-btn btn-binder-stats" data-binder-id="${binder.id}" title="Binder Analytics & Valuation" style="width: 36px; height: 36px; color: var(--md-sys-color-tertiary);">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
            </button>
            <button class="m3-icon-btn btn-edit-binder" data-binder-id="${binder.id}" title="Customize Container Size & Settings" style="width: 36px; height: 36px; color: var(--md-sys-color-primary);">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="15" height="15"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            </button>
            <button class="m3-icon-btn btn-delete-binder" data-binder-id="${binder.id}" title="Delete Container" style="width: 36px; height: 36px; color: var(--md-sys-color-error);">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        </div>
      `;

      cardEl.querySelectorAll('.binder-preview-thumb').forEach(thumb => {
        if (window.Scryfall) window.Scryfall.observe(thumb);
      });

      // Click on banner or card title -> open viewer
      cardEl.querySelector('.binder-card-banner')?.addEventListener('click', () => {
        openBinderViewer(binder.id);
      });
      cardEl.querySelector('.binder-card-title')?.addEventListener('click', () => {
        openBinderViewer(binder.id);
      });

      // "Open Binder / Open Box" button
      cardEl.querySelector('.btn-open-binder')?.addEventListener('click', (e) => {
        e.stopPropagation();
        openBinderViewer(binder.id);
      });

      // "Analytics" button
      cardEl.querySelector('.btn-binder-stats')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.openBinderStatsModal) {
          window.openBinderStatsModal(binder.id);
        }
      });

      // "Customize" button
      cardEl.querySelector('.btn-edit-binder')?.addEventListener('click', (e) => {
        e.stopPropagation();
        openEditBinderModal(binder);
      });

      // Delete button
      cardEl.querySelector('.btn-delete-binder')?.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteBinder(binder);
      });

      bindersGrid.appendChild(cardEl);
    });

    // Append "+ Create New Container" tile at end of grid
    const addNewTile = document.createElement('div');
    addNewTile.className = 'binder-card-add-new';
    addNewTile.innerHTML = `
      <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--md-sys-color-surface-container-high); display: flex; align-items: center; justify-content: center; margin-bottom: 4px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="22" height="22"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      </div>
      <div style="font-weight: 700; font-size: 0.95rem;">New Binder or Box</div>
      <div style="font-size: 0.78rem; opacity: 0.75;">Pocket binder or card dump box</div>
    `;
    addNewTile.addEventListener('click', openCreateBinderModal);
    bindersGrid.appendChild(addNewTile);
  }

  function deleteBinder(binder) {
    if (state.binders.length <= 1) {
      showToast('Cannot delete the last remaining container.');
      return;
    }
    const confirmed = confirm(`Are you sure you want to delete "${binder.name}"?`);
    if (!confirmed) return;

    state.binders = state.binders.filter(b => b.id !== binder.id);
    if (state.selectedBinderId === binder.id) {
      state.selectedBinderId = state.binders[0].id;
    }
    showToast(`Deleted "${binder.name}"`);
    renderBindersOverview();
  }

  // ============================================================
  // EVENT LISTENERS: BINDERS OVERVIEW CONTROLS
  // ============================================================

  overviewSearchInput?.addEventListener('input', (e) => {
    state.binderOverviewSearch = e.target.value;
    renderBindersOverview();
  });

  overviewSortSelect?.addEventListener('change', (e) => {
    state.binderOverviewSort = e.target.value;
    renderBindersOverview();
  });

  // Type filter chips (All Containers, Pocket Binders, Card Boxes & Dumps)
  overviewTypeChips?.querySelectorAll('.binder-overview-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      overviewTypeChips.querySelectorAll('.binder-overview-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.binderOverviewTypeFilter = chip.dataset.type;
      renderBindersOverview();
    });
  });

  btnBackToBinders?.addEventListener('click', () => {
    openBindersOverview();
  });

  // ============================================================
  // CREATE & EDIT BINDER MODAL LOGIC
  // ============================================================

  function setModalType(type) {
    newBinderSelectedType = type;
    createBinderTypeChoices.forEach(choice => {
      const match = choice.dataset.type === type;
      choice.classList.toggle('active', match);
    });

    if (type === 'box') {
      if (createBinderLayoutGroup) createBinderLayoutGroup.style.display = 'none';
      if (createBinderBoxNote) createBinderBoxNote.style.display = 'block';
    } else {
      if (createBinderLayoutGroup) createBinderLayoutGroup.style.display = 'block';
      if (createBinderBoxNote) createBinderBoxNote.style.display = 'none';
    }
  }

  createBinderTypeChoices.forEach(choice => {
    choice.addEventListener('click', () => {
      setModalType(choice.dataset.type);
    });
  });

  function openCreateBinderModal() {
    editingBinderTarget = null;
    newBinderSelectedColor = '#6A55A3';
    setModalType('binder');

    if (createBinderTitle) createBinderTitle.textContent = 'Create New Container';
    if (createBinderSubtitle) createBinderSubtitle.textContent = 'Configure a structured pocket binder or an unrestricted storage box';
    if (btnConfirmCreateBinder) btnConfirmCreateBinder.textContent = 'Create Container';
    if (createBinderNameInput) {
      createBinderNameInput.value = '';
      createBinderNameInput.placeholder = 'e.g., Trade Binder, Modern Playsets, Bulk Dump...';
    }
    if (createBinderLayoutSelect) createBinderLayoutSelect.value = '9';

    createBinderColorBtns.forEach(btn => {
      btn.style.borderColor = btn.dataset.color === newBinderSelectedColor ? '#fff' : 'transparent';
    });

    if (createBinderScrim) createBinderScrim.style.display = 'flex';
    setTimeout(() => createBinderNameInput?.focus(), 50);
  }

  function openEditBinderModal(binder) {
    editingBinderTarget = binder;
    newBinderSelectedColor = binder.color || '#6A55A3';
    setModalType(binder.type || 'binder');

    if (createBinderTitle) createBinderTitle.textContent = `Customize "${binder.name}"`;
    if (createBinderSubtitle) createBinderSubtitle.textContent = 'Adjust individual grid size, container format, and appearance';
    if (btnConfirmCreateBinder) btnConfirmCreateBinder.textContent = 'Save Changes';
    if (createBinderNameInput) {
      createBinderNameInput.value = binder.name;
    }
    if (createBinderLayoutSelect) {
      createBinderLayoutSelect.value = String(binder.pageSize || 9);
    }

    createBinderColorBtns.forEach(btn => {
      btn.style.borderColor = btn.dataset.color === newBinderSelectedColor ? '#fff' : 'transparent';
    });

    if (createBinderScrim) createBinderScrim.style.display = 'flex';
    setTimeout(() => createBinderNameInput?.focus(), 50);
  }

  function closeCreateBinderModal() {
    if (createBinderScrim) createBinderScrim.style.display = 'none';
    editingBinderTarget = null;
  }

  btnCreateBinderModal?.addEventListener('click', openCreateBinderModal);
  btnCloseCreateBinderX?.addEventListener('click', closeCreateBinderModal);
  btnCancelCreateBinder?.addEventListener('click', closeCreateBinderModal);

  createBinderScrim?.addEventListener('click', (e) => {
    if (e.target === createBinderScrim) closeCreateBinderModal();
  });

  createBinderColorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      newBinderSelectedColor = btn.dataset.color;
      createBinderColorBtns.forEach(b => {
        b.style.borderColor = b.dataset.color === newBinderSelectedColor ? '#fff' : 'transparent';
      });
    });
  });

  btnConfirmCreateBinder?.addEventListener('click', () => {
    const name = createBinderNameInput?.value.trim() || (newBinderSelectedType === 'box' ? 'Card Box' : 'New Binder');
    const layoutVal = parseInt(createBinderLayoutSelect?.value || '9', 10);

    let layoutName = '3x3';
    let cols = 3;
    let rows = 3;
    let pSize = 9;

    if (newBinderSelectedType === 'box') {
      layoutName = 'unrestricted';
      cols = 0;
      rows = 0;
      pSize = 0;
    } else {
      if (layoutVal === 4) {
        layoutName = '2x2';
        cols = 2;
        rows = 2;
        pSize = 4;
      } else if (layoutVal === 12) {
        layoutName = '4x3';
        cols = 4;
        rows = 3;
        pSize = 12;
      } else if (layoutVal === 16) {
        layoutName = '4x4';
        cols = 4;
        rows = 4;
        pSize = 16;
      } else {
        layoutName = '3x3';
        cols = 3;
        rows = 3;
        pSize = 9;
      }
    }

    if (editingBinderTarget) {
      // EDIT EXISTING BINDER
      const oldName = editingBinderTarget.name;
      editingBinderTarget.name = name;
      editingBinderTarget.type = newBinderSelectedType;
      editingBinderTarget.layout = layoutName;
      editingBinderTarget.columns = cols;
      editingBinderTarget.rows = rows;
      editingBinderTarget.pageSize = pSize;
      editingBinderTarget.color = newBinderSelectedColor;

      // If name changed, update cards reference
      if (oldName !== name) {
        state.cards.forEach(c => {
          if (c.binder === oldName) c.binder = name;
        });
      }

      showToast(`Updated "${name}" settings`);
      closeCreateBinderModal();

      if (state.binderScreenMode === 'viewer' && state.selectedBinderId === editingBinderTarget.id) {
        if (window.renderCollection) window.renderCollection();
      }
      renderBindersOverview();
    } else {
      // CREATE NEW BINDER
      const newId = (newBinderSelectedType === 'box' ? 'box_' : 'binder_') + Date.now();
      const newBinder = {
        id: newId,
        name,
        type: newBinderSelectedType,
        layout: layoutName,
        columns: cols,
        rows: rows,
        pageSize: pSize,
        color: newBinderSelectedColor,
        description: newBinderSelectedType === 'box' ? 'Storage box without grid restrictions' : `${layoutName} pocket binder`
      };

      state.binders.push(newBinder);
      closeCreateBinderModal();
      showToast(`Created ${newBinderSelectedType === 'box' ? 'card box' : 'binder'} "${name}"`);
      openBinderViewer(newId);
    }
  });

  createBinderNameInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      btnConfirmCreateBinder?.click();
    } else if (e.key === 'Escape') {
      closeCreateBinderModal();
    }
  });

  // Expose on window
  window.renderBindersOverview = renderBindersOverview;
  window.openBinderViewer = openBinderViewer;
  window.openBindersOverview = openBindersOverview;
  window.openCreateBinderModal = openCreateBinderModal;
  window.openEditBinderModal = openEditBinderModal;
  window.getBinderStats = getBinderStats;

  // Initial render if in overview mode
  if (state.binderScreenMode === 'overview') {
    renderBindersOverview();
  }
});