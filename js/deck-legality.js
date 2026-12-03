// Manaforge Prototype: Deck Legality & Format Rule Validation + Missing Cards Shopping List

(function() {
  'use strict';

  // Basic lands exempt from copy limits and singleton rules
  const BASIC_LAND_NAMES = new Set([
    'Plains', 'Island', 'Swamp', 'Mountain', 'Forest', 'Wastes',
    'Snow-Covered Plains', 'Snow-Covered Island', 'Snow-Covered Swamp',
    'Snow-Covered Mountain', 'Snow-Covered Forest'
  ]);

  // Color Identity Helpers
  function getCommanderColorIdentity(deck) {
    const cmdCard = (deck.cards || []).find(c => c.isCommander) ||
                    (window.SAMPLE_CARDS || []).find(c => c.id === deck.commanderId);
    if (!cmdCard) return null;
    return new Set(cmdCard.color_identity || cmdCard.colors || []);
  }

  function getCardColorIdentity(card) {
    return new Set(card.color_identity || card.colors || []);
  }

  /**
   * Validates a deck against MTG format rules
   */
  function validateDeckLegality(deck) {
    if (!deck) return { isLegal: false, errors: ['No active deck found'], warnings: [], stats: {} };

    const format = (deck.format || 'Casual').toLowerCase();
    const cards = deck.cards || [];
    const errors = [];
    const warnings = [];

    // Tally card quantities
    let totalCards = 0;
    let mainCount = 0;
    let sideCount = 0;
    let commanderCount = 0;
    const cardCopies = new Map(); // name -> count

    cards.forEach(c => {
      const count = c.count || 1;
      totalCards += count;
      if (c.isCommander) commanderCount += count;
      else if (c.isSideboard) sideCount += count;
      else mainCount += count;

      const name = c.name || c.id;
      cardCopies.set(name, (cardCopies.get(name) || 0) + count);
    });

    // 1. Deck Size Rules
    if (format === 'commander') {
      if (totalCards !== 100) {
        errors.push(`Commander decks must have exactly 100 cards (currently ${totalCards}/100).`);
      }
      if (commanderCount === 0) {
        errors.push('Commander format requires at least 1 designated Legendary Commander.');
      }
    } else if (['modern', 'standard', 'pioneer', 'legacy', 'vintage'].includes(format)) {
      if (mainCount < 60) {
        errors.push(`Constructed mainboard must contain at least 60 cards (currently ${mainCount}/60).`);
      }
      if (sideCount > 15) {
        errors.push(`Sideboard cannot exceed 15 cards (currently ${sideCount}/15).`);
      }
    } else if (format === 'pauper') {
      if (mainCount < 60) {
        errors.push(`Pauper mainboard must contain at least 60 cards (currently ${mainCount}/60).`);
      }
      if (sideCount > 15) {
        errors.push(`Sideboard cannot exceed 15 cards (currently ${sideCount}/15).`);
      }
    }

    // 2. Commander Color Identity Rule
    if (format === 'commander') {
      const cmdIdentity = getCommanderColorIdentity(deck);
      if (cmdIdentity) {
        cards.forEach(c => {
          if (c.isCommander) return;
          const cardIdentity = getCardColorIdentity(c);
          for (const col of cardIdentity) {
            if (!cmdIdentity.has(col)) {
              errors.push(`Color Identity Violation: "${c.name}" has {${col}} which is outside the Commander's identity (${Array.from(cmdIdentity).join('') || 'Colorless'}).`);
              break;
            }
          }
        });
      }
    }

    // 3. Copy Limit Rules
    const isSingleton = format === 'commander';
    cardCopies.forEach((count, name) => {
      if (BASIC_LAND_NAMES.has(name)) return;
      if (isSingleton && count > 1) {
        errors.push(`Singleton Violation: "${name}" has ${count} copies (max 1 copy allowed in Commander).`);
      } else if (!isSingleton && count > 4) {
        errors.push(`Copy Limit Violation: "${name}" has ${count} copies (max 4 copies allowed in Constructed).`);
      }
    });

    // 4. Banlist & Legality Check
    cards.forEach(c => {
      const legalities = c.legalities || {};
      const status = legalities[format];
      if (status === 'BANNED') {
        errors.push(`Banlist Violation: "${c.name}" is BANNED in ${deck.format}.`);
      } else if (status === 'NOT_LEGAL') {
        errors.push(`Format Legality Violation: "${c.name}" is NOT LEGAL in ${deck.format}.`);
      }
    });

    // 5. Pauper Rarity Check
    if (format === 'pauper') {
      cards.forEach(c => {
        if (c.rarity && c.rarity.toLowerCase() !== 'common' && !BASIC_LAND_NAMES.has(c.name)) {
          errors.push(`Pauper Rarity Violation: "${c.name}" has rarity "${c.rarity}" (only Commons allowed).`);
        }
      });
    }

    const isLegal = errors.length === 0;
    return {
      isLegal,
      errors,
      warnings,
      stats: { totalCards, mainCount, sideCount, commanderCount, formatName: deck.format || 'Casual' }
    };
  }

  /**
   * Calculates missing cards in the deck compared to user's collection
   */
  function calculateShoppingList(deck) {
    if (!deck || !deck.cards) return { missingCards: [], ownedCount: 0, totalDeckCards: 0, completionRate: 100, estCostUSD: 0 };

    const missingCards = [];
    let ownedCount = 0;
    let totalDeckCards = 0;
    let estCostUSD = 0;

    const sampleCardMap = new Map();
    (window.SAMPLE_CARDS || []).forEach(c => sampleCardMap.set(c.id, c));

    deck.cards.forEach(deckCard => {
      const cardRef = sampleCardMap.get(deckCard.cardId || deckCard.id) || (window.state?.cards?.find(c => c.id === (deckCard.cardId || deckCard.id))) || deckCard;
      const countNeeded = deckCard.count || 1;
      totalDeckCards += countNeeded;

      // Enforce strict physical exclusivity: count physical copies linked to THIS deck's slots
      let availableOwned = 0;
      if (window.ensureDeckCardPhysicalSlots) {
        const slots = window.ensureDeckCardPhysicalSlots(deckCard, deck);
        availableOwned = slots.filter(s => !s.isUnlinked).length;
      } else {
        const physicalOwned = cardRef.owned !== undefined ? cardRef.owned : 0;
        availableOwned = Math.min(countNeeded, physicalOwned);
      }
      ownedCount += availableOwned;

      if (countNeeded > availableOwned) {
        const missingQty = countNeeded - availableOwned;
        const unitPrice = cardRef.price_usd || 1.50;
        const totalCardCost = missingQty * unitPrice;
        estCostUSD += totalCardCost;

        missingCards.push({
          card: cardRef,
          name: cardRef.name || deckCard.name,
          missingQty,
          countNeeded,
          ownedQty: availableOwned,
          unitPrice,
          totalCost: totalCardCost,
          setCode: (cardRef.set_code || 'SET').toUpperCase(),
          collectorNumber: cardRef.collector_number || '001',
          image_url: cardRef.image_url,
          art_crop_url: cardRef.art_crop_url
        });
      }
    });

    const completionRate = totalDeckCards > 0 ? Math.round((ownedCount / totalDeckCards) * 100) : 100;

    return {
      missingCards,
      ownedCount,
      totalDeckCards,
      completionRate,
      estCostUSD
    };
  }

  /**
   * Updates the deck header pills for legality and shopping list
   */
  function updateDeckHeaderPills() {
    const deck = window.getActiveDeck ? window.getActiveDeck() : (window.state?.decks?.[0]);
    if (!deck) return;

    const legalityResult = validateDeckLegality(deck);
    const shoppingResult = calculateShoppingList(deck);

    // 1. Legality Pill
    const legalityPill = document.getElementById('btn-deck-legality');
    const legalityLabel = document.getElementById('deck-legality-label');
    if (legalityPill && legalityLabel) {
      legalityPill.className = `deck-legality-pill ${legalityResult.isLegal ? 'legal' : 'issues'}`;
      if (legalityResult.isLegal) {
        legalityLabel.textContent = `${deck.format || 'Format'} Legal`;
      } else {
        legalityLabel.textContent = `${legalityResult.errors.length} Format Issue${legalityResult.errors.length > 1 ? 's' : ''}`;
      }
    }

    // 2. Shopping Pill
    const shoppingPill = document.getElementById('btn-deck-shopping');
    const shoppingLabel = document.getElementById('deck-shopping-label');
    if (shoppingPill && shoppingLabel) {
      shoppingLabel.textContent = `${shoppingResult.completionRate}% Owned`;
      shoppingPill.title = `${shoppingResult.completionRate}% Owned (${shoppingResult.totalDeckCards - shoppingResult.ownedCount} missing cards)`;
    }
  }

  /**
   * Opens the Deck Legality & Format Rule Validation Dialog
   */
  function openLegalityModal() {
    const deck = window.getActiveDeck ? window.getActiveDeck() : (window.state?.decks?.[0]);
    if (!deck) return;

    const result = validateDeckLegality(deck);
    const modalScrim = document.getElementById('deck-legality-modal-scrim');
    const titleEl = document.getElementById('deck-legality-modal-title');
    const statusBanner = document.getElementById('deck-legality-status-banner');
    const checklistContainer = document.getElementById('deck-legality-checklist');

    if (!modalScrim) return;

    if (titleEl) {
      titleEl.textContent = `${deck.name} — ${deck.format} Format Validation`;
    }

    if (statusBanner) {
      if (result.isLegal) {
        statusBanner.className = 'legality-status-banner legal';
        statusBanner.innerHTML = `
          <div class="legality-banner-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </div>
          <div class="legality-banner-text">
            <b>100% Format Legal</b>
            <span>All ${result.stats.totalCards} cards comply with official ${result.stats.formatName} rules and banlists.</span>
          </div>
        `;
      } else {
        statusBanner.className = 'legality-status-banner issues';
        statusBanner.innerHTML = `
          <div class="legality-banner-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="20" height="20"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          </div>
          <div class="legality-banner-text">
            <b>${result.errors.length} Format Issue${result.errors.length > 1 ? 's' : ''} Detected</b>
            <span>This deck cannot be played in sanctioned ${result.stats.formatName} events until resolved.</span>
          </div>
        `;
      }
    }

    if (checklistContainer) {
      let html = '';
      if (result.errors.length > 0) {
        html += '<div class="legality-section-header">Rule Violations to Fix</div>';
        result.errors.forEach(err => {
          html += `
            <div class="legality-rule-item fail">
              <span class="rule-icon fail">&times;</span>
              <div class="rule-details">
                <span class="rule-msg">${err}</span>
              </div>
            </div>
          `;
        });
      }

      html += '<div class="legality-section-header" style="margin-top: 12px;">Format Checklist Summary</div>';
      html += `
        <div class="legality-rule-item pass">
          <span class="rule-icon pass">&check;</span>
          <div class="rule-details">
            <span class="rule-msg">Deck Card Count: ${result.stats.totalCards} Total (${result.stats.mainCount} Main, ${result.stats.sideCount} Side)</span>
          </div>
        </div>
        <div class="legality-rule-item ${deck.format === 'Commander' ? 'pass' : 'neutral'}">
          <span class="rule-icon ${deck.format === 'Commander' ? 'pass' : 'neutral'}">●</span>
          <div class="rule-details">
            <span class="rule-msg">Format Selected: ${deck.format}</span>
          </div>
        </div>
      `;

      checklistContainer.innerHTML = html;
    }

    modalScrim.style.display = 'flex';
  }

  /**
   * Opens the Deck Completion / Missing Cards Shopping List Modal
   */
  function openShoppingListModal() {
    const deck = window.getActiveDeck ? window.getActiveDeck() : (window.state?.decks?.[0]);
    if (!deck) return;

    const data = calculateShoppingList(deck);
    const modalScrim = document.getElementById('deck-shopping-modal-scrim');
    const titleEl = document.getElementById('deck-shopping-modal-title');
    const progressEl = document.getElementById('deck-shopping-progress-bar');
    const percentEl = document.getElementById('deck-shopping-percent-text');
    const costEl = document.getElementById('deck-shopping-cost-val');
    const countEl = document.getElementById('deck-shopping-count-val');
    const listEl = document.getElementById('deck-shopping-items-list');

    if (!modalScrim) return;

    if (titleEl) titleEl.textContent = `${deck.name} — Shopping & Completion`;
    if (progressEl) progressEl.style.width = `${data.completionRate}%`;
    if (percentEl) percentEl.textContent = `${data.completionRate}% Owned (${data.ownedCount}/${data.totalDeckCards} Cards)`;
    if (costEl && window.formatPrice) costEl.textContent = window.formatPrice(data.estCostUSD);
    if (countEl) countEl.textContent = `${data.missingCards.reduce((acc, c) => acc + c.missingQty, 0)} Needed`;

    if (listEl) {
      if (data.missingCards.length === 0) {
        listEl.innerHTML = `
          <div style="padding: 32px 16px; text-align: center; color: var(--md-sys-color-primary);">
            <div style="font-size: 1.1rem; font-weight: 700; margin-bottom: 4px;">Collection Complete!</div>
            <div style="font-size: 0.82rem; color: var(--md-sys-color-on-surface-variant);">You own 100% of the cards needed to build this deck.</div>
          </div>
        `;
      } else {
        let html = '';
        data.missingCards.forEach(item => {
          const imgUrl = item.art_crop_url || item.image_url || 'logo.svg';
          const priceFormatted = window.formatPrice ? window.formatPrice(item.totalCost) : `$${item.totalCost.toFixed(2)}`;
          html += `
            <div class="shopping-list-item">
              <img src="${imgUrl}" alt="${item.name}" class="shopping-item-thumb" onerror="this.src='logo.svg'">
              <div class="shopping-item-info">
                <div class="shopping-item-name">${item.name}</div>
                <div class="shopping-item-sub">${item.setCode} #${item.collectorNumber} · Need ${item.missingQty}x (${item.ownedQty}x owned)</div>
              </div>
              <div class="shopping-item-price">${priceFormatted}</div>
            </div>
          `;
        });
        listEl.innerHTML = html;
      }
    }

    modalScrim.style.display = 'flex';
  }

  // Setup Event Listeners
  document.addEventListener('DOMContentLoaded', () => {
    const btnDeckLegality = document.getElementById('btn-deck-legality');
    const btnDeckShopping = document.getElementById('btn-deck-shopping');
    const btnCloseLegality = document.getElementById('btn-close-deck-legality');
    const btnCloseShopping = document.getElementById('btn-close-deck-shopping');

    btnDeckLegality?.addEventListener('click', openLegalityModal);
    btnDeckShopping?.addEventListener('click', openShoppingListModal);

    btnCloseLegality?.addEventListener('click', () => {
      const scrim = document.getElementById('deck-legality-modal-scrim');
      if (scrim) scrim.style.display = 'none';
    });

    btnCloseShopping?.addEventListener('click', () => {
      const scrim = document.getElementById('deck-shopping-modal-scrim');
      if (scrim) scrim.style.display = 'none';
    });

    // Copy actions in Shopping List Modal
    document.getElementById('btn-copy-tcgplayer')?.addEventListener('click', () => {
      const deck = window.getActiveDeck ? window.getActiveDeck() : (window.state?.decks?.[0]);
      const data = calculateShoppingList(deck);
      const text = data.missingCards.map(c => `${c.missingQty} ${c.name}`).join('\n');
      navigator.clipboard?.writeText(text);
      if (window.showToast) window.showToast('Copied TCGplayer Mass Entry list to clipboard!');
    });

    document.getElementById('btn-copy-cardmarket')?.addEventListener('click', () => {
      const deck = window.getActiveDeck ? window.getActiveDeck() : (window.state?.decks?.[0]);
      const data = calculateShoppingList(deck);
      const text = data.missingCards.map(c => `${c.missingQty} ${c.name} (${c.setCode})`).join('\n');
      navigator.clipboard?.writeText(text);
      if (window.showToast) window.showToast('Copied Cardmarket Wants list to clipboard!');
    });

    // Re-validate on deck changes or card tag changes
    window.addEventListener('manaforge:deck-changed', updateDeckHeaderPills);
    window.addEventListener('manaforge:currency-changed', updateDeckHeaderPills);

    setTimeout(updateDeckHeaderPills, 400);
  });

  // Global exports
  window.validateDeckLegality = validateDeckLegality;
  calculateShoppingList = calculateShoppingList;
  window.calculateShoppingList = calculateShoppingList;
  window.updateDeckHeaderPills = updateDeckHeaderPills;
  window.openLegalityModal = openLegalityModal;
  window.openShoppingListModal = openShoppingListModal;

})();
