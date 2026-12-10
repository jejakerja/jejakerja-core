# jejakerja-core

[![CI](https://github.com/jejakerja/jejakerja-core/actions/workflows/ci.yml/badge.svg)](https://github.com/jejakerja/jejakerja-core/actions/workflows/ci.yml) [![Security](https://github.com/jejakerja/jejakerja-core/actions/workflows/security.yml/badge.svg)](https://github.com/jejakerja/jejakerja-core/actions/workflows/security.yml)

Package TypeScript `@jejakerja/core` berisi logika bisnis bersama untuk `jejakerja-extension` dan `jejakerja-web`: schema data, kriptografi, matching email ke lamaran, mesin status, deduplikasi, skor risiko, validator rule, sanitasi, katalog i18n, dan token desain (ADR-007).

Modul ini murni: tidak membaca environment, tidak mengakses DOM, jaringan, atau penyimpanan. Aturan ini ditegakkan ESLint.

## Menjalankan dari nol di lokal
Prasyarat: Node.js 24 (versi persis di `.nvmrc`).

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

## Pemeriksaan otomatis
- CI (`.github/workflows/ci.yml`): lint, cek tipe, tes, build di setiap PR.
- Security (`.github/workflows/security.yml`): Gitleaks, Semgrep, CodeQL, OSV-Scanner di setiap PR dan setiap Senin.
- Pre-commit Gitleaks: aktifkan sekali per clone dengan `git config core.hooksPath .githooks`. Butuh gitleaks terpasang (`go install github.com/zricethezav/gitleaks/v8@v8.30.1`).

## Lisensi
MIT
