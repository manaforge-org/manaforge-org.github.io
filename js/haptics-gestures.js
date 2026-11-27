// Manaforge Prototype: Haptic Feedback Simulation, Context Menus & Quick Gestures

(function() {
  'use strict';

  // Haptic feedback simulation
  function triggerHaptic(type = 'light') {
    if (navigator.vibrate) {
      if (type === 'heavy') navigator.vibrate([30, 20, 30]);
      else if (type === 'medium') navigator.vibrate([20]);
      else navigator.vibrate([10]);
    }
  }
  window.triggerHaptic = triggerHaptic;

  // Floating Context Menu Elements
  let contextMenuEl = null;
  let activeContextCard = null;

  function createContextMenu() {
    if (contextMenuEl) return;

    contextMenuEl = document.createElement('div');
    contextMenuEl.className = 'card-context-menu';
    contextMenuEl.id = 'card-context-menu';
    contextMenuEl.style.display = 'none';

    contextMenuEl.innerHTML = `
      <div class="context-menu-header" id="context-card-title">Card Name</div>
      <button class="context-item" data-action="inspect">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        <span>Inspect Card Details</span>
      </button>
      <button class="context-item" data-action="add-deck">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        <span>Add 1x to Active Deck</span>
      </button>
      <button class="context-item" data-action="toggle-foil">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
        <span>Toggle Foil Finish</span>
      </button>
      <button class="context-item" data-action="toggle-trade">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline></svg>
        <span>Mark For Trade</span>
      </button>
      <button class="context-item" data-action="add-role-tag">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
        <span>Assign Deck Role Tag...</span>
      </button>
    `;

    document.body.appendChild(contextMenuEl);

    // Context item clicks
    contextMenuEl.addEventListener('click', (e) => {
      const item = e.target.closest('.context-item');
      if (!item || !activeContextCard) return;

      const action = item.dataset.action;
      triggerHaptic('medium');

      if (action === 'inspect') {
        if (window.openCardInspector) window.openCardInspector(activeContextCard);
      } else if (action === 'add-deck') {
        const deck = window.getActiveDeck ? window.getActiveDeck() : null;
        if (deck) {
          const existing = deck.cards.find(c => (c.cardId || c.id) === activeContextCard.id);
          if (existing) existing.count = (existing.count || 1) + 1;
          else deck.cards.push({ cardId: activeContextCard.id, name: activeContextCard.name, count: 1, position: { x: 40, y: 50 } });
          window.dispatchEvent(new CustomEvent('manaforge:deck-changed'));
          if (window.showToast) window.showToast(`Added 1x ${activeContextCard.name} to ${deck.name}`);
        }
      } else if (action === 'toggle-foil') {
        activeContextCard.is_foil = !activeContextCard.is_foil;
        if (window.showToast) window.showToast(`${activeContextCard.name} finish set to ${activeContextCard.is_foil ? 'Foil' : 'Regular'}`);
      } else if (action === 'toggle-trade') {
        if (window.state) {
          window.state.cardTradeFlags[activeContextCard.id] = !window.state.cardTradeFlags[activeContextCard.id];
          const isTrade = window.state.cardTradeFlags[activeContextCard.id];
          if (window.showToast) window.showToast(`${activeContextCard.name} ${isTrade ? 'marked as For Trade' : 'removed from Trade list'}`);
        }
      } else if (action === 'add-role-tag') {
        if (window.openCardInspector) {
          window.openCardInspector(activeContextCard, 'inspector-tab-overview');
          setTimeout(() => {
            document.getElementById('inspector-role-tags-chips')?.scrollIntoView({ behavior: 'smooth' });
          }, 200);
        }
      }

      closeContextMenu();
    });

    // Close on click outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#card-context-menu')) {
        closeContextMenu();
      }
    });
  }

  function showContextMenu(x, y, card) {
    createContextMenu();
    activeContextCard = card;

    const titleEl = document.getElementById('context-card-title');
    if (titleEl) titleEl.textContent = card.name || 'Card Actions';

    // Position menu safely within viewport
    const menuWidth = 220;
    const menuHeight = 210;
    const posX = Math.min(x, window.innerWidth - menuWidth - 12);
    const posY = Math.min(y, window.innerHeight - menuHeight - 12);

    contextMenuEl.style.left = `${Math.max(12, posX)}px`;
    contextMenuEl.style.top = `${Math.max(12, posY)}px`;
    contextMenuEl.style.display = 'block';

    triggerHaptic('light');
  }

  function closeContextMenu() {
    if (contextMenuEl) {
      contextMenuEl.style.display = 'none';
      activeContextCard = null;
    }
  }

  // Bind right-click and long-press listeners
  document.addEventListener('DOMContentLoaded', () => {
    createContextMenu();

    // Contextmenu event on cards
    document.addEventListener('contextmenu', (e) => {
      const cardEl = e.target.closest('.card-item, .set-card-item, .binder-m3-slot, .deck-card-strip, .arena-card-stack');
      if (!cardEl) return;

      e.preventDefault();
      const cardId = cardEl.dataset.cardId || cardEl.dataset.id;
      const card = (window.SAMPLE_CARDS || []).find(c => c.id === cardId) ||
                   (window.state?.cards || []).find(c => c.id === cardId);

      if (card) {
        showContextMenu(e.clientX, e.clientY, card);
      }
    });

    // Long press support for touch devices
    let touchTimer = null;
    let touchStartPos = { x: 0, y: 0 };

    document.addEventListener('touchstart', (e) => {
      const cardEl = e.target.closest('.card-item, .set-card-item, .binder-m3-slot, .deck-card-strip');
      if (!cardEl) return;

      const touch = e.touches[0];
      touchStartPos = { x: touch.clientX, y: touch.clientY };

      touchTimer = setTimeout(() => {
        const cardId = cardEl.dataset.cardId || cardEl.dataset.id;
        const card = (window.SAMPLE_CARDS || []).find(c => c.id === cardId) ||
                     (window.state?.cards || []).find(c => c.id === cardId);
        if (card) {
          showContextMenu(touchStartPos.x, touchStartPos.y, card);
        }
      }, 500); // 500ms long press
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (touchTimer) {
        const touch = e.touches[0];
        const dist = Math.hypot(touch.clientX - touchStartPos.x, touch.clientY - touchStartPos.y);
        if (dist > 10) {
          clearTimeout(touchTimer);
          touchTimer = null;
        }
      }
    }, { passive: true });

    document.addEventListener('touchend', () => {
      if (touchTimer) {
        clearTimeout(touchTimer);
        touchTimer = null;
      }
    }, { passive: true });
  });

  window.showContextMenu = showContextMenu;
  window.closeContextMenu = closeContextMenu;

})();
