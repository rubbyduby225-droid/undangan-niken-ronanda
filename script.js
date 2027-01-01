document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openBtn");
  const introVideo = document.getElementById("introVideo");
  const heroVideo = document.getElementById("hero-video");
  const scrollHint = document.getElementById("scrollHint");
  const guestNameEl = document.getElementById("guestName");
  const rsvpNameInput = document.getElementById("rsvpName");
  const bgMusic = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");



  // Baca nama tamu dari URL (?to=Nama+Tamu)
  const params = new URLSearchParams(window.location.search);
  const guestParam = params.get("to");
  if (guestParam && guestNameEl) {
    const cleanGuest = guestParam.replace(/\+/g, " ");
    guestNameEl.textContent = cleanGuest;
    if (rsvpNameInput) rsvpNameInput.value = cleanGuest;
  }

  /* =========================================
     ANIMASI LOTTIE KUPU-KUPU & BURUNG
     ========================================= */
  let lottieStarted = false;

  function startLiveLottie() {
    if (lottieStarted) return;
    lottieStarted = true;

    const container = document.getElementById("liveLottie");
    if (!container || typeof lottie === "undefined") return;

    const assets = [
      { path: encodeURI("assets/Butterfly.json"), type: "butterfly" },
      { path: encodeURI("assets/butterfly rotated.json"), type: "butterfly" },
      { path: encodeURI("assets/Butterfly Lottie Animation.json"), type: "butterfly" },
      { path: encodeURI("assets/Bird.json"), type: "bird" },
      { path: encodeURI("assets/flying bird.json"), type: "bird" }
    ];

    function spawnFlyer(item, delayStart = 0, startMidScreen = false) {
      setTimeout(() => {
        const el = document.createElement("div");
        el.className = "lottie-flyer";
        if (item.type === "bird") {
          el.classList.add("is-bird");
        } else if (Math.random() > 0.5) {
          el.classList.add("pastel-light");
        }

        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;

        const size = item.type === "bird"
          ? Math.random() * 80 + 220   // Burung: 220px - 300px (besar & jelas)
          : Math.random() * 30 + 38;   // Kupu-kupu: 38px - 68px

        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        container.appendChild(el);

        const anim = lottie.loadAnimation({
          container: el,
          renderer: "svg",
          loop: true,
          autoplay: true,
          path: item.path
        });

        anim.addEventListener("data_failed", () => {
          console.warn("Gagal memuat Lottie:", item.path);
          el.remove();
        });

        anim.setSpeed(
          item.type === "bird"
            ? Math.random() * 0.2 + 0.85
            : Math.random() * 0.45 + 0.85
        );

        let keyframes, duration;

        if (item.type === "bird") {
          // Hanya terbang di area atas layar / awan (2% - 22% tinggi layar)
          const startY = Math.random() * (h * 0.20) + (h * 0.02);
          const driftY = (Math.random() - 0.5) * 20; // Naik-turun sangat halus di area awan
          duration = Math.random() * 3000 + 10000;

          // Selalu mulai dari luar ujung kiri dan terbang lurus sampai keluar ujung kanan
          const startX = -size - 60;
          const totalDistance = w + size * 2 + 120;

          el.style.left = `${startX}px`;
          el.style.top = `${startY}px`;
          el.style.opacity = "1";

          keyframes = [
            { transform: `translate(0px, 0px)`, opacity: 1 },
            { transform: `translate(${totalDistance * 0.5}px, ${driftY}px)`, opacity: 1, offset: 0.5 },
            { transform: `translate(${totalDistance}px, 0px)`, opacity: 1 }
          ];
        } else {
          const startX = Math.random() * (w - 40);
          const driftX = (Math.random() - 0.5) * 160;
          duration = Math.random() * 6000 + 9000;

          el.style.left = `${startX}px`;
          el.style.top = startMidScreen ? `${Math.random() * (h * 0.65) + h * 0.2}px` : `${h + 30}px`;

          keyframes = [
            { transform: "translate(0px, 0px) rotate(0deg)", opacity: startMidScreen ? 0.9 : 0 },
            { transform: `translate(${driftX * 0.35}px, ${-h * 0.35}px) rotate(${driftX > 0 ? 12 : -12}deg)`, opacity: 0.95, offset: 0.2 },
            { transform: `translate(${driftX * 0.7}px, ${-h * 0.7}px) rotate(${driftX > 0 ? -10 : 10}deg)`, opacity: 0.95, offset: 0.8 },
            { transform: `translate(${driftX}px, ${-h - 120}px) rotate(0deg)`, opacity: 0 }
          ];
        }

        const flight = el.animate(keyframes, {
          duration: duration,
          easing: "linear" // Kecepatan stabil dari ujung kiri ke ujung kanan
        });

        flight.onfinish = () => {
          anim.destroy();
          el.remove();
          spawnFlyer(item, 0, false);
        };
      }, delayStart);
    }

    // Gelombang 1: kupu-kupu langsung tersebar, burung mulai dari kiri atas secara bergantian
    assets.forEach((item, idx) => {
      if (item.type === "bird") {
        spawnFlyer(item, idx * 800, false);
      } else {
        spawnFlyer(item, idx * 150, true);
        spawnFlyer(item, idx * 300 + 3000, false);
      }
    });
  }

  function unlockScroll() {
    document.body.classList.remove("locked");
    if (scrollHint) scrollHint.classList.add("show");
  }


     if (openBtn) {
    openBtn.addEventListener("click", () => {
      document.body.classList.add("is-opening");

      // Auto-play musik saat tombol Buka Undangan diklik
      if (bgMusic) {
        bgMusic.volume = 0.7;
        bgMusic.play().catch((err) => console.warn("Audio autoplay dicegah:", err));
      }
      if (musicBtn) musicBtn.classList.add("show");

      if (bgMusic) {
        bgMusic.muted = false;
        bgMusic.volume = 0.7;
        bgMusic.play().then(() => {
          if (musicBtn) musicBtn.classList.add("playing");
        }).catch((err) => {
          console.warn("Musik gagal:", err);
        });
      }


          if (heroVideo) {
        heroVideo.classList.add("is-live", "is-finished");
      }
      startLiveLottie();
      unlockScroll();

    });
  }

  
  if (introVideo) {
    introVideo.addEventListener("timeupdate", () => {
      if (introVideo.duration && introVideo.currentTime >= introVideo.duration - 1.0) {
        if (heroVideo) heroVideo.classList.add("is-live");
        startLiveLottie();
      }
    });

    // Saat video selesai: video memudar & hilang, halaman asli (.hero-stage) tampil penuh
    introVideo.addEventListener("ended", () => {
      if (heroVideo) {
        heroVideo.classList.add("is-live", "is-finished");
      }
      startLiveLottie();
      unlockScroll();
    });
  }


  /* =========================================
     FORM RSVP & UCAPAN (SUPABASE)
     ========================================= */
  const SUPABASE_URL = "https://pcjfjhmrlzxkuldsvipt.supabase.co";
  const SUPABASE_KEY = "sb_publishable_DVI1JSsraj_kzTDG3nqaig_m1qDZxjF";
  const rsvpForm = document.getElementById("rsvpForm");
  const ucapanList = document.getElementById("ucapanList");

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function renderUcapan(nama, status, msg) {
    if (!ucapanList) return;
    const item = document.createElement("div");
    item.className = "ucapan-item";
    item.innerHTML = `
      <strong>${escapeHtml(String(nama || ""))} <span class="ucapan-badge">${escapeHtml(String(status || "Hadir"))}</span></strong>
      <p>${escapeHtml(String(msg || "Selamat menempuh hidup baru!"))}</p>
    `;
    ucapanList.appendChild(item);
  }

  function loadUcapan() {
    if (!ucapanList || !SUPABASE_URL.startsWith("https://")) return;
    ucapanList.innerHTML = '<p style="font-size:0.78rem;color:#64748B;text-align:center;">Memuat ucapan...</p>';

    fetch(`${SUPABASE_URL}/rest/v1/ucapan?select=*&order=created_at.desc`, {
      headers: {
        apikey: SUPABASE_KEY,
        "Accept-Profile": "public"
      }
    })
      .then((res) => res.json())
      .then((data) => {
        ucapanList.innerHTML = "";
        if (!Array.isArray(data) || data.length === 0) {
          ucapanList.innerHTML = '<p style="font-size:0.78rem;color:#64748B;text-align:center;">Belum ada ucapan. Jadilah yang pertama!</p>';
          return;
        }
        data.forEach((row) => {
          renderUcapan(row.nama, row.status, row.ucapan);
        });
      })
      .catch(() => {
        ucapanList.innerHTML = '<p style="font-size:0.78rem;color:#64748B;text-align:center;">Gagal memuat ucapan.</p>';
      });
  }

  if (rsvpForm && ucapanList) {
    loadUcapan();

    rsvpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("rsvpName");
      const msgInput = document.getElementById("rsvpMsg");
      const submitBtn = rsvpForm.querySelector('button[type="submit"]');
      const statusEl = document.querySelector('input[name="status"]:checked');

      const name = nameInput.value.trim();
      const msg = msgInput.value.trim();
      const status = statusEl ? statusEl.value : "Hadir";

      if (!name) return;

      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = "Mengirim...";
      submitBtn.disabled = true;

      fetch(`${SUPABASE_URL}/rest/v1/ucapan`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_KEY,
          "Content-Profile": "public",
          Prefer: "return=minimal"
        },
        body: JSON.stringify({
          nama: name,
          status: status,
          ucapan: msg
        })
      })
        .then(async (res) => {
          if (!res.ok) {
            const errText = await res.text();
            throw new Error(`Error ${res.status}: ${errText}`);
          }

          const item = document.createElement("div");
          item.className = "ucapan-item";
          item.innerHTML = `
            <strong>${escapeHtml(name)} <span class="ucapan-badge">${escapeHtml(status)}</span></strong>
            <p>${escapeHtml(msg || "Selamat menempuh hidup baru!")}</p>
          `;
          if (
            ucapanList.textContent.includes("Belum ada ucapan") ||
            ucapanList.textContent.includes("Gagal memuat")
          ) {
            ucapanList.innerHTML = "";
          }
          ucapanList.prepend(item);

          msgInput.value = "";
          submitBtn.textContent = "Terkirim!";
          setTimeout(() => {
            submitBtn.textContent = originalBtnText;
            submitBtn.disabled = false;
          }, 2000);
        })
        .catch((err) => {
          submitBtn.textContent = originalBtnText;
          submitBtn.disabled = false;
          alert(err.message);
        });
    });
  }

