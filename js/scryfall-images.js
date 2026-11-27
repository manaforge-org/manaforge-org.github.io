// Manaforge Prototype: Scryfall Live Image Loader with Rate Limiting & Queue
// Safely loads live Scryfall card imagery while strictly adhering to Scryfall's 10 req/s limit

(function() {
  'use strict';

  // Scryfall Rate Limit configuration
  const RATE_LIMIT_INTERVAL_MS = 100; // Minimum 100ms between requests (max 10 requests per second)
  const MAX_CONCURRENT_REQUESTS = 3;  // Maximum 3 in-flight requests to prevent socket bursts
  const BACKOFF_429_MS = 1200;        // Grace period if rate limit or network throttle occurs

  // In-memory cache of loaded image URLs: url -> boolean
  const loadedCache = new Map();
  // In-memory set of permanently failed URLs to avoid endless retries
  const failedUrls = new Set();
  // Active FIFO request queue
  const requestQueue = [];

  let activeRequests = 0;
  let lastDispatchTime = 0;
  let isBackingOff = false;
  let queueTimer = null;

  // Curated High-Speed CDN Mappings for core card set (direct Cloudflare CDN edge URLs)
  const KNOWN_CDN_MAP = {
    "card_stp": "https://cards.scryfall.io/normal/front/4/6/4645eebf-c9fc-4ee7-b646-61dc1205b4b0.jpg?1793111861",
    "card_esper_sentinel": "https://cards.scryfall.io/normal/front/f/3/f3537373-ef54-4578-9d05-6216420ee349.jpg?1783926893",
    "card_wrath_of_god": "https://cards.scryfall.io/normal/front/1/e/1eac116d-bc78-4585-8b97-2775c3d0bdb4.jpg?1793281330",
    "card_teferis_prot": "https://cards.scryfall.io/normal/front/4/8/483fa1cb-1e35-44f2-a143-98c0f107f5ca.jpg?1783921926",
    "card_smothering_tithe": "https://cards.scryfall.io/normal/front/8/6/861b5889-0183-4bee-afeb-a4b2aa700a8e.jpg?1783915712",
    "card_counterspell": "https://cards.scryfall.io/normal/front/4/f/4f616706-ec97-4923-bb1e-11a69fbaa1f8.jpg?1783909630",
    "card_force_of_will": "https://cards.scryfall.io/normal/front/8/9/89f612d6-7c59-4a7b-a87d-45f789e88ba5.jpg?1789015964",
    "card_rhystic_study": "https://cards.scryfall.io/normal/front/9/f/9f37c5b6-a59c-45cd-9a99-e9357fe9ea1b.jpg?1783919146",
    "card_brainstorm": "https://cards.scryfall.io/normal/front/1/e/1ede3080-8c47-48a0-b757-92c3fa91fac0.jpg?1793281332",
    "card_cyclonic_rift": "https://cards.scryfall.io/normal/front/d/f/dfb7c4b9-f2f4-4d4e-baf2-86551c8150fe.jpg?1783913339",
    "card_murktide": "https://cards.scryfall.io/normal/front/2/0/20c4aae1-7665-4df7-bd51-a1d95bf8a17d.jpg?1783926875",
    "card_dark_rit": "https://cards.scryfall.io/normal/front/1/1/11e12a84-e7be-4afc-a230-c2e644743fa8.jpg?1783903013",
    "card_demonic_tutor": "https://cards.scryfall.io/normal/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.jpg?1783915679",
    "card_thoughtseize": "https://cards.scryfall.io/normal/front/b/2/b281a308-ab6b-47b6-bec7-632c9aaecede.jpg?1783930173",
    "card_sheoldred": "https://cards.scryfall.io/normal/front/d/6/d67be074-cdd4-41d9-ac89-0a0456c4e4b2.jpg?1783921327",
    "card_vamp_tutor": "https://cards.scryfall.io/normal/front/7/6/7673784e-db4b-43a1-8d55-1bb9fc1e284f.jpg?1783903008",
    "card_ragavan": "https://cards.scryfall.io/normal/front/a/9/a9738cda-adb1-47fb-9f4c-ecd930228c4d.jpg?1791803835",
    "card_drc": "https://cards.scryfall.io/normal/front/4/c/4ced112a-e775-4f97-97b3-74877e9dce12.jpg?1783926848",
    "card_lightning_bolt": "https://cards.scryfall.io/normal/front/d/0/d072e9ca-aae7-45dc-8025-3ce590bae63f.jpg?1783930171",
    "card_blood_moon": "https://cards.scryfall.io/normal/front/4/9/492c2f9a-51e7-4e0f-9899-23bf43ea988b.jpg?1783903230",
    "card_craterhoof": "https://cards.scryfall.io/normal/front/2/7/276f5cee-a501-4658-bd4d-7a044bf1ccbc.jpg?1783907345",
    "card_birds_of_par": "https://cards.scryfall.io/normal/front/d/0/d0d33d52-3d28-4635-b985-51e126289259.jpg?1783930136",
    "card_teferi_tr": "https://cards.scryfall.io/normal/front/6/6/662fe50f-d75c-422c-8c6c-1f9b5c4ba21f.jpg?1783913271",
    "card_nicol_bolas": "https://cards.scryfall.io/normal/front/c/5/c5408607-af8f-48fe-bc40-32828d1976de.jpg?1783913282",
    "card_atraxa": "https://cards.scryfall.io/normal/front/f/c/fc817e07-c1f3-469f-9cf7-0945dea7400f.jpg?1793021181",
    "card_sol_ring": "https://cards.scryfall.io/normal/front/d/5/d5806e68-1054-458e-866d-1f2470f682b2.jpg?1790212038",
    "card_black_lotus": "https://cards.scryfall.io/normal/front/b/d/bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd.jpg?1783939332",
    "card_the_one_ring": "https://cards.scryfall.io/normal/front/a/7/a73297d2-580c-4174-a427-265f6916d09f.jpg?1793021256",
    "card_command_tower": "https://cards.scryfall.io/normal/front/7/1/71e491c5-8c07-449b-b2f1-ffa052e6d311.jpg?1783926793",
    "card_steam_vents": "https://cards.scryfall.io/normal/front/a/8/a83903c7-fd51-4526-aed2-359e946fea36.jpg?1784036844",
    "card_island": "https://cards.scryfall.io/normal/front/1/3/1335d293-3dd2-4f13-bd2c-22181f4528ee.jpg?1791578424",
    "card_mountain": "https://cards.scryfall.io/normal/front/8/5/85177bd7-6c50-48da-b692-ae5fe7bd357c.jpg?1791578439",
    "card_scalding_tarn": "https://cards.scryfall.io/normal/front/7/1/71e491c5-8c07-449b-b2f1-ffa052e6d311.jpg?1783926793",
    "card_invasion_gobakhan": "https://cards.scryfall.io/normal/front/6/7/6703c130-df6b-44dd-9611-3867084defc6.jpg?1682202685"
  };

  /**
   * Resolves the canonical live Scryfall URL for any card
   */
  function getLiveImageUrl(card, isArtCrop = false) {
    if (!card) return 'logo.svg';

    // 0. Direct Scryfall ID to Cloudflare Edge CDN (instant 200 OK, zero API requests)
    const scryId = card.scryfall_card_id || card.scryfall_id;
    if (scryId && typeof scryId === 'string' && scryId.length >= 30) {
      const kind = isArtCrop ? 'art_crop' : 'normal';
      return `https://cards.scryfall.io/${kind}/front/${scryId[0]}/${scryId[1]}/${scryId}.jpg`;
    }

    // 1. Direct known mapping
    if (card.id && KNOWN_CDN_MAP[card.id]) {
      const cdn = KNOWN_CDN_MAP[card.id];
      return isArtCrop ? cdn.replace('/normal/', '/art_crop/') : cdn;
    }

    // 2. Card explicit cdn_url
    if (card.cdn_url) {
      return isArtCrop ? card.cdn_url.replace('/normal/', '/art_crop/') : card.cdn_url;
    }

    // 3. Set code and collector number
    if (card.set_code && card.collector_number) {
      const ver = isArtCrop ? 'art_crop' : 'normal';
      return `https://api.scryfall.com/cards/${card.set_code.toLowerCase()}/${card.collector_number}?format=image&version=${ver}`;
    }

    // 4. Exact card name fallback
    if (card.name) {
      const ver = isArtCrop ? 'art_crop' : 'normal';
      return `https://api.scryfall.com/cards/named?exact=${encodeURIComponent(card.name)}&format=image&version=${ver}`;
    }

    return card.image_url || 'logo.svg';
  }

  /**
   * Returns the immediate initial src for rendering (cached live URL or local preview)
   */
  function getInitialSrc(card, isArtCrop = false) {
    if (!card) return 'logo.svg';

    // Direct authentic Scryfall Edge CDN URL if available
    const scryId = card.scryfall_card_id || card.scryfall_id;
    if (scryId && typeof scryId === 'string' && scryId.length >= 30) {
      const kind = isArtCrop ? 'art_crop' : 'normal';
      return `https://cards.scryfall.io/${kind}/front/${scryId[0]}/${scryId[1]}/${scryId}.jpg`;
    }

    if (isArtCrop && card.art_crop_url && card.art_crop_url.startsWith('https://cards.scryfall.io/')) {
      return card.art_crop_url;
    }
    if (!isArtCrop && (card.cdn_url || (card.image_url && card.image_url.startsWith('https://cards.scryfall.io/')))) {
      return card.cdn_url || card.image_url;
    }

    const liveUrl = getLiveImageUrl(card, isArtCrop);
    if (loadedCache.has(liveUrl)) {
      return liveUrl;
    }
    if (isArtCrop) {
      return card.art_crop_url || card.image_url || 'logo.svg';
    }
    return card.image_url || 'logo.svg';
  }

  /**
   * Schedules the next request from the queue obeying the 100ms throttle
   */
  function scheduleNext() {
    if (queueTimer) return;
    const now = Date.now();
    const elapsed = now - lastDispatchTime;
    const delay = Math.max(0, RATE_LIMIT_INTERVAL_MS - elapsed);
    queueTimer = setTimeout(() => {
      queueTimer = null;
      processQueue();
    }, delay);
  }

  /**
   * Processes the next task in the queue respecting concurrency and rate limit
   */
  function processQueue() {
    if (isBackingOff) return;
    if (requestQueue.length === 0) return;
    if (activeRequests >= MAX_CONCURRENT_REQUESTS) return;

    const task = requestQueue.shift();
    if (!task) return;

    const { url, imgElement, fallbackUrl } = task;

    // Check if element is still attached to the DOM
    if (imgElement && !document.body.contains(imgElement)) {
      scheduleNext();
      return;
    }

    // If already loaded in cache
    if (loadedCache.has(url)) {
      if (imgElement) {
        imgElement.src = url;
        imgElement.classList.add('scryfall-loaded');
      }
      scheduleNext();
      return;
    }

    // If marked as permanently failed
    if (failedUrls.has(url)) {
      if (imgElement && fallbackUrl) {
        imgElement.src = fallbackUrl;
      }
      scheduleNext();
      return;
    }

    activeRequests++;
    lastDispatchTime = Date.now();

    const imgPreload = new Image();
    let isDone = false;

    const onComplete = (success) => {
      if (isDone) return;
      isDone = true;
      activeRequests = Math.max(0, activeRequests - 1);

      if (success) {
        loadedCache.set(url, true);
        if (imgElement && document.body.contains(imgElement)) {
          imgElement.src = url;
          imgElement.classList.add('scryfall-loaded');
        }
      } else {
        failedUrls.add(url);
        if (imgElement && document.body.contains(imgElement) && fallbackUrl) {
          imgElement.src = fallbackUrl;
        }
      }
      scheduleNext();
    };

    imgPreload.onload = () => onComplete(true);
    imgPreload.onerror = () => {
      // Trigger a short backoff if Scryfall rate limit or network issue
      isBackingOff = true;
      setTimeout(() => {
        isBackingOff = false;
        scheduleNext();
      }, BACKOFF_429_MS);
      onComplete(false);
    };

    imgPreload.src = url;
    scheduleNext();
  }

  // Viewport IntersectionObserver to load images only when entering view
  const viewportObserver = (typeof IntersectionObserver !== 'undefined')
    ? new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            viewportObserver.unobserve(img);
            enqueueImage(img);
          }
        });
      }, { rootMargin: '250px 0px' })
    : null;

  function enqueueImage(imgElement) {
    if (!imgElement) return;
    const url = imgElement.dataset.scryfallSrc;
    if (!url) return;
    const fallbackUrl = imgElement.dataset.fallback || 'logo.svg';

    if (loadedCache.has(url)) {
      imgElement.src = url;
      imgElement.classList.add('scryfall-loaded');
      return;
    }

    requestQueue.push({ url, imgElement, fallbackUrl });
    scheduleNext();
  }

  function observe(imgElement) {
    if (!imgElement) return;
    if (viewportObserver) {
      viewportObserver.observe(imgElement);
    } else {
      enqueueImage(imgElement);
    }
  }

  function loadInto(imgElement, card, isArtCrop = false, fallbackUrl = null) {
    if (!imgElement || !card) return;
    const liveUrl = getLiveImageUrl(card, isArtCrop);
    const fallback = fallbackUrl || (isArtCrop ? card.art_crop_url : card.image_url) || 'logo.svg';
    imgElement.dataset.scryfallSrc = liveUrl;
    imgElement.dataset.fallback = fallback;
    enqueueImage(imgElement);
  }

  function handleError(imgElement) {
    if (!imgElement) return;
    const fallback = imgElement.dataset.fallback || 'logo.svg';
    if (imgElement.src !== fallback) {
      imgElement.src = fallback;
    }
  }

  // Expose global Scryfall service
  window.Scryfall = {
    getLiveImageUrl,
    getInitialSrc,
    observe,
    loadInto,
    handleError,
    getQueueLength: () => requestQueue.length,
    getActiveRequests: () => activeRequests,
    getCachedCount: () => loadedCache.size
  };

  // Helper shortcuts for standard use
  window.getScryfallImageUrl = (card, isArtCrop = false) => getLiveImageUrl(card, isArtCrop);
  window.getScryfallArtCropUrl = (card) => getLiveImageUrl(card, true);

})();
