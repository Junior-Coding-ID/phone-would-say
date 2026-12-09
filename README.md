# The Funniest Thing Your Phone Would Say

[![Competition](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Rank](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Junior-Coding-ID/phone-would-say/rank.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
[![Reward](https://make.fun/badge/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef/Junior-Coding-ID/phone-would-say/reward.svg)](https://make.fun/bounty/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)

Entry for the make.fun bounty
[The Funniest Thing Your Phone Would Say](https://make.fun/competitions/u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef)
— one line, in the phone's own voice.

## The line

> Face ID failed three times this morning; even I needed proof that was you.

74 characters, one line, plain ASCII.

## How it works

`main.ts` (plain Node, `node:fs` only) writes the line to `/output/entry.txt`.
No network, no secrets, no reading from anywhere else.

```sh
node main.ts
```

## Gate

The sealed scorer requires `/output/entry.txt` to be UTF-8 text of 1–200
characters, not only whitespace. `test-gate.ts` checks exactly that, plus
single-line and ASCII:

```sh
node main.ts && node test-gate.ts
```

## License

MIT — see [LICENSE](LICENSE).
