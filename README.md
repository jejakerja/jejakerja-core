# jejakerja-core

Package TypeScript `@jejakerja/core` berisi logika bisnis bersama untuk `jejakerja-extension` dan `jejakerja-web`: schema data, kriptografi, matching email ke lamaran, mesin status, deduplikasi, skor risiko, validator rule, sanitasi, katalog i18n, dan token desain (ADR-007).

Modul ini murni: tidak membaca environment, tidak mengakses DOM, jaringan, atau penyimpanan. Aturan ini ditegakkan ESLint.

## Menjalankan dari nol di lokal
Prasyarat: Node.js 22 atau lebih baru.

1. `npm ci`
2. `npm test`

## Perintah
| Tujuan | Perintah |
|---|---|
| Tes | `npm test` |
| Lint | `npm run lint` |
| Cek tipe | `npm run typecheck` |
| Build | `npm run build` |

Package dipublikasikan ke GitHub Packages (`npm.pkg.github.com`) lewat CI saat tag rilis (setelah T-011).

## Lisensi
MIT
