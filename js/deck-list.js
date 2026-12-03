// Manaforge Prototype: Deck Builder List View (Flutter ListView & ListTile)

document.addEventListener('DOMContentLoaded', () => {
  const hoverPreviewEl = document.getElementById('deck-list-hover-preview');
  const hoverPreviewImg = document.getElementById('deck-list-hover-preview-img');
  const hoverPreviewCaption = document.getElementById('deck-list-hover-preview-caption');
  const deckListContainer = document.getElementById('deck-list-view');
  const btnStyleArt = document.getElementById('btn-list-style-art');
  const btnStyleCompact = document.getElementById('btn-list-style-compact');

  function setDeckListStyle(style) {
    state.deckListStyle = style;
    if (deckListContainer) {
      deckListContainer.classList.toggle('compact-mode', style === 'compact');
    }
    btnStyleArt?.classList.toggle('active', style === 'art');
    btnStyleCompact?.classList.toggle('active', style === 'compact');
  }

  btnStyleArt?.addEventListener('click', () => setDeckListStyle('art'));
  btnStyleCompact?.addEventListener('click', () => setDeckListStyle('compact'));

  function showHoverPreview(card, imgUrl, anchorEl) {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (!hoverPreviewEl || !hoverPreviewImg) return;

    hoverPreviewImg.src = imgUrl;
    if (hoverPreviewCaption) {
      hoverPreviewCaption.textContent = card.name;
    }
    hoverPreviewEl.style.display = 'block';

    const rect = anchorEl.getBoundingClientRect();
    const previewWidth = 220;
    const previewHeight = 310;

    let left = rect.right + 12;
    if (left + previewWidth > window.innerWidth - 10) {
      left = rect.left - previewWidth - 12;
    }
    if (left < 10) left = 10;

    let top = rect.top + (rect.height / 2) - (previewHeight / 2);
    if (top + previewHeight > window.innerHeight - 10) {
      top = window.innerHeight - previewHeight - 10;
    }
    if (top < 10) top = 10;

    hoverPreviewEl.style.left = `${left}px`;
    hoverPreviewEl.style.top = `${top}px`;
  }

  function hideHoverPreview() {
    if (hoverPreviewEl) {
      hoverPreviewEl.style.display = 'none';
    }
  }

  deckListContainer?.addEventListener('scroll', hideHoverPreview, { passive: true });

  function renderListView() {
    const deck = getActiveDeck();
    if (window.consolidateDeckCardsByName) {
      window.consolidateDeckCardsByName(deck);
    }
    const container = document.getElementById('deck-list-categories');
    if (!container) return;
    container.innerHTML = '';

    // Update style classes
    setDeckListStyle(state.deckListStyle || 'art');

    // Update header stats
    const totalDeckCards = deck.cards ? deck.cards.reduce((acc, curr) => acc + curr.count, 0) : 0;
    const totalDeckPrice = deck.cards ? deck.cards.reduce((acc, curr) => {
      const card = state.cards.find(c => c.id === curr.cardId);
      return acc + (card ? (card.price_usd || 0) * curr.count : 0);
    }, 0) : 0;

    const countPill = document.getElementById('deck-list-stat-count');
    if (countPill) countPill.textContent = `${totalDeckCards} Cards`;
    const valPill = document.getElementById('deck-list-stat-value');
    if (valPill) valPill.textContent = `$${totalDeckPrice.toFixed(2)}`;

    const groupDefs = window.getGroupingDefinitions ? window.getGroupingDefinitions(state.deckGrouping, deck) : [];

    groupDefs.forEach(cat => {
      const catCards = deck.cards.filter(dc => {
        const card = state.cards.find(c => c.id === dc.cardId);
        if (!card) return false;
        return cat.test(card, dc);
      });

      if (catCards.length === 0 && (state.deckGrouping !== 'custom' || cat.isUngrouped)) return;

      // Sort cards in this group
      catCards.sort((a, b) => compareDeckCards(a, b, state.deckSorting));

      const totalQty = catCards.reduce((acc, curr) => acc + curr.count, 0);

      const sectionEl = document.createElement('div');
      if (cat.isUngrouped) {
        sectionEl.innerHTML = `
          <div class="m3-list-section-header">
            <span style="display:flex; align-items:center; gap:6px; color: var(--md-sys-color-on-surface-variant); font-style: italic;">
              ${cat.title}
            </span>
            <span>${totalQty}</span>
          </div>
        `;
      } else if (state.deckGrouping === 'custom') {
        sectionEl.innerHTML = `
          <div class="m3-list-section-header">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="display:flex; align-items:center; gap:6px;">${formatManaSymbols(cat.title)}</span>
              <button class="zone-header-btn btn-edit-group" title="Rename Category"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              ${deck.customGroups && deck.customGroups.length > 1 ? `<button class="zone-header-btn btn-delete btn-delete-group" title="Delete Category"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>` : ''}
            </div>
            <span>${totalQty}</span>
          </div>
        `;
        sectionEl.querySelector('.btn-edit-group')?.addEventListener('click', () => {
          if (window.openEditCustomGroupModal) window.openEditCustomGroupModal(cat.id);
        });
        sectionEl.querySelector('.btn-delete-group')?.addEventListener('click', () => {
          if (window.deleteCustomGroup) window.deleteCustomGroup(cat.id);
        });
      } else {
        sectionEl.innerHTML = `
          <div class="m3-list-section-header">
            <span style="display:flex; align-items:center; gap:6px;">${formatManaSymbols(cat.title)}</span>
            <span>${totalQty}</span>
          </div>
        `;
      }

      if (catCards.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.cssText = 'padding: 10px 14px; font-size: 0.75rem; color: var(--md-sys-color-on-surface-variant); font-style: italic; background: rgba(255,255,255,0.02); border-radius: var(--md-shape-corner-medium); margin-bottom: 6px;';
        emptyMsg.textContent = 'No cards in this category yet. Move cards here using the dropdown.';
        sectionEl.appendChild(emptyMsg);
      }

      catCards.forEach(dc => {
        const card = state.cards.find(c => c.id === dc.cardId);
        if (!card) return;

        const liveArtCrop = window.Scryfall ? window.Scryfall.getLiveImageUrl(card, true) : (card.art_crop_url || card.image_url || 'logo.svg');
        const initialArtCrop = window.Scryfall ? window.Scryfall.getInitialSrc(card, true) : (card.art_crop_url || card.image_url || 'logo.svg');
        const fullLiveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card, false) : (card.image_url || 'logo.svg');

        const customSelectHtml = (state.deckGrouping === 'custom' && deck.customGroups)
          ? `<select class="m3-custom-group-select" title="Move to Category">
               <option value="" ${!dc.customGroupId ? 'selected' : ''}>— Outside Groups (Free) —</option>
               ${deck.customGroups.map(cg => `<option value="${cg.id}" ${cg.id === dc.customGroupId ? 'selected' : ''}>${cg.name}</option>`).join('')}
             </select>`
          : '';

        const ownedCount = card.owned || 0;
        const isEnoughOwned = ownedCount >= dc.count;
        const ownedBadgeHtml = isEnoughOwned
          ? `<span class="coll-badge owned owned-badge"><span class="badge-long">Owned (${ownedCount}x)</span><span class="badge-short">${ownedCount}x</span></span>`
          : `<span class="coll-badge missing missing-badge"><span class="badge-long">Need ${dc.count - ownedCount} (Have ${ownedCount})</span><span class="badge-short">Need ${dc.count - ownedCount}</span></span>`;
        const condBadgeHtml = `<span class="coll-badge cond cond-badge">${card.condition || 'NM'}</span>`;
        const foilBadgeHtml = (card.is_foil || (card.owned_foil && card.owned_foil > 0))
          ? `<span class="coll-badge owned foil-badge">Foil</span>`
          : '';

        const slots = window.ensureDeckCardPhysicalSlots ? window.ensureDeckCardPhysicalSlots(dc, deck) : [];
        const linkedCount = slots.filter(s => !s.isUnlinked).length;
        let linkedBadgeHtml = '';
        if (linkedCount === dc.count) {
          linkedBadgeHtml = `<button class="coll-badge coll-linked-badge full btn-deck-slot-link" title="All ${dc.count} physical copies assigned to this deck"><span class="badge-long">${linkedCount}/${dc.count} Assigned</span><span class="badge-short">${linkedCount}/${dc.count}</span></button>`;
        } else if (linkedCount > 0) {
          linkedBadgeHtml = `<button class="coll-badge coll-linked-badge partial btn-deck-slot-link" title="${linkedCount} of ${dc.count} physical copies assigned to this deck"><span class="badge-long">${linkedCount}/${dc.count} Assigned</span><span class="badge-short">${linkedCount}/${dc.count}</span></button>`;
        } else {
          linkedBadgeHtml = `<button class="coll-badge coll-linked-badge none btn-deck-slot-link" title="Marked as proxy (no physical copies assigned to this deck). Click to assign."><span class="badge-long">0/${dc.count} Assigned</span><span class="badge-short">0/${dc.count}</span></button>`;
        }

        const tile = document.createElement('div');
        tile.className = 'm3-list-tile';
        tile.innerHTML = `
          <div class="tile-quantity-stepper">
            <button class="m3-stepper-btn btn-minus" title="Decrease Quantity">-</button>
            <span style="font-size: 0.82rem; font-weight: 700; min-width: 14px; text-align: center;">${dc.count}</span>
            <button class="m3-stepper-btn btn-plus" title="Increase Quantity">+</button>
          </div>
          <div class="deck-list-thumb-wrap" title="View ${card.name} artwork (Click for Art View)" data-card-id="${card.id}">
            <img class="deck-list-card-thumb scryfall-card-img"
                 src="${initialArtCrop}"
                 data-scryfall-src="${liveArtCrop}"
                 data-fallback="${card.art_crop_url || card.image_url || 'logo.svg'}"
                 alt="${card.name}"
                 loading="lazy"
                 onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
            <div class="deck-list-thumb-zoom-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="10" height="10"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
            </div>
          </div>
          <div class="m3-tile-content" title="Click to inspect card">
            <div class="m3-tile-title">${card.name}</div>
            <div class="m3-tile-subtitle">
              <span>${card.type_line.split('—')[0]}</span>
              <span>•</span>
              <span style="color: var(--md-sys-color-tertiary); font-weight: 600;">$${(card.price_usd * dc.count).toFixed(2)}</span>
            </div>
            <div class="tile-coll-badges">
              ${ownedBadgeHtml}
              ${linkedBadgeHtml}
              ${condBadgeHtml}
              ${foilBadgeHtml}
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            ${customSelectHtml}
            <div class="mana-cost-display">${formatManaSymbols(card.mana_cost)}</div>
          </div>
          <button class="m3-icon-btn btn-remove-row" style="width: 28px; height: 28px;" title="Remove from Deck"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        `;

        const thumbImg = tile.querySelector('.deck-list-card-thumb');
        if (thumbImg && window.Scryfall) {
          window.Scryfall.observe(thumbImg);
        }

        const thumbWrap = tile.querySelector('.deck-list-thumb-wrap');
        if (thumbWrap) {
          thumbWrap.addEventListener('click', (e) => {
            e.stopPropagation();
            hideHoverPreview();
            if (window.openCardInspector) {
              window.openCardInspector(card, 'inspector-tab-overview', true);
            }
          });

          thumbWrap.addEventListener('mouseenter', () => {
            showHoverPreview(card, fullLiveImg, thumbWrap);
          });

          thumbWrap.addEventListener('mouseleave', () => {
            hideHoverPreview();
          });
        }

        tile.querySelector('.btn-deck-slot-link')?.addEventListener('click', (e) => {
          e.stopPropagation();
          if (window.openSlotLinkerModal) window.openSlotLinkerModal(dc);
        });

        const groupSelect = tile.querySelector('.m3-custom-group-select');
        if (groupSelect) {
          groupSelect.addEventListener('change', (e) => {
            const val = e.target.value || null;
            dc.customGroupId = val;
            dc.pileId = val;
            if (val) {
              const targetGroup = deck.customGroups.find(g => g.id === val);
              showToast(`Moved ${card.name} to "${targetGroup ? targetGroup.name : 'category'}"`);
            } else {
              showToast(`Moved ${card.name} outside of groups (Free)`);
            }
            if (window.renderDeckBuilder) window.renderDeckBuilder();
          });
        }

        tile.querySelector('.btn-minus').addEventListener('click', () => {
          if (window.removeCardFromActiveDeck) {
            window.removeCardFromActiveDeck(card.id, dc.isSideboard);
          }
        });

        tile.querySelector('.btn-plus').addEventListener('click', () => {
          dc.count++;
          if (window.ensureDeckCardPhysicalSlots) {
            window.ensureDeckCardPhysicalSlots(dc, deck);
          }
          const lastSlot = dc.physicalSlots ? dc.physicalSlots[dc.physicalSlots.length - 1] : null;
          if (lastSlot && !lastSlot.isUnlinked) {
            showToast(`Moved 1x ${card.name} from ${lastSlot.binderName || 'Binder'} to deck`);
          } else {
            showToast(`Added 1x ${card.name} as Proxy (no physical copies in binders)`);
          }
          if (window.refreshAllCollectionViews) {
            window.refreshAllCollectionViews();
          } else if (window.renderDeckBuilder) {
            window.renderDeckBuilder();
          }
        });

        tile.querySelector('.btn-remove-row').addEventListener('click', () => {
          const releaseInfo = window.releaseDeckCardSlots
            ? window.releaseDeckCardSlots(dc, dc.count || 1)
            : { releasedBinders: [], releasedProxies: 0 };
          const idx = deck.cards.indexOf(dc);
          if (idx !== -1) deck.cards.splice(idx, 1);
          if (releaseInfo.releasedBinders.length > 0) {
            const uniqueBinders = Array.from(new Set(releaseInfo.releasedBinders)).join(', ');
            showToast(`Returned ${releaseInfo.releasedBinders.length}x ${card.name} to ${uniqueBinders}`);
          } else {
            showToast(`Removed ${card.name} from deck`);
          }
          if (window.refreshAllCollectionViews) {
            window.refreshAllCollectionViews();
          } else if (window.renderDeckBuilder) {
            window.renderDeckBuilder();
          }
        });

        tile.querySelector('.m3-tile-content').addEventListener('click', () => {
          hideHoverPreview();
          if (window.openCardInspector) window.openCardInspector(card);
        });

        sectionEl.appendChild(tile);
      });

      container.appendChild(sectionEl);
    });

    if (state.deckGrouping === 'custom') {
      const addBtnDiv = document.createElement('div');
      addBtnDiv.style.padding = '12px 4px 20px 4px';
      addBtnDiv.innerHTML = `
        <button class="m3-btn-outlined" id="btn-list-add-custom-group" style="width: 100%; border-style: dashed; gap: 8px; height: 42px; font-weight: 600;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="16" height="16"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span>Add New Custom Category</span>
        </button>
      `;
      addBtnDiv.querySelector('#btn-list-add-custom-group')?.addEventListener('click', () => {
        if (window.openAddCustomGroupModal) window.openAddCustomGroupModal();
      });
      container.appendChild(addBtnDiv);
    }
  }

  window.renderListView = renderListView;
  window.setDeckListStyle = setDeckListStyle;
});
