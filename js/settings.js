// Manaforge Prototype: Settings & Preferences Module (Dedicated Screen View)
// Manages application preferences: currency, pricing sources, offline storage & sync,
// catalog display defaults, haptics, and format rules.

(function() {
  'use strict';

  function getAppState() {
    if (typeof state !== 'undefined' && state) return state;
    if (typeof window !== 'undefined' && window.state) return window.state;
    return null;
  }

  function initSettingsState() {
    const s = getAppState();
    if (!s) return;
    if (s.defaultDeckView === undefined) s.defaultDeckView = 'arena';
    if (s.hapticsEnabled === undefined) s.hapticsEnabled = true;
    if (s.defaultFormat === undefined) s.defaultFormat = 'commander';
    if (s.strictColorIdentity === undefined) s.strictColorIdentity = true;
    if (s.foilShimmerEnabled === undefined) s.foilShimmerEnabled = true;
    if (s.wifiOnlyHighRes === undefined) s.wifiOnlyHighRes = false;
  }

  function renderSettingsScreen() {
    initSettingsState();
    const appState = getAppState();

    // 1. Currency & Pricing
    const currentCurrency = appState?.currency || 'USD';
    const currencyPill = document.getElementById('currency-toggle-pill');
    if (currencyPill) {
      currencyPill.querySelectorAll('.currency-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.currency === currentCurrency);
      });
    }

    const priceSourceSelect = document.getElementById('settings-price-source-select');
    if (priceSourceSelect) {
      priceSourceSelect.value = window.state?.priceSource || 'tcgplayer';
    }

    // 2. Storage & Sync
    const statusDot = document.getElementById('settings-powersync-dot');
    const statusLabel = document.getElementById('settings-powersync-label');
    const status = window.state?.powerSyncStatus || 'synced';
    if (statusDot) {
      statusDot.className = `sync-dot ${status}`;
      if (status === 'synced') statusDot.style.background = '#4CAF50';
      else if (status === 'syncing') statusDot.style.background = '#2196F3';
      else statusDot.style.background = '#FF9800';
    }
    if (statusLabel) {
      statusLabel.textContent = status === 'synced' ? 'Online & Synchronized' : (status === 'syncing' ? 'Syncing Changes...' : 'Offline Mode');
    }

    const cacheStats = document.getElementById('settings-cache-stats');
    if (cacheStats) {
      const count = window.state?.imageCacheCount || 1248;
      cacheStats.textContent = `${count} images (186.4 MB)`;
    }

    // 3. Catalog & Search Defaults
    const uniqueCheck = document.getElementById('settings-unique-default');
    if (uniqueCheck) {
      uniqueCheck.checked = (window.state?.searchUniqueMode !== 'prints');
    }

    const foilShimmerCheck = document.getElementById('settings-foil-shimmer');
    if (foilShimmerCheck) {
      foilShimmerCheck.checked = Boolean(window.state?.foilShimmerEnabled);
    }

    const wifiCheck = document.getElementById('settings-wifi-only');
    if (wifiCheck) {
      wifiCheck.checked = Boolean(window.state?.wifiOnlyHighRes);
    }

    // 4. Haptics & Gestures
    const hapticsCheck = document.getElementById('settings-haptics-toggle');
    if (hapticsCheck) {
      hapticsCheck.checked = Boolean(window.state?.hapticsEnabled);
    }

    // 5. Deck Builder & Rules
    const defaultDeckViewSelect = document.getElementById('settings-default-deck-view');
    if (defaultDeckViewSelect) {
      defaultDeckViewSelect.value = window.state?.defaultDeckView || 'arena';
    }

    const formatSelect = document.getElementById('settings-default-format');
    if (formatSelect) {
      formatSelect.value = window.state?.defaultFormat || 'commander';
    }

    const strictIdentityCheck = document.getElementById('settings-strict-identity');
    if (strictIdentityCheck) {
      strictIdentityCheck.checked = Boolean(window.state?.strictColorIdentity);
    }
  }

  function setupSettingsEventListeners() {
    // Top App Bar Settings Button switches to view-settings screen
    const btnOpenSettings = document.getElementById('btn-open-settings');
    if (btnOpenSettings) {
      btnOpenSettings.addEventListener('click', () => {
        if (window.switchTab) window.switchTab('view-settings');
      });
    }

    // Currency Switcher within Settings Screen
    const currencyPill = document.getElementById('currency-toggle-pill');
    if (currencyPill) {
      currencyPill.addEventListener('click', (e) => {
        const btn = e.target.closest('.currency-btn');
        if (!btn || !btn.dataset.currency) return;
        const currency = btn.dataset.currency;

        currencyPill.querySelectorAll('.currency-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (window.setCurrency) {
          window.setCurrency(currency);
        }

        const priceSelect = document.getElementById('settings-price-source-select');
        if (priceSelect) {
          if (currency === 'EUR') priceSelect.value = 'cardmarket';
          else if (currency === 'TIX') priceSelect.value = 'cardhoarder';
          else priceSelect.value = 'tcgplayer';
        }

        if (window.showToast) {
          const sourceName = currency === 'USD' ? 'TCGplayer Market' : (currency === 'EUR' ? 'Cardmarket Trend' : 'Cardhoarder MTGO');
          window.showToast(`Switched active currency to ${currency} (${sourceName})`);
        }
      });
    }

    // Price Source Dropdown
    const priceSourceSelect = document.getElementById('settings-price-source-select');
    if (priceSourceSelect) {
      priceSourceSelect.addEventListener('change', () => {
        const val = priceSourceSelect.value;
        if (window.state) window.state.priceSource = val;
        let mappedCurrency = 'USD';
        if (val === 'cardmarket') mappedCurrency = 'EUR';
        else if (val === 'cardhoarder') mappedCurrency = 'TIX';

        if (window.setCurrency) window.setCurrency(mappedCurrency);

        const pill = document.getElementById('currency-toggle-pill');
        if (pill) {
          pill.querySelectorAll('.currency-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.currency === mappedCurrency);
          });
        }
        if (window.showToast) {
          window.showToast(`Updated pricing source to ${val.toUpperCase()} (${mappedCurrency})`);
        }
      });
    }

    // Sync when currency changes externally
    window.addEventListener('manaforge:currency-changed', (e) => {
      const currency = e.detail?.currency || window.state?.currency || 'USD';
      if (priceSourceSelect) {
        if (currency === 'EUR') priceSourceSelect.value = 'cardmarket';
        else if (currency === 'TIX') priceSourceSelect.value = 'cardhoarder';
        else priceSourceSelect.value = 'tcgplayer';
      }
      const pill = document.getElementById('currency-toggle-pill');
      if (pill) {
        pill.querySelectorAll('.currency-btn').forEach(b => {
          b.classList.toggle('active', b.dataset.currency === currency);
        });
      }
    });

    // Clear cache
    const btnClearCache = document.getElementById('settings-btn-clear-cache');
    if (btnClearCache) {
      btnClearCache.addEventListener('click', () => {
        if (window.state) {
          window.state.imageCacheCount = 0;
        }
        const cacheStats = document.getElementById('settings-cache-stats');
        if (cacheStats) cacheStats.textContent = '0 high-res images (0 MB)';
        if (window.showToast) {
          window.showToast('Card image cache cleared');
        }
      });
    }

    // Unique Cards Default Switch
    const uniqueCheck = document.getElementById('settings-unique-default');
    if (uniqueCheck) {
      uniqueCheck.addEventListener('change', () => {
        const val = uniqueCheck.checked ? 'cards' : 'prints';
        if (window.state) window.state.searchUniqueMode = val;
        const mainUniqueCheck = document.getElementById('toggle-unique-cards');
        if (mainUniqueCheck) {
          mainUniqueCheck.checked = (val === 'cards');
          mainUniqueCheck.dispatchEvent(new Event('change'));
        }
        if (window.showToast) {
          window.showToast(`Search display default: ${val === 'cards' ? 'Collapse Unique Cards' : 'Show All Printings'}`);
        }
      });
    }

    // Foil shimmer
    const foilCheck = document.getElementById('settings-foil-shimmer');
    if (foilCheck) {
      foilCheck.addEventListener('change', () => {
        const val = foilCheck.checked;
        if (window.state) window.state.foilShimmerEnabled = val;
        document.body.classList.toggle('no-foil-shimmer', !val);
        if (window.showToast) {
          window.showToast(`Foil holographic shimmer: ${val ? 'Enabled' : 'Disabled'}`);
        }
      });
    }

    // Haptics toggle
    const hapticsCheck = document.getElementById('settings-haptics-toggle');
    if (hapticsCheck) {
      hapticsCheck.addEventListener('change', () => {
        const val = hapticsCheck.checked;
        if (window.state) window.state.hapticsEnabled = val;
        if (val && window.triggerHaptic) window.triggerHaptic('medium');
        if (window.showToast) {
          window.showToast(`Tactile vibration feedback: ${val ? 'Enabled' : 'Disabled'}`);
        }
      });
    }

    // Default deck view select
    const defaultDeckViewSelect = document.getElementById('settings-default-deck-view');
    if (defaultDeckViewSelect) {
      defaultDeckViewSelect.addEventListener('change', () => {
        const val = defaultDeckViewSelect.value;
        const appState = getAppState();
        if (appState) {
          appState.defaultDeckView = val;
          appState.activeDeckMode = val;
        }
        if (window.setDeckMode) {
          window.setDeckMode(val);
        }
        if (window.showToast) {
          window.showToast(`Default deck view set to ${val === 'arena' ? 'Board' : 'List'}`);
        }
      });
    }

    // Format select
    const formatSelect = document.getElementById('settings-default-format');
    if (formatSelect) {
      formatSelect.addEventListener('change', () => {
        const val = formatSelect.value;
        if (window.state) window.state.defaultFormat = val;
        if (window.showToast) {
          window.showToast(`Default deck format set to ${val.toUpperCase()}`);
        }
      });
    }

    // Strict identity
    const strictIdentityCheck = document.getElementById('settings-strict-identity');
    if (strictIdentityCheck) {
      strictIdentityCheck.addEventListener('change', () => {
        const val = strictIdentityCheck.checked;
        if (window.state) window.state.strictColorIdentity = val;
        if (window.showToast) {
          window.showToast(`Strict Commander color identity: ${val ? 'Enabled' : 'Disabled'}`);
        }
      });
    }
  }

  // Auto-init on DOMContentLoaded or immediate
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setupSettingsEventListeners();
      renderSettingsScreen();
    });
  } else {
    setupSettingsEventListeners();
    renderSettingsScreen();
  }

  window.renderSettingsScreen = renderSettingsScreen;

})();
