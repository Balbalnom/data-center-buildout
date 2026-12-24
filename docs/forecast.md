# Forecast: US data center power, AI compute and neoclouds, 2026–2030

Written Dec 24, 2026. **This is our own estimate, not published data, and it does not feed the site**, which plots published figures only.

**Evidence grade:** the inputs come from search summaries of the linked pages. The pages themselves could not be opened from this session, so check each input before quoting it. The arithmetic is in `scripts/forecast.mjs`.

## The forecast

| | End 2026 | End 2027 | End 2030 |
|---|---|---|---|
| US installed capacity, central | 59 GW | **74 GW** | **113 GW** |
| Low to high | 54–64 GW | 61–92 GW | 82–148 GW |
| Electricity used that year, central | ~280 TWh | ~350 TWh | ~560 TWh (415–735) |
| US AI compute, central (million H100 equivalents) | ~25 | **~42** (33–57) | ~130 (80–180) |

- **Power is the tighter limit through 2027.** If AI compute kept doubling every nine months, the US would reach about 63M H100 equivalents by the end of 2027. On our assumptions that needs about 34 GW of new capacity in one year. The record year is 7.1 GW or 10 GW, depending on which summary of BNEF is right.
- **Capacity roughly doubles from 2026 to 2030, while compute grows about fivefold.** The gap comes from newer chips doing more per watt. That makes the 2030 compute figure the least certain number here.

## Why these ranges

| Case | Rule | Basis |
|---|---|---|
| Low | 7.1 GW added every year | Never beats BNEF's record year |
| Central | 12, 15, 14, 13, 12 GW added | Our judgment, between the other two cases |
| High | 64 GW in 2026, 92 GW in 2027, 148 GW in 2030 | Goldman Sachs to 2027, then Berkeley Lab's 2030 grid-capacity need |

Published anchors:

- **BNEF (Jul 2026):** 47 GW in 2025, 118 GW in 2030 [1].
- **Goldman Sachs (Dec 2026):** about 92 GW by the end of 2027, up 28 GW in a year, after its own allowance for delays [2].
- **Berkeley Lab (2025 Update, Jun 2026):** 192 TWh in 2024; 649 TWh in 2030 (521–843), or 148 GW at 50% average use [3].
- **EPRI (2026):** about 390–800 TWh in 2030 [3].
- **Currence, formerly Sightline (Dec 2026):** 55% of the 2026–2030 pipeline is unlikely to arrive by its announced date or by 2030. Large sites added only 0.5 GW in Q2 and Q3 2026 combined, against 16 GW scheduled for the year [4].

We sit slightly below BNEF for 2030 and well below Goldman for 2027, because of that delivery record and turbine lead times of more than four years [4]. These sources define capacity differently, so the comparison is approximate.

## How neoclouds fit in

GW, worldwide unless noted. Contracted power is a claim on future capacity, not running capacity.

| Neocloud | Live now | Contracted | End 2027, our estimate | Main customers |
|---|---|---|---|---|
| CoreWeave | 1.7 | 4.6 (1.3+ outside the US) | 3.0 (2.6–3.4) | Meta, OpenAI, Microsoft, Anthropic [5] |
| Crusoe (also a developer) | ~1.0 | 6+ | 1.7 (1.3–2.1) | Oracle for OpenAI; Microsoft [6] |
| Nebius | ~0.4, inferred | 4+ | 1.5 (1.1–1.9) | Microsoft, Meta [7] |
| IREN | 0.09 (IT load) | 1.2 targeted for 2027 | 0.7 (0.4–1.0) | Microsoft; Anthropic reported [8] |
| Nscale | 0.11 | ~1.4 | 0.4 (0.2–0.6) | Anthropic reported; Microsoft [9] |
| Lambda | not found | 0.35 reported | 0.2 (0.1–0.4) | Anthropic reported, unconfirmed [10] |
| **Total** | **~3.3** | **~17.5** | **~7.5 (5.7–9.4)** | |

What this shows:

1. **Only about a fifth of contracted neocloud power is running.** We expect live power to a little more than double by the end of 2027, still under half of today's contracts.
2. **Neoclouds are a minority of the buildout.** If about 6 GW of the 7.5 GW is in the US, that is roughly 8% of all US capacity at the end of 2027. Epoch AI puts about 71% of world AI compute with Amazon, Google, Meta, Microsoft and Oracle, so every other owner shares the rest [11].
3. **Their demand comes from a few buyers.** Meta, Microsoft, OpenAI and Anthropic appear again and again. Neoclouds give them capacity sooner than their own sites can, so a cut by one buyer would hit several neoclouds.
4. **They share the same power limits.** Nebius's New Jersey site slipped while its landlord changed its power supply. BofA reads its latest letter as dropping the 0.8–1 GW connected-power target for 2026 [7]. Microsoft reportedly trimmed its capex plan because of late third-party capacity [12].
5. **Financing is the second limit.** CoreWeave plans $37–39B of 2026 capex and carries about $47B of debt [5]. Nebius plans about $27B [7].

