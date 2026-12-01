// Manaforge Prototype: Main Orchestration, Navigation & Device Frame Mode

document.addEventListener('DOMContentLoaded', () => {
  // ============================================================
  // DEVICE MODE SWITCHER (MOBILE PHONE VS RESPONSIVE WEB)
  // ============================================================
  const screenWrapper = document.getElementById('screen-wrapper');
  const btnDeviceWeb = document.getElementById('btn-device-web');
  const btnDeviceMobile = document.getElementById('btn-device-mobile');
  const btnDeviceRotate = document.getElementById('btn-device-rotate');
  const deviceOrientationLabel = document.getElementById('device-orientation-label');
  const viewportHost = document.querySelector('.flutter-viewport-host');

  // Check if deployed to GitHub Pages or running in standalone mode (for real end devices)
  const isDeployed = document.body.dataset.deployed === 'true'
    || document.body.classList.contains('standalone-mode')
    || window.location.hostname.endsWith('github.io')
    || window.location.hostname.includes('pages.dev')
    || new URLSearchParams(window.location.search).has('standalone')
    || new URLSearchParams(window.location.search).get('frame') === 'false';

  function setLandscapeMode(isLandscape) {
    if (isLandscape) {
      screenWrapper?.classList.add('landscape-mode');
      document.body.classList.add('landscape-mode');
      btnDeviceRotate?.classList.add('active');
      if (deviceOrientationLabel) deviceOrientationLabel.textContent = 'Portrait';
    } else {
      screenWrapper?.classList.remove('landscape-mode');
      document.body.classList.remove('landscape-mode');
      btnDeviceRotate?.classList.remove('active');
      if (deviceOrientationLabel) deviceOrientationLabel.textContent = 'Landscape';
    }
    window.dispatchEvent(new Event('resize'));
  }

  function updateResponsiveMode() {
    const isMobileWidth = window.matchMedia('(max-width: 768px)').matches;
    const isLandscapeShallow = window.innerWidth > window.innerHeight && window.innerHeight < 600;
    const isMobile = isMobileWidth || isLandscapeShallow;
    state.deviceMode = isMobile ? 'mobile' : 'web';
    if (isMobile) {
      screenWrapper?.classList.remove('web-mode');
      screenWrapper?.classList.add('mobile-mode');
      document.body.classList.add('mobile-mode');
      btnDeviceMobile?.classList.add('active');
      btnDeviceWeb?.classList.remove('active');
      if (isLandscapeShallow) {
        document.body.classList.add('landscape-mode');
        screenWrapper?.classList.add('landscape-mode');
      } else {
        document.body.classList.remove('landscape-mode');
        screenWrapper?.classList.remove('landscape-mode');
      }
    } else {
      screenWrapper?.classList.remove('mobile-mode');
      screenWrapper?.classList.remove('landscape-mode');
      screenWrapper?.classList.add('web-mode');
      document.body.classList.remove('mobile-mode');
      document.body.classList.remove('landscape-mode');
      btnDeviceWeb?.classList.add('active');
      btnDeviceMobile?.classList.remove('active');
    }
  }

  if (isDeployed) {
    document.body.classList.add('standalone-mode');
    document.body.dataset.deployed = 'true';
    if (viewportHost) viewportHost.style.display = 'none';
    updateResponsiveMode();
    window.addEventListener('resize', updateResponsiveMode);
    window.addEventListener('orientationchange', () => {
      setTimeout(updateResponsiveMode, 100);
    });
  }

  btnDeviceWeb?.addEventListener('click', () => {
    state.deviceMode = "web";
    btnDeviceWeb.classList.add('active');
    btnDeviceMobile?.classList.remove('active');
    if (btnDeviceRotate) btnDeviceRotate.style.display = 'none';
    setLandscapeMode(false);
    screenWrapper?.classList.remove('mobile-mode');
    screenWrapper?.classList.add('web-mode');
    document.body.classList.remove('mobile-mode');
  });

  btnDeviceMobile?.addEventListener('click', () => {
    state.deviceMode = "mobile";
    btnDeviceMobile.classList.add('active');
    btnDeviceWeb?.classList.remove('active');
    if (btnDeviceRotate) btnDeviceRotate.style.display = 'inline-flex';
    screenWrapper?.classList.remove('web-mode');
    screenWrapper?.classList.add('mobile-mode');
    document.body.classList.add('mobile-mode');
  });

  btnDeviceRotate?.addEventListener('click', () => {
    const isCurrentlyLandscape = screenWrapper?.classList.contains('landscape-mode');
    setLandscapeMode(!isCurrentlyLandscape);
  });

  // ============================================================
  // NAVIGATION (NavigationRail & NavigationBar)
  // ============================================================
  const railDests = document.querySelectorAll('.nav-rail-destination');
  const barDests = document.querySelectorAll('.nav-bar-destination');
  const viewContents = document.querySelectorAll('.scaffold-view-content');
  const appBarTitle = document.getElementById('app-bar-title-text');

  const tabTitles = {
    'view-home': 'Home',
    'view-search': 'Cards',
    'view-collection': 'Binders',
    'view-deckbuilder': 'Deck Builder',
    'view-settings': 'Settings'
  };

  function switchTab(targetId) {
    state.activeTab = targetId;
    railDests.forEach(btn => btn.classList.toggle('active', btn.dataset.target === targetId));
    barDests.forEach(btn => btn.classList.toggle('active', btn.dataset.target === targetId));
    viewContents.forEach(sec => sec.classList.toggle('active', sec.id === targetId));
    if (appBarTitle) appBarTitle.textContent = tabTitles[targetId] || 'Manaforge';

    if (targetId === 'view-deckbuilder' && state.deckScreenMode === 'workspace') {
      document.body.classList.add('deck-workspace-active');
      document.getElementById('flutter-scaffold')?.classList.add('deck-workspace-active');
    } else {
      document.body.classList.remove('deck-workspace-active');
      document.getElementById('flutter-scaffold')?.classList.remove('deck-workspace-active');
    }

    if (targetId === 'view-home') {
      if (window.renderHomeView) window.renderHomeView();
    } else if (targetId === 'view-settings') {
      if (window.renderSettingsScreen) window.renderSettingsScreen();
    } else if (targetId === 'view-deckbuilder') {
      const overviewScreen = document.getElementById('deck-screen-overview');
      const workspaceScreen = document.getElementById('deck-screen-workspace');
      if (state.deckScreenMode === 'workspace') {
        if (overviewScreen) overviewScreen.style.display = 'none';
        if (workspaceScreen) workspaceScreen.style.display = 'flex';
        if (window.renderDeckBuilder) window.renderDeckBuilder();
      } else {
        if (workspaceScreen) workspaceScreen.style.display = 'none';
        if (overviewScreen) overviewScreen.style.display = 'flex';
        if (window.renderDecksOverview) window.renderDecksOverview();
      }
    } else if (targetId === 'view-collection') {
      const overviewScreen = document.getElementById('binder-screen-overview');
      const viewerScreen = document.getElementById('binder-screen-viewer');
      if (state.binderScreenMode === 'viewer') {
        if (overviewScreen) overviewScreen.style.display = 'none';
        if (viewerScreen) viewerScreen.style.display = 'flex';
        if (window.renderCollection) window.renderCollection();
      } else {
        if (viewerScreen) viewerScreen.style.display = 'none';
        if (overviewScreen) overviewScreen.style.display = 'flex';
        if (window.renderBindersOverview) window.renderBindersOverview();
      }
    } else if (targetId === 'view-search') {
      if (window.renderSearchResults) window.renderSearchResults();
    }
  }

  railDests.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.target)));
  barDests.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.target)));

  window.switchTab = switchTab;

  // ============================================================
  // QUICK FILTERS TOGGLE HANDLERS (CARDS, SETS, BINDERS)
  // ============================================================
  function setupQuickFilterToggle(btnId, trackId) {
    const btn = document.getElementById(btnId);
    const track = document.getElementById(trackId);
    if (!btn || !track) return;

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const isCollapsed = track.classList.toggle('collapsed');
      btn.classList.toggle('active', !isCollapsed);
    });
  }

  setupQuickFilterToggle('btn-toggle-cards-quick-filters', 'cards-quick-filters-track');
  setupQuickFilterToggle('btn-toggle-set-quick-filters', 'set-quick-filters-track');
  setupQuickFilterToggle('btn-toggle-binder-quick-filters', 'binder-quick-filters-track');

  // Export globally
  window.switchTab = switchTab;

  // ============================================================
  // INITIAL BOOTSTRAP
  // ============================================================
  if (window.renderHomeView) window.renderHomeView();
  if (window.updateCriteriaAndRender) window.updateCriteriaAndRender();
  if (window.renderBindersOverview) window.renderBindersOverview();
  if (window.renderCollection) window.renderCollection();
  if (window.renderDecksOverview) window.renderDecksOverview();
  if (window.renderDeckBuilder) window.renderDeckBuilder();
});
