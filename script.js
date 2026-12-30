/* =========================================================
   script.js — Pusat Konfigurasi Gebyar Al Azhar Hamka 2027
   ========================================================= */

const CONFIG = {
  tanggal: "17 Jan 2027 (Yogya Ciledug)<br>24 Jan 2027 (Ramayana Plered)",
  lokasi: "Yogya Ciledug & Ramayana Plered",
  status: "Dibuka Online",

  // 1 Link Google Form gabungan
  linkJuknis: "https://drive.google.com/drive/folders/16z0AJaZZ8PDJvGSQ3-VNCrEDmMeLsyDr",
  linkForm: "https://docs.google.com/forms/d/e/1FAIpQLSepzc_FttRx5asSUWE4QAqb-czfpdBJt2n1nn2xJS1rrhzimA/viewform?usp=publish-editor",

  // Link & durasi popup poster PMB sekolah
  linkPMB: "https://play.google.com/store/apps/details?id=app.salamalazhar.id",
  popupCountdownDetik: 3,

  // Nomor WhatsApp Panitia (format 628xxx tanpa + atau spasi)
  waTK: "6282126455013",
  waSD: "6285224475113",

  pesanWaTK: "Assalamu'alaikum Admin Registrasi TK Gebyar Al Azhar Hamka 2027",
  pesanWaSD: "Assalamu'alaikum Admin Registrasi SD Gebyar Al Azhar Hamka 2027"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Informasi singkat
  document.getElementById("info-tanggal").innerHTML = CONFIG.tanggal;
  document.getElementById("info-lokasi").textContent = CONFIG.lokasi;
  document.getElementById("info-status").textContent = CONFIG.status;

  // 2. Link utama (semua tombol daftar ke 1 link Google Form)
  document.getElementById("btn-juknis").href = CONFIG.linkJuknis;
  document.getElementById("btn-hero-daftar").href = CONFIG.linkForm;
  const btnDaftarLomba = document.getElementById("btn-daftar-lomba");
  if (btnDaftarLomba) btnDaftarLomba.href = CONFIG.linkForm;

  // 3. Link WhatsApp
  document.getElementById("btn-wa-tk").href =
    `https://wa.me/${CONFIG.waTK}?text=${encodeURIComponent(CONFIG.pesanWaTK)}`;
  document.getElementById("btn-wa-sd").href =
    `https://wa.me/${CONFIG.waSD}?text=${encodeURIComponent(CONFIG.pesanWaSD)}`;

  // 4. Tombol Salin Link + Toast
  const shareBtn = document.getElementById("btn-share");
  const toast = document.getElementById("toast");
  let toastTimer;

  if (shareBtn && toast) {
    shareBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast.style.display = "block";
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.remove("show");
          toast.style.display = "none";
        }, 2200);
      } catch {
        alert("Salin link ini: " + window.location.href);
      }
    });
  }

  // 5. Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => observer.observe(el));

  // 6. Popup Poster PMB dengan Countdown (Anti-Nyangkut)
  const popupOverlay = document.getElementById("popup-overlay");
  const popupLink = document.getElementById("popup-link");
  const popupCloseBtn = document.getElementById("popup-close-btn");

  if (popupOverlay && popupCloseBtn) {
    if (popupLink) popupLink.href = CONFIG.linkPMB;

    let canClose = false;
    let sisa = CONFIG.popupCountdownDetik || 3;

    popupOverlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    popupCloseBtn.textContent = `Tutup dalam ${sisa} detik`;

    const closePopup = () => {
      popupOverlay.classList.remove("is-open");
      popupOverlay.style.display = "none";
      document.body.style.overflow = "";
    };

    const timer = setInterval(() => {
      sisa -= 1;
      if (sisa > 0) {
        popupCloseBtn.textContent = `Tutup dalam ${sisa} detik`;
      } else {
        clearInterval(timer);
        canClose = true;
        popupCloseBtn.classList.add("is-ready");
        popupCloseBtn.textContent = "Tutup";
      }
    }, 1000);

    popupCloseBtn.addEventListener("click", () => {
      if (canClose) closePopup();
    });

    popupOverlay.addEventListener("click", (e) => {
      if (e.target === popupOverlay && canClose) closePopup();
    });
  }
});