/* =========================================
   COUNTDOWN MENUJU 10 JANUARI 2027
   ========================================= */
const targetDate = new Date("2027-01-10T08:00:00+07:00").getTime();
const cdDays = document.getElementById("cd-days");
const cdHours = document.getElementById("cd-hours");
const cdMins = document.getElementById("cd-mins");
const cdSecs = document.getElementById("cd-secs");

if (cdDays && cdHours && cdMins && cdSecs) {
  function updateCountdown() {
    const nowDate = new Date();
    const now = nowDate.getTime();
    const diff = Math.max(0, targetDate - now);

    // Hitung sisa hari kalender (misal: tgl 1 ke tgl 10 = 9 hari)
    const todayStart = new Date(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate()).getTime();
    const targetDayStart = new Date(2027, 0, 10).getTime(); // Bulan 0 = Januari
    const d = Math.max(0, Math.round((targetDayStart - todayStart) / (1000 * 60 * 60 * 24)));

    // Jam, menit, dan detik tetap berjalan menuju jam 08:00 WIB
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(d).padStart(2, "0");
    cdHours.textContent = String(h).padStart(2, "0");
    cdMins.textContent = String(m).padStart(2, "0");
    cdSecs.textContent = String(s).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
}


    /* =========================================
     SCROLL REVEAL (ANIMASI SAAT DI-SCROLL)
     ========================================= */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  /* =========================================
     LOTTIE KUPU-KUPU & BURUNG DI DALAM SECTION
     ========================================= */
  if (typeof lottie !== "undefined") {
    document.querySelectorAll(".section-lottie").forEach((el) => {
      const path = el.getAttribute("data-lottie");
      if (!path) return;
      lottie.loadAnimation({
        container: el,
        renderer: "svg",
        loop: true,
        autoplay: true,
        path: encodeURI(path)
      });
    });
  }

  /* =========================================
     TOMBOL SALIN NO. REKENING (WEDDING GIFT)
     ========================================= */
  document.querySelectorAll(".btn-copy").forEach((btn) => {
    btn.addEventListener("click", () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      navigator.clipboard.writeText(text).then(() => {
        const old = btn.textContent;
        btn.textContent = "Tersalin!";
        setTimeout(() => (btn.textContent = old), 1800);
      });
    });
  });

    /* =========================================
     TOMBOL PLAY / PAUSE MUSIK
     ========================================= */
  if (musicBtn && bgMusic) {
    musicBtn.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic.play().then(() => {
          musicBtn.classList.add("playing");
        }).catch(() => {});
      } else {
        bgMusic.pause();
        musicBtn.classList.remove("playing");
      }
    });
  }



});
