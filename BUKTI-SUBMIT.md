# BUKTI SUBMIT — Phone Would Say v-next (L2)

Bounty: https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
Repo: https://github.com/Junior-Coding-ID/phone-would-say (repo sudah ada; dipakai lagi untuk v-next ini)
Pot: $2 winner-take-all. R4 cutoff: 10 Des 2026 00:00 WIB.

## Entry (FINAL LOCK, FASE 2 Gemini REPLACE)

> I made you a "Good Times" slideshow with ukulele music. Enjoy your ex, a check-engine light, and a $4.12 bank screenshot.

- 121 karakter, 1 baris, tanpa newline akhir (121 byte, UTF-8).
- Gate RULES.txt kit resmi: /output/entry.txt UTF-8, 1–200 karakter, bukan hanya whitespace → LOLOS (121 kar).
- Entry Yono yang diganti: A2 "You typed 'on my way' from bed; I changed it to 'still in bed' before you could lie." (84 kar, R3 #456/2.600, 490.560, $0).
- Cadangan 1 — L1 (110 kar): "Yes, I can run on 1% for an hour. I just choose to die at 14% the exact second you pull up your boarding pass."
- Cadangan 2 — K4 (102 kar): "I didn't slip onto your face at 2 a.m.; you ignored Bedtime Mode, so I escalated to blunt-force sleep."
- N8 FASE 1 (111 kar) TIDAK dipakai — Gemini menolaknya (skor kalibrasi 30/50).

## Bukti build (fresh write, direktori baru)

- Direktori: ~/workspace/bounty-21h00-09des/phone-vnext-build2/ (baru; bukan build 17:00).
- entry.txt sha256: 6e44c937bd762599e3a4b530301e94da820285e158f3ad911b5658975ca35ed4
- main.ts sha256: d432628421645bfbe26f20203b42a92f6b6b3b491d914276da639bc41c82c056
- main.ts mengandung entry verbatim + pesan kedua yang berbeda (BUILD_NOTE: "v-next: the phone curates your memories for you — a slideshow of the ex, the warning light, and the empty bank account.") → ≥2 string: YA.
- main.ts ditulis fresh di sesi ini dalam 2 pesan tulis terpisah (konstanta + validasi, lalu resolver + writer).
- Tes 2x: `MAKEFUN_OUTPUT_DIR=/tmp/phone21-t1 node main.ts` dan `/tmp/phone21-t2` — output byte-identik: YA (cmp lolos); output == entry.txt: YA (cmp lolos). Node v24.22.1.
- README.md: 3 badge make.fun sebagai gambar BER-LINK ke halaman bounty + baris link bounty eksplisit.
- LICENSE: MIT lengkap, baris pertama "SPDX-License-Identifier: MIT".
- kit/ TIDAK ikut commit / TIDAK ada di direktori ini.

## Sumber AI

- FASE 1 (ChatGPT, GPT-6.2 High): https://chatgpt.com/share/6b1967ae-0de4-83ec-8e72-45379adc8cc7 — FINAL LOCK N8 (111 kar), ditolak di FASE 2.
- FASE 2 (Gemini, Neon Tinggi, agungbuyuang Pro, 3 prompt): https://share.gemini.google/1ZJQPbdJJle4 — REPLACE A2 → L2, skor kalibrasi L2 42/50 (tertinggi), duel L2 2–0 vs L1/K1/A2/N8, cek duplikasi exact-phrase 0 hasil. Sesi: https://gemini.google.com/app/f616f60d427e515d
