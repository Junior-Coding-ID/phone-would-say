# BUKTI SUBMIT — The Funniest Thing Your Phone Would Say (v-next, build3)

- Bounty: https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
- Repo: Junior-Coding-ID/phone-would-say (commit terakhir 5635f957 "v-next L2")
- Build dir lokal: `~/workspace/bounty-01h00-10des/phone-vnext-build3/`
- Winner-take-all $2. R5 cutoff 10 Des 2026 04:00 WIB, final R6 10 Des 2026 08:00 WIB.
- GitHub push + submit dilakukan parent (bukan bagian build lokal ini).

## FINAL LOCK (persis, jangan diubah)

```
You gave me a duck ringtone, forgot to silence me at your interview, and I got the callback.
```

## Hitungan karakter (perintah, bukan ingatan)

```
$ python3: bytes: 92 chars: 92 lines: 1 trailing_newline: False
$ wc -c entry.txt -> 92
```

92 karakter, 1 baris, tanpa trailing newline. Lolos syarat 1–200 karakter.

## FIX OUTPUT DIR (10 Des 2026, sebelum final R6 08:00 WIB)

**Masalah:** `main.ts` versi lama menulis ke `<repo>/output/entry.txt`
(path relatif di samping `main.ts`), BUKAN ke `/output/entry.txt`
(direktori grader) dan tidak menghormati `$MAKEFUN_OUTPUT_DIR`.
Kalau di-submit apa adanya, grader kemungkinan NULL.

**Perbaikan (ditulis fresh di sesi ini, tanpa menyalin build lain):**
resolusi direktori output kini prioritas `--output <path>` >
`$MAKEFUN_OUTPUT_DIR` (bila diset, tidak kosong) > `/output`
(fallback default = direktori grader). Tulis ke `<outDir>/entry.txt`
dengan `mkdirSync` recursive + `writeFileSync` + baca-balik
byte-level (Buffer compare, mismatch → exit 1). Guard lama tidak
berubah (1 baris, 1–200 kar). `entry.txt` TIDAK berubah.
`main.ts` fix ini ditulis dalam 2 pesan asisten yang berbeda
(chunk 1: tulis ulang resolusi output; chunk 2: edit perkuat
self-check ke Buffer compare + log lokasi output ke stderr).

## Tes lokal (setelah FIX)

```
$ node test-gate.ts
PASS  entry.txt 1 baris
PASS  panjang 1-200 karakter — 92 karakter
PASS  tanpa trailing newline
PASS  tanpa karakter non-ASCII aneh
PASS  /output/entry.txt ADA setelah run 1
PASS  /output/entry.txt == entry.txt (run 1)
PASS  /output/entry.txt ADA setelah run 2
PASS  /output/entry.txt == entry.txt (run 2)
PASS  main.ts run 1 == run 2 (byte-identik) — sha256 ee1d54ff59a58e1f962f7c9dbc5ef55ce3ba8381f243d7b7d7e76fa82482d947
PASS  stdout main.ts == entry.txt — sha256 ee1d54ff59a58e1f962f7c9dbc5ef55ce3ba8381f243d7b7d7e76fa82482d947
PASS  $MAKEFUN_OUTPUT_DIR/entry.txt == entry.txt
PASS  --output <path> == entry.txt

GATE LULUS: semua check PASS (exit 0)
```

Tes manual 2x dari keadaan bersih (tanpa argumen, tanpa env):
`/output/entry.txt` dihapus → `node main.ts` → file ADA, `cmp`
byte-identik, sha256 `ee1d54ff…` — diulang 2x, keduanya identik.
Juga terverifikasi: `MAKEFUN_OUTPUT_DIR=/tmp/env-out` →
`/tmp/env-out/entry.txt` byte-identik; `--output /tmp/custom-out/entry.txt`
→ byte-identik. stdout run 1 == run 2.

Hasil tes 2x byte-identik (main.ts dijalankan 2x, stdout dibandingkan):

- run 1 sha256: `ee1d54ff59a58e1f962f7c9dbc5ef55ce3ba8381f243d7b7d7e76fa82482d947`
- run 2 sha256: `ee1d54ff59a58e1f962f7c9dbc5ef55ce3ba8381f243d7b7d7e76fa82482d947`
- `cmp` run1 vs run2: byte-identik. stdout == entry.txt == /output/entry.txt.

## sha256 tiap file

```
ee1d54ff59a58e1f962f7c9dbc5ef55ce3ba8381f243d7b7d7e76fa82482d947  entry.txt (TIDAK BERUBAH)
69435a3d1d1f02648be962ec2bade93148edfd10d0b6f5f8b6f96e2ba5e62302  main.ts (FIX output dir)
73bc10c280a0c4cf6472d57bd608e015f2e2b9958a13edee9d8974a2f60e915b  test-gate.ts (FIX output dir)
b324c96e4f520dbbbaad8828517166701cf074e940851432398436f02fafb307  README.md
376c0e73a274e9dc3d43dda6ccfe0b21e707cd192150b93f4793509d9d0cf326  LICENSE
```

## Sumber AI

- FASE 1 ChatGPT: https://chatgpt.com/share/6b19a00a-f100-83ec-8bfc-decb81e9cce3
- FASE 2 ChatGPT-2: https://chatgpt.com/share/6b19a113-0654-83ec-a332-bd9022ba057a
- Vonis: CONFIRM (FINAL LOCK di atas adalah jawaban yang dikonfirmasi kedua fase).

## Cek duplikasi (exact-phrase web search, 10 Des 2026)

Kueri: `"You gave me a duck ringtone, forgot to silence me at your interview, and I got the callback"`

Hasil: **0 hasil exact-phrase**. Hasil yang muncul hanya tematik (artikel
tips wawancara + ringtone, video TikTok interview) — tidak ada satu pun yang
memuat kalimat lengkap ini. Kalimat 92 karakter ini tidak ditemukan di web.

## Catatan build

- Semua kode (`main.ts`, `test-gate.ts`) ditulis fresh di sesi ini; tidak ada
  salinan dari build lama (phone-vnext-build2 tidak dibaca) dan tidak ada
  kode referensi organizer.
- `main.ts` ditulis dalam 3 pesan asisten yang berbeda (chunk 1 → tes →
  edit `--output` → tes → edit self-check baca-balik → tes akhir).
- `main.ts` memakai API `node:fs` (bukan Deno) dan tidak memakai `rmSync`
  pada direktori output.
- FIX output dir 10 Des 2026: `main.ts` kini memakai
  `$MAKEFUN_OUTPUT_DIR` bila diset, fallback `/output` (direktori grader);
  `--output <path>` kustom tetap didukung. Ditulis dalam 2 pesan asisten
  yang berbeda (syarat authorship).
- Git identity lokal diset di dir build, lalu `git init` + `add` + `commit`.
