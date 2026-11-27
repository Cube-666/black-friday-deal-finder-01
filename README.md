# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Cube-666/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Cube-666/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealHound is a Black Friday and Cyber Monday 2026 deal finder for shoppers: 29 real deals at 6 stores, every price read on 27 November 2026 from the store named on the deal or from a deals source that names that store. Each deal shows its product, store, sale price, usual price, discount (computed from the two prices), a link to the store, when its price was checked, and an honest signal — NEW LOW, STRONG or ROUTINE — with the evidence behind it. Search, filter by category, store and minimum discount, sort by discount, saving or price, and compare the same product across stores on its detail page. It is plain static files under `app/` with no build step and no network requests: serve `app/` with any static server and open `app/index.html`.

## Run it

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

Hand it in with `main.ts` (Node 22, standard library only): it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=k11s2hyb&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
