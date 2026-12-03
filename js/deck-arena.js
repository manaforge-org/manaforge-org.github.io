// Manaforge Prototype: Deck Builder 2D Arena Canvas & Custom Categories

document.addEventListener('DOMContentLoaded', () => {
  const selectDeck = document.getElementById('select-active-deck');
  const deckCountIndicator = document.getElementById('deck-count-indicator');
  const deckTotalValue = document.getElementById('deck-total-value');
  const btnModeList = document.getElementById('btn-mode-list');
  const btnModeArena = document.getElementById('btn-mode-arena');
  const selectDeckGroup = document.getElementById('select-deck-group');
  const selectDeckSort = document.getElementById('select-deck-sort');
  const deckListView = document.getElementById('deck-list-view');
  const deckArenaView = document.getElementById('deck-arena-view');
  const arenaCanvasMat = document.getElementById('arena-canvas-mat');
  const btnAddCustomGroup = document.getElementById('btn-add-custom-group');
  const zoomLevelDisplay = document.getElementById('arena-zoom-level');
  const btnZoomIn = document.getElementById('btn-arena-zoom-in');
  const btnZoomOut = document.getElementById('btn-arena-zoom-out');
  const btnZoomReset = document.getElementById('btn-arena-zoom-reset');

  const ARENA_CASCADE_STEP = 48; // Spacing ensures both card name bar (0-22px) and count badge (24-44px) are 100% visible
  const ARENA_CASCADE_START_Y = 80;

  // Active top layer (Hover & Tap/Click)
  let activeTopCardEl = null;
  let activeTopCardDc = null;

  function setActiveTopCard(cardEl, cardDc) {
    if (activeTopCardEl && activeTopCardEl !== cardEl) {
      activeTopCardEl.classList.remove('is-tapped-top');
      if (activeTopCardDc) {
        activeTopCardEl.style.zIndex = activeTopCardDc.zIndex || 10;
      }
    }
    document.querySelectorAll('.m3-arena-card.is-tapped-top').forEach(el => {
      if (el !== cardEl) {
        el.classList.remove('is-tapped-top');
        if (el.dataset.baseZ) el.style.zIndex = el.dataset.baseZ;
      }
    });

    if (cardEl) {
      cardEl.classList.add('is-tapped-top');
      cardEl.style.zIndex = 500;
      activeTopCardEl = cardEl;
      activeTopCardDc = cardDc || null;
    } else {
      if (activeTopCardEl) {
        activeTopCardEl.classList.remove('is-tapped-top');
        if (activeTopCardDc) {
          activeTopCardEl.style.zIndex = activeTopCardDc.zIndex || 10;
        }
      }
      activeTopCardEl = null;
      activeTopCardDc = null;
    }
  }

  // Dismiss elevated card when tapping anywhere on the screen outside a card
  window.addEventListener('pointerdown', (e) => {
    if (!activeTopCardEl) return;
    if (e.target.closest('.m3-arena-card') ||
        e.target.closest('.deck-quick-add-drawer') ||
        e.target.closest('.quick-add-cards-scroll') ||
        e.target.closest('.card-inspector-sheet') ||
        e.target.closest('.modal-scrim')) {
      return;
    }
    setActiveTopCard(null);
  }, true);

  window.addEventListener('touchstart', (e) => {
    if (!activeTopCardEl) return;
    if (e.target.closest('.m3-arena-card') ||
        e.target.closest('.deck-quick-add-drawer') ||
        e.target.closest('.quick-add-cards-scroll') ||
        e.target.closest('.card-inspector-sheet') ||
        e.target.closest('.modal-scrim')) {
      return;
    }
    setActiveTopCard(null);
  }, { capture: true, passive: true });

  document.addEventListener('click', (e) => {
    if (!activeTopCardEl) return;
    if (!e.target.closest('.m3-arena-card') &&
        !e.target.closest('.quick-add-cards-scroll') &&
        !e.target.closest('.deck-quick-add-drawer') &&
        !e.target.closest('.card-inspector-sheet') &&
        !e.target.closest('.modal-scrim')) {
      setActiveTopCard(null);
    }
  });



  function updateDeckSelectorDropdown() {
    const deck = getActiveDeck();
    const titleEl = document.getElementById('deck-workspace-title');
    if (titleEl && deck) {
      titleEl.textContent = deck.name;
      titleEl.title = `${deck.name} (${deck.format})`;
    }
    if (!selectDeck) return;
    selectDeck.innerHTML = '';
    state.decks.forEach(d => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = `${d.name} (${d.format})`;
      if (d.id === state.activeDeckId) opt.selected = true;
      selectDeck.appendChild(opt);
    });
  }

  selectDeck?.addEventListener('change', (e) => {
    state.activeDeckId = e.target.value;
    const deck = getActiveDeck();
    if (!deck.piles || deck.piles.length === 0) {
      organizeArenaByGrouping(state.deckGrouping);
    }
    renderDeckBuilder();
  });

  function updateCustomGroupBtnVisibility() {
    if (btnAddCustomGroup) {
      btnAddCustomGroup.style.display = state.deckGrouping === 'custom' ? 'inline-flex' : 'none';
    }
  }

  if (selectDeckGroup) {
    selectDeckGroup.value = state.deckGrouping;
    selectDeckGroup.addEventListener('change', (e) => {
      state.deckGrouping = e.target.value;
      if (state.deckGrouping === 'custom') {
        initDeckCustomGroups(getActiveDeck());
      }
      updateCustomGroupBtnVisibility();
      organizeArenaByGrouping(state.deckGrouping);
      renderDeckBuilder();
      const label = selectDeckGroup.options[selectDeckGroup.selectedIndex].text.replace('Group: ', '');
      showToast(`Grouped by ${label}`);
    });
  }

  updateCustomGroupBtnVisibility();

  if (selectDeckSort) {
    selectDeckSort.value = state.deckSorting;
    selectDeckSort.addEventListener('change', (e) => {
      state.deckSorting = e.target.value;
      renderDeckBuilder();
      const label = selectDeckSort.options[selectDeckSort.selectedIndex].text.replace('Sort: ', '');
      showToast(`Sorted by ${label}`);
    });
  }

  btnModeList?.addEventListener('click', () => setDeckMode('list'));
  btnModeArena?.addEventListener('click', () => setDeckMode('arena'));

  function setDeckMode(mode) {
    state.activeDeckMode = mode;
    btnModeList?.classList.toggle('active', mode === 'list');
    btnModeArena?.classList.toggle('active', mode === 'arena');
    deckListView?.classList.toggle('active', mode === 'list');
    deckArenaView?.classList.toggle('active', mode === 'arena');

    if (mode === 'arena') {
      if (window.setQuickAddDrawerOpen) {
        window.setQuickAddDrawerOpen(false);
      }
      renderArenaBoard();
    } else {
      if (window.renderListView) window.renderListView();
    }
  }

  // Set initial view mode based on preference
  setDeckMode(state.defaultDeckView || state.activeDeckMode || 'arena');

  // Initialize custom categories if deck does not have them
  function initDeckCustomGroups(deck) {
    if (!deck.customGroups || deck.customGroups.length === 0) {
      deck.customGroups = [
        { id: "cg_threats", name: "Core Threats & Wincons" },
        { id: "cg_spells", name: "Interaction & Removal" },
        { id: "cg_cantrips", name: "Card Advantage & Cantrips" },
        { id: "cg_mana", name: "Mana Base" }
      ];

      if (deck.cards.some(c => c.isSideboard)) {
        deck.customGroups.push({ id: "cg_sideboard", name: "Sideboard & Flex" });
      }

      deck.cards.forEach(dc => {
        if (dc.customGroupId) return;
        const card = (window.findCardById ? window.findCardById(dc.cardId) : null) || state.cards.find(c => c.id === dc.cardId);
        if (!card) return;

        if (dc.isSideboard) {
          dc.customGroupId = "cg_sideboard";
        } else if (card.type_line?.includes('Land')) {
          dc.customGroupId = "cg_mana";
        } else if (card.type_line?.includes('Creature') || card.type_line?.includes('Planeswalker')) {
          dc.customGroupId = "cg_threats";
        } else if (['Brainstorm', 'Consider', 'Preordain', 'Ponder', 'Rhystic Study', 'Expressive Iteration'].includes(card.name)) {
          dc.customGroupId = "cg_cantrips";
        } else {
          dc.customGroupId = "cg_spells";
        }
      });
    }
  }

  // Group definitions helper
  function getGroupingDefinitions(grouping, deck) {
    const hasCommander = deck.format === 'Commander' || deck.commanderId || deck.cards.some(c => c.isCommander);
    const groups = [];

    if (hasCommander) {
      groups.push({
        id: "pile_commander",
        title: "Commander Zone",
        test: (c, dc) => dc.isCommander || c.id === deck.commanderId
      });
    }

    switch (grouping) {
      case 'role': {
        const standardRoles = [
          { tag: 'Ramp', title: 'Ramp & Acceleration' },
          { tag: 'CardDraw', title: 'Card Draw & Selection' },
          { tag: 'Removal', title: 'Single-Target Removal' },
          { tag: 'BoardWipe', title: 'Board Wipes & Sweepers' },
          { tag: 'Finisher', title: 'Win Conditions & Finishers' },
          { tag: 'Tutor', title: 'Tutors & Search' },
          { tag: 'Counterspell', title: 'Counterspells & Protection' },
          { tag: 'Synergy', title: 'Synergy & Engine' },
          { tag: 'Land', title: 'Lands & Mana Base' }
        ];

        standardRoles.forEach(r => {
          groups.push({
            id: 'pile_role_' + r.tag.toLowerCase(),
            title: r.title,
            test: (c, dc) => {
              if (dc.isCommander) return false;
              if (r.tag === 'Land' && c.type_line?.includes('Land')) return true;
              const tags = (window.state?.cardTags && (window.state.cardTags[c.id] || window.state.cardTags[dc.cardId])) || c.tags || [];
              return tags.includes(r.tag);
            }
          });
        });

        groups.push({
          id: 'pile_role_uncategorized',
          title: 'Uncategorized Roles',
          test: (c, dc) => {
            if (dc.isCommander) return false;
            if (c.type_line?.includes('Land')) return false;
            const tags = (window.state?.cardTags && (window.state.cardTags[c.id] || window.state.cardTags[dc.cardId])) || c.tags || [];
            return tags.length === 0;
          }
        });
        break;
      }

      case 'custom': {
        initDeckCustomGroups(deck);
        deck.customGroups.forEach(cg => {
          groups.push({
            id: cg.id,
            title: cg.name,
            isCustom: true,
            test: (c, dc) => {
              if (dc.isCommander) return false;
              return dc.customGroupId === cg.id;
            }
          });
        });
        groups.push({
          id: "cg_ungrouped",
          title: "Outside Groups (Free)",
          isUngrouped: true,
          test: (c, dc) => !dc.isCommander && (!dc.customGroupId || !deck.customGroups.some(cg => cg.id === dc.customGroupId))
        });
        break;
      }

      case 'type': {
        const getCardTypeGroup = (c) => {
          if (!c) return 'other';
          const tl = c.type_line || '';
          if (tl.includes('Creature')) return 'creatures';
          if (tl.includes('Planeswalker')) return 'planeswalkers';
          if (tl.includes('Battle')) return 'battles';
          if (tl.includes('Instant')) return 'instants';
          if (tl.includes('Sorcery')) return 'sorceries';
          if (tl.includes('Land')) return 'lands';
          if (tl.includes('Artifact')) return 'artifacts';
          if (tl.includes('Enchantment')) return 'enchantments';
          return 'other';
        };

        groups.push(
          {
            id: "pile_creatures",
            title: "Creatures",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'creatures'
          },
          {
            id: "pile_planeswalkers",
            title: "Planeswalkers",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'planeswalkers'
          },
          {
            id: "pile_battles",
            title: "Battles",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'battles'
          },
          {
            id: "pile_instants",
            title: "Instants",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'instants'
          },
          {
            id: "pile_sorceries",
            title: "Sorceries",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'sorceries'
          },
          {
            id: "pile_artifacts",
            title: "Artifacts",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'artifacts'
          },
          {
            id: "pile_enchantments",
            title: "Enchantments",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'enchantments'
          },
          {
            id: "pile_lands",
            title: "Lands",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'lands'
          },
          {
            id: "pile_other",
            title: "Other",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && getCardTypeGroup(c) === 'other'
          }
        );
        break;
      }

      case 'cmc':
        groups.push(
          {
            id: "pile_cmc0",
            title: "0 CMC",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (c.cmc === 0 || c.cmc === undefined || c.cmc === null)
          },
          {
            id: "pile_cmc1",
            title: "1 CMC",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && c.cmc === 1
          },
          {
            id: "pile_cmc2",
            title: "2 CMC",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && c.cmc === 2
          },
          {
            id: "pile_cmc3",
            title: "3 CMC",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && c.cmc === 3
          },
          {
            id: "pile_cmc4",
            title: "4 CMC",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && c.cmc === 4
          },
          {
            id: "pile_cmc5",
            title: "5+ CMC",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && c.cmc >= 5
          },
          {
            id: "pile_lands",
            title: "Lands",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && c.type_line?.includes('Land')
          }
        );
        break;

      case 'color':
        groups.push(
          {
            id: "pile_white",
            title: "White {W}",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (c.colors || []).length === 1 && c.colors[0] === 'W'
          },
          {
            id: "pile_blue",
            title: "Blue {U}",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (c.colors || []).length === 1 && c.colors[0] === 'U'
          },
          {
            id: "pile_black",
            title: "Black {B}",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (c.colors || []).length === 1 && c.colors[0] === 'B'
          },
          {
            id: "pile_red",
            title: "Red {R}",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (c.colors || []).length === 1 && c.colors[0] === 'R'
          },
          {
            id: "pile_green",
            title: "Green {G}",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (c.colors || []).length === 1 && c.colors[0] === 'G'
          },
          {
            id: "pile_multi",
            title: "Multicolored",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (c.colors || []).length > 1
          },
          {
            id: "pile_colorless",
            title: "Colorless",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && !c.type_line?.includes('Land') && (!c.colors || c.colors.length === 0)
          },
          {
            id: "pile_lands",
            title: "Lands",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && c.type_line?.includes('Land')
          }
        );
        break;

      case 'rarity':
        groups.push(
          {
            id: "pile_mythic",
            title: "Mythic Rare",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && c.rarity?.toLowerCase() === 'mythic'
          },
          {
            id: "pile_rare",
            title: "Rare",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && c.rarity?.toLowerCase() === 'rare'
          },
          {
            id: "pile_uncommon",
            title: "Uncommon",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && c.rarity?.toLowerCase() === 'uncommon'
          },
          {
            id: "pile_common",
            title: "Common",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId && c.rarity?.toLowerCase() === 'common'
          }
        );
        break;

      case 'none':
      default:
        groups.push(
          {
            id: "pile_mainboard",
            title: "Mainboard",
            test: (c, dc) => !dc.isSideboard && !dc.isCommander && c.id !== deck.commanderId
          }
        );
        break;
    }

    if (grouping !== 'custom' && (deck.format !== 'Commander' || deck.cards.some(c => c.isSideboard))) {
      groups.push({
        id: "pile_sideboard",
        title: "Sideboard",
        test: (c, dc) => dc.isSideboard
      });
    }

    return groups;
  }

  function organizeArenaByGrouping(grouping) {
    const deck = getActiveDeck();
    if (!deck) return;
    const groupDefs = getGroupingDefinitions(grouping, deck);

    // Consolidate identical split copies (merge back into single card stacks by card name)
    if (window.consolidateDeckCardsByName) {
      window.consolidateDeckCardsByName(deck);
    } else {
      const consolidatedCards = [];
      deck.cards.forEach(dc => {
        const match = consolidatedCards.find(c => {
          if (c.cardId !== dc.cardId || c.isSideboard !== dc.isSideboard) return false;
          if (state.deckGrouping === 'custom') {
            return c.customGroupId === dc.customGroupId;
          }
          return true;
        });
        if (match) {
          match.count = (match.count || 1) + (dc.count || 1);
        } else {
          consolidatedCards.push(dc);
        }
      });
      deck.cards = consolidatedCards;
    }

    let startX = 40;
    const spacingX = 190;
    deck.zones = [];

    // Filter to groups that have cards in this deck, unless it is custom grouping (where users define empty categories to drop into)
    const validGroupDefs = groupDefs.filter(g => {
      if (g.isUngrouped) return false;
      if (state.deckGrouping === 'custom') return true;
      return deck.cards.some(dc => {
        const card = (window.findCardById ? window.findCardById(dc.cardId) : null) || state.cards.find(c => c.id === dc.cardId);
        return card && g.test(card, dc);
      });
    });

    validGroupDefs.forEach((g, idx) => {
      const colX = startX + idx * spacingX;
      const zoneCards = deck.cards.filter(dc => {
        const card = (window.findCardById ? window.findCardById(dc.cardId) : null) || state.cards.find(c => c.id === dc.cardId);
        return card && g.test(card, dc);
      });

      // Sort cards in this zone
      zoneCards.sort((a, b) => compareDeckCards(a, b, state.deckSorting));

      let currentY = ARENA_CASCADE_START_Y;
      zoneCards.forEach((dc, cIdx) => {
        dc.position = { x: colX, y: currentY };
        dc.zIndex = 10 + cIdx;
        dc.pileId = g.id;
        currentY += ARENA_CASCADE_STEP;
      });

      deck.zones.push({
        id: g.id,
        title: g.title,
        x: colX,
        y: 28,
        count: zoneCards.reduce((acc, c) => acc + c.count, 0)
      });
    });
  }

  // Compact remaining cards in a zone to fill any gaps
  function compactZoneCards(zoneId) {
    if (!zoneId) return;
    const deck = getActiveDeck();
    if (!deck || !deck.zones) return;
    const zone = deck.zones.find(z => z.id === zoneId);
    if (!zone) return;

    const cardsInZone = deck.cards.filter(c => {
      if (!c.position) return false;
      return state.deckGrouping === 'custom' ? c.customGroupId === zoneId : c.pileId === zoneId;
    });

    cardsInZone.sort((a, b) => a.position.y - b.position.y);
    cardsInZone.forEach((c, idx) => {
      c.position.x = zone.x;
      c.position.y = ARENA_CASCADE_START_Y + idx * ARENA_CASCADE_STEP;
      c.zIndex = 10 + idx;
    });
  }

  function addCardToActiveDeck(cardId, pileId = null, customPos = null) {
    const deck = getActiveDeck();
    if (!deck) return;
    const card = (window.findCardById ? window.findCardById(cardId) : null) || state.cards.find(c => c.id === cardId);
    const cardName = card ? card.name : cardId;

    const existing = deck.cards.find(c => {
      if (c.isSideboard) return false;
      const cCard = (window.findCardById ? window.findCardById(c.cardId) : null) || state.cards.find(x => x.id === c.cardId);
      const cName = cCard ? cCard.name : (c.name || c.cardId);
      return cName.toLowerCase() === cardName.toLowerCase();
    });

    if (existing) {
      existing.count++;
      if (window.ensureDeckCardPhysicalSlots) {
        window.ensureDeckCardPhysicalSlots(existing, deck);
      }
      if (customPos) {
        existing.position = { x: customPos.x, y: customPos.y };
      }
    } else {
      const groupDefs = getGroupingDefinitions(state.deckGrouping, deck);
      const matched = groupDefs.find(g => card && !g.isUngrouped && g.test(card, { isSideboard: false, isCommander: false }));

      let posX = customPos ? customPos.x : Math.max(40, Math.round((-state.arena.panX + 220) / 10) * 10);
      let posY = customPos ? customPos.y : Math.max(80, Math.round((-state.arena.panY + 140) / 10) * 10);

      if (!customPos && deck.zones) {
        const matchingZone = deck.zones.find(z => matched && z.id === matched.id);
        if (matchingZone) {
          const cardsInCol = deck.cards.filter(c => c.position && Math.abs(c.position.x - matchingZone.x) < 50);
          posX = matchingZone.x;
          posY = ARENA_CASCADE_START_Y + cardsInCol.length * ARENA_CASCADE_STEP;
        } else if (matched) {
          const maxZoneX = deck.zones.length > 0 ? Math.max(...deck.zones.map(z => z.x)) : (40 - 190);
          const newX = maxZoneX + 190;
          posX = newX;
          posY = ARENA_CASCADE_START_Y;
          deck.zones.push({
            id: matched.id,
            title: matched.title,
            x: newX,
            y: 28,
            count: 1
          });
        }
      }

      let targetCustomGroupId = null;
      let targetZoneToSnap = null;
      if (state.deckGrouping === 'custom') {
        initDeckCustomGroups(deck);
        if (customPos) {
          let targetGroup = null;
          let maxOverlap = 0;
          deck.cards.forEach(otherDc => {
            if (!otherDc.position || !otherDc.customGroupId) return;
            const ox = otherDc.position.x;
            const oy = otherDc.position.y;
            const overlapX = Math.max(0, Math.min(customPos.x + 140, ox + 140) - Math.max(customPos.x, ox));
            const overlapY = Math.max(0, Math.min(customPos.y + 196, oy + 196) - Math.max(customPos.y, oy));
            if (overlapX > 25 && overlapY > 25) {
              const area = overlapX * overlapY;
              if (area > maxOverlap) {
                maxOverlap = area;
                targetGroup = otherDc.customGroupId;
              }
            }
          });
          if (!targetGroup && deck.zones) {
            deck.zones.forEach(zone => {
              const zLeft = zone.x - 20;
              const zRight = zone.x + 160;
              const zTop = zone.y - 10;
              const zBottom = zone.y + 600;
              const overlapX = Math.max(0, Math.min(customPos.x + 140, zRight) - Math.max(customPos.x, zLeft));
              const overlapY = Math.max(0, Math.min(customPos.y + 196, zBottom) - Math.max(customPos.y, zTop));
              if (overlapX > 20 && overlapY > 20) {
                targetGroup = zone.id;
              }
            });
          }
          targetCustomGroupId = targetGroup;
          if (targetGroup && deck.zones) {
            targetZoneToSnap = deck.zones.find(z => z.id === targetGroup);
          }
        } else {
          if (matched) targetCustomGroupId = matched.id;
          else if (deck.customGroups && deck.customGroups.length > 0) targetCustomGroupId = deck.customGroups[0].id;
        }
      }

      // If card was dropped into a group, snap it directly to the bottom slot of that column
      if (targetZoneToSnap) {
        const cardsInCol = deck.cards.filter(c => c.position && (state.deckGrouping === 'custom' ? c.customGroupId === targetZoneToSnap.id : Math.abs(c.position.x - targetZoneToSnap.x) < 50));
        posX = targetZoneToSnap.x;
        posY = ARENA_CASCADE_START_Y + cardsInCol.length * ARENA_CASCADE_STEP;
      }

      const maxZ = Math.max(10, ...deck.cards.map(c => c.zIndex || 10));
      const newEntry = {
        cardId,
        name: cardName,
        count: 1,
        isCommander: false,
        isSideboard: false,
        customGroupId: targetCustomGroupId,
        pileId: matched ? matched.id : targetCustomGroupId,
        position: { x: posX, y: posY },
        zIndex: maxZ + 1,
        physicalSlots: []
      };
      if (window.ensureDeckCardPhysicalSlots) {
        window.ensureDeckCardPhysicalSlots(newEntry, deck);
      }
      deck.cards.push(newEntry);
    }

    const targetEntry = existing || deck.cards[deck.cards.length - 1];
    const lastSlot = targetEntry && targetEntry.physicalSlots ? targetEntry.physicalSlots[targetEntry.physicalSlots.length - 1] : null;
    if (lastSlot && !lastSlot.isUnlinked) {
      showToast(`Moved 1x ${cardName} from ${lastSlot.binderName || 'Binder'} to deck`);
    } else {
      showToast(`Added 1x ${cardName} as Proxy (no physical copies in binders)`);
    }

    if (window.refreshAllCollectionViews) {
      window.refreshAllCollectionViews();
    } else {
      renderDeckBuilder();
      if (window.renderCollection) window.renderCollection();
      if (window.renderBindersOverview) window.renderBindersOverview();
      if (window.renderDecksOverview) window.renderDecksOverview();
    }
  }

  function removeCardFromActiveDeck(cardId, isSideboard = false) {
    const deck = getActiveDeck();
    if (!deck) return;
    const targetCard = (window.findCardById ? window.findCardById(cardId) : null) || state.cards.find(x => x.id === cardId);
    const targetName = targetCard ? targetCard.name : cardId;

    const idx = deck.cards.findIndex(c => {
      if (c.isSideboard !== isSideboard) return false;
      if (c.cardId === cardId) return true;
      const cCard = (window.findCardById ? window.findCardById(c.cardId) : null) || state.cards.find(x => x.id === c.cardId);
      const cName = cCard ? cCard.name : (c.name || c.cardId);
      return cName.toLowerCase() === targetName.toLowerCase();
    });

    if (idx !== -1) {
      const removedCard = deck.cards[idx];
      const zoneId = state.deckGrouping === 'custom' ? removedCard.customGroupId : removedCard.pileId;
      const releaseInfo = window.releaseDeckCardSlots
        ? window.releaseDeckCardSlots(removedCard, 1)
        : { releasedBinders: [], releasedProxies: 0 };

      if (removedCard.count > 1) {
        removedCard.count--;
        if (window.ensureDeckCardPhysicalSlots) {
          window.ensureDeckCardPhysicalSlots(removedCard, deck);
        }
      } else {
        deck.cards.splice(idx, 1);
        if (zoneId) {
          compactZoneCards(zoneId);
        }
      }

      if (releaseInfo.releasedBinders.length > 0) {
        showToast(`Returned 1x ${targetName} to ${releaseInfo.releasedBinders[0]}`);
      } else {
        showToast(`Removed 1x ${targetName} proxy from deck`);
      }

      if (window.refreshAllCollectionViews) {
        window.refreshAllCollectionViews();
      } else {
        renderDeckBuilder();
        if (window.renderCollection) window.renderCollection();
        if (window.renderBindersOverview) window.renderBindersOverview();
        if (window.renderDecksOverview) window.renderDecksOverview();
      }
    }
  }

  function computeDeckTotals() {
    const deck = getActiveDeck();
    if (!deck) return;
    let mainCards = 0;
    let totalVal = 0;

    deck.cards.forEach(dc => {
      const card = (window.findCardById ? window.findCardById(dc.cardId) : null) || state.cards.find(c => c.id === dc.cardId);
      const count = dc.count || 1;
      if (!dc.isSideboard) mainCards += count;
      if (card) totalVal += (card.price_usd || 0) * count;
    });

    const isCommander = deck.format === 'Commander';
    const req = isCommander ? 100 : 60;
    if (deckCountIndicator) deckCountIndicator.textContent = `${mainCards} / ${req} Cards`;
    if (deckTotalValue) deckTotalValue.textContent = `$${totalVal.toFixed(2)}`;
  }



  // Tight & accurate snap detection for dropping/hovering cards into groups
  function findTargetZoneForCard(curX, curY, cardObj, deck) {
    if (!deck.zones || deck.zones.length === 0) return null;

    let bestZone = null;
    let maxOverlap = 0;

    // 1. Direct substantial overlap with another card in a group (at least 65px horizontal & 45px vertical)
    deck.cards.forEach(otherDc => {
      if (otherDc === cardObj || !otherDc.position) return;
      const gId = state.deckGrouping === 'custom' ? otherDc.customGroupId : otherDc.pileId;
      if (!gId) return;

      const ox = otherDc.position.x;
      const oy = otherDc.position.y;
      const overlapX = Math.max(0, Math.min(curX + 140, ox + 140) - Math.max(curX, ox));
      const overlapY = Math.max(0, Math.min(curY + 196, oy + 196) - Math.max(curY, oy));

      if (overlapX >= 65 && overlapY >= 45) {
        const area = overlapX * overlapY;
        if (area > maxOverlap) {
          maxOverlap = area;
          const z = deck.zones.find(zone => zone.id === gId);
          if (z) bestZone = z;
        }
      }
    });

    if (bestZone) return bestZone;

    // 2. Check tight column bounds (header or column cascade slot)
    deck.zones.forEach(zone => {
      const xDist = Math.abs(curX - zone.x);
      if (xDist > 36) return;

      const colCards = deck.cards.filter(c => {
        if (c === cardObj || !c.position) return false;
        return state.deckGrouping === 'custom' ? c.customGroupId === zone.id : c.pileId === zone.id;
      });

      const minY = zone.y;
      const maxY = colCards.length > 0
        ? Math.max(...colCards.map(c => c.position.y)) + 196
        : zone.y + 220;

      const zTop = minY - 5;
      const zBottom = maxY + 45;

      const overlapY = Math.max(0, Math.min(curY + 196, zBottom) - Math.max(curY, zTop));
      if (overlapY >= 50) {
        if (!bestZone || xDist < Math.abs(curX - bestZone.x)) {
          bestZone = zone;
        }
      }
    });

    return bestZone;
  }

  // 2D Arena Canvas Board
  function renderArenaBoard() {
    const deck = getActiveDeck();
    if (!arenaCanvasMat) return;
    arenaCanvasMat.innerHTML = '';
    updateArenaTransform();

    const hasAnyPosition = deck.cards.some(c => c.position && c.position.x !== undefined);
    if (!hasAnyPosition || !deck.zones || deck.zones.length === 0) {
      organizeArenaByGrouping(state.deckGrouping);
    }

    // 1. Render Group Boundary Boxes
    if (deck.zones && deck.zones.length > 0) {
      deck.zones.forEach(zone => {
        const groupCards = deck.cards.filter(dc => {
          if (!dc.position) return false;
          if (state.deckGrouping === 'custom') {
            return dc.customGroupId === zone.id;
          }
          return zone.id === 'pile_commander' ? dc.isCommander : dc.pileId === zone.id;
        });

        let bLeft, bTop, bWidth, bHeight;
        if (groupCards.length > 0) {
          let minX = zone.x;
          let minY = zone.y;
          let maxX = zone.x + 150;
          let maxY = zone.y + 60;
          groupCards.forEach(c => {
            minX = Math.min(minX, c.position.x);
            minY = Math.min(minY, c.position.y);
            maxX = Math.max(maxX, c.position.x + 140);
            maxY = Math.max(maxY, c.position.y + 196);
          });
          bLeft = minX - 12;
          bTop = minY - 8;
          bWidth = (maxX - minX) + 24;
          bHeight = (maxY - minY) + 18;
        } else {
          bLeft = zone.x - 12;
          bTop = zone.y - 8;
          bWidth = 164;
          bHeight = 240;
        }

        const boundaryEl = document.createElement('div');
        boundaryEl.className = 'arena-group-boundary';
        boundaryEl.id = `boundary-${zone.id}`;
        boundaryEl.dataset.zoneId = zone.id;
        boundaryEl.dataset.originalHeight = bHeight;
        boundaryEl.style.left = `${bLeft}px`;
        boundaryEl.style.top = `${bTop}px`;
        boundaryEl.style.width = `${bWidth}px`;
        boundaryEl.style.height = `${bHeight}px`;
        boundaryEl.addEventListener('pointerdown', () => {
          setActiveTopCard(null);
        });
        boundaryEl.addEventListener('click', () => {
          setActiveTopCard(null);
        });
        arenaCanvasMat.appendChild(boundaryEl);
      });
    }

    // 2. Render Zone Markers / Column Headers
    if (deck.zones && deck.zones.length > 0) {
      deck.zones.forEach(zone => {
        const zoneEl = document.createElement('div');
        zoneEl.className = 'arena-zone-header';
        zoneEl.style.left = `${zone.x - 8}px`;
        zoneEl.style.top = `${zone.y}px`;

        const groupCards = deck.cards.filter(dc => {
          if (!dc.position) return false;
          if (state.deckGrouping === 'custom') return dc.customGroupId === zone.id;
          return zone.id === 'pile_commander' ? dc.isCommander : dc.pileId === zone.id;
        });
        const count = groupCards.reduce((acc, c) => acc + c.count, 0);

        const isLong = zone.title.length > 14;
        const titleClass = `arena-zone-title${isLong ? ' long-title' : ''}`;

        if (state.deckGrouping === 'custom') {
          zoneEl.innerHTML = `
            <span class="${titleClass}" style="cursor: pointer;" title="${zone.title} (Double-click to rename)">${formatManaSymbols(zone.title)}</span>
            <div class="arena-zone-header-actions">
              <button class="zone-header-btn btn-edit-zone" title="Rename Category"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></button>
              <span class="arena-zone-count">${count}</span>
              ${deck.customGroups && deck.customGroups.length > 1 ? `<button class="zone-header-btn btn-delete btn-delete-zone" title="Delete Category"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>` : ''}
            </div>
          `;
          zoneEl.querySelector('.btn-edit-zone')?.addEventListener('click', (e) => {
            e.stopPropagation();
            openEditCustomGroupModal(zone.id);
          });
          zoneEl.querySelector('.arena-zone-title')?.addEventListener('dblclick', (e) => {
            e.stopPropagation();
            openEditCustomGroupModal(zone.id);
          });
          zoneEl.querySelector('.btn-delete-zone')?.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteCustomGroup(zone.id);
          });
        } else {
          zoneEl.innerHTML = `
            <span class="${titleClass}" title="${zone.title}">${formatManaSymbols(zone.title)}</span>
            <span class="arena-zone-count">${count}</span>
          `;
        }

        // Draggable Zone Marker (Mouse and Touch)
        let startMouseX = 0, startMouseY = 0, startZoneX = 0, startZoneY = 0;
        zoneEl.addEventListener('pointerdown', (e) => {
          setActiveTopCard(null);
          if (e.target.closest('.zone-header-btn')) return;
          if (e.button !== undefined && e.button !== 0) return;
          e.stopPropagation();
          const pointerId = e.pointerId;
          try { zoneEl.setPointerCapture(pointerId); } catch (_) {}
          startMouseX = e.clientX;
          startMouseY = e.clientY;
          startZoneX = zone.x;
          startZoneY = zone.y;

          const aligned = deck.cards.filter(dc => {
            if (!dc.position) return false;
            if (state.deckGrouping === 'custom') return dc.customGroupId === zone.id;
            return dc.pileId === zone.id;
          });
          const offsets = aligned.map(dc => ({
            dc,
            offsetX: dc.position.x - zone.x,
            offsetY: dc.position.y - zone.y
          }));

          function onZonePointerMove(moveEv) {
            if (moveEv.pointerId !== pointerId) return;
            if (moveEv.cancelable) moveEv.preventDefault();
            const dx = (moveEv.clientX - startMouseX) / state.arena.zoom;
            const dy = (moveEv.clientY - startMouseY) / state.arena.zoom;
            zone.x = Math.max(10, Math.round(startZoneX + dx));
            zone.y = Math.max(10, Math.round(startZoneY + dy));
            zoneEl.style.left = `${zone.x - 8}px`;
            zoneEl.style.top = `${zone.y}px`;

            offsets.forEach(item => {
              item.dc.position.x = Math.max(10, Math.round(zone.x + item.offsetX));
              item.dc.position.y = Math.max(10, Math.round(zone.y + item.offsetY));
              if (item.dc.el) {
                item.dc.el.style.left = `${item.dc.position.x}px`;
                item.dc.el.style.top = `${item.dc.position.y}px`;
              }
            });
          }

          function onZonePointerUp(upEv) {
            if (upEv.pointerId !== pointerId) return;
            window.removeEventListener('pointermove', onZonePointerMove);
            window.removeEventListener('pointerup', onZonePointerUp);
            window.removeEventListener('pointercancel', onZonePointerUp);
            try { zoneEl.releasePointerCapture(pointerId); } catch (_) {}
            renderArenaBoard();
          }

          window.addEventListener('pointermove', onZonePointerMove, { passive: false });
          window.addEventListener('pointerup', onZonePointerUp);
          window.addEventListener('pointercancel', onZonePointerUp);
        });

        arenaCanvasMat.appendChild(zoneEl);
      });

      // + Add Category dashed header marker at end of columns in 2D view
      if (state.deckGrouping === 'custom') {
        const maxZoneX = Math.max(...deck.zones.map(z => z.x));
        const addZoneEl = document.createElement('div');
        addZoneEl.className = 'arena-zone-header-add';
        addZoneEl.style.left = `${maxZoneX + 190}px`;
        addZoneEl.style.top = `28px`;
        addZoneEl.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span>Add Category</span>
        `;
        addZoneEl.addEventListener('click', (e) => {
          e.stopPropagation();
          openAddCustomGroupModal();
        });
        arenaCanvasMat.appendChild(addZoneEl);
      }
    }

    // 3. Render Freeform Cards
    deck.cards.forEach((dc, index) => {
      const card = (window.findCardById ? window.findCardById(dc.cardId) : null) || state.cards.find(c => c.id === dc.cardId);
      if (!card) return;

      if (!dc.position) {
        dc.position = { x: 50 + (index % 6) * 165, y: 80 + Math.floor(index / 6) * 60 };
      }
      if (!dc.zIndex) {
        dc.zIndex = 10 + index;
      }

      let immediateFrontCard = null;
      let minDy = Infinity;

      deck.cards.forEach(other => {
        if (other === dc || !other.position || !dc.position) return;
        const xDiff = Math.abs(other.position.x - dc.position.x);
        if (xDiff > 65) return;

        const dy = other.position.y - dc.position.y;
        if (dy > 12 && dy < 190) {
          if (dy < minDy) {
            minDy = dy;
            immediateFrontCard = other;
          }
        }
      });

      const hasCardInFront = Boolean(immediateFrontCard);
      const headerHeight = hasCardInFront ? Math.max(34, Math.min(190, minDy)) : 196;

      const isGrouped = state.deckGrouping === 'custom'
        ? Boolean(dc.customGroupId && deck.customGroups && deck.customGroups.some(cg => cg.id === dc.customGroupId))
        : Boolean(dc.pileId && deck.zones && deck.zones.some(z => z.id === dc.pileId));

      const hasSplitSiblings = deck.cards.some(other => other !== dc && other.cardId === dc.cardId && other.isSideboard === dc.isSideboard);

      const slots = window.ensureDeckCardPhysicalSlots ? window.ensureDeckCardPhysicalSlots(dc, deck) : [];
      const linkedCount = slots.filter(s => !s.isUnlinked).length;
      const linkStatus = linkedCount === dc.count ? 'full' : (linkedCount > 0 ? 'partial' : 'none');

      const isCurrentlyTopCard = Boolean(
        activeTopCardDc && (
          dc === activeTopCardDc || (
            dc.cardId === activeTopCardDc.cardId &&
            dc.isSideboard === activeTopCardDc.isSideboard &&
            dc.position?.x === activeTopCardDc.position?.x &&
            dc.position?.y === activeTopCardDc.position?.y
          )
        )
      );

      const cardEl = document.createElement('div');
      cardEl.className = `m3-arena-card ${isGrouped ? 'is-grouped' : 'is-ungrouped'}${hasCardInFront ? ' has-card-in-front' : ''}${isCurrentlyTopCard ? ' is-tapped-top' : ''}`;
      cardEl.style.left = `${dc.position.x}px`;
      cardEl.style.top = `${dc.position.y}px`;
      cardEl.dataset.baseZ = dc.zIndex || 10;
      cardEl.style.zIndex = isCurrentlyTopCard ? 500 : dc.zIndex;
      dc.el = cardEl;
      if (isCurrentlyTopCard) {
        activeTopCardEl = cardEl;
      }

      const liveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(card) : (card.image_url || 'logo.svg');
      const initialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(card) : (card.image_url || 'logo.svg');

      cardEl.innerHTML = `
        <div class="arena-card-image-wrap ${dc.isSideboard ? 'has-sb' : ''}">
          <img src="${initialSrc}" data-scryfall-src="${liveImg}" data-fallback="${card.image_url || 'logo.svg'}" alt="${card.name}" loading="lazy" class="scryfall-card-img" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
          ${dc.count > 1 ? `<span class="arena-card-count-badge multi" title="${dc.count} copies in deck">${dc.count}x</span>` : ''}
          <button class="arena-card-link-badge ${linkStatus}" title="${linkedCount}/${dc.count} Physical copies assigned to this deck (Click to manage physical cards)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="9" height="9"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
            ${linkedCount}/${dc.count}
          </button>
          ${dc.isSideboard ? `<span class="arena-card-sb-badge">SB</span>` : ''}
          ${!isGrouped ? `<span class="arena-card-ungrouped-tag">Free</span>` : ''}
        </div>
        ${hasCardInFront ? `<div class="arena-card-header-hitbox" style="height: ${headerHeight}px;"></div>` : ''}
        <div class="arena-card-quick-actions">
          <button class="card-action-btn btn-arena-minus" title="Decrease count">-</button>
          <button class="card-action-btn btn-arena-plus" title="Increase count">+</button>
          ${dc.count > 1 ? `<button class="card-action-btn btn-arena-split" title="Split 1 copy out"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="11" height="11"><circle cx="7" cy="12" r="3"/><circle cx="17" cy="12" r="3"/></svg></button>` : ''}
          ${hasSplitSiblings ? `<button class="card-action-btn btn-arena-merge" title="Unsplit / Merge copies of ${card.name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="11" height="11"><path d="M8 12h8"/><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="12" r="2.5"/></svg></button>` : ''}
          <button class="card-action-btn btn-arena-info" title="Inspect card"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="11" height="11"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg></button>
          ${hasCardInFront ? `<button class="card-action-btn btn-arena-collapse" title="Collapse back into stack"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="10" height="10"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>` : ''}
        </div>
      `;

      const arenaImgEl = cardEl.querySelector('.scryfall-card-img');
      if (arenaImgEl && window.Scryfall) {
        window.Scryfall.observe(arenaImgEl);
      }

      cardEl.querySelector('.btn-arena-collapse')?.addEventListener('click', (e) => {
        e.stopPropagation();
        setActiveTopCard(null);
      });

      cardEl.querySelector('.arena-card-link-badge')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cardEl.classList.contains('has-card-in-front') && !cardEl.classList.contains('is-tapped-top')) {
          setActiveTopCard(cardEl, dc);
          return;
        }
        if (window.openSlotLinkerModal) window.openSlotLinkerModal(dc);
      });

      cardEl.querySelector('.btn-arena-minus')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cardEl.classList.contains('has-card-in-front') && !cardEl.classList.contains('is-tapped-top')) {
          setActiveTopCard(cardEl, dc);
          return;
        }
        removeCardFromActiveDeck(card.id, dc.isSideboard);
      });

      cardEl.querySelector('.btn-arena-plus')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cardEl.classList.contains('has-card-in-front') && !cardEl.classList.contains('is-tapped-top')) {
          setActiveTopCard(cardEl, dc);
          return;
        }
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
        } else {
          renderDeckBuilder();
        }
      });

      const btnSplit = cardEl.querySelector('.btn-arena-split');
      if (btnSplit) {
        btnSplit.addEventListener('click', (e) => {
          e.stopPropagation();
          if (cardEl.classList.contains('has-card-in-front') && !cardEl.classList.contains('is-tapped-top')) {
            setActiveTopCard(cardEl, dc);
            return;
          }
          const movedSlot = (dc.physicalSlots && dc.physicalSlots.length > 0) ? dc.physicalSlots.pop() : null;
          dc.count--;
          if (window.ensureDeckCardPhysicalSlots) {
            window.ensureDeckCardPhysicalSlots(dc, deck);
          }
          const zoneId = state.deckGrouping === 'custom' ? dc.customGroupId : dc.pileId;
          const targetZone = deck.zones ? deck.zones.find(z => z.id === zoneId) : null;
          const posX = targetZone ? targetZone.x : (dc.position ? dc.position.x : 50);
          const posY = dc.position ? dc.position.y + 1 : 100;

          const splitEntry = {
            cardId: dc.cardId,
            name: card.name,
            count: 1,
            isSideboard: dc.isSideboard,
            customGroupId: dc.customGroupId,
            pileId: dc.pileId,
            position: { x: posX, y: posY },
            zIndex: (dc.zIndex || 10) + 1,
            physicalSlots: movedSlot ? [{ ...movedSlot, slotIndex: 1 }] : []
          };
          if (window.ensureDeckCardPhysicalSlots) {
            window.ensureDeckCardPhysicalSlots(splitEntry, deck);
          }
          deck.cards.push(splitEntry);

          if (zoneId) {
            compactZoneCards(zoneId);
          }

          showToast(`Split 1x ${card.name} in "${targetZone ? targetZone.title : 'group'}"`);
          renderDeckBuilder();
        });
      }

      const btnMerge = cardEl.querySelector('.btn-arena-merge');
      if (btnMerge) {
        btnMerge.addEventListener('click', (e) => {
          e.stopPropagation();
          if (cardEl.classList.contains('has-card-in-front') && !cardEl.classList.contains('is-tapped-top')) {
            setActiveTopCard(cardEl, dc);
            return;
          }
          const siblings = deck.cards.filter(other => other !== dc && other.cardId === dc.cardId && other.isSideboard === dc.isSideboard);
          if (siblings.length === 0) return;
          const zonesToCompact = new Set();
          siblings.forEach(s => {
            dc.count += s.count;
            if (s.physicalSlots && s.physicalSlots.length > 0) {
              dc.physicalSlots = (dc.physicalSlots || []).concat(s.physicalSlots);
            }
            const sZone = state.deckGrouping === 'custom' ? s.customGroupId : s.pileId;
            if (sZone) zonesToCompact.add(sZone);
            const sIdx = deck.cards.indexOf(s);
            if (sIdx !== -1) deck.cards.splice(sIdx, 1);
          });
          if (window.ensureDeckCardPhysicalSlots) {
            window.ensureDeckCardPhysicalSlots(dc, deck);
          }
          const dcZone = state.deckGrouping === 'custom' ? dc.customGroupId : dc.pileId;
          if (dcZone) zonesToCompact.add(dcZone);
          zonesToCompact.forEach(zId => compactZoneCards(zId));
          showToast(`Unsplit & merged ${card.name} (${dc.count}x)`);
          renderDeckBuilder();
        });
      }

      cardEl.querySelector('.btn-arena-info')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (cardEl.classList.contains('has-card-in-front') && !cardEl.classList.contains('is-tapped-top')) {
          setActiveTopCard(cardEl, dc);
          return;
        }
        if (window.openCardInspector) window.openCardInspector(card);
      });

      // Freeform Dragging (Supports mouse, touch and pen)
      let cardStartX = 0, cardStartY = 0;
      let mouseStartX = 0, mouseStartY = 0;
      let hasMoved = false;
      let lastTapTime = 0;
      let justHandledPointerTap = 0;

      cardEl.querySelector('.arena-card-header-hitbox')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (Date.now() - justHandledPointerTap < 400) return;
        if (activeTopCardEl === cardEl) {
          setActiveTopCard(null);
        } else {
          setActiveTopCard(cardEl, dc);
        }
      });

      cardEl.addEventListener('click', (e) => {
        if (hasMoved) {
          e.stopPropagation();
          e.preventDefault();
          return;
        }
        if (Date.now() - justHandledPointerTap < 400) return;
        if (e.target.closest('.card-action-btn')) return;
        if (activeTopCardEl === cardEl) {
          setActiveTopCard(null);
        } else {
          setActiveTopCard(cardEl, dc);
        }
      });

      cardEl.addEventListener('dblclick', (e) => {
        if (e.target.closest('.card-action-btn')) return;
        if (window.openCardInspector) window.openCardInspector(card);
      });

      cardEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.card-action-btn')) return;
        if (e.button !== undefined && e.button !== 0) return;
        e.stopPropagation();

        const pointerId = e.pointerId;
        try {
          cardEl.setPointerCapture(pointerId);
        } catch (_) {}

        mouseStartX = e.clientX;
        mouseStartY = e.clientY;
        cardStartX = dc.position.x;
        cardStartY = dc.position.y;
        hasMoved = false;

        const sourceZone = deck.zones ? deck.zones.find(z => {
          if (state.deckGrouping === 'custom') return z.id === dc.customGroupId;
          return z.id === dc.pileId;
        }) : null;

        function onCardPointerMove(moveEv) {
          if (moveEv.pointerId !== pointerId) return;
          const dx = (moveEv.clientX - mouseStartX) / state.arena.zoom;
          const dy = (moveEv.clientY - mouseStartY) / state.arena.zoom;

          if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
            if (!hasMoved) {
              hasMoved = true;
              cardEl.classList.add('dragging');
            }
          }
          if (!hasMoved) return;

          if (moveEv.cancelable) moveEv.preventDefault();

          const curX = Math.max(10, Math.round(cardStartX + dx));
          const curY = Math.max(10, Math.round(cardStartY + dy));

          dc.position.x = curX;
          dc.position.y = curY;
          cardEl.style.left = `${curX}px`;
          cardEl.style.top = `${curY}px`;

          let mergeTarget = null;
          deck.cards.forEach(other => {
            if (other === dc || other.cardId !== dc.cardId || other.isSideboard !== dc.isSideboard || !other.position) return;
            const ox = other.position.x;
            const oy = other.position.y;
            const overlapX = Math.max(0, Math.min(curX + 140, ox + 140) - Math.max(curX, ox));
            const overlapY = Math.max(0, Math.min(curY + 196, oy + 196) - Math.max(curY, oy));
            if (overlapX >= 65 && overlapY >= 45) {
              mergeTarget = other;
            }
          });

          const hoveredZone = mergeTarget ? null : findTargetZoneForCard(curX, curY, dc, deck);

          document.querySelectorAll('.arena-group-boundary').forEach(bEl => {
            if (hoveredZone && bEl.id === `boundary-${hoveredZone.id}`) {
              bEl.classList.add('drag-hover');
            } else {
              bEl.classList.remove('drag-hover');
              if (bEl.dataset.originalHeight) {
                bEl.style.height = `${bEl.dataset.originalHeight}px`;
              }
            }
          });

          // Move the card that the dragged card will go under down
          if (hoveredZone) {
            const zoneCards = deck.cards.filter(c => {
              if (c === dc || !c.position) return false;
              return state.deckGrouping === 'custom' ? c.customGroupId === hoveredZone.id : c.pileId === hoveredZone.id;
            });
            zoneCards.sort((a, b) => a.position.y - b.position.y);

            const targetSlot = Math.max(0, Math.min(zoneCards.length, Math.round((curY - ARENA_CASCADE_START_Y) / ARENA_CASCADE_STEP)));

            zoneCards.forEach((c, idx) => {
              if (idx >= targetSlot) {
                if (c.el && !c.el.classList.contains('slot-shift-down')) {
                  c.el.classList.add('slot-shift-down');
                }
              } else {
                if (c.el && c.el.classList.contains('slot-shift-down')) {
                  c.el.classList.remove('slot-shift-down');
                }
              }
            });

            const activeBoundary = document.getElementById(`boundary-${hoveredZone.id}`);
            if (activeBoundary && activeBoundary.dataset.originalHeight) {
              const hasShift = targetSlot < zoneCards.length;
              activeBoundary.style.height = hasShift
                ? `${parseInt(activeBoundary.dataset.originalHeight, 10) + ARENA_CASCADE_STEP}px`
                : `${activeBoundary.dataset.originalHeight}px`;
            }

            deck.cards.forEach(c => {
              if (c !== dc && !zoneCards.includes(c) && c.el && c.el.classList.contains('slot-shift-down')) {
                c.el.classList.remove('slot-shift-down');
              }
            });
          } else {
            document.querySelectorAll('.m3-arena-card.slot-shift-down').forEach(el => el.classList.remove('slot-shift-down'));
          }
        }

        function onCardPointerUp(upEv) {
          if (upEv.pointerId !== pointerId) return;
          window.removeEventListener('pointermove', onCardPointerMove);
          window.removeEventListener('pointerup', onCardPointerUp);
          window.removeEventListener('pointercancel', onCardPointerUp);
          try {
            cardEl.releasePointerCapture(pointerId);
          } catch (_) {}

          cardEl.classList.remove('dragging');
          document.querySelectorAll('.arena-group-boundary').forEach(bEl => {
            bEl.classList.remove('drag-hover');
            if (bEl.dataset.originalHeight) {
              bEl.style.height = `${bEl.dataset.originalHeight}px`;
            }
          });
          document.querySelectorAll('.m3-arena-card.slot-shift-down').forEach(el => el.classList.remove('slot-shift-down'));

          if (!hasMoved) {
            justHandledPointerTap = Date.now();
            const now = Date.now();
            if (now - lastTapTime < 320) {
              if (window.openCardInspector) window.openCardInspector(card);
              lastTapTime = 0;
            } else {
              lastTapTime = now;
              if (activeTopCardEl === cardEl) {
                setActiveTopCard(null);
              } else {
                setActiveTopCard(cardEl, dc);
              }
            }
          } else {
            setTimeout(() => { hasMoved = false; }, 80);
            const oldZoneId = sourceZone ? sourceZone.id : null;

            // Merge if dropped onto copy of same card
            let mergeTarget = null;
            deck.cards.forEach(other => {
              if (other === dc || other.cardId !== dc.cardId || other.isSideboard !== dc.isSideboard || !other.position) return;
              const ox = other.position.x;
              const oy = other.position.y;
              const overlapX = Math.max(0, Math.min(dc.position.x + 140, ox + 140) - Math.max(dc.position.x, ox));
              const overlapY = Math.max(0, Math.min(dc.position.y + 196, oy + 196) - Math.max(dc.position.y, oy));
              if (overlapX >= 65 && overlapY >= 45) {
                mergeTarget = other;
              }
            });

            if (mergeTarget) {
              mergeTarget.count += dc.count;
              if (dc.physicalSlots && dc.physicalSlots.length > 0) {
                mergeTarget.physicalSlots = (mergeTarget.physicalSlots || []).concat(dc.physicalSlots);
              }
              const dcIdx = deck.cards.indexOf(dc);
              if (dcIdx !== -1) deck.cards.splice(dcIdx, 1);
              if (window.ensureDeckCardPhysicalSlots) {
                window.ensureDeckCardPhysicalSlots(mergeTarget, deck);
              }

              if (oldZoneId) {
                compactZoneCards(oldZoneId);
              }
              const targetZoneId = state.deckGrouping === 'custom' ? mergeTarget.customGroupId : mergeTarget.pileId;
              if (targetZoneId && targetZoneId !== oldZoneId) {
                compactZoneCards(targetZoneId);
              }

              showToast(`Unsplit & merged into ${mergeTarget.count}x ${card.name}`);
              renderArenaBoard();
              return;
            }

            // Target zone
            const targetZone = findTargetZoneForCard(dc.position.x, dc.position.y, dc, deck);
            const targetGroup = targetZone
              ? (state.deckGrouping === 'custom' ? deck.customGroups?.find(g => g.id === targetZone.id) : targetZone)
              : null;

            if (targetZone) {
              if (state.deckGrouping === 'custom') {
                dc.customGroupId = targetZone.id;
                dc.pileId = targetZone.id;
                if (oldZoneId && oldZoneId !== targetZone.id) {
                  showToast(`Moved ${card.name} to "${targetGroup ? targetGroup.name || targetGroup.title : 'group'}"`);
                }
              } else {
                dc.pileId = targetZone.id;
              }

              const otherZoneCards = deck.cards.filter(c => {
                if (c === dc || !c.position) return false;
                return state.deckGrouping === 'custom' ? c.customGroupId === targetZone.id : c.pileId === targetZone.id;
              });
              otherZoneCards.sort((a, b) => a.position.y - b.position.y);
              const dropSlot = Math.max(0, Math.min(otherZoneCards.length, Math.round((dc.position.y - ARENA_CASCADE_START_Y) / ARENA_CASCADE_STEP)));

              otherZoneCards.forEach((c, idx) => {
                c.position.y = ARENA_CASCADE_START_Y + (idx < dropSlot ? idx : idx + 1) * ARENA_CASCADE_STEP;
              });
              dc.position.y = ARENA_CASCADE_START_Y + dropSlot * ARENA_CASCADE_STEP;
              dc.position.x = targetZone.x;

              compactZoneCards(targetZone.id);

              if (oldZoneId && oldZoneId !== targetZone.id) {
                compactZoneCards(oldZoneId);
              }
            } else {
              const wasGrouped = Boolean(state.deckGrouping === 'custom' ? dc.customGroupId : dc.pileId);
              dc.customGroupId = null;
              dc.pileId = null;

              if (wasGrouped) {
                showToast(`Moved ${card.name} outside of groups (Free)`);
              }

              if (oldZoneId) {
                compactZoneCards(oldZoneId);
              }

              dc.position.x = Math.max(10, Math.round(dc.position.x / 5) * 5);
              dc.position.y = Math.max(10, Math.round(dc.position.y / 5) * 5);

              const stackCards = deck.cards.filter(other => {
                if (!other.position) return false;
                return Math.abs(other.position.x - dc.position.x) < 70;
              });

              if (stackCards.length > 1) {
                stackCards.sort((a, b) => a.position.y - b.position.y);
                const minBaseZ = Math.min(...stackCards.map(c => c.zIndex || 10));
                const baseZ = Math.max(10, isFinite(minBaseZ) ? minBaseZ : 10);
                stackCards.forEach((c, idx) => {
                  c.zIndex = baseZ + idx;
                });
              }
            }

            renderArenaBoard();
          }
        }

        window.addEventListener('pointermove', onCardPointerMove, { passive: false });
        window.addEventListener('pointerup', onCardPointerUp);
        window.addEventListener('pointercancel', onCardPointerUp);
      });

      arenaCanvasMat.appendChild(cardEl);
    });
  }

  // Zoom and Pan Handlers

  function updateArenaTransform() {
    if (!arenaCanvasMat) return;
    arenaCanvasMat.style.transform = `translate(${state.arena.panX}px, ${state.arena.panY}px) scale(${state.arena.zoom})`;
    if (zoomLevelDisplay) {
      zoomLevelDisplay.textContent = `${Math.round(state.arena.zoom * 100)}%`;
    }
  }

  btnZoomIn?.addEventListener('click', () => {
    state.arena.zoom = Math.min(2.0, Number((state.arena.zoom + 0.15).toFixed(2)));
    updateArenaTransform();
  });

  btnZoomOut?.addEventListener('click', () => {
    state.arena.zoom = Math.max(0.4, Number((state.arena.zoom - 0.15).toFixed(2)));
    updateArenaTransform();
  });

  btnZoomReset?.addEventListener('click', () => {
    state.arena.zoom = 1.0;
    state.arena.panX = 40;
    state.arena.panY = 40;
    updateArenaTransform();
  });

  deckArenaView?.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
    state.arena.zoom = Math.min(2.0, Math.max(0.4, Number((state.arena.zoom * zoomFactor).toFixed(2))));
    updateArenaTransform();
  }, { passive: false });

  // Desktop Mouse Panning
  let isPanningCanvas = false;
  let panStartX = 0;
  let panStartY = 0;

  deckArenaView?.addEventListener('mousedown', (e) => {
    if (activeTopCardEl && !e.target.closest('.m3-arena-card')) {
      setActiveTopCard(null);
    }
    if (e.target === deckArenaView || e.target === arenaCanvasMat) {
      isPanningCanvas = true;
      panStartX = e.clientX - state.arena.panX;
      panStartY = e.clientY - state.arena.panY;
      arenaCanvasMat?.classList.add('panning');
    }
  });

  window.addEventListener('mousemove', (e) => {
    if (!isPanningCanvas) return;
    state.arena.panX = e.clientX - panStartX;
    state.arena.panY = e.clientY - panStartY;
    updateArenaTransform();
  });

  window.addEventListener('mouseup', () => {
    if (isPanningCanvas) {
      isPanningCanvas = false;
      arenaCanvasMat?.classList.remove('panning');
    }
  });

  // Mobile Touch Panning & Pinch-to-Zoom
  let isTouchPanning = false;
  let isPinching = false;
  let touchPanStartX = 0;
  let touchPanStartY = 0;
  let initialPinchDist = 0;
  let initialPinchZoom = 1.0;

  deckArenaView?.addEventListener('touchstart', (e) => {
    if (activeTopCardEl && !e.target.closest('.m3-arena-card')) {
      setActiveTopCard(null);
    }
    const isCanvasBg = e.target === deckArenaView ||
                       e.target === arenaCanvasMat ||
                       e.target.classList.contains('arena-group-boundary') ||
                       e.target.classList.contains('arena-zone-header-add');
    if (!isCanvasBg) return;

    if (e.touches.length === 1) {
      isTouchPanning = true;
      isPinching = false;
      touchPanStartX = e.touches[0].clientX - state.arena.panX;
      touchPanStartY = e.touches[0].clientY - state.arena.panY;
      arenaCanvasMat?.classList.add('panning');
    } else if (e.touches.length === 2) {
      isTouchPanning = false;
      isPinching = true;
      initialPinchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      initialPinchZoom = state.arena.zoom;
    }
  }, { passive: false });

  window.addEventListener('touchmove', (e) => {
    if (isPinching && e.touches.length === 2) {
      if (e.cancelable) e.preventDefault();
      const currentDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      if (initialPinchDist > 0) {
        const factor = currentDist / initialPinchDist;
        state.arena.zoom = Math.min(2.0, Math.max(0.4, Number((initialPinchZoom * factor).toFixed(2))));
        updateArenaTransform();
      }
    } else if (isTouchPanning && e.touches.length === 1) {
      if (e.cancelable) e.preventDefault();
      state.arena.panX = e.touches[0].clientX - touchPanStartX;
      state.arena.panY = e.touches[0].clientY - touchPanStartY;
      updateArenaTransform();
    }
  }, { passive: false });

  window.addEventListener('touchend', (e) => {
    if (e.touches.length === 0) {
      isTouchPanning = false;
      isPinching = false;
      arenaCanvasMat?.classList.remove('panning');
    } else if (e.touches.length === 1 && isPinching) {
      isPinching = false;
      isTouchPanning = true;
      touchPanStartX = e.touches[0].clientX - state.arena.panX;
      touchPanStartY = e.touches[0].clientY - state.arena.panY;
    }
  });

  window.addEventListener('touchcancel', () => {
    isTouchPanning = false;
    isPinching = false;
    arenaCanvasMat?.classList.remove('panning');
  });

  document.getElementById('btn-arena-auto-organize')?.addEventListener('click', () => {
    organizeArenaByGrouping(state.deckGrouping);
    const groupName = selectDeckGroup ? selectDeckGroup.options[selectDeckGroup.selectedIndex].text.replace('Group: ', '') : state.deckGrouping;
    showToast(`Cleaned & organized layout by ${groupName}!`);
    renderArenaBoard();
  });

  // Custom Categories Management
  const customGroupModalScrim = document.getElementById('custom-group-modal-scrim');
  const customGroupModalTitle = document.getElementById('custom-group-modal-title');
  const customGroupNameInput = document.getElementById('custom-group-name-input');
  const btnCloseCustomGroupX = document.getElementById('btn-close-custom-group-x');
  const btnCancelCustomGroup = document.getElementById('btn-cancel-custom-group');
  const btnSaveCustomGroup = document.getElementById('btn-save-custom-group');
  const groupSuggestionChips = document.querySelectorAll('.group-suggestion-chip');

  let editingCustomGroupId = null;

  function openAddCustomGroupModal() {
    editingCustomGroupId = null;
    if (customGroupModalTitle) customGroupModalTitle.textContent = "New Custom Category";
    if (btnSaveCustomGroup) btnSaveCustomGroup.textContent = "Create Category";
    if (customGroupNameInput) {
      customGroupNameInput.value = "";
      setTimeout(() => customGroupNameInput.focus(), 60);
    }
    if (customGroupModalScrim) customGroupModalScrim.classList.add('open');
  }

  function openEditCustomGroupModal(groupId) {
    const deck = getActiveDeck();
    initDeckCustomGroups(deck);
    const cg = deck.customGroups.find(g => g.id === groupId);
    if (!cg) return;
    editingCustomGroupId = groupId;
    if (customGroupModalTitle) customGroupModalTitle.textContent = "Rename Category";
    if (btnSaveCustomGroup) btnSaveCustomGroup.textContent = "Save Name";
    if (customGroupNameInput) {
      customGroupNameInput.value = cg.name;
      setTimeout(() => {
        customGroupNameInput.focus();
        customGroupNameInput.select();
      }, 60);
    }
    if (customGroupModalScrim) customGroupModalScrim.classList.add('open');
  }

  function closeCustomGroupModal() {
    if (customGroupModalScrim) customGroupModalScrim.classList.remove('open');
    editingCustomGroupId = null;
  }

  function deleteCustomGroup(groupId) {
    const deck = getActiveDeck();
    initDeckCustomGroups(deck);
    if (!deck.customGroups || deck.customGroups.length <= 1) {
      showToast("Deck must have at least one custom category.");
      return;
    }
    const idx = deck.customGroups.findIndex(g => g.id === groupId);
    if (idx === -1) return;
    const deletedName = deck.customGroups[idx].name;
    deck.customGroups.splice(idx, 1);
    const fallbackId = deck.customGroups[0].id;

    deck.cards.forEach(dc => {
      if (dc.customGroupId === groupId) {
        dc.customGroupId = fallbackId;
        dc.pileId = fallbackId;
      }
    });

    if (deck.zones) {
      deck.zones = deck.zones.filter(z => z.id !== groupId);
    }

    organizeArenaByGrouping('custom');
    renderDeckBuilder();
    showToast(`Deleted "${deletedName}". Cards moved to "${deck.customGroups[0].name}"`);
  }

  btnCloseCustomGroupX?.addEventListener('click', closeCustomGroupModal);
  btnCancelCustomGroup?.addEventListener('click', closeCustomGroupModal);
  customGroupModalScrim?.addEventListener('click', (e) => {
    if (e.target === customGroupModalScrim) closeCustomGroupModal();
  });

  groupSuggestionChips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (customGroupNameInput) {
        customGroupNameInput.value = chip.dataset.name;
        customGroupNameInput.focus();
      }
    });
  });

  btnSaveCustomGroup?.addEventListener('click', () => {
    const name = customGroupNameInput ? customGroupNameInput.value.trim() : '';
    if (!name) {
      showToast("Please enter a category name");
      return;
    }
    const deck = getActiveDeck();
    initDeckCustomGroups(deck);

    if (editingCustomGroupId) {
      const cg = deck.customGroups.find(g => g.id === editingCustomGroupId);
      if (cg) cg.name = name;
      if (deck.zones) {
        const zone = deck.zones.find(z => z.id === editingCustomGroupId);
        if (zone) zone.title = name;
      }
      showToast(`Renamed category to "${name}"`);
    } else {
      const newId = "cg_" + Date.now();
      deck.customGroups.push({ id: newId, name });
      if (deck.zones && deck.zones.length > 0) {
        const maxX = Math.max(...deck.zones.map(z => z.x));
        deck.zones.push({
          id: newId,
          title: name,
          x: maxX + 190,
          y: 28,
          count: 0
        });
      }
      showToast(`Created category "${name}"`);
    }
    closeCustomGroupModal();
    renderDeckBuilder();
  });

  customGroupNameInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      btnSaveCustomGroup?.click();
    } else if (e.key === 'Escape') {
      closeCustomGroupModal();
    }
  });

  btnAddCustomGroup?.addEventListener('click', openAddCustomGroupModal);

  function renderDeckBuilder() {
    updateDeckSelectorDropdown();
    computeDeckTotals();
    if (state.activeDeckMode === 'arena') renderArenaBoard();
    else if (window.renderListView) window.renderListView();
    if (window.renderQuickAddCards) window.renderQuickAddCards();
  }

  // Export on window for other modules
  window.initDeckCustomGroups = initDeckCustomGroups;
  window.getGroupingDefinitions = getGroupingDefinitions;
  window.organizeArenaByGrouping = organizeArenaByGrouping;
  window.compactZoneCards = compactZoneCards;
  window.addCardToActiveDeck = addCardToActiveDeck;
  window.removeCardFromActiveDeck = removeCardFromActiveDeck;
  window.renderDeckBuilder = renderDeckBuilder;
  window.renderArenaBoard = renderArenaBoard;
  window.openAddCustomGroupModal = openAddCustomGroupModal;
  window.openEditCustomGroupModal = openEditCustomGroupModal;
  window.deleteCustomGroup = deleteCustomGroup;
  window.closeCustomGroupModal = closeCustomGroupModal;
  window.setDeckMode = setDeckMode;
});
