// Manaforge Prototype: Offline Sync Status & Offline Database / Cache Manager

(function() {
  'use strict';

  function getAppState() {
    return (typeof window !== 'undefined' && window.state) ? window.state : ((typeof state !== 'undefined') ? state : null);
  }

  function updateSyncPillUI() {
    const pill = document.getElementById('btn-powersync-status');
    const label = document.getElementById('powersync-status-label');
    if (!pill || !label) return;

    const appState = getAppState();
    const status = appState?.powerSyncStatus || 'synced';
    pill.className = `powersync-status-pill ${status}`;

    if (status === 'synced') {
      label.textContent = 'Synchronized';
    } else if (status === 'syncing') {
      label.textContent = 'Syncing Changes...';
    } else {
      label.textContent = 'Offline Mode';
    }
  }

  function openPowerSyncModal() {
    const scrim = document.getElementById('powersync-modal-scrim');
    if (!scrim) return;

    const statusBadge = document.getElementById('powersync-dialog-status-badge');
    const connectionStatus = document.getElementById('powersync-connection-status');
    const lastSyncTime = document.getElementById('powersync-last-sync-time');
    const dbCardsCount = document.getElementById('powersync-db-cards-count');
    const dbSize = document.getElementById('powersync-db-size');
    const imgCacheCount = document.getElementById('powersync-img-cache-count');
    const imgCacheSize = document.getElementById('powersync-img-cache-size');
    const offlineToggle = document.getElementById('powersync-offline-toggle');

    const appState = getAppState();
    const status = appState?.powerSyncStatus || 'synced';

    if (statusBadge) {
      statusBadge.className = `powersync-status-badge ${status}`;
      statusBadge.textContent = status === 'synced' ? 'Online & Synchronized' : (status === 'syncing' ? 'Syncing...' : 'Offline Mode');
    }

    if (connectionStatus) {
      connectionStatus.textContent = status === 'synced' ? 'Online' : (status === 'syncing' ? 'Syncing...' : 'Offline');
    }

    if (lastSyncTime) {
      const elapsedSec = Math.floor((Date.now() - (appState?.powerSyncLastSync || Date.now())) / 1000);
      lastSyncTime.textContent = elapsedSec < 10 ? 'Just now' : `${elapsedSec} seconds ago`;
    }

    if (dbCardsCount) dbCardsCount.textContent = '94,093 cards';
    if (dbSize) dbSize.textContent = '48.2 MB';
    if (imgCacheCount) imgCacheCount.textContent = `${appState?.imageCacheCount || 1248} images cached`;
    if (imgCacheSize) imgCacheSize.textContent = '186.4 MB';

    if (offlineToggle) {
      offlineToggle.checked = Boolean(appState?.isSimulatingOffline);
    }

    scrim.style.display = 'flex';
  }

  function forceResync() {
    const appState = getAppState();
    if (appState) {
      appState.powerSyncStatus = 'syncing';
      updateSyncPillUI();
    }

    const resyncBtn = document.getElementById('btn-powersync-resync');
    if (resyncBtn) {
      resyncBtn.disabled = true;
      resyncBtn.textContent = 'Synchronizing with cloud...';
    }

    setTimeout(() => {
      const stateObj = getAppState();
      if (stateObj) {
        stateObj.powerSyncStatus = 'synced';
        stateObj.powerSyncPendingCount = 0;
        stateObj.powerSyncLastSync = Date.now();
        updateSyncPillUI();
      }

      if (resyncBtn) {
        resyncBtn.disabled = false;
        resyncBtn.textContent = 'Force Resync Now';
      }

      openPowerSyncModal();
      if (window.showToast) {
        window.showToast('Successfully synchronized 94,093 cards and collection state!');
      }
    }, 1200);
  }

  function clearImageCache() {
    const appState = getAppState();
    if (appState) {
      appState.imageCacheCount = 0;
    }
    openPowerSyncModal();
    if (window.showToast) {
      window.showToast('Cleared local image cache (freed 186.4 MB).');
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    updateSyncPillUI();

    document.getElementById('btn-powersync-status')?.addEventListener('click', openPowerSyncModal);
    document.getElementById('btn-close-powersync')?.addEventListener('click', () => {
      const scrim = document.getElementById('powersync-modal-scrim');
      if (scrim) scrim.style.display = 'none';
    });

    document.getElementById('btn-powersync-resync')?.addEventListener('click', forceResync);
    document.getElementById('btn-clear-image-cache')?.addEventListener('click', clearImageCache);

    document.getElementById('powersync-offline-toggle')?.addEventListener('change', (e) => {
      const isOffline = e.target.checked;
      const appState = getAppState();
      if (appState) {
        appState.isSimulatingOffline = isOffline;
        appState.powerSyncStatus = isOffline ? 'offline' : 'synced';
        appState.powerSyncPendingCount = isOffline ? 4 : 0;
        updateSyncPillUI();
      }
      openPowerSyncModal();
      if (window.showToast) {
        window.showToast(isOffline ? 'Simulating offline mode' : 'Reconnected and synchronized with cloud');
      }
    });
  });

  window.openPowerSyncModal = openPowerSyncModal;
  window.updateSyncPillUI = updateSyncPillUI;

})();
