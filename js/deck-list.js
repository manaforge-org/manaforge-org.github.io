// Manaforge Prototype: Deck Builder List View (Flutter ListView & ListTile)

document.addEventListener('DOMContentLoaded', () => {
  function renderListView() {
    const deck = getActiveDeck();
    if (window.consolidateDeckCardsByName) {
      window.consolidateDeckCardsByName(deck);
    }
    const container = document.getElementById('deck-list-categories');
    if (!container) return;
    container.innerHTML = '';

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
        const binderBadgeHtml = card.binder
          ? `<span class="coll-badge binder binder-badge">${card.binder}</span>`
          : `<span class="coll-badge cond unassigned-badge">Unassigned</span>`;
        const foilBadgeHtml = (card.is_foil || (card.owned_foil && card.owned_foil > 0))
          ? `<span class="coll-badge owned foil-badge">Foil</span>`
          : '';

        const slots = window.ensureDeckCardPhysicalSlots ? window.ensureDeckCardPhysicalSlots(dc, deck) : [];
        const linkedCount = slots.filter(s => !s.isUnlinked).length;
        let linkedBadgeHtml = '';
        if (linkedCount === dc.count) {
          linkedBadgeHtml = `<button class="coll-badge coll-linked-badge full btn-deck-slot-link" title="All ${dc.count} copies linked to physical collection binders"><span class="badge-long">${linkedCount}/${dc.count} Linked</span><span class="badge-short">${linkedCount}/${dc.count}</span></button>`;
        } else if (linkedCount > 0) {
          linkedBadgeHtml = `<button class="coll-badge coll-linked-badge partial btn-deck-slot-link" title="${linkedCount} of ${dc.count} copies linked to physical collection binders"><span class="badge-long">${linkedCount}/${dc.count} Linked</span><span class="badge-short">${linkedCount}/${dc.count}</span></button>`;
        } else {
          linkedBadgeHtml = `<button class="coll-badge coll-linked-badge none btn-deck-slot-link" title="No physical copies linked to binders. Click to link."><span class="badge-long">0/${dc.count} Linked</span><span class="badge-short">0/${dc.count}</span></button>`;
        }

        const tile = document.createElement('div');
        tile.className = 'm3-list-tile';
        tile.innerHTML = `
          <div class="tile-quantity-stepper">
            <button class="m3-stepper-btn btn-minus">-</button>
            <span style="font-size: 0.82rem; font-weight: 700; min-width: 14px; text-align: center;">${dc.count}</span>
            <button class="m3-stepper-btn btn-plus">+</button>
          </div>
          <div class="m3-tile-content">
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
              ${binderBadgeHtml}
              ${foilBadgeHtml}
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            ${customSelectHtml}
            <div class="mana-cost-display">${formatManaSymbols(card.mana_cost)}</div>
          </div>
          <button class="m3-icon-btn btn-remove-row" style="width: 28px; height: 28px;" title="Remove"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="13" height="13"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
        `;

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
          if (window.renderDeckBuilder) window.renderDeckBuilder();
        });

        tile.querySelector('.btn-remove-row').addEventListener('click', () => {
          const idx = deck.cards.indexOf(dc);
          if (idx !== -1) deck.cards.splice(idx, 1);
          if (window.renderDeckBuilder) window.renderDeckBuilder();
        });

        tile.querySelector('.m3-tile-content').addEventListener('click', () => {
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
});
