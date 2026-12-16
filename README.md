# boost-x-daily-20261215-2000

[![make.fun · boost-x-daily-20261215-2000](https://make.fun/badge/boost-x-daily-20261215-2000.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261215-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261215-2000/lucky25muse/boost-x-daily-20261215-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261215-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261215-2000/lucky25muse/boost-x-daily-20261215-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261215-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261215-2000)

This entry is four quote posts on X. Each one was published by
[@lucky25muse](https://x.com/lucky25muse) and quotes a different post
from the [@makefunai](https://x.com/makefunai) pool, with the wording
written by hand for that particular pool post rather than pasted from
a template. The same account also liked each of the four pool posts it
quoted.

Scoring for the round: a repost or a quote post is worth 2 points and
a like is worth 1 point, with the top 50 entries splitting $100.

The repository itself is just the paperwork. `POSTS.json` is the
manifest listing the four quote posts, and `main.ts` checks that list
(non-empty, every entry an `https://x.com/` post URL, no repeats) and
copies it into the output directory for the runner. It makes no
network calls and is fully deterministic.

## The four posts

| Quote post by @lucky25muse | Pool post by @makefunai |
| --- | --- |
| [2133172158863941668](https://x.com/lucky25muse/status/2133172158863941668) | [2133157675177566424](https://x.com/makefunai/status/2133157675177566424) |
| [2133176253725462784](https://x.com/lucky25muse/status/2133176253725462784) | [2133157208041099458](https://x.com/makefunai/status/2133157208041099458) |
| [2133180347726581966](https://x.com/lucky25muse/status/2133180347726581966) | [2132629919830274265](https://x.com/makefunai/status/2132629919830274265) |
| [2133184440213877224](https://x.com/lucky25muse/status/2133184440213877224) | [2131489503575740727](https://x.com/makefunai/status/2131489503575740727) |

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entry for the make.fun bounty [boost-x-daily-20261215-2000](https://make.fun/bounty/boost-x-daily-20261215-2000).</sub>
