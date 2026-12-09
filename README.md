# The Funniest Thing Your Phone Would Say

[![Bounty](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Junior-Coding-ID/phone-would-say/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Junior-Coding-ID/phone-would-say/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

Bounty make.fun: **The Funniest Thing Your Phone Would Say** — teks 1 baris, 1–200 karakter.
Winner-take-all $2. R5 cutoff 10 Des 2026 04:00 WIB, final R6 10 Des 2026 08:00 WIB.

## Jawaban (FINAL LOCK, 92 karakter)

> You gave me a duck ringtone, forgot to silence me at your interview, and I got the callback.

## Cara jalankan

```sh
node main.ts            # tulis entry ke stdout + output/entry.txt
node test-gate.ts       # gerbang lokal: 1 baris, 1-200 karakter, 2x run byte-identik
```

`main.ts` membaca `entry.txt`, memvalidasi (1 baris, 1–200 karakter, tanpa
trailing newline), menulis output byte-identik, lalu memverifikasi hasil
tulisannya dengan baca-balik sebelum keluar.
