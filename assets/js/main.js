/**
 * LOGIKA INTERAKSI & ANIMASI UNDANGAN RICKY & NIA
 * Blended Editorial Scrapbook & Luxury Romantic Edition
 */

document.addEventListener("DOMContentLoaded", () => {
  initWeddingData();
  initCoverTypewriter();
  initGuestName();
  initOpenInvitation();
  initCountdown();
  initAudioControl();
  initRSVP();
  initDraggableNav();

  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 50,
    });
  }

  if (window.lucide) {
    lucide.createIcons();
  }
});

/**
 * Helper: Escape HTML untuk keamanan input Guestbook
 */
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Animasi Typewriter halus pada Cover ("THIS COUPLE IS")
 */
function initCoverTypewriter() {
  const el = document.getElementById("cover-typewriter");
  if (!el) return;
  const fullText = "THIS COUPLE IS";
  el.textContent = "";
  let idx = 0;

  const timer = setInterval(() => {
    el.textContent += fullText.charAt(idx);
    idx++;
    if (idx >= fullText.length) {
      clearInterval(timer);
      setTimeout(() => el.classList.remove("typewriter-cursor"), 1200);
    }
  }, 85);
}

/**
 * Animasi Typewriter pada kutipan pembuka saat undangan dibuka
 */
function runHeroQuoteTypewriter() {
  const el = document.getElementById("hero-quote-text");
  if (!el) return;
  const fullText = el.dataset.fullText || el.textContent.trim();
  el.dataset.fullText = fullText;
  el.textContent = "";
  el.classList.add("typewriter-cursor");

  let idx = 0;
  const timer = setInterval(() => {
    el.textContent += fullText.charAt(idx);
    idx++;
    if (idx >= fullText.length) {
      clearInterval(timer);
      setTimeout(() => el.classList.remove("typewriter-cursor"), 900);
    }
  }, 24);
}

/**
 * Render semua data dari config.js ke elemen DOM
 */
