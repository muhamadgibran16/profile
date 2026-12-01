export const THEME_STORAGE_KEY = "theme";

// Dijalankan di <head> sebelum render agar tidak ada kedipan tema.
// Urutan: pilihan tersimpan → preferensi sistem → dark.
// data-reveal di <html> mengaktifkan animasi scroll reveal (konten tetap tampil tanpa JS).
// Pengaman: bila ScrollReveal belum aktif dalam 3 detik (bundle gagal dimuat), reveal dimatikan.
export const THEME_INIT_SCRIPT = `(function(){var d=document.documentElement;d.dataset.reveal="";setTimeout(function(){if(d.dataset.reveal!=="ready")delete d.dataset.reveal},3000);try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();`;
