# ChainlyVerify Platform

Satu verifikasi, semua aplikasi Chainly. ChainlySSO = 1 login semua aplikasi; ChainlyVerify = 1 verifikasi semua aplikasi.

- Live demo: https://zmsg.my.id/chainlyverify/
- Level: Basic (NIK), Verified (NIK+KTP+Face ID), Pro (+proof of document+biometrik)
- Consent per aplikasi: ChainlyGo, ChainlyBank, ChainlyCard, ChainlyGlobal, ChainlyMarketplace, Chainly Games
- Demo: NIK/dokumen penuh tidak disimpan, hanya masked + hash. Jangan pakai data asli.

API: `GET /api/status`, `POST /api/check/nik|idcard|proof|face|biometric`, `GET /api/access/:app`, `POST /api/consent`.
