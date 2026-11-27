/**
 * LokaNusa Main Interactive Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  const { REGIONS, DESTINATIONS, HERITAGE_TREASURES, QUIZ_QUESTIONS } = window.LOKANUSA_DATA;
  const audioEngine = window.audioEngine;

  function loadFavorites() {
    try {
      return JSON.parse(localStorage.getItem('lokanusa_favorites') || '[]');
    } catch {
      return [];
    }
  }

  function saveFavorites(list) {
    try {
      localStorage.setItem('lokanusa_favorites', JSON.stringify(list));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }

  // Application State
  const state = {
    activeRegionMap: 'sumatera',
    filterCategory: 'all',
    filterRegion: 'all',
    searchQuery: '',
    favorites: loadFavorites(),
    lightboxIndex: 0,
    activeModalDestId: null,
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,
    isHeroSpeaking: false,
  };

  // DOM Elements
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const mapToolbar = document.getElementById('mapToolbar');
  const nusantaraSvg = document.getElementById('nusantaraSvg');
  const mapHoverBadge = document.getElementById('mapHoverBadge');
  const regionPanel = document.getElementById('regionPanel');
  const regionFilters = document.getElementById('regionFilters');
  const categoryFilters = document.getElementById('categoryFilters');
  const searchInput = document.getElementById('searchInput');
  const destinationGrid = document.getElementById('destinationGrid');
  const heritageGrid = document.getElementById('heritageGrid');
  const wishlistCount = document.getElementById('wishlistCount');
  const openWishlistBtn = document.getElementById('openWishlistBtn');
  const wishlistModal = document.getElementById('wishlistModal');
  const closeWishlistModal = document.getElementById('closeWishlistModal');
  const wishlistItems = document.getElementById('wishlistItems');

  // Detail Modal Elements
  const detailModal = document.getElementById('detailModal');
  const closeDetailModal = document.getElementById('closeDetailModal');
  const modalHeroImg = document.getElementById('modalHeroImg');
  const modalMetaRow = document.getElementById('modalMetaRow');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalInfoGrid = document.getElementById('modalInfoGrid');
  const modalSpeakBtn = document.getElementById('modalSpeakBtn');
  const modalLightboxBtn = document.getElementById('modalLightboxBtn');
  const modalFavBtn = document.getElementById('modalFavBtn');

  // Lightbox Elements
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeLightbox = document.getElementById('closeLightbox');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  // Audio Studio Elements
  const instrumentList = document.getElementById('instrumentList');
  const deckTitle = document.getElementById('deckTitle');
  const deckOrigin = document.getElementById('deckOrigin');
  const deckBadge = document.getElementById('deckBadge');
  const deckDesc = document.getElementById('deckDesc');
  const toggleLoopBtn = document.getElementById('toggleLoopBtn');
  const speakInstrumentBtn = document.getElementById('speakInstrumentBtn');
  const notePads = document.getElementById('notePads');
  const visualizerCanvas = document.getElementById('audioVisualizer');
  const visualizerStatus = document.getElementById('visualizerStatus');
  const heroNarrationBtn = document.getElementById('heroNarrationBtn');

  // Quiz Elements
  const quizCard = document.getElementById('quizCard');

  /* ========================================================================
     1. Navigation & Scroll Behavior
     ======================================================================== */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  heroNarrationBtn.addEventListener('click', () => {
    if (state.isHeroSpeaking) {
      audioEngine.stopSpeech();
      state.isHeroSpeaking = false;
      heroNarrationBtn.textContent = '▶ Narasi Pengantar';
      return;
    }
    state.isHeroSpeaking = true;
    heroNarrationBtn.textContent = '⏹ Hentikan Narasi';
    audioEngine.onSpeechStateChange = (speaking) => {
      if (!speaking) {
        state.isHeroSpeaking = false;
        heroNarrationBtn.textContent = '▶ Narasi Pengantar';
      }
    };
    audioEngine.speak(
      'Selamat datang di LokaNusa, media interaktif pengenalan budaya dan wisata daerah Indonesia. Dari atap gonjong Rumah Gadang di Sumatera, kemegahan Candi Borobudur di Jawa, hingga gugusan karst Raja Ampat di Papua, mari kita jelajahi warisan Nusantara bersama.'
    );
  });

  /* ========================================================================
     2. Interactive Nusantara Map (Real 34-Province Indonesia SVG)
     ======================================================================== */
  function renderIndonesiaSvgMap() {
    const mapRegions = window.INDONESIA_MAP_REGIONS || [];
    const svgNS = 'http://www.w3.org/2000/svg';
    nusantaraSvg.innerHTML = '';

    // Grid garis lintang & bujur dekoratif
    const gridGroup = document.createElementNS(svgNS, 'g');
    gridGroup.setAttribute('class', 'map-grid-bg');
    [45, 118, 192].forEach((y) => {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', '-14');
      line.setAttribute('y1', String(y));
      line.setAttribute('x2', '714');
      line.setAttribute('y2', String(y));
      line.setAttribute('stroke-dasharray', '4 6');
      gridGroup.appendChild(line);
    });
    [120, 290, 460, 620].forEach((x) => {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', String(x));
      line.setAttribute('y1', '-16');
      line.setAttribute('x2', String(x));
      line.setAttribute('y2', '260');
      line.setAttribute('stroke-dasharray', '4 6');
      gridGroup.appendChild(line);
    });
    nusantaraSvg.appendChild(gridGroup);

    mapRegions.forEach((reg) => {
      const group = document.createElementNS(svgNS, 'g');
      group.setAttribute('class', `island-group ${reg.regionId === state.activeRegionMap ? 'active' : ''}`);
      group.setAttribute('data-region', reg.regionId);
      group.setAttribute('tabindex', '0');
      group.setAttribute('role', 'button');
      group.setAttribute('aria-label', `Pilih Wilayah ${reg.label}`);

      reg.provinces.forEach((prov) => {
        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('class', 'island-shape');
        path.setAttribute('d', prov.d);
        path.setAttribute('data-province', prov.name);
        path.addEventListener('mouseenter', () => {
          if (mapHoverBadge) {
            mapHoverBadge.textContent = `${prov.name} • Wilayah ${reg.label}`;
          }
        });
        group.appendChild(path);
      });

      const ring = document.createElementNS(svgNS, 'circle');
      ring.setAttribute('class', 'island-pin-ring');
      ring.setAttribute('cx', String(reg.pinX));
      ring.setAttribute('cy', String(reg.pinY));
      ring.setAttribute('r', '9');
      ring.style.transformOrigin = `${reg.pinX}px ${reg.pinY}px`;
      group.appendChild(ring);

      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('class', 'island-pin-dot');
      dot.setAttribute('cx', String(reg.pinX));
      dot.setAttribute('cy', String(reg.pinY));
      dot.setAttribute('r', '4');
      group.appendChild(dot);

      const label = document.createElementNS(svgNS, 'text');
      label.setAttribute('class', 'island-label');
      label.setAttribute('x', String(reg.labelX));
      label.setAttribute('y', String(reg.labelY));
      label.textContent = reg.label;
      group.appendChild(label);

      group.addEventListener('click', () => selectMapRegion(reg.regionId));
      group.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectMapRegion(reg.regionId);
        }
      });

      nusantaraSvg.appendChild(group);
    });

    nusantaraSvg.addEventListener('mouseleave', () => {
      if (mapHoverBadge) {
        mapHoverBadge.textContent = 'Arahkan kursor ke pulau/provinsi';
      }
    });
  }

  function renderMapControls() {
    mapToolbar.innerHTML = REGIONS.map(
      (reg) => `
      <button type="button" class="region-chip ${reg.id === state.activeRegionMap ? 'active' : ''}" data-region="${reg.id}">
        ${reg.name}
      </button>
    `
    ).join('');

    mapToolbar.querySelectorAll('.region-chip').forEach((btn) => {
      btn.addEventListener('click', () => selectMapRegion(btn.dataset.region));
    });
  }

  function selectMapRegion(regionId) {
    state.activeRegionMap = regionId;

    // Update SVG active island
    document.querySelectorAll('.island-group').forEach((el) => {
      el.classList.toggle('active', el.dataset.region === regionId);
    });

    // Update Toolbar chips
    mapToolbar.querySelectorAll('.region-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.region === regionId);
    });

    const region = REGIONS.find((r) => r.id === regionId);
    if (!region) return;

    regionPanel.innerHTML = `
      <div>
        <span class="region-badge">Wilayah ${region.name}</span>
        <h3 class="region-panel-title">${region.tagline}</h3>
        <p class="region-panel-desc">${region.description}</p>

        <div class="region-facts">
          <div class="fact-box">
            <div class="fact-label">Suku Utama</div>
            <div class="fact-value">${region.tribes}</div>
          </div>
          <div class="fact-box">
            <div class="fact-label">Rumah Adat</div>
            <div class="fact-value">${region.house}</div>
          </div>
          <div class="fact-box">
            <div class="fact-label">Tari Tradisional</div>
            <div class="fact-value">${region.dance}</div>
          </div>
          <div class="fact-box">
            <div class="fact-label">Kuliner Khas</div>
            <div class="fact-value">${region.culinary}</div>
          </div>
        </div>
      </div>

      <div class="region-actions">
        <button type="button" class="btn btn-primary btn-sm" id="jumpToDestBtn">
          Lihat Destinasi ${region.name}
        </button>
        <button type="button" class="btn btn-outline btn-sm" id="jumpToAudioBtn">
          🎵 Putar Musik Daerah
        </button>
      </div>
    `;

    document.getElementById('jumpToDestBtn').addEventListener('click', () => {
      state.filterRegion = region.id;
      state.filterCategory = 'all';
      renderRegionFilterPills();
      updateCategoryButtons();
      renderDestinations();
      document.getElementById('destinasi').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('jumpToAudioBtn').addEventListener('click', () => {
      selectInstrument(region.instrumentId);
      document.getElementById('studio-audio').scrollIntoView({ behavior: 'smooth' });
      audioEngine.startLoop();
    });
  }

  document.querySelectorAll('[data-jump-region]').forEach((link) => {
    link.addEventListener('click', () => {
      selectMapRegion(link.dataset.jumpRegion);
    });
  });

  /* ========================================================================
     3. Destination Gallery, Filters & Favorites
     ======================================================================== */
  function renderRegionFilterPills() {
    const pills = [
      { id: 'all', name: 'Semua Pulau' },
      ...REGIONS.map((r) => ({ id: r.id, name: r.name })),
    ];

    regionFilters.innerHTML =
      `<span class="region-filter-label">Wilayah:</span>` +
      pills
        .map(
          (p) => `
        <button type="button" class="region-pill ${state.filterRegion === p.id ? 'active' : ''}" data-region-filter="${p.id}">
          ${p.name}
        </button>
      `
        )
        .join('');

    regionFilters.querySelectorAll('.region-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterRegion = btn.dataset.regionFilter;
        renderRegionFilterPills();
        renderDestinations();
      });
    });
  }

  function updateCategoryButtons() {
    categoryFilters.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.filterCategory);
    });
  }

  categoryFilters.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filterCategory = btn.dataset.category;
      updateCategoryButtons();
      renderDestinations();
    });
  });

  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderDestinations();
  });

  function getFilteredDestinations() {
    return DESTINATIONS.filter((dest) => {
      const matchCategory =
        state.filterCategory === 'all' || dest.categories.includes(state.filterCategory);
      const matchRegion =
        state.filterRegion === 'all' || dest.regionId === state.filterRegion;
      const haystack = `${dest.title} ${dest.province} ${dest.regionLabel} ${dest.summary} ${dest.culinary}`.toLowerCase();
      const matchSearch = !state.searchQuery || haystack.includes(state.searchQuery);
      return matchCategory && matchRegion && matchSearch;
    });
  }

  function renderDestinations() {
    const list = getFilteredDestinations();
    if (list.length === 0) {
      destinationGrid.innerHTML = `
        <div class="empty-state">
          <h3 style="font-family: var(--font-display); font-size: 1.8rem; margin-bottom: 0.5rem;">Destinasi Tidak Ditemukan</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1.2rem;">Coba ubah kata kunci pencarian atau pilih filter "Semua Wilayah".</p>
          <button type="button" class="btn btn-primary btn-sm" id="resetFilterBtn">Reset Semua Filter</button>
        </div>
      `;
      document.getElementById('resetFilterBtn').addEventListener('click', () => {
        state.filterCategory = 'all';
        state.filterRegion = 'all';
        state.searchQuery = '';
        searchInput.value = '';
        updateCategoryButtons();
        renderRegionFilterPills();
        renderDestinations();
      });
      return;
    }

    destinationGrid.innerHTML = list
      .map((dest) => {
        const isFav = state.favorites.includes(dest.id);
        return `
        <article class="dest-card">
          <div class="dest-media">
            <img src="${dest.image}" alt="${dest.caption}" loading="lazy" data-lightbox-id="${dest.id}" />
            <div class="dest-badges">
              <span class="dest-tag">${dest.regionLabel}</span>
              <button type="button" class="dest-fav-btn ${isFav ? 'saved' : ''}" data-fav-id="${dest.id}" aria-label="Simpan ${dest.title} ke favorit">
                ${isFav ? '♥' : '♡'}
              </button>
            </div>
            <span class="dest-zoom-hint">🔍 Klik untuk Lightbox</span>
          </div>

          <div class="dest-body">
            <div class="dest-location">${dest.province}</div>
            <h3 class="dest-title">${dest.title}</h3>
            <p class="dest-summary">${dest.summary}</p>
            <div class="dest-footer">
              <span class="dest-category-pill">${dest.categoryLabel}</span>
              <button type="button" class="btn btn-outline btn-sm" data-detail-id="${dest.id}">
                Detail Budaya →
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');

    destinationGrid.querySelectorAll('[data-detail-id]').forEach((btn) => {
      btn.addEventListener('click', () => openDetailModal(btn.dataset.detailId));
    });

    destinationGrid.querySelectorAll('[data-lightbox-id]').forEach((img) => {
      img.addEventListener('click', () => openLightboxById(img.dataset.lightboxId));
    });

    destinationGrid.querySelectorAll('[data-fav-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favId);
      });
    });
  }

  function toggleFavorite(destId) {
    if (state.favorites.includes(destId)) {
      state.favorites = state.favorites.filter((id) => id !== destId);
    } else {
      state.favorites.push(destId);
    }
    saveFavorites(state.favorites);
    updateWishlistBadge();
    renderDestinations();
    if (state.activeModalDestId === destId) {
      updateModalFavButton(destId);
    }
    renderWishlistItems();
  }

  function updateWishlistBadge() {
    wishlistCount.textContent = state.favorites.length;
  }

  function renderWishlistItems() {
    if (state.favorites.length === 0) {
      wishlistItems.innerHTML = `
        <div style="padding: 2rem; text-align: center; background: var(--bg-card); border-radius: var(--radius-sm); border: 1px dashed var(--border-subtle);">
          Belum ada destinasi favorit. Klik ikon ♡ pada kartu wisata untuk menyimpannya di sini.
        </div>
      `;
      return;
    }

    wishlistItems.innerHTML = state.favorites
      .map((id) => DESTINATIONS.find((d) => d.id === id))
      .filter(Boolean)
      .map(
        (dest) => `
        <div class="wishlist-item">
          <img src="${dest.image}" alt="${dest.title}" />
          <div class="wishlist-item-info">
            <h5>${dest.title}</h5>
            <span>${dest.province}</span>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-open-fav="${dest.id}">Lihat</button>
          <button type="button" class="btn btn-outline btn-sm" data-remove-fav="${dest.id}" aria-label="Hapus dari favorit">✕</button>
        </div>
      `
      )
      .join('');

    wishlistItems.querySelectorAll('[data-open-fav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        wishlistModal.classList.remove('open');
        openDetailModal(btn.dataset.openFav);
      });
    });

    wishlistItems.querySelectorAll('[data-remove-fav]').forEach((btn) => {
      btn.addEventListener('click', () => toggleFavorite(btn.dataset.removeFav));
    });
  }

  openWishlistBtn.addEventListener('click', () => {
    renderWishlistItems();
    wishlistModal.classList.add('open');
  });

  closeWishlistModal.addEventListener('click', () => wishlistModal.classList.remove('open'));
  wishlistModal.addEventListener('click', (e) => {
    if (e.target === wishlistModal) wishlistModal.classList.remove('open');
  });

  /* ========================================================================
     4. Detail Modal & Lightbox
     ======================================================================== */
  function updateModalFavButton(destId) {
    const saved = state.favorites.includes(destId);
    modalFavBtn.textContent = saved ? '♥ Tersimpan di Favorit' : '♡ Simpan ke Favorit';
  }

  function openDetailModal(destId) {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;
    state.activeModalDestId = destId;

    modalHeroImg.src = dest.image;
    modalHeroImg.alt = dest.caption;
    modalMetaRow.innerHTML = `
      <span class="dest-category-pill">${dest.regionLabel}</span>
      <span class="dest-category-pill" style="background: var(--accent-gold-soft); color: #8c6619;">${dest.province}</span>
    `;
    modalTitle.textContent = dest.title;
    modalDesc.textContent = dest.description;
    modalInfoGrid.innerHTML = `
      <div class="modal-info-box">
        <h5>Daya Tarik Utama</h5>
        <p>${dest.highlights}</p>
      </div>
      <div class="modal-info-box">
        <h5>Kuliner Khas Daerah</h5>
        <p>${dest.culinary}</p>
      </div>
      <div class="modal-info-box">
        <h5>Waktu Terbaik Berkunjung</h5>
        <p>${dest.bestTime}</p>
      </div>
      <div class="modal-info-box">
        <h5>Etika Budaya &amp; Wisata</h5>
        <p>${dest.etiquette}</p>
      </div>
    `;

    updateModalFavButton(destId);
    detailModal.classList.add('open');
  }

  function closeDetail() {
    detailModal.classList.remove('open');
    audioEngine.stopSpeech();
  }

  closeDetailModal.addEventListener('click', closeDetail);
  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeDetail();
  });

  modalHeroImg.addEventListener('click', () => {
    if (state.activeModalDestId) openLightboxById(state.activeModalDestId);
  });

  modalLightboxBtn.addEventListener('click', () => {
    if (state.activeModalDestId) openLightboxById(state.activeModalDestId);
  });

  modalFavBtn.addEventListener('click', () => {
    if (state.activeModalDestId) toggleFavorite(state.activeModalDestId);
  });

  modalSpeakBtn.addEventListener('click', () => {
    const dest = DESTINATIONS.find((d) => d.id === state.activeModalDestId);
    if (dest) audioEngine.speak(dest.narration);
  });

  function openLightboxById(destId) {
    const idx = DESTINATIONS.findIndex((d) => d.id === destId);
    state.lightboxIndex = idx >= 0 ? idx : 0;
    renderLightbox();
    lightbox.classList.add('open');
  }

  function renderLightbox() {
    const item = DESTINATIONS[state.lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.caption;
    lightboxTitle.textContent = `${item.title} (${item.province})`;
    lightboxCaption.textContent = item.caption;
  }

  lightboxPrev.addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + DESTINATIONS.length) % DESTINATIONS.length;
    renderLightbox();
  });

  lightboxNext.addEventListener('click', () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % DESTINATIONS.length;
    renderLightbox();
  });

  closeLightbox.addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lightbox.classList.remove('open');
      closeDetail();
      wishlistModal.classList.remove('open');
    } else if (lightbox.classList.contains('open')) {
      if (e.key === 'ArrowLeft') lightboxPrev.click();
      if (e.key === 'ArrowRight') lightboxNext.click();
    }
  });

  /* ========================================================================
     5. Audio Studio (Web Audio API + Speech Synthesis)
     ======================================================================== */
  function renderInstrumentList() {
    const activeId = audioEngine.activeInstrument.id;
    instrumentList.innerHTML = window.INSTRUMENTS.map(
      (inst) => `
      <button type="button" class="instrument-card ${inst.id === activeId ? 'active' : ''}" data-inst-id="${inst.id}">
        <div class="instrument-info">
          <h4>${inst.name}</h4>
          <p>${inst.origin}</p>
        </div>
        <span class="instrument-badge">${inst.badge}</span>
      </button>
    `
    ).join('');

    instrumentList.querySelectorAll('.instrument-card').forEach((card) => {
      card.addEventListener('click', () => selectInstrument(card.dataset.instId));
    });
  }

  function selectInstrument(instId) {
    audioEngine.setInstrument(instId);
    renderInstrumentList();
    renderStudioDeck();
  }

  function renderStudioDeck() {
    const inst = audioEngine.activeInstrument;
    deckTitle.textContent = inst.name;
    deckOrigin.textContent = inst.origin;
    deckBadge.textContent = inst.badge;
    deckDesc.textContent = inst.description;

    notePads.innerHTML = inst.notes
      .map(
        (note, idx) => `
      <button type="button" class="note-pad" data-note-idx="${idx}">
        <span class="note-syllable">${note.label}</span>
        <span class="note-freq">${Math.round(note.freq)} Hz</span>
      </button>
    `
      )
      .join('');

    notePads.querySelectorAll('.note-pad').forEach((pad) => {
      pad.addEventListener('click', () => {
        audioEngine.playNote(Number(pad.dataset.noteIdx));
      });
    });
  }

  audioEngine.onPadTrigger = (idx) => {
    const pad = notePads.querySelector(`[data-note-idx="${idx}"]`);
    if (!pad) return;
    pad.classList.add('playing');
    setTimeout(() => pad.classList.remove('playing'), 190);
  };

  audioEngine.onLoopStateChange = (playing) => {
    toggleLoopBtn.textContent = playing ? '⏹ Hentikan Melodi' : '▶ Putar Melodi Otomatis';
    visualizerStatus.textContent = playing ? 'Sedang Memainkan' : 'Siap Dimainkan';
  };

  toggleLoopBtn.addEventListener('click', () => audioEngine.toggleLoop());

  speakInstrumentBtn.addEventListener('click', () => {
    audioEngine.speak(audioEngine.activeInstrument.narration);
  });

  audioEngine.attachVisualizer(visualizerCanvas);

  /* ========================================================================
     6. Heritage Treasures Cards (Motif SVG Nusantara)
     ======================================================================== */
  function getMotifSvg(motif) {
    if (motif === 'kawung') {
      return `<svg viewBox="0 0 120 40" width="100%" height="36" aria-hidden="true"><g fill="none" stroke="#c89b3c" stroke-width="1.4" opacity="0.65"><circle cx="20" cy="20" r="12"/><circle cx="60" cy="20" r="12"/><circle cx="100" cy="20" r="12"/><circle cx="40" cy="20" r="6"/><circle cx="80" cy="20" r="6"/></g></svg>`;
    }
    if (motif === 'parang') {
      return `<svg viewBox="0 0 120 40" width="100%" height="36" aria-hidden="true"><path d="M0,36 L30,4 M30,36 L60,4 M60,36 L90,4 M90,36 L120,4" stroke="#b84a27" stroke-width="2" opacity="0.6"/></svg>`;
    }
    if (motif === 'ikat') {
      return `<svg viewBox="0 0 120 40" width="100%" height="36" aria-hidden="true"><path d="M10,20 L25,8 L40,20 L25,32 Z M50,20 L65,8 L80,20 L65,32 Z M90,20 L105,8 L120,20 L105,32 Z" fill="none" stroke="#1e5647" stroke-width="1.8" opacity="0.7"/></svg>`;
    }
    return `<svg viewBox="0 0 120 40" width="100%" height="36" aria-hidden="true"><path d="M0,34 L20,6 L40,34 L60,6 L80,34 L100,6 L120,34" fill="none" stroke="#c89b3c" stroke-width="2" opacity="0.7"/></svg>`;
  }

  function renderHeritageTreasures() {
    heritageGrid.innerHTML = HERITAGE_TREASURES.map(
      (item) => `
      <article class="dest-card" style="padding: 1.5rem;">
        <div style="margin-bottom: 1rem;">${getMotifSvg(item.motif)}</div>
        <div class="dest-location">${item.origin}</div>
        <h3 class="dest-title" style="font-size: 1.45rem;">${item.title}</h3>
        <p class="dest-summary" style="margin-bottom: 1rem;">${item.desc}</p>
        <span class="dest-category-pill" style="width: fit-content;">${item.badge}</span>
      </article>
    `
    ).join('');
  }

  /* ========================================================================
     7. Mini Quiz Interaktif
     ======================================================================== */
  function renderQuiz() {
    if (state.quizIndex >= QUIZ_QUESTIONS.length) {
      quizCard.innerHTML = `
        <div style="text-align: center; padding: 1rem 0;">
          <span class="eyebrow">Hasil Kuis Anda</span>
          <h3 class="quiz-question" style="margin-bottom: 0.75rem;">
            Skor Anda: ${state.quizScore} dari ${QUIZ_QUESTIONS.length} Benar!
          </h3>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
            ${
              state.quizScore >= 4
                ? 'Luar biasa! Pengetahuan Anda tentang kekayaan budaya dan wisata Nusantara sangat mendalam.'
                : 'Bagus! Mari terus jelajahi peta dan studio audio di atas untuk mengenal ragam budaya Indonesia lebih dekat.'
            }
          </p>
          <button type="button" class="btn btn-primary" id="restartQuizBtn">Ulangi Kuis</button>
        </div>
      `;
      document.getElementById('restartQuizBtn').addEventListener('click', () => {
        state.quizIndex = 0;
        state.quizScore = 0;
        state.quizAnswered = false;
        renderQuiz();
      });
      return;
    }

    const q = QUIZ_QUESTIONS[state.quizIndex];
    state.quizAnswered = false;

    quizCard.innerHTML = `
      <div class="quiz-progress">
        <span>Pertanyaan ${state.quizIndex + 1} dari ${QUIZ_QUESTIONS.length}</span>
        <span>Skor Sementara: ${state.quizScore}</span>
      </div>
      <h3 class="quiz-question">${q.question}</h3>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) => `
          <button type="button" class="quiz-option" data-opt-idx="${idx}">${opt}</button>
        `
          )
          .join('')}
      </div>
      <div class="quiz-feedback" id="quizFeedback"></div>
      <button type="button" class="btn btn-primary" id="nextQuizBtn" style="display: none;">
        ${state.quizIndex === QUIZ_QUESTIONS.length - 1 ? 'Lihat Skor Akhir →' : 'Pertanyaan Berikutnya →'}
      </button>
    `;

    const feedbackEl = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('nextQuizBtn');

    quizCard.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = Number(btn.dataset.optIdx);
        const isCorrect = chosen === q.answer;
        if (isCorrect) state.quizScore += 1;

        quizCard.querySelectorAll('.quiz-option').forEach((optBtn, idx) => {
          optBtn.disabled = true;
          if (idx === q.answer) optBtn.classList.add('correct');
          else if (idx === chosen && !isCorrect) optBtn.classList.add('wrong');
        });

        feedbackEl.innerHTML = `<strong>${isCorrect ? '✓ Tepat!' : '✕ Belum tepat.'}</strong> ${q.explanation}`;
        feedbackEl.classList.add('visible');
        nextBtn.style.display = 'inline-flex';
      });
    });

    nextBtn.addEventListener('click', () => {
      state.quizIndex += 1;
      renderQuiz();
    });
  }

  /* ========================================================================
     Initialize All Sections
     ======================================================================== */
  renderIndonesiaSvgMap();
  renderMapControls();
  selectMapRegion(state.activeRegionMap);
  renderRegionFilterPills();
  renderDestinations();
  updateWishlistBadge();
  renderInstrumentList();
  renderStudioDeck();
  renderHeritageTreasures();
  renderQuiz();
});
