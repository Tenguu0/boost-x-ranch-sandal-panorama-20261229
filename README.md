# Boost X — Ranch Sandal Panorama (29 Dec 2026)

[![make.fun competition](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261229-2000/Tenguu0/boost-x-ranch-sandal-panorama-20261229/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261229-2000/Tenguu0/boost-x-ranch-sandal-panorama-20261229/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)

Entry for the make.fun bounty **boost-x-daily-20261229-2000**
(Boost make.fun's newest posts on X, $100 shared by the top 50,
opened 29 Dec 2026 20:00 UTC, deadline 30 Dec 2026 20:00 UTC /
31 Dec 2026 03:00 WIB).

Four quote posts from the public X account
[@Tenguu_0](https://x.com/Tenguu_0), each quoting a different
[@makefunai](https://x.com/makefunai) post, each in its own words
carrying make.fun / @makefunai and the play code
`makefun-ranch-sandal-panorama`. Each quoted make.fun post was liked
from the same account before submit, and the likes stay until results.

| # | Quote post | Quoted make.fun post |
|---|------------|----------------------|
| 1 | https://x.com/Tenguu_0/status/2138107830372847912 | https://x.com/makefunai/status/2138021676826669131 |
| 2 | https://x.com/Tenguu_0/status/2138108056068354509 | https://x.com/makefunai/status/2138022103307911582 |
| 3 | https://x.com/Tenguu_0/status/2138108303058358406 | https://x.com/makefunai/status/2137903343867416588 |
| 4 | https://x.com/Tenguu_0/status/2138108520779149395 | https://x.com/makefunai/status/2137903835045847298 |

## Program

`main.ts` (Node 22, standard library only, no network) reads
`POSTS.json`, checks it names 1-4 distinct Tenguu_0 X post addresses,
and writes the checked list to `/output/POSTS.json`.

Run it with:

```sh
node main.ts
```

## Scoring

Per the official brief: 2 points for each repost and each quote
(quotes counting only up to a quarter of the likes a post gained),
1 point for each like, summed over the four posts and counting only
engagement gained after entry. Views break exact ties.
