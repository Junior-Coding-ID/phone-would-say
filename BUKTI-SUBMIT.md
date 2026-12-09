# BUKTI SUBMIT — Phone Would Say v-next

Bounty: https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
Repo: https://github.com/Junior-Coding-ID/phone-would-say (repo sudah ada; phone-would-say-v2 404)
Pot: $2 winner-take-all. R3 cutoff: 9 Des 2026 20:00 WIB.

## Entry (FINAL LOCK, FASE 2 ChatGPT-2 CONFIRM A2)

> You typed 'on my way' from bed; I changed it to 'still in bed' before you could lie.

- 84 karakter, 1 baris, tanpa newline akhir (84 byte, UTF-8).
- Gate RULES.txt kit resmi: /output/entry.txt UTF-8, 1–200 karakter, bukan hanya whitespace → LOLOS (84 kar).
- Entry R2 Yono yang diganti: C2 "Face ID failed three times this morning; even I needed proof that was you." (74 kar, #809/2.359, 426.044).
- Cadangan 1 — C4 (130 kar): "You dropped me face-down, then checked my screen before checking your own knee. I've got a screen protector; you apparently don't."
- Cadangan 2 — C2 (74 kar, entry R2 di atas).

## Bukti build (fresh write, direktori baru)

- entry.txt sha256: 2d0d4f15a2a3e408ad7031a1fecfd8c51f4a54963a4b92db7a5ef60c439c4a62
- main.ts sha256: 9c0e157cb77f1e3767f7e14135b15a6d80e614aac777bb73434917870f462cbb
- main.ts mengandung entry verbatim + pesan kedua yang berbeda ("v-next: the phone stops covering for its owner — autocorrect with a conscience.") → ≥2 string: YA.
- Tes 2x: `MAKEFUN_OUTPUT_DIR=/tmp/phone-t1 node main.ts` dan `/tmp/phone-t2` — output byte-identik: YA; output == entry.txt: YA (cmp lolos dua-duanya). Node v24.22.1.
- Kit resmi diunduh dari https://make.fun/c/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/kit dan RULES.txt dibaca (gate 1–200 kar, 6 ronde blind). kit/ dan kit.tar.gz TIDAK di-commit / TIDAK ikut upload.
- README.md: 3 badge make.fun sebagai gambar BER-LINK ke halaman bounty + baris link bounty eksplisit (pelajaran penolakan Cat hari ini: badge tanpa link ditolak repo_readme).
- LICENSE: MIT lengkap, baris pertama "SPDX-License-Identifier: MIT" (pelajaran penolakan Four Words hari ini: repo tanpa LICENSE ditolak 422 license_osi).

## Sumber AI

- FASE 1 (ChatGPT, GPT-6.2 High): https://chatgpt.com/share/6b193127-a1b0-83ec-a90b-2584ab83b24d — A2 FINAL LOCK.
- FASE 2 (ChatGPT-2 pengganti Gemini — Gemini Neon habis; 3 prompt, GPT-6.2 High): https://chatgpt.com/share/6b193ab1-ef84-83ec-8446-024044981a75 — CONFIRM A2, duel round-robin 14/14, skor blind 48/50 (prompt 1) dan 47/50 (prompt 2, urutan dibalik). Sesi: https://chatgpt.com/c/6b193870-79c8-83ec-825f-469df8264527
- FASE 2 lama (Gemini, DEGRADED — Neon habis di prompt 2–3): https://share.gemini.google/VAHSjGxdABDV
- FASE 1 lama: https://chatgpt.com/share/6b18f4a3-5a98-83ec-a413-342311c6f175
- Arsip: ~/workspace/bounty-17h00-09des/phone-fase2-chatgpt2.txt
- Cek duplikasi exact-phrase (FASE 2, prompt 3): FINAL LOCK 0 hasil; C4 0; C2 0.
- Hitungan terverifikasi parent (python): A2 84 kar, C4 130 kar, C2 74 kar.

## Vonis

SIAP SUBMIT — semua cek lolos.
