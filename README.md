# Shopping Agent Fulfillment & Shipping Benchmarks (Open Dataset)

Monthly reproducible CSV snapshots of cross-border shopping-agent fulfillment turnaround and international parcel shipping quotes, exported directly from [QCRadar](https://qcradar.com/) public read-only endpoints.

## Live Tools & Canonical References

- **[Agent Fulfillment Index](https://qcradar.com/agent-fulfillment)** — Rolling 20-day post-purchase warehouse QC batch rate and P50/P80 turnaround percentiles
- **[International Shipping Estimator](https://qcradar.com/shipping-cost)** — Live calculator and route-level freight benchmarks across 11 destination countries
- **[Total Landed Cost Comparison](https://qcradar.com/cheapest-shopping-agent)** — Combined recharge FX markup + freight comparisons across 30+ shopping agents
- **[Verified Agent Spreadsheets](https://qcradar.com/spreadsheet)** — 47 live agent profiles combining QC photos, freight snapshots, and FX spreads
- **[Haul Planner & Volumetric Weight Calculator](https://qcradar.com/haul-planner)** — Plan multi-item parcel weights before dispatch
- **[Open Methodology Specifications](https://qcradar.github.io/)** · **[Agent Spreadsheet Index](https://qcradar.github.io/agent-spreadsheet-directory.html)** — Detailed measurement formulas, cohort boundaries, and collector safeguards
- **Official Browser Extensions**: [Chrome Web Store](https://chromewebstore.google.com/detail/qcradar-qc-finder-%E2%80%94-qc-ph/enoklfaobjnbgmjpkofcpfkdkcfpenne) · [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/qcradar-qc-finder-%E2%80%94-qc-ph/nimijaiopcjkgdaandemhachfngonapa) · [Firefox Add-ons (AMO)](https://addons.mozilla.org/en-US/firefox/addon/qcradar-qc-finder/)

## December 2026 Snapshot Highlights

### 1. Agent Fulfillment Index (`2026-09-28` to `2026-11-08`, snapshot `2026-12-02`)

Measurement of eligible outbound product referrals that produced a new warehouse QC inspection batch within 20 days:

| Rank | Agent | 20-Day New QC Rate | Hits / Samples | Included Weeks | Median (P50) | P80 |
|---:|---|---:|---:|---:|---:|---:|
| 1 | [KakoBuy](https://qcradar.com/kakobuy-spreadsheet) | 58.9% | 5,360 / 9,095 | 6 | 6 days | 12 days |
| 2 | [USFans](https://qcradar.com/usfans-spreadsheet) | 51.5% | 1,372 / 2,665 | 5 | 9 days | 15 days |
| 3 | [OopBuy](https://qcradar.com/oopbuy-spreadsheet) | 47.2% | 1,128 / 2,390 | 6 | 3 days | 12 days |
| 4 | [Lovegobuy](https://qcradar.com/lovegobuy-spreadsheet) | 38.4% | 144 / 375 | 4 | 6 days | 11 days |
| 5 | [JoyAGoo](https://qcradar.com/joyagoo-spreadsheet) | 27.8% | 10 / 36 | 1 | 7 days | 12 days |
| 6 | [Sugargoo](https://qcradar.com/sugargoo-spreadsheet) | 27.0% | 622 / 2,306 | 6 | 7 days | 17 days |
| 7 | [GTBuy](https://qcradar.com/gtbuy-spreadsheet) | 23.0% | 14 / 61 | 1 | 4 days | 13 days |
| 8 | [MyCNBox](https://qcradar.com/mycnbox-spreadsheet) | 22.9% | 8 / 35 | 1 | 3 days | 6 days |
| 9 | [LoongBuy](https://qcradar.com/loongbuy-spreadsheet) | 10.3% | 79 / 770 | 6 | 18 days | 28 days |

Full CSV: [`data/2026-12/fulfillment-benchmarks.csv`](data/2026-12/fulfillment-benchmarks.csv) · Additional live profiles: [LitBuy Spreadsheet](https://qcradar.com/litbuy-spreadsheet) · [Boonbuy Spreadsheet](https://qcradar.com/boonbuy-spreadsheet)

### 2. International Shipping Freight Snapshot (33 Agents Queried, `2026-12-02`)

Cheapest quoted route per weight tier across 11 destination countries (330 rows in [`data/2026-12/shipping-benchmarks.csv`](data/2026-12/shipping-benchmarks.csv)):

| Country | 500g Cheapest | 2,000g Cheapest | 5,000g Cheapest |
|---|---|---|---|
| US (United States) | Fsbuy (USD 12.68) | Sugargoo (USD 23.96) | Sugargoo (USD 37.44) |
| GB (United Kingdom) | LoloBuy (USD 5.99) | LoloBuy (USD 21.96) | FishGoo (USD 39.24) |
| DE (Germany) | LoloBuy (USD 9.96) | USFans (USD 22.00) | USFans (USD 45.72) |
| FR (France) | Sugargoo (USD 9.36) | Sugargoo (USD 23.96) | Sugargoo (USD 46.73) |
| IT (Italy) | iTaoBuy (USD 10.24) | Sugargoo (USD 24.71) | Sugargoo (USD 35.94) |
| ES (Spain) | Superbuy (USD 9.36) | RizzitGO (USD 27.82) | Superbuy (USD 56.16) |
| NL (Netherlands) | USFans (USD 11.50) | Sugargoo (USD 26.96) | Sugargoo (USD 40.44) |
| BE (Belgium) | USFans (USD 13.80) | UIDBuy (USD 30.05) | Hipobuy (USD 59.03) |
| PL (Poland) | LoloBuy (USD 10.03) | USFans (USD 27.17) | Superbuy (USD 55.86) |
| CA (Canada) | Fsbuy (USD 9.29) | Sugargoo (USD 15.28) | Sugargoo (USD 30.55) |
| SA (Saudi Arabia) | Fsbuy (USD 11.43) | FishGoo (USD 27.89) | RizzitGO (USD 73.16) |

## Reproducing the Snapshot

Requires Node.js >= 20 with zero external npm dependencies:

```sh
node scripts/export-benchmarks.mjs --month=2026-12
```

## Caveats & Methodology

- Fulfillment figures measure observed referral samples and warehouse QC feeds, not every order placed on an agent platform.
- Shipping quotes reflect standard weight-tier snapshots prior to recharge FX markups, coupons, or volumetric surcharges. For total landed-cost comparisons including FX spreads, see [qcradar.com/cheapest-shopping-agent](https://qcradar.com/cheapest-shopping-agent).
- Full measurement rules: [qcradar.github.io/fulfillment-methodology.html](https://qcradar.github.io/fulfillment-methodology.html) and [qcradar.github.io/shipping-estimation-model.html](https://qcradar.github.io/shipping-estimation-model.html).

## Licensing

- Code (`scripts/`): MIT License ([`LICENSE-CODE`](LICENSE-CODE))
- Datasets (`data/`): CC BY 4.0 ([`LICENSE-DATA`](LICENSE-DATA)) — please attribute QCRadar with a link to the live page when citing.
