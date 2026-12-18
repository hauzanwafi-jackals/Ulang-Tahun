(() => {
  const root = document.querySelector("#app");
  const audio = document.querySelector("#site-audio");
  const musicPlaylist = window.FieldNotes.musicPlaylist || [];
  let currentTrackIndex = 0;
  let musicStatusMessage = musicPlaylist.length ? "Menyiapkan playlist..." : "Playlist belum diisi.";
  const spotifyStorageKey = "alika-spotify-playlist";
  let spotifyPlaylist = loadSpotifyPlaylist();
  let activeSpotifyIndex = null;
  let spotifyIframeController = null;
  let spotifyHasStarted = false;
  audio.loop = true;

  function loadSpotifyPlaylist() {
    return (window.FieldNotes.spotifyPlaylist || []).map((item) => ({
      ...item,
      embedUrl: spotifyEmbedUrl(item.type, item.id),
      externalUrl: `https://open.spotify.com/${item.type}/${item.id}`
    }));
  }

  function saveSpotifyPlaylist() {
    localStorage.setItem(spotifyStorageKey, JSON.stringify(spotifyPlaylist));
  }

  function parseSpotifyLink(rawLink) {
    const value = String(rawLink || "").trim();
    if (!value) return null;

    let url;
    try {
      url = new URL(value);
    } catch (_) {
      return null;
    }

    if (url.hostname !== "open.spotify.com" && url.hostname !== "open.spotify.com:443") return null;

    const parts = url.pathname.split("/").filter(Boolean);
    const type = parts[0] === "intl-id" ? parts[1] : parts[0];
    const idIndex = type && parts[0] === "intl-id" ? 2 : 1;
    const id = parts[idIndex];

    if (!["track", "playlist", "album", "episode", "show"].includes(type) || !/^[A-Za-z0-9]+$/.test(id || "")) return null;

    return {
      type,
      id,
      embedUrl: `https://open.spotify.com/embed/${type}/${id}`,
      externalUrl: `https://open.spotify.com/${type}/${id}`
    };
  }

  function currentRoute() {
    return window.location.hash.slice(1).split("?")[0] || "/";
  }

  function go(route) {
    if (currentRoute() === route) render();
    else window.location.hash = route;
  }

  function setMusicStatus(message) {
    musicStatusMessage = message;
    document.querySelectorAll("[data-music-status]").forEach((status) => status.textContent = message);
  }

  function updateMusicControls() {
    const currentTrack = musicPlaylist[currentTrackIndex];
    root.querySelectorAll("[data-music-title]").forEach((title) => title.textContent = currentTrack?.title || "Playlist belum diisi");
    root.querySelectorAll("[data-music-status]").forEach((status) => status.textContent = musicStatusMessage);
    root.querySelectorAll("[data-track-index]").forEach((button) => {
      const isCurrent = Number(button.dataset.trackIndex) === currentTrackIndex;
      button.setAttribute("aria-current", String(isCurrent));
      button.classList.toggle("is-current", isCurrent);
      const label = button.querySelector(".track-status");
      if (label) label.textContent = isCurrent ? (audio.paused ? "DIPILIH" : "SEDANG DIPUTAR") : "PUTAR";
    });
  }

  function playTrack(index) {
    if (!musicPlaylist.length) {
      setMusicStatus("Tambahkan lagu ke musicPlaylist di src/content.js.");
      return;
    }

    currentTrackIndex = (index + musicPlaylist.length) % musicPlaylist.length;
    const track = musicPlaylist[currentTrackIndex];
    if (!track.src) {
      setMusicStatus(`Tambahkan path audio untuk ${track.title} di src/content.js.`);
      updateMusicControls();
      return;
    }

    audio.src = track.src;
    audio.currentTime = 0;
    audio.play().then(() => {
      setMusicStatus(`Sedang memutar: ${track.title}`);
      updateMusicControls();
    }).catch(() => {
      setMusicStatus("Autoplay diblokir browser. Tekan tombol putar untuk memulai.");
      updateMusicControls();
    });
    updateMusicControls();
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderSpotifyPlaylist() {
    const list = root.querySelector("[data-spotify-list]");
    const count = root.querySelector("[data-spotify-count]");
    if (!list || !count) return;

    count.textContent = `${spotifyPlaylist.length} lagu`;
    list.innerHTML = spotifyPlaylist.map((item, index) => {
      const isActive = activeSpotifyIndex === index;
      return `
      <article class="spotify-item ${isActive ? "is-playing" : ""}">
        <div class="spotify-item-heading">
          <div><span class="eyebrow">0${String(index + 1).padStart(2, "0")} · SPOTIFY</span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.artist)}</small></div>
          <button class="spotify-toggle" type="button" data-toggle-spotify="${index}" aria-label="${isActive ? "Matikan" : "Putar"} ${escapeHtml(item.title)}">${isActive ? "Matikan ×" : "Putar ▶"}</button>
        </div>
        ${isActive ? `<div class="spotify-embed" data-spotify-player data-spotify-id="${escapeHtml(item.id)}" data-spotify-type="${escapeHtml(item.type)}"></div>` : ""}
      </article>`;
    }).join("");
  }

  function setSpotifyStatus(message, isError = false) {
    const status = root.querySelector("[data-spotify-status]");
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  function render() {
    const drawPage = () => {
      const route = currentRoute();
      const page = {
        "/": "cover",
        "/lobby": "lobby",
        "/journey": "journey",
        "/archive": "archive",
        "/little-things": "littleThings",
        "/soundtrack": "soundtrack",
        "/dear-you": "letter",
        "/last-page": "lastPage"
      }[route] || "cover";
      root.innerHTML = window.FieldPages[page]();
      document.title = route === "/" ? "Selamat Ulang Tahun, Alika!" : `${page === "lobby" ? "Hadiah untuk Alika" : "Alika"} — Selamat Ulang Tahun`;
      updateMusicControls();
      renderSpotifyPlaylist();
      setupActiveSpotifyEmbed();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (document.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.startViewTransition(drawPage);
    } else {
      drawPage();
    }
  }

  function spotifyEmbedUrl(type, id) {
    return `https://open.spotify.com/embed/${type}/${id}`;
  }

  function updateOpeningMusicButton() {
    const button = document.querySelector("#opening-music-button");
    const icon = button?.querySelector("[data-opening-icon]");
    const label = button?.querySelector("[data-opening-label]");
    if (!button) return;
    const isPlaying = !audio.paused;
    button.classList.toggle("is-playing", isPlaying);
    button.setAttribute("aria-label", isPlaying ? "Jeda musik pembuka" : "Putar musik pembuka");
    if (icon) icon.textContent = isPlaying ? "Ⅱ" : "▶";
    if (label) label.textContent = isPlaying ? "Musik hidup" : "Musik mati";
  }

  function playOpeningMusic() {
    if (!musicPlaylist.length) return;
    if (!audio.src) audio.src = musicPlaylist[0].src;
    audio.muted = false;
    audio.play().then(updateOpeningMusicButton).catch(() => {
      updateOpeningMusicButton();
    });
  }

  function pauseOpeningMusic() {
    audio.pause();
    updateOpeningMusicButton();
  }

  function setupActiveSpotifyEmbed() {
    const player = root.querySelector("[data-spotify-player]");
    if (!player) return;
    if (!window.SpotifyIframeApi) {
      window.addEventListener("spotifyIframeApiReady", setupActiveSpotifyEmbed, { once: true });
      return;
    }

    const id = player.dataset.spotifyId;
    const type = player.dataset.spotifyType;
    window.SpotifyIframeApi.createController(player, {
      uri: `spotify:${type}:${id}`,
      width: "100%",
      height: 152
    }, (controller) => {
      spotifyIframeController = controller;
      controller.addListener("ready", () => {
        spotifyHasStarted = false;
        controller.play();
      });
      controller.addListener("playback_update", (event) => {
        const state = event.data;
        if (!state) return;
        if (!state.isPaused) {
          spotifyHasStarted = true;
          pauseOpeningMusic();
        } else if (spotifyHasStarted && activeSpotifyIndex !== null) {
          activeSpotifyIndex = null;
          spotifyHasStarted = false;
          renderSpotifyPlaylist();
          playOpeningMusic();
        }
      });
      controller.addListener("not_ready", () => {
        if (activeSpotifyIndex !== null) {
          activeSpotifyIndex = null;
          renderSpotifyPlaylist();
          playOpeningMusic();
        }
      });
    });
  }

  window.onSpotifyIframeApiReady = (IFrameAPI) => {
    window.SpotifyIframeApi = IFrameAPI;
    setupActiveSpotifyEmbed();
  };

  root.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.action === "moment") {
      const extra = button.parentElement.querySelector(".moment-extra");
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      button.innerHTML = isExpanded ? "Baca catatan <span>＋</span>" : "Tutup catatan <span>−</span>";
      extra.hidden = isExpanded;
    }

    if (button.dataset.toggleSpotify !== undefined) {
      const index = Number(button.dataset.toggleSpotify);
      const isActive = activeSpotifyIndex === index;
      activeSpotifyIndex = isActive ? null : index;

      if (isActive) {
        playOpeningMusic();
      } else {
        pauseOpeningMusic();
      }
      renderSpotifyPlaylist();
      setupActiveSpotifyEmbed();
    }
  });

  const openingButton = document.querySelector("#opening-music-button");
  if (openingButton) {
    openingButton.addEventListener("click", () => {
      if (activeSpotifyIndex !== null) {
        activeSpotifyIndex = null;
        renderSpotifyPlaylist();
      }
      if (audio.paused) playOpeningMusic();
      else pauseOpeningMusic();
    });
  }

  window.addEventListener("hashchange", render);
  audio.addEventListener("play", updateOpeningMusicButton);
  audio.addEventListener("pause", updateOpeningMusicButton);
  audio.addEventListener("error", () => setMusicStatus("File lagu pembuka tidak ditemukan."));

  const musicPopup = document.querySelector("[data-music-popup]");
  const playOpeningButton = document.querySelector("[data-play-opening]");

  if (musicPopup) musicPopup.hidden = false;

  document.querySelectorAll("[data-close-music-popup]").forEach((closeButton) => {
    closeButton.addEventListener("click", () => {
      if (musicPopup) musicPopup.hidden = true;
    });
  });

  if (playOpeningButton) {
    playOpeningButton.addEventListener("click", () => {
      playOpeningMusic();
      if (musicPopup) musicPopup.hidden = true;
    });
  }

  render();
})();