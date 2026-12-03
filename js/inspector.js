// Manaforge Prototype: Card Details Inspector & Centerpiece Showcase

document.addEventListener('DOMContentLoaded', () => {
  const inspectorScrim = document.getElementById('inspector-sheet-scrim');
  const btnCloseInspector = document.getElementById('btn-close-inspector');
  const inspectorCardName = document.getElementById('inspector-card-name');
  const inspectorCardImg = document.getElementById('inspector-card-img');
  const inspectorCardImgWrap = document.getElementById('inspector-card-img-wrap');
  const inspectorImgBadges = document.getElementById('inspector-img-badges');
  const btnToggleArtCrop = document.getElementById('btn-toggle-art-crop');
  const artCropBtnText = document.getElementById('art-crop-btn-text');

  const inspectorCardType = document.getElementById('inspector-card-type');
  const inspectorCardMana = document.getElementById('inspector-card-mana');
  const inspectorCardStatsRow = document.getElementById('inspector-card-stats-row');
  const inspectorCmcVal = document.getElementById('inspector-cmc-val');
  const inspectorColorsVal = document.getElementById('inspector-colors-val');
  const inspectorIdentityVal = document.getElementById('inspector-identity-val');
  const inspectorRarityVal = document.getElementById('inspector-rarity-val');
  const inspectorSetVal = document.getElementById('inspector-set-val');
  const inspectorArtistVal = document.getElementById('inspector-artist-val');
  const inspectorCardPrice = document.getElementById('inspector-card-price');
  const inspectorCardFoilPrice = document.getElementById('inspector-card-foil-price');
  const inspectorMiniOwned = document.getElementById('inspector-mini-owned');
  const inspectorMiniBinder = document.getElementById('inspector-mini-binder');
  const btnSwitchToCollection = document.getElementById('btn-switch-to-collection');
  const inspectorCardOracle = document.getElementById('inspector-card-oracle');
  const inspectorKeywordsContainer = document.getElementById('inspector-keywords-container');
  const inspectorFlavorText = document.getElementById('inspector-flavor-text');

  // Rules & Legalities
  const inspectorLegalitiesGrid = document.getElementById('inspector-legalities-grid');
  const inspectorCollectorNum = document.getElementById('inspector-collector-num');
  const inspectorReservedVal = document.getElementById('inspector-reserved-val');
  const inspectorFacesVal = document.getElementById('inspector-faces-val');
  const inspectorProducedManaVal = document.getElementById('inspector-produced-mana-val');
  const inspectorEdhrecRank = document.getElementById('inspector-edhrec-rank');
  const inspectorEdhrecSalt = document.getElementById('inspector-edhrec-salt');

  // Collection & Inventory
  const collTotalOwned = document.getElementById('coll-total-owned');
  const collFoilSplit = document.getElementById('coll-foil-split');
  const collConditionVal = document.getElementById('coll-condition-val');
  const collConditionDesc = document.getElementById('coll-condition-desc');
  const collTotalVal = document.getElementById('coll-total-val');
  const collGainLoss = document.getElementById('coll-gain-loss');
  const collFinishFlag = document.getElementById('coll-finish-flag');
  const collSignedFlag = document.getElementById('coll-signed-flag');
  const collAlteredFlag = document.getElementById('coll-altered-flag');
  const collProxyFlag = document.getElementById('coll-proxy-flag');
  const collBinderLoc = document.getElementById('coll-binder-loc');
  const collDecksLoc = document.getElementById('coll-decks-loc');
  const collAcquisitionInfo = document.getElementById('coll-acquisition-info');
  const inspectorTabOwnedChip = document.getElementById('inspector-tab-owned-chip');
  const inspectorFooterOwnedLabel = document.getElementById('inspector-footer-owned-label');
  const inspectorBtnAddDeck = document.getElementById('inspector-btn-add-deck');

  // Printings Switcher & Physical Deck Slots Elements
  const btnInspectorChangePrinting = document.getElementById('btn-inspector-change-printing');
  const inspectorChangePrintingLabel = document.getElementById('inspector-change-printing-label');
  const inspectorTabVersionsCount = document.getElementById('inspector-tab-versions-count');
  const inspectorVersionsList = document.getElementById('inspector-versions-list');
  const inspectorDeckSlotsSection = document.getElementById('inspector-deck-slots-section');
  const inspectorDeckSlotsSummary = document.getElementById('inspector-deck-slots-summary');
  const inspectorDeckSlotsList = document.getElementById('inspector-deck-slots-list');

  // Dedicated Slot Linker Modal Elements
  const slotLinkerScrim = document.getElementById('slot-linker-modal-scrim');
  const btnCloseSlotLinker = document.getElementById('btn-close-slot-linker');
  const btnDoneSlotLinker = document.getElementById('btn-done-slot-linker');
  const btnAutoLinkSlots = document.getElementById('btn-auto-link-slots');
  const slotLinkerModalTitle = document.getElementById('slot-linker-modal-title');
  const slotLinkerModalSubtitle = document.getElementById('slot-linker-modal-subtitle');
  const slotLinkerStatusSummary = document.getElementById('slot-linker-status-summary');
  const slotLinkerSlotsList = document.getElementById('slot-linker-slots-list');

  // Tab switching
  const inspectorTabBtns = document.querySelectorAll('.inspector-tab-btn');
  const inspectorTabPanes = document.querySelectorAll('.inspector-tab-pane');
  let isArtCropActive = false;

  function setInspectorActiveTab(tabId) {
    const tabBtns = document.querySelectorAll('.inspector-tab-btn');
    const tabPanes = document.querySelectorAll('.inspector-tab-pane');
    tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tabId));
    tabPanes.forEach(pane => pane.classList.toggle('active', pane.id === tabId));
  }

  document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('.inspector-tab-btn');
    if (tabBtn && tabBtn.dataset.tab) {
      setInspectorActiveTab(tabBtn.dataset.tab);
    }
  });

  btnInspectorChangePrinting?.addEventListener('click', () => {
    setInspectorActiveTab('inspector-tab-versions');
  });

  if (btnSwitchToCollection) {
    btnSwitchToCollection.addEventListener('click', () => {
      setInspectorActiveTab('inspector-tab-collection');
    });
  }

  if (btnToggleArtCrop) {
    btnToggleArtCrop.addEventListener('click', () => {
      if (!state.selectedCard) return;
      isArtCropActive = !isArtCropActive;
      if (isArtCropActive) {
        if (window.Scryfall) {
          inspectorCardImg.src = window.Scryfall.getInitialSrc(state.selectedCard, true);
          window.Scryfall.loadInto(inspectorCardImg, state.selectedCard, true);
        } else {
          const artCropUrl = state.selectedCard.art_crop_url
            || (state.selectedCard.image_url ? state.selectedCard.image_url.replace('.jpg', '_art.jpg') : state.selectedCard.image_url);
          inspectorCardImg.src = artCropUrl;
        }
        inspectorCardImgWrap.classList.add('art-crop-mode');
        artCropBtnText.textContent = 'Full Card';
      } else {
        if (window.Scryfall) {
          inspectorCardImg.src = window.Scryfall.getInitialSrc(state.selectedCard, false);
          window.Scryfall.loadInto(inspectorCardImg, state.selectedCard, false);
        } else {
          inspectorCardImg.src = state.selectedCard.image_url;
        }
        inspectorCardImgWrap.classList.remove('art-crop-mode');
        artCropBtnText.textContent = 'Art View';
      }
    });
  }

  // ============================================================
  // EXTENSION: DFC TRANSFORM, RULINGS, TOKENS, ROLE TAGGING
  // ============================================================
  const btnTransformCard = document.getElementById('btn-transform-card');
  const transformBtnText = document.getElementById('transform-btn-text');
  const inspectorRulingsList = document.getElementById('inspector-rulings-list');
  const inspectorTabRulingsCount = document.getElementById('inspector-tab-rulings-count');
  const inspectorTokensList = document.getElementById('inspector-tokens-list');
  const inspectorTabTokensCount = document.getElementById('inspector-tab-tokens-count');
  const inspectorRoleTagsChips = document.getElementById('inspector-role-tags-chips');
  const inspectorTagsActiveCount = document.getElementById('inspector-tags-active-count');

  function renderCardInspectorExtensions(card) {
    if (!card) return;

    // 1. Double-Faced Card (DFC) Flip Controller
    const dfcData = window.CARD_DFC_FACES
      ? (window.CARD_DFC_FACES[card.id] || (card.name && Object.values(window.CARD_DFC_FACES).find(d => d.front.name.toLowerCase() === card.name.toLowerCase())))
      : null;
    if (dfcData) {
      card.has_multiple_faces = true;
    }
    const transformBtn = document.getElementById('btn-transform-card');
    if (dfcData && transformBtn) {
      transformBtn.style.display = 'inline-flex';
      card.currentDfcFace = 'front';
      const label = transformBtn.querySelector('#transform-btn-text');
      if (label) label.textContent = 'Flip';

      // Clean replacement of click listener
      const newBtn = transformBtn.cloneNode(true);
      transformBtn.parentNode.replaceChild(newBtn, transformBtn);

      newBtn.addEventListener('click', () => {
        card.currentDfcFace = (card.currentDfcFace === 'front') ? 'back' : 'front';
        const faceData = dfcData[card.currentDfcFace];

        // Animate flip
        if (inspectorCardImgWrap) {
          inspectorCardImgWrap.classList.add('card-flip-animation');
          setTimeout(() => {
            inspectorCardImgWrap.classList.remove('card-flip-animation');
          }, 500);
        }

        if (inspectorCardImg) inspectorCardImg.src = faceData.image_url;
        if (inspectorCardName) inspectorCardName.textContent = faceData.name;
        if (inspectorCardType) inspectorCardType.textContent = faceData.type_line;
        if (inspectorCardMana) inspectorCardMana.innerHTML = formatManaSymbols(faceData.mana_cost || '');
        if (inspectorCardOracle) {
          inspectorCardOracle.innerHTML = formatManaSymbols((faceData.text || '').replace(/\n/g, '<br>'));
        }

        const newLabel = newBtn.querySelector('#transform-btn-text');
        if (newLabel) {
          newLabel.textContent = card.currentDfcFace === 'front' ? 'Flip' : 'Flip to Front';
        }
        showToast(`Flipped: ${faceData.name}`);
      });
    } else if (transformBtn) {
      transformBtn.style.display = 'none';
    }

    // 2. Official Gatherer / Scryfall Rulings Accordion
    const rulings = (window.CARD_RULINGS && window.CARD_RULINGS[card.id]) || [];
    const rulingsCountBadge = document.getElementById('inspector-tab-rulings-count');
    const rulingsListEl = document.getElementById('inspector-rulings-list');
    if (rulingsCountBadge) {
      rulingsCountBadge.textContent = rulings.length;
    }
    if (rulingsListEl) {
      if (rulings.length === 0) {
        rulingsListEl.innerHTML = `
          <div class="ruling-empty-box">
            <div style="font-weight: 700; margin-bottom: 4px;">No Gatherer Rulings Published</div>
            <div style="font-size: 0.78rem; color: var(--md-sys-color-on-surface-variant);">
              This card operates under standard MTG Comprehensive Rules without card-specific errata.
            </div>
          </div>
        `;
      } else {
        let html = '';
        rulings.forEach((r, idx) => {
          html += `
            <div class="ruling-accordion-card">
              <div class="ruling-accordion-header">
                <span class="ruling-date-pill">${r.date}</span>
                <span class="ruling-source-pill">Official WotC Ruling #${idx + 1}</span>
              </div>
              <div class="ruling-accordion-body">${formatManaSymbols(r.text)}</div>
            </div>
          `;
        });
        rulingsListEl.innerHTML = html;
      }
    }

    // 3. Tokens, Emblems & Related Cards Tab
    const tokens = (window.CARD_TOKENS && window.CARD_TOKENS[card.id]) || [];
    const tokensCountBadge = document.getElementById('inspector-tab-tokens-count');
    const tokensListEl = document.getElementById('inspector-tokens-list');
    if (tokensCountBadge) {
      tokensCountBadge.textContent = tokens.length;
    }
    if (tokensListEl) {
      if (tokens.length === 0) {
        tokensListEl.innerHTML = `
          <div class="ruling-empty-box">
            <div style="font-weight: 700; margin-bottom: 4px;">No Associated Tokens or Emblems</div>
            <div style="font-size: 0.78rem; color: var(--md-sys-color-on-surface-variant);">
              This card does not generate tokens, counters, or emblems during standard play.
            </div>
          </div>
        `;
      } else {
        let html = '';
        tokens.forEach(tok => {
          const ptText = tok.power !== undefined ? ` · <b>${tok.power}/${tok.toughness}</b>` : '';
          html += `
            <div class="token-showcase-card">
              <img src="${tok.image_url}" alt="${tok.name}" class="token-card-thumb" onerror="this.src='logo.svg'">
              <div class="token-card-info">
                <div class="token-card-name">${tok.name}</div>
                <div class="token-card-type">${tok.type_line}${ptText}</div>
                <div class="token-card-text">${formatManaSymbols(tok.text || '')}</div>
                <button class="m3-btn-outlined btn-add-token-deck" data-name="${tok.name}" style="height: 30px; font-size: 0.72rem; padding: 0 10px; margin-top: 8px;">
                  + Add Token to Deck Zone
                </button>
              </div>
            </div>
          `;
        });
        tokensListEl.innerHTML = html;

        tokensListEl.querySelectorAll('.btn-add-token-deck').forEach(btn => {
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const tokName = btn.dataset.name;
            showToast(`Added ${tokName} to active deck`);
          });
        });
      }
    }

    // 4. Custom Deck Role Tagging
    const roleTagsChipsEl = document.getElementById('inspector-role-tags-chips');
    const tagsCountEl = document.getElementById('inspector-tags-active-count');
    if (roleTagsChipsEl) {
      const standardRoles = ['Ramp', 'CardDraw', 'Removal', 'BoardWipe', 'Finisher', 'Tutor', 'Counterspell', 'Synergy', 'Land'];
      const activeTags = new Set((window.state?.cardTags && window.state.cardTags[card.id]) || []);

      function updateTagsDisplay() {
        if (tagsCountEl) {
          tagsCountEl.textContent = `${activeTags.size} active tag${activeTags.size !== 1 ? 's' : ''}`;
        }
      }

      function renderChips() {
        roleTagsChipsEl.innerHTML = '';
        standardRoles.forEach(role => {
          const isSelected = activeTags.has(role);
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = `role-tag-chip ${isSelected ? 'active' : ''}`;
          chip.textContent = `#${role}`;
          chip.addEventListener('click', () => {
            if (activeTags.has(role)) {
              activeTags.delete(role);
            } else {
              activeTags.add(role);
            }
            if (window.state) {
              window.state.cardTags[card.id] = Array.from(activeTags);
            }
            renderChips();
            updateTagsDisplay();
            window.dispatchEvent(new CustomEvent('manaforge:card-tags-changed', {
              detail: { cardId: card.id, tags: Array.from(activeTags) }
            }));
            if (window.showToast) {
              window.showToast(`${activeTags.has(role) ? 'Added' : 'Removed'} #${role} for ${card.name}`);
            }
            if (window.organizeArenaByGrouping && window.state?.deckGrouping === 'role') {
              window.organizeArenaByGrouping('role');
            }
          });
          roleTagsChipsEl.appendChild(chip);
        });
        updateTagsDisplay();
      }

      renderChips();
    }
  }

  window.openCardInspector = function(card, initialTab = 'inspector-tab-overview', openInArtCrop = false) {
    if (!card) return;
    if (!card.id && card.cardId) {
      card.id = card.cardId;
    }
    state.selectedCard = card;
    isArtCropActive = !!openInArtCrop;
    if (artCropBtnText) artCropBtnText.textContent = isArtCropActive ? 'Full Card' : 'Art View';
    if (inspectorCardImgWrap) {
      inspectorCardImgWrap.classList.toggle('art-crop-mode', isArtCropActive);
    }

    // Header & Media
    inspectorCardName.textContent = card.name;
    inspectorCardImg.alt = card.name;
    if (window.Scryfall) {
      inspectorCardImg.src = window.Scryfall.getInitialSrc(card, isArtCropActive);
      window.Scryfall.loadInto(inspectorCardImg, card, isArtCropActive);
    } else {
      inspectorCardImg.src = isArtCropActive ? (card.art_crop_url || card.image_url) : card.image_url;
    }
    inspectorCardType.textContent = card.type_line;
    inspectorCardMana.innerHTML = formatManaSymbols(card.mana_cost || '');

    const ownedCount = card.owned || 0;
    const foilCount = card.owned_foil || 0;
    const regCount = Math.max(0, ownedCount - foilCount);

    if (inspectorTabOwnedChip) inspectorTabOwnedChip.textContent = `${ownedCount}x`;
    if (inspectorFooterOwnedLabel) {
      inspectorFooterOwnedLabel.textContent = `In Collection: ${ownedCount}x (${card.condition || 'NM'})`;
    }

    // Unobstructed Card Art (No stats or badges overlaying the card illustration)
    if (inspectorImgBadges) {
      inspectorImgBadges.innerHTML = '';
    }

    // Power / Toughness / Loyalty
    if (inspectorCardStatsRow) {
      inspectorCardStatsRow.innerHTML = '';
      if (card.power !== undefined && card.toughness !== undefined) {
        inspectorCardStatsRow.innerHTML += `<div class="inspector-stat-badge"><b>${card.power}/${card.toughness}</b> P/T</div>`;
      }
      if (card.loyalty !== undefined) {
        inspectorCardStatsRow.innerHTML += `<div class="inspector-stat-badge"><b>${card.loyalty}</b> Loyalty</div>`;
      }
    }

    // Overview Attribute Grid
    if (inspectorCmcVal) {
      inspectorCmcVal.textContent = card.mana_value !== undefined ? card.mana_value : (card.cmc || 0);
    }
    if (inspectorColorsVal) {
      if (card.colors && card.colors.length > 0) {
        inspectorColorsVal.innerHTML = card.colors.map(c => `<i class="ms ms-${c.toLowerCase()} ms-cost"></i>`).join(' ');
      } else {
        inspectorColorsVal.textContent = 'Colorless';
      }
    }
    if (inspectorIdentityVal) {
      if (card.color_identity && card.color_identity.length > 0) {
        inspectorIdentityVal.innerHTML = card.color_identity.map(c => `<i class="ms ms-${c.toLowerCase()} ms-cost"></i>`).join(' ');
      } else {
        inspectorIdentityVal.textContent = 'Colorless';
      }
    }
    if (inspectorRarityVal) {
      const rarityCap = (card.rarity || 'common').charAt(0).toUpperCase() + (card.rarity || 'common').slice(1);
      inspectorRarityVal.innerHTML = `<span class="rarity-tag ${card.rarity || 'common'}">${rarityCap}</span>`;
    }
    if (inspectorSetVal) {
      const code = (card.set_code || 'SET').toUpperCase();
      inspectorSetVal.innerHTML = `
        <span style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer;" title="View all cards from this set" id="btn-inspector-view-set">
          <span>${card.set_name || 'Set'} (${code})</span>
          <span style="font-size: 0.68rem; background: var(--md-sys-color-secondary-container); color: var(--md-sys-color-on-secondary-container); padding: 1px 6px; border-radius: 4px; font-weight: 700;">View Set →</span>
        </span>
      `;
      inspectorSetVal.querySelector('#btn-inspector-view-set')?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (window.openSetExplorer) {
          const scrim = document.getElementById('inspector-sheet-scrim');
          if (scrim) scrim.style.display = 'none';
          const tabBtn = document.querySelector('.nav-rail-destination[data-target="view-search"]');
          if (tabBtn) tabBtn.click();
          window.openSetExplorer(code);
        }
      });
    }
    if (inspectorArtistVal) {
      inspectorArtistVal.textContent = card.artist_name || 'Unknown Artist';
    }

    // Prices
    const priceUsd = card.price_usd || 0;
    const foilPriceUsd = card.foil_price_usd || (priceUsd * 1.5);
    if (inspectorCardPrice) inspectorCardPrice.textContent = window.formatPrice ? window.formatPrice(priceUsd) : `$${priceUsd.toFixed(2)}`;
    if (inspectorCardFoilPrice) inspectorCardFoilPrice.textContent = window.formatPrice ? window.formatPrice(foilPriceUsd) : `$${foilPriceUsd.toFixed(2)}`;

    // Live Physical Inventory Breakdown
    const physBreakdown = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(card.id) : null;
    const inBinderCount = physBreakdown ? physBreakdown.inBinderCount : ownedCount;
    const inDecksCount = physBreakdown ? physBreakdown.inDecksCount : 0;
    const inDecksList = physBreakdown ? physBreakdown.inDecksList : [];

    // Mini Collection Banner
    if (inspectorMiniOwned) {
      if (inDecksCount > 0) {
        inspectorMiniOwned.textContent = `Owned: ${ownedCount}x (${inBinderCount} in binder, ${inDecksCount} in decks)`;
      } else {
        inspectorMiniOwned.textContent = `Owned: ${ownedCount}x (${foilCount} foil)`;
      }
    }
    if (inspectorMiniBinder) {
      if (inBinderCount === 0 && inDecksCount > 0) {
        inspectorMiniBinder.innerHTML = `<span style="color:#ffb74d; font-weight:700;">All copies sleeved in decks</span>`;
      } else {
        inspectorMiniBinder.textContent = `Binder: ${card.binder || 'Unassigned'} (${inBinderCount} present)`;
      }
    }

    // Oracle Rules Text & Keywords
    if (inspectorCardOracle) {
      inspectorCardOracle.innerHTML = formatManaSymbols(card.oracle_text || 'No oracle text available.');
    }
    if (inspectorKeywordsContainer) {
      inspectorKeywordsContainer.innerHTML = '';
      if (card.keywords && card.keywords.length > 0) {
        inspectorKeywordsContainer.style.display = 'flex';
        card.keywords.forEach(kw => {
          const pill = document.createElement('span');
          pill.className = 'inspector-keyword-pill';
          pill.textContent = kw;
          inspectorKeywordsContainer.appendChild(pill);
        });
      } else {
        inspectorKeywordsContainer.style.display = 'none';
      }
    }
    if (inspectorFlavorText) {
      if (card.flavor_text) {
        inspectorFlavorText.style.display = 'block';
        inspectorFlavorText.textContent = `"${card.flavor_text}"`;
      } else {
        inspectorFlavorText.style.display = 'none';
      }
    }

    // Rules & Legality Tab
    if (inspectorLegalitiesGrid) {
      inspectorLegalitiesGrid.innerHTML = '';
      const formats = ['Commander', 'Modern', 'Legacy', 'Vintage', 'Pioneer', 'Standard', 'Pauper'];
      formats.forEach(fmt => {
        const key = fmt.toLowerCase();
        let status = 'NOT_LEGAL';
        if (card.legalities && card.legalities[key]) {
          status = card.legalities[key];
        } else if (card.legalities && (card.legalities.commander === 'LEGAL' || card.legalities.modern === 'LEGAL')) {
          status = (fmt === 'Standard' || fmt === 'Pioneer') ? 'NOT_LEGAL' : 'LEGAL';
        }
        const item = document.createElement('div');
        item.className = `legality-item ${status.toLowerCase()}`;
        item.innerHTML = `
          <span class="legality-format">${fmt}</span>
          <span class="legality-badge ${status.toLowerCase()}">${status === 'LEGAL' ? 'Legal' : (status === 'BANNED' ? 'Banned' : 'Not Legal')}</span>
        `;
        inspectorLegalitiesGrid.appendChild(item);
      });
    }

    if (inspectorCollectorNum) {
      const idStr = card.id || card.cardId || card.name || '001';
      const num = card.collector_number || Math.abs(idStr.split('').reduce((a,c)=>a+c.charCodeAt(0),0) % 280 + 1).toString().padStart(3, '0');
      inspectorCollectorNum.textContent = `#${num}`;
    }
    if (inspectorReservedVal) {
      inspectorReservedVal.textContent = card.is_reserved ? 'Yes (Reserved List)' : 'No';
      inspectorReservedVal.style.color = card.is_reserved ? '#ffb74d' : 'inherit';
    }
    if (inspectorFacesVal) {
      inspectorFacesVal.textContent = card.has_multiple_faces ? 'Double-Faced (Flip / Modal)' : 'Single-Faced';
    }
    if (inspectorProducedManaVal) {
      if (card.produced_mana && card.produced_mana.length > 0) {
        inspectorProducedManaVal.innerHTML = card.produced_mana.map(m => `<i class="ms ms-${m.toLowerCase()} ms-cost"></i>`).join(' ');
      } else {
        inspectorProducedManaVal.textContent = 'None';
      }
    }
    if (inspectorEdhrecRank) {
      inspectorEdhrecRank.textContent = card.edhrec_rank ? `#${card.edhrec_rank.toLocaleString()}` : '—';
    }
    if (inspectorEdhrecSalt) {
      inspectorEdhrecSalt.textContent = card.edhrec_saltiness !== undefined ? `${(card.edhrec_saltiness * 100).toFixed(0)}% Salt` : '0%';
    }

    // Collection & Inventory Tab
    if (collTotalOwned) collTotalOwned.textContent = `${ownedCount}x`;
    if (collFoilSplit) collFoilSplit.textContent = `${regCount} regular / ${foilCount} foil`;

    const conditionMap = {
      'NM': { title: 'Near Mint', desc: 'Minimal or no wear, crisp corners' },
      'LP': { title: 'Lightly Played', desc: 'Minor border or corner wear' },
      'MP': { title: 'Moderately Played', desc: 'Noticeable border/corner wear or scuffs' },
      'HP': { title: 'Heavily Played', desc: 'Significant wear, creases, or major whitening' },
      'DMG': { title: 'Damaged', desc: 'Severe tears, bends, or liquid damage' }
    };
    if (collConditionVal && collConditionDesc) {
      if (ownedCount === 0) {
        collConditionVal.textContent = '—';
        collConditionDesc.textContent = 'Unowned';
      } else if (ownedCount > 1) {
        collConditionVal.textContent = 'Various';
        collConditionDesc.textContent = 'Multiple copies';
      } else {
        const cardCond = card.condition || 'NM';
        const condInfo = conditionMap[cardCond] || conditionMap['NM'];
        collConditionVal.textContent = cardCond;
        collConditionDesc.textContent = condInfo.title;
      }
    }

    // Valuation calculations
    const purchasePerCard = card.purchase_price || (priceUsd * 0.72);
    const totalCurrentVal = ownedCount * priceUsd;
    const totalPurchaseCost = ownedCount * purchasePerCard;
    const gainDiff = totalCurrentVal - totalPurchaseCost;
    const gainPct = totalPurchaseCost > 0 ? ((gainDiff / totalPurchaseCost) * 100).toFixed(1) : '+0.0';

    if (collTotalVal) collTotalVal.textContent = `$${totalCurrentVal.toFixed(2)}`;
    if (collGainLoss) {
      const isPositive = gainDiff >= 0;
      collGainLoss.innerHTML = `<span style="color: ${isPositive ? '#81c784' : '#e57373'}; font-weight:700;">${isPositive ? '+' : ''}${gainPct}% (${isPositive ? '+' : ''}$${gainDiff.toFixed(2)})</span>`;
    }

    // Finishes and Flags
    if (collFinishFlag) {
      collFinishFlag.textContent = (card.is_foil || foilCount > 0) ? 'Traditional Foil Print' : 'Regular Non-Foil Finish';
    }
    if (collSignedFlag) {
      collSignedFlag.textContent = card.is_signed ? `Signed by ${card.artist_name || 'Artist'}` : 'Not Signed';
    }
    if (collAlteredFlag) {
      collAlteredFlag.textContent = card.is_altered ? 'Hand-painted custom alter' : 'Original Artwork (Unaltered)';
    }
    if (collProxyFlag) {
      collProxyFlag.textContent = card.is_proxy ? 'High-Res Playtest Proxy' : 'Authentic WotC Card';
    }

    // Storage: Binder placement with strict physical exclusivity
    if (collBinderLoc) {
      if (card.binder && inBinderCount > 0) {
        const presentBinderCards = state.cards.filter(c => {
          if (c.binder !== card.binder) return false;
          const b = window.getCardPhysicalBreakdown ? window.getCardPhysicalBreakdown(c.id) : null;
          return b ? b.inBinderCount > 0 : ((c.owned || 0) > 0);
        });
        const cardIndex = presentBinderCards.findIndex(c => c.id === card.id);
        const binderObj = state.binders.find(b => b.name === card.binder || b.id === card.binderId);
        let locDesc = '';
        if (binderObj && binderObj.type === 'box') {
          locDesc = `<b>${card.binder}</b> (Card Box — Continuous Single Page)`;
        } else {
          const pageSize = (binderObj && binderObj.pageSize) ? binderObj.pageSize : 9;
          const pageNum = cardIndex >= 0 ? Math.floor(cardIndex / pageSize) + 1 : 1;
          const slotNum = cardIndex >= 0 ? (cardIndex % pageSize) + 1 : 1;
          locDesc = `<b>${card.binder}</b> — Page ${pageNum}, Pocket #${slotNum}`;
        }
        collBinderLoc.innerHTML = `${locDesc} <span style="display:inline-block; margin-left:6px; font-weight:700; color:#81c784;">(${inBinderCount} ${inBinderCount === 1 ? 'copy' : 'copies'} in binder)</span>`;
      } else if (inDecksCount > 0) {
        collBinderLoc.innerHTML = `<span style="font-weight:700; color:#ffb74d;">Not in any binder</span> <span style="color: var(--md-sys-color-on-surface-variant);">(all ${ownedCount} ${ownedCount === 1 ? 'copy is' : 'copies are'} currently in decks)</span>`;
      } else {
        collBinderLoc.textContent = 'Not currently stored in a binder';
      }
    }

    // Storage: Deck placements with instant Return action
    if (collDecksLoc) {
      if (inDecksList.length > 0) {
        const deckItems = inDecksList.map(item => `${item.deckName} (Slot #${item.slotIndex}${item.isSideboard ? ' SB' : ''})`).join(', ');
        collDecksLoc.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <span>${deckItems}</span>
            <div>
              <button class="m3-btn-outlined" id="btn-inspector-return-copy" style="height: 26px; padding: 0 8px; font-size: 0.70rem;">
                Return 1x Copy to Binder
              </button>
            </div>
          </div>
        `;
        collDecksLoc.querySelector('#btn-inspector-return-copy')?.addEventListener('click', () => {
          if (window.returnCardCopyFromDeck) {
            window.returnCardCopyFromDeck(card.id);
          }
        });
      } else {
        collDecksLoc.textContent = 'Not currently in any active decks (all copies in binder)';
      }
    }

    if (collAcquisitionInfo) {
      const isPositive = gainDiff >= 0;
      collAcquisitionInfo.innerHTML = `Purchase: $${purchasePerCard.toFixed(2)} ea • Market: $${priceUsd.toFixed(2)} ea • P/L: <b style="color: ${isPositive ? '#81c784' : '#e57373'};">${isPositive ? '+' : ''}$${gainDiff.toFixed(2)}</b>`;
    }

    // --------------------------------------------------------
    // TAB 4: PRINTINGS & VERSIONS RENDERING
    // --------------------------------------------------------
    const printings = window.getCardPrintings ? window.getCardPrintings(card.name) : [card];
    if (inspectorTabVersionsCount) inspectorTabVersionsCount.textContent = printings.length;
    if (inspectorChangePrintingLabel) inspectorChangePrintingLabel.textContent = `Versions (${printings.length})`;

    if (inspectorVersionsList) {
      inspectorVersionsList.innerHTML = '';
      const activeDeck = state.decks.find(d => d.id === state.activeDeckId);
      const deckEntry = activeDeck?.cards?.find(dc => 
        dc.cardId === card.id || 
        (dc.name && dc.name.toLowerCase() === card.name.toLowerCase())
      );

      printings.forEach(p => {
        const isActivePrinting = deckEntry ? (deckEntry.cardId === p.id) : (p.id === card.id);
        const cardEl = document.createElement('div');
        cardEl.className = `inspector-version-card ${isActivePrinting ? 'is-active' : ''}`;

        const ownedText = (p.owned || 0) > 0
          ? `<span class="coll-badge owned">In Collection: ${p.owned}x${p.binder ? ` (${p.binder})` : ''}</span>`
          : `<span class="coll-badge missing">Unowned</span>`;

        let actionBtnHtml = '';
        if (isActivePrinting) {
          actionBtnHtml = `<span class="version-active-badge">Active Deck Printing</span>`;
        } else if (deckEntry) {
          actionBtnHtml = `<button class="m3-btn-outlined btn-select-deck-version" style="height: 30px; padding: 0 10px; font-size: 0.72rem;">Select for Deck</button>`;
        } else {
          actionBtnHtml = `<button class="m3-btn-outlined btn-select-deck-version" style="height: 30px; padding: 0 10px; font-size: 0.72rem;">Add to Deck...</button>`;
        }

        const vLiveImg = window.Scryfall ? window.Scryfall.getLiveImageUrl(p) : (p.image_url || 'logo.svg');
        const vInitialSrc = window.Scryfall ? window.Scryfall.getInitialSrc(p) : (p.image_url || 'logo.svg');

        cardEl.innerHTML = `
          <img src="${vInitialSrc}" data-scryfall-src="${vLiveImg}" data-fallback="${p.image_url || 'logo.svg'}" alt="${p.name}" class="version-card-thumb scryfall-card-img" title="Click to preview artwork" onerror="if(window.Scryfall) window.Scryfall.handleError(this); else this.src='logo.svg';">
          <div class="version-card-info">
            <div class="version-card-header">
              <span class="version-set-name">${p.set_name || 'Set'} (${(p.set_code || 'SET').toUpperCase()})</span>
              <span class="rarity-tag ${(p.rarity || 'common').toLowerCase()}">${(p.rarity || 'common').toUpperCase()}</span>
              ${ownedText}
            </div>
            <div class="version-card-meta">
              <span>#${p.collector_number || '001'}</span>
              <span>•</span>
              <span>${p.artist_name || 'Unknown Artist'}</span>
              <span>•</span>
              <span style="color: var(--md-sys-color-tertiary); font-weight: 700;">$${(p.price_usd || 0).toFixed(2)}</span>
              ${p.foil_price_usd ? `<span style="opacity: 0.8;">(Foil: $${p.foil_price_usd.toFixed(2)})</span>` : ''}
            </div>
          </div>
          <div style="flex-shrink: 0;">
            ${actionBtnHtml}
          </div>
        `;

        const vThumb = cardEl.querySelector('.version-card-thumb');
        if (vThumb && window.Scryfall) {
          window.Scryfall.observe(vThumb);
        }

        // Click thumbnail to preview
        cardEl.querySelector('.version-card-thumb').addEventListener('click', () => {
          if (window.Scryfall) {
            inspectorCardImg.src = window.Scryfall.getInitialSrc(p);
            window.Scryfall.loadInto(inspectorCardImg, p, false);
          } else {
            inspectorCardImg.src = p.image_url;
          }
          isArtCropActive = false;
          if (artCropBtnText) artCropBtnText.textContent = 'Art View';
          if (inspectorCardImgWrap) inspectorCardImgWrap.classList.remove('art-crop-mode');
          showToast(`Previewing ${p.set_name} (${p.set_code})`);
        });

        // Click Select for Deck
        cardEl.querySelector('.btn-select-deck-version')?.addEventListener('click', () => {
          if (deckEntry) {
            deckEntry.cardId = p.id;
            state.selectedCard = p;
            openCardInspector(p, 'inspector-tab-versions');
            if (window.renderDeckBuilder) window.renderDeckBuilder();
            showToast(`Updated ${card.name} printing to ${p.set_name} (${p.set_code})`);
          } else {
            if (window.openChooseDeckModal) {
              window.openChooseDeckModal(p);
            } else if (window.addCardToActiveDeck) {
              window.addCardToActiveDeck(p.id);
            }
          }
        });

        inspectorVersionsList.appendChild(cardEl);
      });
    }

    // --------------------------------------------------------
    // PHYSICAL SLOTS & BINDER LINKING RENDERING
    // --------------------------------------------------------
    if (inspectorDeckSlotsSection && inspectorDeckSlotsList) {
      const activeDeck = state.decks.find(d => d.id === state.activeDeckId);
      const deckEntry = activeDeck?.cards?.find(dc => 
        dc.cardId === card.id || 
        (dc.name && dc.name.toLowerCase() === card.name.toLowerCase())
      );

      if (!deckEntry) {
        inspectorDeckSlotsSection.style.display = 'none';
      } else {
        inspectorDeckSlotsSection.style.display = 'block';
        const slots = window.ensureDeckCardPhysicalSlots(deckEntry, activeDeck);
        const linkedCount = slots.filter(s => !s.isUnlinked).length;
        if (inspectorDeckSlotsSummary) {
          inspectorDeckSlotsSummary.textContent = `${linkedCount}/${slots.length} Linked`;
          inspectorDeckSlotsSummary.className = `coll-badge coll-linked-badge ${linkedCount === slots.length ? 'full' : (linkedCount > 0 ? 'partial' : 'none')}`;
        }

        renderSlotsContainer(inspectorDeckSlotsList, deckEntry, activeDeck);
      }
    }

    renderCardInspectorExtensions(card);
    setInspectorActiveTab(initialTab);
    inspectorScrim.classList.add('open');
  };

  // Helper to render slots in either inspector or modal
  function renderSlotsContainer(container, deckEntry, activeDeck) {
    if (!container || !deckEntry) return;
    container.innerHTML = '';
    const slots = deckEntry.physicalSlots || [];

    slots.forEach(slot => {
      const slotCard = document.createElement('div');
      slotCard.className = `deck-slot-card ${slot.isUnlinked ? 'unlinked' : 'linked'}`;

      let locationHtml = '';
      let actionsHtml = '';

      if (!slot.isUnlinked) {
        locationHtml = `
          <div class="deck-slot-location">
            <span style="font-size: 0.72rem; color: var(--md-sys-color-on-surface-variant);">Home Binder:</span>
            <span class="storage-badge binder">${slot.binderName || 'Binder'}</span>
            <span>(Page ${slot.pageNumber || 1}, Pocket #${slot.pocketNumber || slot.slotIndex})</span>
          </div>
          <div class="deck-slot-subtext">${slot.condition || 'NM'} • ${slot.finish || 'Regular'} • $${(slot.price || 0).toFixed(2)}</div>
        `;
        actionsHtml = `
          <button class="m3-btn-text btn-change-slot" style="font-size: 0.74rem;">Change Copy</button>
          <button class="m3-btn-text btn-unlink-slot" style="font-size: 0.74rem; color: #e57373;">Unassign</button>
        `;
      } else {
        locationHtml = `
          <div class="deck-slot-location" style="color: var(--md-sys-color-on-surface-variant); font-style: italic;">
            Unassigned (Proxy / Need to acquire)
          </div>
          <div class="deck-slot-subtext">No physical card from collection assigned to this slot</div>
        `;
        actionsHtml = `
          <button class="m3-btn-outlined btn-link-slot" style="height: 30px; font-size: 0.72rem; padding: 0 10px;">Assign Physical Copy</button>
        `;
      }

      slotCard.innerHTML = `
        <div class="deck-slot-num">Slot #${slot.slotIndex}</div>
        <div class="deck-slot-details">
          ${locationHtml}
          <div class="slot-picker-wrap" style="display: none; margin-top: 8px;"></div>
        </div>
        <div style="display: flex; gap: 4px; align-items: center; flex-shrink: 0;">
          ${actionsHtml}
        </div>
      `;

      const pickerWrap = slotCard.querySelector('.slot-picker-wrap');

      // Unlink button
      slotCard.querySelector('.btn-unlink-slot')?.addEventListener('click', () => {
        slot.isUnlinked = true;
        slot.linkedCardId = null;
        slot.binderName = null;
        slot.pocketNumber = null;
        slot.pageNumber = null;
        renderSlotsContainer(container, deckEntry, activeDeck);
        if (inspectorDeckSlotsSummary) {
          const linked = (deckEntry.physicalSlots || []).filter(s => !s.isUnlinked).length;
          inspectorDeckSlotsSummary.textContent = `${linked}/${slots.length} Linked`;
          inspectorDeckSlotsSummary.className = `coll-badge coll-linked-badge ${linked === slots.length ? 'full' : (linked > 0 ? 'partial' : 'none')}`;
        }
        if (slotLinkerStatusSummary) {
          const linked = (deckEntry.physicalSlots || []).filter(s => !s.isUnlinked).length;
          slotLinkerStatusSummary.textContent = `${linked}/${deckEntry.count} Copies Linked to Binders`;
        }
        if (window.refreshAllCollectionViews) {
          window.refreshAllCollectionViews();
        } else {
          if (window.renderDeckBuilder) window.renderDeckBuilder();
          if (window.renderCollection) window.renderCollection();
          if (window.renderBindersOverview) window.renderBindersOverview();
        }
        showToast(`Unlinked Slot #${slot.slotIndex} (returned to binder)`);
      });

      // Link / Change button
      const openPicker = () => {
        if (!pickerWrap) return;
        const isVisible = pickerWrap.style.display !== 'none';
        pickerWrap.style.display = isVisible ? 'none' : 'block';
        if (isVisible) return;

        pickerWrap.innerHTML = '';
        const pickerBox = document.createElement('div');
        pickerBox.className = 'slot-picker-container';

        // Find available owned cards with this name
        const candidates = window.getPhysicalCardsAvailableForName 
          ? window.getPhysicalCardsAvailableForName(deckEntry.name, slot) 
          : [];

        if (candidates.length === 0) {
          pickerBox.innerHTML = '<div style="font-size:0.72rem; color:var(--md-sys-color-on-surface-variant); font-style:italic;">No owned copies found in collection binders.</div>';
        } else {
          candidates.forEach((item, cIdx) => {
            const cand = item.card;
            const opt = document.createElement('div');
            opt.className = 'slot-picker-option';
            const binderTitle = cand.binder || 'Loose Collection';
            const cond = cand.condition || 'NM';
            const finish = (cand.is_foil || cand.owned_foil > 0) ? 'Foil' : 'Regular';
            const isAvail = item.available > 0;

            if (isAvail) {
              opt.innerHTML = `
                <span><b>${binderTitle}</b> · ${finish} (${cond}) · (${item.available} available in binder) · $${cand.price_usd.toFixed(2)}</span>
                <button class="m3-btn-filled" style="height: 24px; padding: 0 8px; font-size: 0.68rem;">Assign</button>
              `;
              opt.addEventListener('click', () => {
                slot.isUnlinked = false;
                slot.linkedCardId = cand.id;
                slot.binderName = binderTitle;
                slot.pocketNumber = slot.slotIndex;
                slot.pageNumber = 1;
                slot.finish = finish;
                slot.condition = cond;
                slot.price = cand.price_usd;
                renderSlotsContainer(container, deckEntry, activeDeck);
                if (inspectorDeckSlotsSummary) {
                  const linked = (deckEntry.physicalSlots || []).filter(s => !s.isUnlinked).length;
                  inspectorDeckSlotsSummary.textContent = `${linked}/${slots.length} Assigned`;
                  inspectorDeckSlotsSummary.className = `coll-badge coll-linked-badge ${linked === slots.length ? 'full' : (linked > 0 ? 'partial' : 'none')}`;
                }
                if (slotLinkerStatusSummary) {
                  const linked = (deckEntry.physicalSlots || []).filter(s => !s.isUnlinked).length;
                  slotLinkerStatusSummary.textContent = `${linked}/${deckEntry.count} Physical Copies Assigned`;
                }
                if (window.refreshAllCollectionViews) {
                  window.refreshAllCollectionViews();
                } else {
                  if (window.renderDeckBuilder) window.renderDeckBuilder();
                  if (window.renderCollection) window.renderCollection();
                  if (window.renderBindersOverview) window.renderBindersOverview();
                }
                showToast(`Moved Copy #${slot.slotIndex} from ${binderTitle} to deck`);
              });
            } else {
              opt.innerHTML = `
                <span style="opacity: 0.6;"><b>${binderTitle}</b> · ${finish} (${cond}) · (0 available — all copies in decks)</span>
                <button class="m3-btn-outlined" disabled style="opacity: 0.4; height: 24px; padding: 0 8px; font-size: 0.68rem;">In Use</button>
              `;
            }
            pickerBox.appendChild(opt);
          });
        }

        // Add option to mark as proxy/unlinked
        const unlinkedOpt = document.createElement('div');
        unlinkedOpt.className = 'slot-picker-option';
        unlinkedOpt.innerHTML = `
          <span style="color: var(--md-sys-color-on-surface-variant); font-style: italic;">Mark as Proxy / Unassigned</span>
          <button class="m3-btn-text" style="height: 24px; padding: 0 8px; font-size: 0.68rem;">Select</button>
        `;
        unlinkedOpt.addEventListener('click', () => {
          slot.isUnlinked = true;
          slot.linkedCardId = null;
          slot.binderName = null;
          renderSlotsContainer(container, deckEntry, activeDeck);
          if (inspectorDeckSlotsSummary) {
            const linked = (deckEntry.physicalSlots || []).filter(s => !s.isUnlinked).length;
            inspectorDeckSlotsSummary.textContent = `${linked}/${slots.length} Assigned`;
            inspectorDeckSlotsSummary.className = `coll-badge coll-linked-badge ${linked === slots.length ? 'full' : (linked > 0 ? 'partial' : 'none')}`;
          }
          if (slotLinkerStatusSummary) {
            const linked = (deckEntry.physicalSlots || []).filter(s => !s.isUnlinked).length;
            slotLinkerStatusSummary.textContent = `${linked}/${deckEntry.count} Physical Copies Assigned`;
          }
          if (window.refreshAllCollectionViews) {
            window.refreshAllCollectionViews();
          } else {
            if (window.renderDeckBuilder) window.renderDeckBuilder();
            if (window.renderCollection) window.renderCollection();
            if (window.renderBindersOverview) window.renderBindersOverview();
          }
          showToast(`Slot #${slot.slotIndex} set to Proxy (physical copy returned to binder)`);
        });
        pickerBox.appendChild(unlinkedOpt);

        pickerWrap.appendChild(pickerBox);
      };

      slotCard.querySelector('.btn-change-slot')?.addEventListener('click', openPicker);
      slotCard.querySelector('.btn-link-slot')?.addEventListener('click', openPicker);

      container.appendChild(slotCard);
    });
  }

  // --------------------------------------------------------
  // DEDICATED PHYSICAL SLOT LINKER MODAL
  // --------------------------------------------------------
  let activeModalDeckCard = null;

  window.openSlotLinkerModal = function(deckCard) {
    if (!deckCard) return;
    const activeDeck = state.decks.find(d => d.id === state.activeDeckId);
    if (!activeDeck) return;

    activeModalDeckCard = deckCard;
    window.ensureDeckCardPhysicalSlots(deckCard, activeDeck);

    if (slotLinkerModalTitle) slotLinkerModalTitle.textContent = `Physical Card Assignment — ${deckCard.name}`;
    if (slotLinkerModalSubtitle) slotLinkerModalSubtitle.textContent = `Assign physical copies from your collection to this deck (removed from binder while in deck)`;

    const updateModalSummary = () => {
      const linked = (deckCard.physicalSlots || []).filter(s => !s.isUnlinked).length;
      if (slotLinkerStatusSummary) {
        slotLinkerStatusSummary.textContent = `${linked}/${deckCard.count} Physical Copies Assigned`;
      }
    };

    updateModalSummary();
    if (slotLinkerSlotsList) {
      renderSlotsContainer(slotLinkerSlotsList, deckCard, activeDeck);
    }

    if (slotLinkerScrim) slotLinkerScrim.style.display = 'flex';
  };

  btnCloseSlotLinker?.addEventListener('click', () => {
    if (slotLinkerScrim) slotLinkerScrim.style.display = 'none';
  });

  btnDoneSlotLinker?.addEventListener('click', () => {
    if (slotLinkerScrim) slotLinkerScrim.style.display = 'none';
    if (window.renderDeckBuilder) window.renderDeckBuilder();
  });

  btnAutoLinkSlots?.addEventListener('click', () => {
    if (activeModalDeckCard) {
      const activeDeck = state.decks.find(d => d.id === state.activeDeckId);
      activeModalDeckCard.physicalSlots = null;
      window.ensureDeckCardPhysicalSlots(activeModalDeckCard, activeDeck);
      if (slotLinkerSlotsList) {
        renderSlotsContainer(slotLinkerSlotsList, activeModalDeckCard, activeDeck);
      }
      const linked = (activeModalDeckCard.physicalSlots || []).filter(s => !s.isUnlinked).length;
      if (slotLinkerStatusSummary) {
        slotLinkerStatusSummary.textContent = `${linked}/${activeModalDeckCard.count} Physical Copies Assigned`;
      }
      if (window.refreshAllCollectionViews) {
        window.refreshAllCollectionViews();
      } else if (window.renderDeckBuilder) {
        window.renderDeckBuilder();
      }
      showToast(`Auto-assigned ${linked} physical copies to deck`);
    }
  });

  slotLinkerScrim?.addEventListener('click', (e) => {
    if (e.target === slotLinkerScrim) slotLinkerScrim.style.display = 'none';
  });

  btnCloseInspector.addEventListener('click', () => inspectorScrim.classList.remove('open'));
  inspectorScrim.addEventListener('click', (e) => {
    if (e.target === inspectorScrim) inspectorScrim.classList.remove('open');
  });

  inspectorBtnAddDeck.addEventListener('click', () => {
    if (state.selectedCard) {
      if (window.openChooseDeckModal) {
        window.openChooseDeckModal(state.selectedCard);
      } else if (window.addCardToActiveDeck) {
        window.addCardToActiveDeck(state.selectedCard.id);
        playCardDropSound();
        showToast(`Added ${state.selectedCard.name} to deck`);
        inspectorScrim.classList.remove('open');
      }
    }
  });
});