function initWeddingData() {
  if (typeof WEDDING_DATA === "undefined") return;

  // Nama & Orang Tua Pengantin
  document.querySelectorAll("[data-bind='bride-nickname']").forEach(el => el.textContent = WEDDING_DATA.bride.nickname);
  document.querySelectorAll("[data-bind='groom-nickname']").forEach(el => el.textContent = WEDDING_DATA.groom.nickname);
  document.querySelectorAll("[data-bind='bride-fullname']").forEach(el => el.textContent = WEDDING_DATA.bride.fullName);
  document.querySelectorAll("[data-bind='groom-fullname']").forEach(el => el.textContent = WEDDING_DATA.groom.fullName);
  document.querySelectorAll("[data-bind='bride-parents']").forEach(el => {
    el.textContent = `${WEDDING_DATA.bride.childOrder} ${WEDDING_DATA.bride.father} & ${WEDDING_DATA.bride.mother}`;
  });
  document.querySelectorAll("[data-bind='groom-parents']").forEach(el => {
    el.textContent = `${WEDDING_DATA.groom.childOrder} ${WEDDING_DATA.groom.father} & ${WEDDING_DATA.groom.mother}`;
  });

  // Instagram links
  const brideIg = document.getElementById("bride-ig-link");
  if (brideIg) {
    brideIg.href = WEDDING_DATA.bride.instagram;
    brideIg.querySelector("span").textContent = WEDDING_DATA.bride.igHandle;
  }
  const groomIg = document.getElementById("groom-ig-link");
  if (groomIg) {
    groomIg.href = WEDDING_DATA.groom.instagram;
    groomIg.querySelector("span").textContent = WEDDING_DATA.groom.igHandle;
  }

  // Foto Utama
  const coverImg = document.getElementById("cover-bg-image");
  if (coverImg && WEDDING_DATA.photos?.cover) coverImg.src = WEDDING_DATA.photos.cover;

  const heroImg = document.getElementById("hero-main-image");
  if (heroImg && WEDDING_DATA.photos?.hero) heroImg.src = WEDDING_DATA.photos.hero;

  const brideImg = document.getElementById("bride-photo");
  if (brideImg && WEDDING_DATA.bride?.photo) brideImg.src = WEDDING_DATA.bride.photo;

  const groomImg = document.getElementById("groom-photo");
  if (groomImg && WEDDING_DATA.groom?.photo) groomImg.src = WEDDING_DATA.groom.photo;

  const qrisImg = document.getElementById("qris-image");
  if (qrisImg && WEDDING_DATA.qris?.image) qrisImg.src = WEDDING_DATA.qris.image;

  // Audio Title & Artist
  if (WEDDING_DATA.audio?.title) {
    const parts = WEDDING_DATA.audio.title.split(" - ");
    const artistEl = document.getElementById("audio-artist");
    const titleEl = document.getElementById("audio-title");
    if (parts.length >= 2) {
      if (artistEl) artistEl.textContent = parts[0].trim();
      if (titleEl) titleEl.textContent = `- ${parts.slice(1).join(" - ").trim()}`;
    } else if (titleEl) {
      titleEl.textContent = WEDDING_DATA.audio.title;
    }
  }

  // Render Jadwal Acara (Akad & Resepsi) di Section Burgundy
  const eventsContainer = document.getElementById("events-container");
  if (eventsContainer && WEDDING_DATA.events?.length) {
    eventsContainer.innerHTML = WEDDING_DATA.events.map((ev, i) => `
      <div class="${i > 0 ? 'pt-5 border-t border-white/15' : ''}" data-aos="fade-right" data-aos-delay="${i * 120}">
        <h3 class="font-script text-[30px] leading-tight text-white">${escapeHTML(ev.title)}</h3>
        <p class="font-hand text-[17px] text-[#F5E1E3] mt-1">${escapeHTML(ev.date)}</p>
        <p class="text-[11px] text-[#E8C2C6] font-medium">${escapeHTML(ev.time)}</p>
        <p class="text-xs font-semibold text-white mt-2">${escapeHTML(ev.venue)}</p>
        <p class="text-[11px] text-[#E8C2C6]/90 leading-relaxed mt-0.5">${escapeHTML(ev.address)}</p>
        <a href="${ev.mapsUrl}" target="_blank" class="inline-flex items-center gap-1.5 mt-3 px-4 py-1.5 rounded-full bg-[#FAF5EE] text-[#7D1928] text-[11px] font-bold hover:bg-[#F5E1E3] transition-colors shadow">
          <i data-lucide="map-pin" class="w-3 h-3"></i>
          <span>See Location</span>
        </a>
      </div>
    `).join("");
  }

  // Render Love Story (Scrapbook Polaroid Cards)
  const storyContainer = document.getElementById("story-timeline");
  if (storyContainer && WEDDING_DATA.photos?.stories) {
    storyContainer.innerHTML = WEDDING_DATA.photos.stories.map((item, i) => {
      const tilt = i % 2 === 0 ? "-rotate-1" : "rotate-1";
      return `
        <div class="relative polaroid-card ${tilt}" data-aos="${i % 2 === 0 ? 'fade-right' : 'fade-left'}" data-aos-delay="${i * 100}">
          <span class="washi-tape"></span>
          <div class="overflow-hidden rounded-md mb-3 bg-[#F5E1E3]">
            <img src="${item.image}" alt="${escapeHTML(item.title)}" class="w-full h-40 object-cover hover:scale-105 transition-transform duration-500">
          </div>
          <div class="px-2 text-left">
            <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#F5E1E3] text-[#7D1928] font-hand text-sm font-bold mb-1">${escapeHTML(item.year)}</span>
            <h4 class="font-serif font-bold text-base text-[#58101C]">${escapeHTML(item.title)}</h4>
            <p class="text-xs text-[#78555B] mt-1 leading-relaxed">${escapeHTML(item.desc)}</p>
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Galeri Foto (Polaroid Masonry Feel)
  const galleryContainer = document.getElementById("gallery-grid");
  if (galleryContainer && WEDDING_DATA.photos?.gallery) {
    galleryContainer.innerHTML = WEDDING_DATA.photos.gallery.map((imgSrc, i) => {
      const tilts = ["-rotate-2", "rotate-2", "rotate-1", "-rotate-1", "-rotate-2", "rotate-1"];
      const tilt = tilts[i % tilts.length];
      return `
        <div class="relative polaroid-card ${tilt} cursor-pointer group" data-aos="zoom-in" data-aos-delay="${(i % 2) * 100}" onclick="openLightbox('${imgSrc}')">
          <span class="washi-tape"></span>
          <div class="overflow-hidden rounded-md bg-[#F5E1E3]">
            <img src="${imgSrc}" alt="Gallery ${i + 1}" class="w-full h-40 object-cover transform group-hover:scale-105 transition-transform duration-500">
          </div>
          <div class="mt-2 flex items-center justify-between px-1">
            <span class="font-hand text-sm text-[#7D1928]">Moment #${i + 1}</span>
            <i data-lucide="zoom-in" class="w-3.5 h-3.5 text-[#A33847]"></i>
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Rekening Hadiah
  const bankContainer = document.getElementById("bank-accounts");
  if (bankContainer && WEDDING_DATA.gifts) {
    bankContainer.innerHTML = WEDDING_DATA.gifts.map((gift, i) => `
      <div class="bg-[#FAF5EE] p-4 rounded-2xl border border-[#7D1928]/20 shadow-sm hover-lift text-left" data-aos="fade-up" data-aos-delay="${i * 90}">
        <div class="flex items-center justify-between mb-2.5">
          <span class="font-serif font-bold text-[#7D1928] tracking-wider text-sm">${escapeHTML(gift.bank)}</span>
          <span class="text-[10px] uppercase font-semibold text-[#7D1928] bg-[#F5E1E3] px-2.5 py-0.5 rounded-full">Transfer Bank</span>
        </div>
        <div class="flex items-center justify-between bg-white px-3 py-2.5 rounded-xl border border-[#7D1928]/15 mb-2">
          <span class="font-mono text-sm font-bold text-[#3B1A20] tracking-wider">${escapeHTML(gift.accountNumber)}</span>
          <button type="button" onclick="copyToClipboard('${gift.accountNumber}', '${gift.bank}')" class="px-3 py-1.5 bg-[#7D1928] hover:bg-[#58101C] text-[#FAF5EE] text-[11px] font-semibold rounded-lg flex items-center gap-1 transition-all active:scale-95 cursor-pointer">
            <i data-lucide="copy" class="w-3 h-3"></i>
            <span>Salin</span>
          </button>
        </div>
        <p class="text-[11px] text-[#78555B]">a.n. <strong class="text-[#3B1A20]">${escapeHTML(gift.accountName)}</strong></p>
      </div>
    `).join("");
  }

  // WhatsApp Gift Button
  const waBtn = document.getElementById("gift-wa-btn");
  if (waBtn && WEDDING_DATA.giftAddress?.phone) {
    const cleanPhone = WEDDING_DATA.giftAddress.phone.replace(/[^0-9]/g, "").replace(/^0/, "62");
    waBtn.href = `https://wa.me/${cleanPhone}?text=${encodeURIComponent("Halo Ricky & Nia, saya ingin konfirmasi pengiriman wedding gift.")}`;
  }

  if (window.lucide) {
    lucide.createIcons();
  }
}

/**
 * Handle Nama Tamu dari parameter URL (?to=Nama+Tamu)
 */
function initGuestName() {
  const urlParams = new URLSearchParams(window.location.search);
  const guestName = urlParams.get("to") || urlParams.get("nama") || "Bapak / Ibu / Saudara/i";
  const guestEl = document.getElementById("guest-name");
  if (guestEl) {
    guestEl.textContent = guestName;
  }
}

/**
 * Logika Buka Undangan (Slide Up Cover + Autoplay Music + Typewriter + Petals)
 */
function initOpenInvitation() {
  const btnOpen = document.getElementById("btn-open-invitation");
  const coverOverlay = document.getElementById("cover-overlay");
  const bottomNav = document.getElementById("bottom-navigation");
  const audio = document.getElementById("wedding-audio");

  if (!btnOpen || !coverOverlay) return;

  btnOpen.addEventListener("click", () => {
    if (audio) {
      audio.play().then(() => {
        updateAudioUI(true);
      }).catch(err => {
        console.warn("Autoplay audio blocked:", err);
      });
    }

    coverOverlay.style.transition = "transform 0.9s cubic-bezier(0.77, 0, 0.175, 1), opacity 0.7s ease";
    coverOverlay.style.transform = "translateY(-100%)";
    coverOverlay.style.opacity = "0";
    document.body.style.overflow = "auto";

    createPetals();

    setTimeout(() => {
      coverOverlay.style.display = "none";
      if (bottomNav) {
        bottomNav.classList.remove("hidden");
        bottomNav.classList.add("flex");
        if (window.updateNavLiquidPill) {
          requestAnimationFrame(() => window.updateNavLiquidPill());
        }
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      if (window.AOS) AOS.refresh();
      runHeroQuoteTypewriter();
    }, 680);
  });
}

/**
 * Kelopak Mawar Burgundy & Blush Melayang Halus
 */
function createPetals() {
  if (document.querySelector(".petal")) return;

  for (let i = 0; i < 10; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    const size = Math.random() * 9 + 8;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.35}px`;
    petal.style.left = `${Math.random() * 95}%`;
    petal.style.animationDuration = `${Math.random() * 6 + 9}s`;
    petal.style.animationDelay = `${Math.random() * 5}s`;
    document.body.appendChild(petal);
  }
}

/**
 * Hitung Mundur Hari Bahagia (Live Countdown)
 */
function initCountdown() {
  const targetDateStr = (typeof WEDDING_DATA !== "undefined" && WEDDING_DATA.targetDate)
    ? WEDDING_DATA.targetDate
    : "2027-03-27T08:00:00";
  const target = new Date(targetDateStr).getTime();

  function update() {
    const now = Date.now();
    const diff = target - now;

    const elDays = document.getElementById("cd-days");
    const elHours = document.getElementById("cd-hours");
    const elMin = document.getElementById("cd-minutes");
    const elSec = document.getElementById("cd-seconds");

    if (diff <= 0) {
      [elDays, elHours, elMin, elSec].forEach(el => { if (el) el.textContent = "00"; });
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    const pad = (n) => String(n).padStart(2, "0");

    if (elDays) elDays.textContent = pad(days);
    if (elHours) elHours.textContent = pad(hours);
    if (elMin) elMin.textContent = pad(minutes);
    if (elSec) elSec.textContent = pad(seconds);
  }

  update();
  setInterval(update, 1000);
}

/**
 * Sinkronisasi Scalloped Music Player Card & Floating Audio Disc
 */
function initAudioControl() {
  const audio = document.getElementById("wedding-audio");
  const floatingBtn = document.getElementById("btn-toggle-audio");
  const cardPlayBtn = document.getElementById("btn-audio-playpause");
  const cardRestartBtn = document.getElementById("btn-audio-restart");
  const cardMuteBtn = document.getElementById("btn-audio-mute");
  const progressBar = document.getElementById("audio-progress");

  if (!audio) return;

  function togglePlay() {
    if (audio.paused) {
      audio.play().then(() => updateAudioUI(true)).catch(() => {});
    } else {
      audio.pause();
      updateAudioUI(false);
    }
  }

  if (floatingBtn) floatingBtn.addEventListener("click", togglePlay);
  if (cardPlayBtn) cardPlayBtn.addEventListener("click", togglePlay);

  if (cardRestartBtn) {
    cardRestartBtn.addEventListener("click", () => {
      audio.currentTime = 0;
      if (audio.paused) {
        audio.play().then(() => updateAudioUI(true)).catch(() => {});
      }
    });
  }

  if (cardMuteBtn) {
    cardMuteBtn.addEventListener("click", () => {
      audio.muted = !audio.muted;
      cardMuteBtn.innerHTML = audio.muted
        ? `<i data-lucide="volume-x" class="w-4 h-4"></i>`
        : `<i data-lucide="volume-2" class="w-4 h-4"></i>`;
      if (window.lucide) lucide.createIcons();
    });
  }

  audio.addEventListener("timeupdate", () => {
    if (progressBar && audio.duration) {
      const pct = (audio.currentTime / audio.duration) * 100;
      progressBar.style.width = `${pct}%`;
    }
  });
}

function updateAudioUI(isPlaying) {
  const floatingBtn = document.getElementById("btn-toggle-audio");
  const cardPlayBtn = document.getElementById("btn-audio-playpause");
  const eq = document.getElementById("music-eq");

  if (floatingBtn) {
    if (isPlaying) {
      floatingBtn.classList.add("animate-spin-slow");
      floatingBtn.innerHTML = `<i data-lucide="disc" class="w-5 h-5 text-[#E8C2C6]"></i>`;
    } else {
      floatingBtn.classList.remove("animate-spin-slow");
      floatingBtn.innerHTML = `<i data-lucide="volume-x" class="w-5 h-5 text-white/75"></i>`;
    }
  }

  if (cardPlayBtn) {
    cardPlayBtn.innerHTML = isPlaying
      ? `<i data-lucide="pause" class="w-4 h-4 fill-current"></i>`
      : `<i data-lucide="play" class="w-4 h-4 fill-current ml-0.5"></i>`;
  }

  if (eq) {
    eq.classList.toggle("is-playing", isPlaying);
  }

  if (window.lucide) lucide.createIcons();
}

/**
 * Salin Nomor Rekening & Toast Notification
 */
function copyToClipboard(text, bank) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(`No. Rekening ${bank} berhasil disalin!`);
  }).catch(() => {
    showToast("Gagal menyalin, silakan salin manual.");
  });
}

function showToast(msg) {
  let toast = document.getElementById("copy-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "copy-toast";
    toast.className = "copy-toast px-5 py-2.5 rounded-full bg-[#3B1A20]/95 text-[#FAF5EE] text-xs font-medium shadow-xl border border-[#E8C2C6]/35 backdrop-blur-md flex items-center gap-2";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-[#E8C2C6]"></i> <span>${escapeHTML(msg)}</span>`;
  if (window.lucide) lucide.createIcons();

  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

/**
 * RSVP Form (2-Button Attendance Toggle + Guest Count) & Live Guestbook
 */
function initRSVP() {
  const form = document.getElementById("rsvp-form");
  const messageList = document.getElementById("rsvp-messages-list");
  const countEl = document.getElementById("wishes-count");
  const statusHidden = document.getElementById("rsvp-status");
  const attendanceBtns = document.querySelectorAll(".attendance-btn");

  if (!form || !messageList) return;

  // Toggle Attending / Not Attending
  attendanceBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      attendanceBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      if (statusHidden) statusHidden.value = btn.dataset.attendance;
    });
  });

  const defaultMessages = [
    {
      name: "Rizky & Amanda",
      status: "Hadir",
      guests: 2,
      message: "Selamat ya Ricky dan Nia! Semoga lancar sampai hari H dan menjadi keluarga yang sakinah mawaddah warahmah.",
      time: "1 jam yang lalu"
    },
    {
      name: "Dimas Anggara",
      status: "Hadir",
      guests: 1,
      message: "Barakallahu lakum wa baraka alaikum. Bahagia selalu kawan!",
      time: "3 jam yang lalu"
    },
    {
      name: "Sarah Fatimah",
      status: "Hadir",
      guests: 1,
      message: "Happy wedding Nia & Ricky! Semoga dilimpahi rezeki dan kebahagiaan selalu.",
      time: "5 jam yang lalu"
    }
  ];

  let saved = localStorage.getItem("wedding_ricky_nia_wishes");
  let wishes = saved ? JSON.parse(saved) : defaultMessages;

  function renderWishes() {
    if (countEl) countEl.textContent = `${wishes.length} ucapan`;
    messageList.innerHTML = wishes.map((item) => {
      const isAttending = item.status === "Hadir";
      const badgeClass = isAttending
        ? "bg-[#F5E1E3] text-[#7D1928]"
        : "bg-white/20 text-[#F5E1E3]";
      const guestLabel = item.guests && isAttending ? ` • ${item.guests} tamu` : "";
      return `
        <div class="bg-white/10 backdrop-blur-sm p-3.5 rounded-xl border border-white/15 text-xs text-left">
          <div class="flex items-center justify-between gap-2 mb-1">
            <strong class="text-white text-xs font-semibold truncate">${escapeHTML(item.name)}</strong>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold flex-shrink-0 ${badgeClass}">
              ${escapeHTML(item.status)}${escapeHTML(guestLabel)}
            </span>
          </div>
          <p class="text-[#FAF5EE]/90 leading-relaxed mb-1">${escapeHTML(item.message)}</p>
          <span class="text-[10px] text-[#E8C2C6]/80 block">${escapeHTML(item.time)}</span>
        </div>
      `;
    }).join("");
  }

  renderWishes();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("rsvp-name");
    const guestsInput = document.getElementById("rsvp-guests");
    const msgInput = document.getElementById("rsvp-message");

    if (!nameInput.value.trim() || !msgInput.value.trim()) return;

    const newWish = {
      name: nameInput.value.trim(),
      status: statusHidden ? statusHidden.value : "Hadir",
      guests: guestsInput ? Number(guestsInput.value) || 1 : 1,
      message: msgInput.value.trim(),
      time: "Baru saja"
    };

    wishes.unshift(newWish);
    localStorage.setItem("wedding_ricky_nia_wishes", JSON.stringify(wishes));
    renderWishes();

    showToast("Terima kasih atas doa & konfirmasinya!");
    form.reset();
    if (guestsInput) guestsInput.value = "1";
    attendanceBtns.forEach(b => b.classList.toggle("active", b.dataset.attendance === "Hadir"));
    if (statusHidden) statusHidden.value = "Hadir";
  });
}

