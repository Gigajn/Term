// demo.html: tautan "Live demo" (footer company profile) ke Akun Demo di
// aplikasi web (SITE_CONFIG.appUrl + ?demo=1). Data demo hanya disimpan di
// peramban pengunjung (lib/core/demo/).
import { SITE_CONFIG, demoUrl } from './config.js';

const target = demoUrl(SITE_CONFIG.appUrl);
const link = document.getElementById('continue');
if (link) link.href = target;
// Redirect langsung; tombol di atas tetap ada bila browser menahannya.
window.location.replace(target);