**Cross-check.** CoreWeave and IREN both earn about $11B a year per live GW. At that rate Nebius's Q3 revenue ($981M) implies about 0.36 GW live, and its 2027 outlook ($12–13B) implies an average of about 1.1 GW. Both fit the table.

**Double counting.** Landlords such as Applied Digital, Galaxy, TeraWulf and Cipher are left out because they lease to companies already counted. Crusoe is included, but Oracle and Microsoft use much of its capacity. Figures mix gross power and IT load.

## Assumptions that are ours

| Assumption | Value | If it is wrong |
|---|---|---|
| Average draw as a share of installed capacity | 60% | At 50%, 2030 use is ~470 TWh |
| Share of new capacity used for AI | 75% | Scales compute growth directly |
| US AI compute at end 2026 | 25M H100 equivalents | Projected from Epoch's 19.8M delivered to the US by Jun 2026 [13]; some may not be running |
| H100 equivalents per new GW | 1.5M in 2027, rising to 4M in 2030 | Epoch's tracked sites average ~0.8M [14]; this drives the 2030 compute figure |
| Neocloud end-2027 figures | Judgment | Based on current pace, targets and revenue |

## What would change the forecast

- **Up:** on-site gas arriving on time (Currence counts 11 GW under construction [4]), or Goldman's 28 GW for 2027 being on track by mid-year.
- **Down:** another quarter of large-site additions near 0.5 GW, more state moratoriums, or a neocloud failing to refinance.
- **Next checks:** Currence's 2027 update (Jan 13, 2027), Q4 earnings with 2027 capex plans, and CoreWeave's year-end active power against its 1.85 GW guidance.

## Sources (search summaries read, pages not opened)

1. BloombergNEF: [Three things to know](https://about.bnef.com/insights/data-centers/us-clean-power-rises-with-data-centers-three-things-to-know/); record-year figure also in [Tom's Hardware](https://www.tomshardware.com/tech-industry/data-centers/bnef-nearly-doubles-its-us-data-center-power-forecast-to-194gw)
2. [American Public Power Association on Goldman Sachs](https://www.publicpower.org/periodical/article/us-power-capacity-data-centers-could-rise-92-gw-end-2027-goldman-sachs)
3. [Berkeley Lab, 2025 Update](https://eta-publications.lbl.gov/publications/united-states-data-center-energy-2025) (also the source for the EPRI comparison)
4. [Currence, Data Center Outlook](https://www.currence.ai/blog/data-center-outlook) and [Sightline page](https://www.sightlineclimate.com/research/data-center-outlook)
5. CoreWeave Q3 2026: [transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf), [filing analysis](https://sec-api.io/insights/coreweave-crwv-q3-2026-earnings-132-5bn-backlog-4-6-gw-contracted-power-and-46-9bn-of-debt-sec-filing-analysis)
6. [Crusoe](https://www.crusoe.ai/resources/newsroom/crusoes-contracted-ai-infrastructure-capacity-approaches-5-gigawatts-across-data-centers-and-cloud) (4.9 GW contracted, Jun 2026). The later 6 GW contracted and 1 GW live figures appeared in a search summary that credits Crusoe's Sep 2026 funding announcement; the page was not identified
7. Nebius Q3 2026: [shareholder letter](https://assets.nebius.com/assets/5bc733ff-bed7-415c-af10-74ce7881a764/Nebius-SHL-2026-Q3.pdf), [Blockspace on BofA](https://blockspace.media/insight/nebius-price-target-cut-delays/)
8. IREN: [May 2026 update](https://www.globenewswire.com/news-release/2026/05/07/3290719/0/en/iren-business-update-and-q3-fy26-results.html), [analysis with live MW](https://northwiseproject.com/research/iren-stock-analysis), [Blockspace on Anthropic](https://blockspace.media/insight/anthropic-iren-cloud-deal-report/)
9. [Neocloud ranking by live power](https://mrkt30.com/biggest-neocloud-companies/) (secondary)
10. [DatacenterDynamics on Lambda](https://www.datacenterdynamics.com/en/news/anthropic-signs-35bn-cloud-agreement-with-lambda-report/)
11. [Epoch AI, hyperscaler share](https://epoch.ai/data-insights/hyperscalers-control-most-compute) (Q4 2025)
12. [datacentres.com on Q3 capex guidance](https://www.datacentres.com/news/hyperscaler-capex-guidance-q3-2026-earnings)
13. [Epoch AI, chip imports](https://epoch.ai/latest/introducing-the-ai-chip-imports-explorer)
14. [Epoch AI, data centers](https://epoch.ai/data/ai-data-centers) (17.5M H100 equivalents, ~21.4 GW facility power)