/**
 * Draggable Floating Navigation & Scroll Spy
 */
function initDraggableNav() {
  const nav = document.getElementById("bottom-navigation");
  if (!nav) return;

  let isDragging = false;
  let startX = 0, startY = 0;
  let initialX = 0, initialY = 0;

  function dragStart(e) {
    if (e.target.closest("a")) return;
    const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;
    startX = clientX - initialX;
    startY = clientY - initialY;
    isDragging = true;
    nav.style.transition = "none";
    nav.style.cursor = "grabbing";
  }

  function drag(e) {
    if (!isDragging) return;
    const clientX = e.type.includes("touch") ? e.touches[0].clientX : e.clientX;
    const clientY = e.type.includes("touch") ? e.touches[0].clientY : e.clientY;
    const currentX = Math.max(-140, Math.min(140, clientX - startX));
    const currentY = Math.max(-260, Math.min(20, clientY - startY));
    initialX = currentX;
    initialY = currentY;
    nav.style.transform = `translateX(calc(-50% + ${currentX}px)) translateY(${currentY}px)`;
  }

  function dragEnd() {
    if (!isDragging) return;
    isDragging = false;
    nav.style.cursor = "grab";
    nav.style.transition = "transform 0.55s cubic-bezier(0.175, 0.885, 0.32, 1.275), background 0.3s ease";
    initialX = 0;
    nav.style.transform = `translateX(-50%) translateY(${initialY}px)`;
  }

  nav.style.cursor = "grab";
  nav.addEventListener("mousedown", dragStart);
  window.addEventListener("mousemove", drag);
  window.addEventListener("mouseup", dragEnd);

  nav.addEventListener("touchstart", dragStart, { passive: true });
  window.addEventListener("touchmove", drag, { passive: true });
  window.addEventListener("touchend", dragEnd);

  // Scroll Spy + Sliding Liquid Glass Pill + Specular Pointer Glint
  const sections = document.querySelectorAll("section[id]");
  const navLinks = nav.querySelectorAll(".nav-link");
  const liquidPill = document.getElementById("nav-liquid-pill");

  function positionLiquidPill(targetLink) {
    if (!liquidPill) return;
    const active = targetLink || nav.querySelector(".nav-link.active") || navLinks[0];
    if (!active || !active.offsetWidth) return;
    liquidPill.style.width = `${active.offsetWidth}px`;
    liquidPill.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  window.updateNavLiquidPill = positionLiquidPill;

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      positionLiquidPill(link);
    });
  });

  // Specular glint tracking across the liquid glass surface
  nav.addEventListener("pointermove", (e) => {
    const rect = nav.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    nav.style.setProperty("--mx", `${x}px`);
    nav.style.setProperty("--my", `${y}px`);
  });

  window.addEventListener("resize", () => positionLiquidPill());

  window.addEventListener("scroll", () => {
    let currentSection = "hero";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) {
        currentSection = sec.getAttribute("id");
      }
    });

    let activeLink = null;
    navLinks.forEach(link => {
      const isMatch = link.getAttribute("href") === `#${currentSection}`;
      link.classList.toggle("active", isMatch);
      if (isMatch) activeLink = link;
    });
    positionLiquidPill(activeLink);
  }, { passive: true });
}

/**
 * Lightbox Modal untuk Galeri Foto
 */
function openLightbox(imgSrc) {
  let modal = document.getElementById("lightbox-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "lightbox-modal";
    modal.className = "fixed inset-0 z-50 bg-[#240B10]/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer";
    modal.onclick = () => modal.remove();
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="relative max-w-sm max-h-[85vh] bg-[#FAF5EE] p-2.5 rounded-2xl shadow-2xl border border-[#E8C2C6]/40">
      <img src="${imgSrc}" class="w-full max-h-[75vh] object-contain rounded-xl">
      <button type="button" class="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#7D1928] text-[#FAF5EE] flex items-center justify-center shadow-lg">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}
