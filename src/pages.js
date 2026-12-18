(() => {
  const data = window.FieldNotes;
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

  const header = (label = "HARI SPESIAL / UNTUK ALIKA", back = "#/lobby") => `
    <header class="topbar">
      <a class="wordmark" href="#/" aria-label="Kembali ke halaman ucapan">ALIKA <span>HARI SPESIAL</span></a>
      <div class="topbar-actions">
        <button class="icon-button music-toggle" type="button" data-action="music" aria-label="Putar atau jeda musik" title="Musik">♫</button>
        <a class="date-stamp" href="#/last-page">ALIKA <span>HARI<br>INI</span></a>
      </div>
    </header>
    <a class="back-link" href="${back}">← <span>Kembali</span></a>
    <span class="page-kicker">${esc(label)}</span>`;

  const cover = () => `
    <main class="cover-page">
      <div class="cover-photo" role="img" aria-label="Pemandangan senja untuk sampul album"></div>
      <div class="cover-shade"></div>
      <header class="cover-top"><span>SEBUAH PERAYAAN UNTUK ALIKA</span><span>${esc(data.editionLabel)}</span></header>
      <section class="cover-copy">
        <p class="eyebrow">SELAMAT ULANG TAHUN</p>
        <h1>Hari ini<br><em>milikmu.</em></h1>
        <p class="cover-subtitle">Selamat ulang tahun, Alika!</p>
        <p class="cover-recipient">${esc(data.birthdayMessage)}</p>
        <a class="button button-coral" href="#/lobby">Buka hadiah <span aria-hidden="true">↗</span></a>
        <div class="cover-music-tools">
          <span class="cover-music-title" data-music-title></span>
          <button class="icon-button cover-music-toggle" type="button" data-action="music" aria-label="Putar atau jeda musik" title="Putar atau jeda musik">♫</button>
          <p class="cover-music-status" data-music-status aria-live="polite"></p>
        </div>
      </section>
      <div class="cover-bottom"><span>${esc(data.birthdayLabel)}</span><span>EDISI ALIKA&nbsp; / &nbsp;01—06</span></div>
      <a class="cover-skip" href="#/lobby" aria-label="Lanjut ke ucapan">↓</a>
    </main>`;

  const lobby = () => {
    const gifts = [
      ["01", "Momen Istimewa", "Lima harapan baik untuk hari ulang tahunmu.", "#/journey", "gift-journey", "✳"],
      ["02", "Galeri Alika", "Potongan momen untuk merayakan dirimu.", "#/archive", "gift-archive", "▧"],
      ["03", "Hal Baik tentangmu", "Catatan kecil tentang hal-hal yang membuatmu istimewa.", "#/little-things", "gift-little", "✿"],
      ["04", "Lagu untuk Alika", "Pilih soundtrack untuk menemani harimu.", "#/soundtrack", "gift-soundtrack", "♫"],
      ["05", "Surat untukmu", "Ucapan hangat yang ingin kusampaikan.", "#/dear-you", "gift-letter", "↗"],
      ["06", "Doa dan Harapan", "Semoga tahun barumu penuh hal-hal baik.", "#/last-page", "gift-last", "→"]
    ];
    return `<main class="site-page lobby-page">${header("HARI SPESIAL UNTUK ALIKA", "#/")}
      <section class="lobby-intro"><div><p class="eyebrow">SELAMAT ULANG TAHUN, ALIKA</p><h1>Hari ini<br><em>giliranmu bersinar.</em></h1></div><p class="intro-note">Semoga harimu penuh tawa,<br>kejutan manis, dan doa baik.</p></section>
      <nav class="gift-grid" aria-label="Hadiah ulang tahun">${gifts.map(([number, title, copy, href, cls, icon]) => `<a class="gift-item ${cls}" href="${href}"><span class="gift-number">HADIAH / ${number}</span><span class="gift-mark" aria-hidden="true">${icon}</span><span class="gift-copy"><span class="eyebrow">${number} — UNTUK ALIKA</span><strong>${title}</strong><span>${copy}</span></span><span class="gift-open">BUKA ↗</span></a>`).join("")}</nav>
      <footer class="site-footer"><span>HARI INI MERAYAKAN ALIKA</span><span>SELAMAT ULANG TAHUN</span></footer>
    </main>`;
  };

  const journey = () => `<main class="site-page">${header("LIMA HARAPAN BAIK")}
    <section class="page-intro split-intro"><div><p class="eyebrow">01 — UNTUK ALIKA</p><h1>Momen<br><em>istimewa.</em></h1></div><p>Lima harapan untuk hari ulang tahunmu. Semoga ada banyak hal baik yang menunggumu di depan.</p></section>
    <section class="timeline" aria-label="Harapan ulang tahun">${data.moments.map((moment, index) => `<article class="moment ${index % 2 ? "moment-reverse" : ""}"><div class="moment-image"><img src="${esc(moment.image)}" alt="${esc(moment.alt)}" loading="lazy"><span class="moment-index">0${index + 1}</span></div><div class="moment-copy"><p class="eyebrow">${esc(moment.date)}</p><h2>${esc(moment.title)}</h2><p>${esc(moment.body)}</p><button class="text-link moment-toggle" type="button" data-action="moment" aria-expanded="false">Baca harapan <span>＋</span></button><div class="moment-extra" hidden>Alika, semoga kamu selalu punya alasan untuk bangga pada dirimu dan merayakan setiap langkah kecil.</div></div></article>`).join("")}</section>
    <a class="next-section" href="#/archive"><span>HADIAH BERIKUTNYA</span><strong>Galeri Alika ↗</strong></a></main>`;

  const archive = () => `<main class="site-page">${header("GALERI BUAT ALIKA")}
    <section class="page-intro"><p class="eyebrow">02 — GALERI ALIKA</p><h1>Buat kamu,<br><em>sayang.</em></h1><p class="intro-copy">Sedikit potret untuk malam-malam yang nanti kita ingat sambil senyum-senyum sendiri.</p></section>
    <section class="archive-grid archive-grid-photo-only" aria-label="Galeri foto">${data.archive.map((item, index) => `<figure class="archive-photo archive-photo-${index + 1}"><img src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy"></figure>`).join("")}</section>
    <a class="next-section" href="#/little-things"><span>HADIAH BERIKUTNYA</span><strong>Hal-hal tentang kamu ↗</strong></a></main>`;

  const littleThings = () => `<main class="site-page">${header("HAL-HAL BAIK TENTANG ALIKA")}
    <section class="page-intro split-intro"><div><p class="eyebrow">03 — CATATAN UNTUKMU</p><h1>Hal baik<br><em>tentang Alika.</em></h1></div><p>Beberapa alasan untuk merayakanmu hari ini, dan setiap hari setelahnya.</p></section>
    <ol class="little-list">${data.littleThings.map(([number, text]) => `<li><span class="little-number">${number}</span><p>${esc(text)}</p><span class="little-star" aria-hidden="true">✳</span></li>`).join("")}</ol>
    <a class="next-section" href="#/soundtrack"><span>HADIAH BERIKUTNYA</span><strong>Lagu untuk Alika ↗</strong></a></main>`;

  const soundtrack = () => `<main class="site-page">${header("LAGU UNTUK ALIKA")}
    <section class="page-intro split-intro"><div><p class="eyebrow">04 — SOUNDTRACK ULANG TAHUN</p><h1>Melodi<br><em>untukmu.</em></h1></div><p>Tiga lagu pilihan yang langsung bisa diputar untuk menemani hari istimewamu, Alika.</p></section>
    <section class="spotify-section"><div class="spotify-section-heading"><p class="eyebrow">PLAYLIST ALIKA</p><span data-spotify-count>0 lagu</span></div><div class="spotify-list" data-spotify-list></div></section>
    <a class="next-section" href="#/dear-you"><span>HADIAH BERIKUTNYA</span><strong>Surat untuk Alika ↗</strong></a></main>`;

  const letter = () => `<main class="letter-page">${header("SURAT KECIL UNTUK ALIKA")}
    <article class="letter-sheet"><p class="eyebrow">05 — UCAPAN ULANG TAHUN</p><h1>Untuk Alika,</h1><p>Selamat ulang tahun, Alika, sayang. Hari ini terasa lebih indah karena kita punya alasan untuk merayakan hadirnya kamu—seseorang yang begitu berarti dan selalu punya tempat istimewa di hatiku.</p><p>Terima kasih untuk senyummu yang sering membuat hari biasa terasa lebih ringan, untuk tawamu yang ingin kudengar lebih lama, dan untuk caramu memberi kehangatan kepada orang-orang yang kamu sayangi. Aku bersyukur untuk setiap momen sederhana yang menjadi istimewa hanya karena ada kamu di dalamnya.</p><p>Di usia yang baru ini, semoga langkahmu dipenuhi kesehatan, ketenangan, keberanian mengejar semua impian, dan orang-orang yang menyayangimu setulus kamu menyayangi mereka. Saat ada hari yang terasa berat, semoga kamu selalu menemukan pelukan, rumah, dan alasan untuk percaya lagi pada dirimu sendiri.</p><p>Aku berharap masih diberi banyak kesempatan untuk merayakan ulang tahunmu, menemani cerita-cerita barumu, menggenggam tanganmu, dan mengingatkanmu betapa berharganya dirimu. Semoga hari ini menjadi awal dari tahun yang lembut, penuh kejutan manis, dan dipenuhi cinta.</p><p class="letter-signoff">Dengan seluruh sayangku,<br><em>selalu untukmu.</em></p><span class="letter-seal" aria-hidden="true">A<br>✳</span></article>
    <a class="next-section" href="#/last-page"><span>HADIAH TERAKHIR</span><strong>Doa dan Harapan ↗</strong></a></main>`;

  const lastPage = () => `<main class="last-page">${header("PENUTUP UNTUK ALIKA")}
    <section class="last-copy"><p class="eyebrow">${esc(data.birthdayLabel)} · HARI UNTUK ALIKA</p><h1>Selamat ulang tahun,<br><em>Alika!</em></h1><p>Semoga setiap doa baik menemukan jalannya kepadamu, setiap impian tumbuh semakin dekat, dan setiap hari mengingatkanmu betapa dicintainya dirimu. Terima kasih sudah hadir dan membuat banyak hal terasa lebih hangat. Aku ingin terus ada di sisimu, merayakan tawamu, menemani langkahmu, dan mencintaimu dalam hari-hari besar maupun yang sederhana.</p><a class="button button-coral" href="#/">Ulangi ucapan <span>↺</span></a></section><span class="last-mark" aria-hidden="true">A<br>✳</span></main>`;

  window.FieldPages = {
    cover,
    lobby,
    journey,
    archive,
    littleThings,
    soundtrack,
    letter,
    lastPage
  };
})();