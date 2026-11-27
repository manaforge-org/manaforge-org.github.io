// Manaforge Prototype: Financial Analytics, Currency Switcher, Portfolio Trends & In-Person Trade Calculator

(function() {
  'use strict';

  // Sample Daily Price Changes for Portfolio Trends
  const SAMPLE_MOVERS = [
    { cardId: "card_the_one_ring", name: "The One Ring", setCode: "LTR", changePct: 16.7, changeVal: 12.50, isPositive: true, art: "https://cards.scryfall.io/art_crop/front/a/7/a73297d2-580c-4174-a427-265f6916d09f.jpg" },
    { cardId: "card_murktide", name: "Murktide Regent", setCode: "MH2", changePct: 11.4, changeVal: 3.20, isPositive: true, art: "https://cards.scryfall.io/art_crop/front/2/0/20c4aae1-7665-4df7-bd51-a1d95bf8a17d.jpg" },
    { cardId: "card_ragavan", name: "Ragavan, Nimble Pilferer", setCode: "MH2", changePct: 8.5, changeVal: 4.10, isPositive: true, art: "https://cards.scryfall.io/art_crop/front/a/9/a9738cda-adb1-47fb-9f4c-ecd930228c4d.jpg" },
    { cardId: "card_sheoldred", name: "Sheoldred, the Apocalypse", setCode: "DMU", changePct: -4.8, changeVal: -4.00, isPositive: false, art: "https://cards.scryfall.io/art_crop/front/d/6/d67be074-cdd4-41d9-ac89-0a0456c4e4b2.jpg" },
    { cardId: "card_force_of_will", name: "Force of Will", setCode: "DMR", changePct: -3.2, changeVal: -2.20, isPositive: false, art: "https://cards.scryfall.io/art_crop/front/8/9/89f612d6-7c59-4a7b-a87d-45f789e88ba5.jpg" }
  ];

  // ============================================================
  // MULTI-CURRENCY & PRICE SOURCE SWITCHER
  // ============================================================
  function updateGlobalHeaderValuation() {
    const valEl = document.getElementById('global-card-val');
    if (!valEl) return;
    const baseUsd = 9754.20;
    if (window.formatPrice) {
      valEl.textContent = window.formatPrice(baseUsd);
    }
  }

  function setupCurrencySwitcher() {
    const toggleContainer = document.getElementById('currency-toggle-pill');
    if (!toggleContainer) return;

    toggleContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.currency-btn');
      if (!btn || !btn.dataset.currency) return;

      const currency = btn.dataset.currency;
      toggleContainer.querySelectorAll('.currency-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (window.setCurrency) {
        window.setCurrency(currency);
      }

      updateGlobalHeaderValuation();
      if (window.showToast) {
        const sourceName = currency === 'USD' ? 'TCGplayer Market' : (currency === 'EUR' ? 'Cardmarket Trend' : 'Cardhoarder MTGO');
        window.showToast(`Switched active currency to ${currency} (${sourceName})`);
      }
    });

    window.addEventListener('manaforge:currency-changed', () => {
      updateGlobalHeaderValuation();
    });
  }

  // ============================================================
  // COLLECTION PORTFOLIO TRENDS & DAILY GAINERS / LOSERS
  // ============================================================
  function openPortfolioModal() {
    const scrim = document.getElementById('portfolio-modal-scrim');
    if (!scrim) return;

    // Render Movers List
    const gainersList = document.getElementById('portfolio-gainers-list');
    const losersList = document.getElementById('portfolio-losers-list');

    if (gainersList) {
      let html = '';
      SAMPLE_MOVERS.filter(m => m.isPositive).forEach(m => {
        const changeFormatted = window.formatPrice ? window.formatPrice(m.changeVal) : `+$${m.changeVal.toFixed(2)}`;
        html += `
          <div class="portfolio-mover-row">
            <img src="${m.art}" alt="${m.name}" class="mover-thumb" onerror="this.src='logo.svg'">
            <div class="mover-info">
              <span class="mover-name">${m.name}</span>
              <span class="mover-set">${m.setCode}</span>
            </div>
            <div class="mover-stat positive">
              <span class="mover-pct">+${m.changePct}%</span>
              <span class="mover-val">+${changeFormatted}</span>
            </div>
          </div>
        `;
      });
      gainersList.innerHTML = html;
    }

    if (losersList) {
      let html = '';
      SAMPLE_MOVERS.filter(m => !m.isPositive).forEach(m => {
        const changeFormatted = window.formatPrice ? window.formatPrice(Math.abs(m.changeVal)) : `-$${Math.abs(m.changeVal).toFixed(2)}`;
        html += `
          <div class="portfolio-mover-row">
            <img src="${m.art}" alt="${m.name}" class="mover-thumb" onerror="this.src='logo.svg'">
            <div class="mover-info">
              <span class="mover-name">${m.name}</span>
              <span class="mover-set">${m.setCode}</span>
            </div>
            <div class="mover-stat negative">
              <span class="mover-pct">${m.changePct}%</span>
              <span class="mover-val">-${changeFormatted}</span>
            </div>
          </div>
        `;
      });
      losersList.innerHTML = html;
    }

    scrim.style.display = 'flex';
  }

  // ============================================================
  // IN-PERSON TRADE CALCULATOR
  // ============================================================
  const tradeState = {
    sideA: [
      { id: "card_stp", name: "Swords to Plowshares", count: 2, price: 1.85, setCode: "DMR" },
      { id: "card_force_of_will", name: "Force of Will", count: 1, price: 68.00, setCode: "DMR" },
      { id: "card_counterspell", name: "Counterspell", count: 4, price: 2.50, setCode: "MH2" }
    ],
    sideB: [
      { id: "card_the_one_ring", name: "The One Ring", count: 1, price: 75.00, setCode: "LTR" },
      { id: "card_dark_rit", name: "Dark Ritual", count: 1, price: 4.50, setCode: "DMR" }
    ]
  };

  function calculateTradeTotals() {
    let totalA = 0;
    tradeState.sideA.forEach(item => totalA += (item.price * item.count));
    let totalB = 0;
    tradeState.sideB.forEach(item => totalB += (item.price * item.count));

    const diff = totalA - totalB;
    return { totalA, totalB, diff };
  }

  function renderTradeLists() {
    const listA = document.getElementById('trade-side-a-list');
    const listB = document.getElementById('trade-side-b-list');
    const totalAEl = document.getElementById('trade-total-a');
    const totalBEl = document.getElementById('trade-total-b');
    const diffEl = document.getElementById('trade-diff-summary');
    const balanceFill = document.getElementById('trade-balance-fill');

    if (!listA || !listB) return;

    const { totalA, totalB, diff } = calculateTradeTotals();

    // Side A List
    let htmlA = '';
    tradeState.sideA.forEach((item, idx) => {
      const lineCost = item.price * item.count;
      htmlA += `
        <div class="trade-card-row">
          <div class="trade-card-name">
            <b>${item.count}x</b> ${item.name}
            <span class="trade-card-set">${item.setCode}</span>
          </div>
          <div class="trade-card-price">${window.formatPrice ? window.formatPrice(lineCost) : `$${lineCost.toFixed(2)}`}</div>
          <button class="trade-remove-btn" data-side="A" data-index="${idx}" title="Remove card">&times;</button>
        </div>
      `;
    });
    listA.innerHTML = htmlA || '<div class="trade-empty">No cards added to your offer.</div>';

    // Side B List
    let htmlB = '';
    tradeState.sideB.forEach((item, idx) => {
      const lineCost = item.price * item.count;
      htmlB += `
        <div class="trade-card-row">
          <div class="trade-card-name">
            <b>${item.count}x</b> ${item.name}
            <span class="trade-card-set">${item.setCode}</span>
          </div>
          <div class="trade-card-price">${window.formatPrice ? window.formatPrice(lineCost) : `$${lineCost.toFixed(2)}`}</div>
          <button class="trade-remove-btn" data-side="B" data-index="${idx}" title="Remove card">&times;</button>
        </div>
      `;
    });
    listB.innerHTML = htmlB || '<div class="trade-empty">No cards added to partner\'s offer.</div>';

    if (totalAEl) totalAEl.textContent = window.formatPrice ? window.formatPrice(totalA) : `$${totalA.toFixed(2)}`;
    if (totalBEl) totalBEl.textContent = window.formatPrice ? window.formatPrice(totalB) : `$${totalB.toFixed(2)}`;

    // Fairness meter & Difference
    if (diffEl) {
      if (Math.abs(diff) < 1.00) {
        diffEl.className = 'trade-diff-badge fair';
        diffEl.textContent = `Fair Trade (Within ${window.formatPrice ? window.formatPrice(1.00) : '$1.00'})`;
      } else if (diff > 0) {
        diffEl.className = 'trade-diff-badge give';
        diffEl.textContent = `You are giving ${window.formatPrice ? window.formatPrice(diff) : `$${diff.toFixed(2)}`} more in value`;
      } else {
        diffEl.className = 'trade-diff-badge get';
        diffEl.textContent = `You are receiving ${window.formatPrice ? window.formatPrice(Math.abs(diff)) : `$${Math.abs(diff).toFixed(2)}`} more in value`;
      }
    }

    if (balanceFill) {
      const totalSum = totalA + totalB;
      const pctA = totalSum > 0 ? (totalA / totalSum) * 100 : 50;
      balanceFill.style.width = `${pctA}%`;
    }
  }

  function openTradeModal() {
    const scrim = document.getElementById('trade-modal-scrim');
    if (!scrim) return;
    renderTradeLists();
    scrim.style.display = 'flex';
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupCurrencySwitcher();

    // Portfolio modal triggers
    document.getElementById('btn-open-portfolio')?.addEventListener('click', openPortfolioModal);
    document.getElementById('btn-close-portfolio')?.addEventListener('click', () => {
      const scrim = document.getElementById('portfolio-modal-scrim');
      if (scrim) scrim.style.display = 'none';
    });

    // Trade modal triggers
    document.getElementById('btn-open-trade-calc')?.addEventListener('click', openTradeModal);
    document.getElementById('btn-close-trade')?.addEventListener('click', () => {
      const scrim = document.getElementById('trade-modal-scrim');
      if (scrim) scrim.style.display = 'none';
    });

    // Remove buttons in trade lists
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.trade-remove-btn');
      if (!btn) return;
      const side = btn.dataset.side;
      const index = parseInt(btn.dataset.index, 10);
      if (side === 'A') {
        tradeState.sideA.splice(index, 1);
      } else if (side === 'B') {
        tradeState.sideB.splice(index, 1);
      }
      renderTradeLists();
    });

    // Add card to trade sides
    document.getElementById('btn-add-trade-card-a')?.addEventListener('click', () => {
      const sample = window.SAMPLE_CARDS ? window.SAMPLE_CARDS[Math.floor(Math.random() * window.SAMPLE_CARDS.length)] : null;
      if (sample) {
        tradeState.sideA.push({
          id: sample.id,
          name: sample.name,
          count: 1,
          price: sample.price_usd || 5.0,
          setCode: (sample.set_code || 'SET').toUpperCase()
        });
        renderTradeLists();
      }
    });

    document.getElementById('btn-add-trade-card-b')?.addEventListener('click', () => {
      const sample = window.SAMPLE_CARDS ? window.SAMPLE_CARDS[Math.floor(Math.random() * window.SAMPLE_CARDS.length)] : null;
      if (sample) {
        tradeState.sideB.push({
          id: sample.id,
          name: sample.name,
          count: 1,
          price: sample.price_usd || 5.0,
          setCode: (sample.set_code || 'SET').toUpperCase()
        });
        renderTradeLists();
      }
    });

    // Complete trade
    document.getElementById('btn-complete-trade')?.addEventListener('click', () => {
      if (window.showToast) {
        window.showToast('Trade finalized! Collection inventory successfully updated.');
      }
      const scrim = document.getElementById('trade-modal-scrim');
      if (scrim) scrim.style.display = 'none';
    });

    // Re-render trade lists when currency changes
    window.addEventListener('manaforge:currency-changed', () => {
      renderTradeLists();
    });
  });

  // Global exports
  window.openPortfolioModal = openPortfolioModal;
  window.openTradeModal = openTradeModal;

})();
