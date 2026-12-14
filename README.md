# Taste of Home: One Line, One Trick

[![make.fun · u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/xiaoxiao87ns/makefun-taste-of-home/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/xiaoxiao87ns/makefun-taste-of-home/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

A one-line home recipe entry for the make.fun bounty
[Taste of Home: One Line, One Trick](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4):
one line (max 200 characters) naming a dish and the single trick that makes it
taste like home.

The final line:

> Grandma's braised pork belly tastes like home because she finishes it with a spoon of hot garlic oil over the rice and declares 'eat now, philosophy later' — the trick is the oil, not more sauce.

It names the dish (Grandma's braised pork belly), states one specific,
doable trick (finish with a spoon of hot garlic oil over the rice — the oil,
not more sauce), and lands a little humour ("eat now, philosophy later") while
staying mouth-watering on the page. Candidate comparison and revision notes
are in [docs/candidates.md](docs/candidates.md).

## Run

Node.js standard library only (`node:fs` / `node:path`), no dependencies:

```sh
npx -y tsx main.ts
# or, on recent Node:
node --experimental-strip-types main.ts
```

This writes the final line to `output/entry.txt` (UTF-8, 195 characters).

## License

MIT — see [LICENSE](LICENSE).
