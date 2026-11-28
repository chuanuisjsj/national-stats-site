# national-stats-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/chuanuisjsj/national-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/chuanuisjsj/national-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

China in Numbers — a national statistics site for China: six sections reached by links (Overview, Economy, Population, Prices, Regions, Data Table), a 2015–2024 year selector, global indicator search, and self-drawn canvas charts — GDP dual-axis trend, trade, population pyramid, CPI/PPI — built from real National Bureau of Statistics of China figures. A sortable/filterable table covers all 31 provinces (GDP, GDP per capita, population, share of national GDP — provincial figures are for 2024, the latest year published), and an 18-indicator data table exports to CSV. Fully offline static files — no network requests, no CDN, no external libraries. 2024 headlines: population 1,408.3 million, GDP ¥134,908 billion (+5.0%), GDP per capita ¥95,749, CPI +0.2%, disposable income per capita ¥41,314.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly in any browser. No build step, no account.

## Screenshots

Four real renders of the site running are in `screenshots/`: the overview dashboard with KPIs, GDP chart, sector donut and population pyramid; the economy charts; the regions view with provincial bar chart and table; and the 390px phone layout. The first file by name is the cover.

Verified with a Playwright self-test (zero console errors, zero failed requests, no external URLs): 2024 shows population 1,408.3 m, GDP ¥134,908 bn, growth +5.0%, income ¥41,314, retail sales ¥48,790 bn; switching the year to 2020 shows GDP ¥101,357 bn and population 1,411.8 m; all six views render; the regions table holds 31 provinces with Guangdong first and the "jiang" filter returning 5; the data table holds 18 indicators and "cpi" search returns 1; global search works; and the 390px layout has no horizontal overflow.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
