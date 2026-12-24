# Forecast: US data center power, AI compute and neoclouds, 2026–2030

Written Dec 24, 2026. **This is our own estimate, not published data, and it does not feed the site**, which plots published figures only. Arithmetic: `scripts/forecast.mjs`.

Source marks: **[n]** means we opened the page and read the figure. **[n?]** means we saw it only in a search summary; check it before quoting.

## The forecast

| | End 2026 | End 2027 | End 2030 |
|---|---|---|---|
| US installed capacity, central | 62 GW | **80 GW** | **125 GW** |
| Low to high | 60–64 GW | 72–92 GW | 99–148 GW |
| Electricity used that year, central | ~285 TWh | ~375 TWh | ~625 TWh (500–735) |
| US AI compute, central (million H100 equivalents) | ~25 | **~43** (37–52) | ~130 (90–160) |

- **Power sets the pace through 2027, not chips.** If US AI compute doubled every nine months [9?], it would reach about 63M H100 equivalents by the end of 2027. On our assumptions that takes about 39 GW of new capacity in one year. Goldman Sachs expects 28 GW [1], and we expect 18 GW.
- **From 2026 to 2030, capacity doubles while compute grows about fivefold.** The difference is newer chips doing more per watt, which makes 2030 compute the least certain number here.
- **On-site gas has to work.** BNEF says the most new data center demand the US grid has connected in one year is 10 GW [2]. Our central case adds 13–18 GW a year.

## Why these ranges

| Case | GW added per year, 2026–2030 | Reasoning |
|---|---|---|
| Low | 13, 12, 10, 9, 8 | Growth stalls near the 12 GW added in the year to August 2026 [1], then fades as equipment and local opposition bite |
| Central | 15, 18, 17, 15, 13 | Our judgment: faster than today, slower than Goldman |
| High | 17, 28, 20, 19, 17 | Goldman's path to 92 GW in 2027 [1], then up to the ~148 GW implied by Berkeley Lab |

Published anchors:

- **Goldman Sachs:** 18 GW added in 2026 and 28 GW in 2027, reaching 92 GW. This already allows for past delay and cancellation rates [1]. It also has 52 GW coming in 2028, which is above even our high case.
- **BNEF:** 47 GW in 2025 [3] and 118 GW in 2030 [2]. It expects energy limits to hold 2033 capacity 63 GW below what chip sales imply [2].
- **Berkeley Lab (Jun 2026):** 649 TWh in 2030, with a range of 521–843 TWh [4]. That equals about 123 GW at our 60% average draw, or 148 GW at 50%.
- **Currence:** 55% of the announced 2026–2030 pipeline is unlikely to arrive by its announced date or by 2030, and new large turbines take more than four years [5].

**A conflict to know about.** Currence counts only 0.5 GW of large projects coming online in Q2 and Q3 2026 [5], while Goldman counts 12 GW in the year to August [1]. Their scopes differ: Currence tracks projects over 50 MW announced since 2024. We rely on Goldman for the current pace and use Currence as the reason to stay below Goldman's 2027 figure.

## How neoclouds fit in

A neocloud rents out AI computing. Its contracted power is a claim on future capacity, not running capacity. Figures are GW worldwide.

| Neocloud | Live now | Contracted | End 2027, our estimate | Main customers |
|---|---|---|---|---|
| CoreWeave | 1.7 [6] | 4.6, of which 1.3+ outside the US [6] | 3.0 (2.6–3.4) | Meta, OpenAI, Microsoft, Anthropic [10] |
| Crusoe (also a developer) | ~1.2, our inference from Abilene, fully delivered in Dec 2026 [18] | 4.9 in June [7] | 1.7 (1.4–2.1) | Oracle (for OpenAI), Microsoft [7] |
| Nebius | ~0.4, our inference from revenue | 4+ [8] | 1.4 (1.0–1.7) | Microsoft, Meta [8] |
| IREN | 0.09 [11?] | ~0.3 of IT load, due early 2027 [19]; 1.2 is its 2027 target [11?], not contracted | 0.7 (0.4–1.0) | Microsoft [19]; Anthropic reported [12?] |
| Nscale | 0.11 [13?] | ~1.4 [13?] | 0.4 (0.2–0.6) | Anthropic ($44.6B, not yet financed when Nscale filed to go public), Microsoft (up to $43.8B) [20] |
| Lambda | not found | 0.35 reported [14?] | 0.2 (0.1–0.4) | Anthropic reported, unconfirmed [14?] |
| **Total** | **~3.5** | **~15.5** | **~7.4 (5.7–9.2)** | |

What this shows:

1. **A little under a quarter of contracted neocloud power is running.** We expect live power to roughly double by the end of 2027, to just under half of today's contracts.
2. **Neoclouds are a minority of the buildout.** If about 6 GW of the 7.4 GW is in the US, that is 7–8% of US capacity at the end of 2027. Amazon, Google, Meta, Microsoft and Oracle held about 71% of world AI compute at the end of 2025 [15].
3. **A few buyers drive them all.** Meta, Microsoft, OpenAI and Anthropic recur across the table, so one buyer cutting back would hit several neoclouds at once.
4. **They face the same power limits as everyone else.** Nebius's third-party sites slipped into the first half of 2027, including part of Microsoft's New Jersey capacity, while the sites it builds itself are on time by its account [8]. IREN's Microsoft program slipped from the end of 2026 to early 2027 [19].
5. **Growth depends on borrowing and prepayments.** CoreWeave plans $37–39B of capex for 2026 and a similar amount in 2027 for its existing backlog alone [6]. Nebius plans $40–45B in 2027 for just over 1 GW of new capacity [8].

How each company compares:

| Company | Position | Main risk |
|---|---|---|
| CoreWeave | Largest. Added 850 MW this year, says it is largely sold out through 2027, and expects over 1.85 GW by year-end [6] | Debt and capital needs |
| Crusoe | Builds whole campuses with their own power supply. Hyperscalers use most of the capacity [7] | Depends on a few very large sites |
| Nebius | Expects more than 1 GW of new capacity a year and $12–13B of 2027 revenue [8] | Landlord delays; needs to roughly quadruple revenue |
| IREN, Nscale, Lambda | Small live base against large reported deals | Turning contracts into running sites |

**Cross-check.** CoreWeave's exit-2026 revenue rate ($20–21B on 1.85 GW [6]) is about $11B a year per live GW. At that rate, Nebius's 2027 outlook implies an average of about 1.1 GW live, which fits the table. New contracts are priced higher, at $20–25M per MW a year [6], so Nebius could reach its revenue with less power.

**Double counting.** Landlords such as Applied Digital, Galaxy, TeraWulf and Cipher are left out because they lease to companies already listed. Crusoe is included, although Oracle and Microsoft use much of its capacity. CoreWeave reports IT load; others may report total site power.

**IREN.** Our 0.7 GW for the end of 2027 is above its ~0.3 GW of contracts. It assumes IREN signs more customers and gets partway to its 1.2 GW target.

## Assumptions that are ours

| Assumption | Value | If it is wrong |
|---|---|---|
| Average draw as a share of capacity | 60% | Goldman's 12 GW added against 9 GW more demand [1] implies 75% for new sites. Epoch gives 60–80% for AI sites [16] |
| Share of new capacity used for AI | 75% | Scales compute growth directly |
| US AI compute, end 2026 | 25M H100 equivalents | Projected from 19.8M delivered by June 2026 [17]. Some chips may not be running yet |
| H100 equivalents per new GW | 1.3M in 2027, rising to 3.5M in 2030 | Abilene, a 2026 site, has about 0.85M per GW of total power (1.02M [16] on 1.2 GW [7]) |
| Neocloud end-2027 figures | Judgment | Based on current pace, company targets and revenue |

## What would change the forecast

- **Up:** on-site gas arriving on time (Currence counts 11 GW under construction [5]), or 2027 additions running near Goldman's 28 GW by mid-year.
- **Down:** more state moratoriums, slower chip or turbine deliveries, or a neocloud unable to refinance.
- **Next checks:** Q4 earnings with 2027 capex plans, and CoreWeave's year-end power against its 1.85 GW guidance.

## Sources

Opened and read, Dec 24, 2026:

- **[1]** [Goldman Sachs, How Fast Will Power Capacity for US Data Centers Grow?](https://www.goldmansachs.com/insights/articles/how-fast-will-power-capacity-for-us-data-centers-grow)
- **[2]** [BloombergNEF, Six Things to Know, Jul 29, 2026](https://about.bnef.com/insights/data-centers/six-things-to-know-about-bnefs-new-us-data-center-capacity-outlook/)
- **[3]** [BloombergNEF, US Clean Power Rises With Data Centers](https://about.bnef.com/insights/data-centers/us-clean-power-rises-with-data-centers-three-things-to-know/)
- **[4]** [Berkeley Lab, Data Center Energy Usage Report: 2025 Update, Jun 2026](https://eta-publications.lbl.gov/publications/united-states-data-center-energy-2025) (abstract)
- **[5]** [Currence, Data Center Outlook, updated Dec 2, 2026](https://www.currence.ai/blog/data-center-outlook)
- **[6]** [CoreWeave Q3 2026 call transcript](https://s205.q4cdn.com/133937190/files/content_files/CoreWeave-3Q26-Transcript-_1_.pdf)
- **[7]** [Crusoe, Jun 9, 2026](https://www.crusoe.ai/resources/newsroom/crusoes-contracted-ai-infrastructure-capacity-approaches-5-gigawatts-across-data-centers-and-cloud)
- **[8]** [Nebius Q3 2026 shareholder letter](https://assets.nebius.com/assets/5bc733ff-bed7-415c-af10-74ce7881a764/Nebius-SHL-2026-Q3.pdf)
- **[15]** [Epoch AI, hyperscaler share of AI compute](https://epoch.ai/data-insights/hyperscalers-control-most-compute)
- **[16]** [Epoch AI, data on AI data centers](https://epoch.ai/data/ai-data-centers)
- **[17]** [Epoch AI, chip imports explorer](https://epoch.ai/latest/introducing-the-ai-chip-imports-explorer)
- **[10]** [Yahoo Finance, CoreWeave's Anthropic deal, Apr 2026](https://finance.yahoo.com/markets/stocks/articles/coreweave-stock-surges-13-anthropic-173149095.html) (terms not disclosed)
- **[18]** [Oracle Q2 fiscal 2027 call transcript](https://finance.yahoo.com/markets/stocks/articles/oracle-orcl-q2-2027-earnings-151552801.html)
- **[19]** [Yahoo Finance, IREN's Microsoft deployment slips, Nov 2026](https://finance.yahoo.com/markets/stocks/articles/cantor-cuts-iren-price-target-150136747.html)
- **[20]** [Yahoo Finance, Nscale's IPO filing, Sep 2026](https://finance.yahoo.com/technology/ai/articles/microsoft-anthropic-dominate-nscales-103b-173456455.html) (citing Bloomberg)

Seen only in search summaries:

- **[9]** Epoch AI's nine-month doubling time for AI chip capacity
- **[11]** [IREN, May 2026 update](https://www.globenewswire.com/news-release/2026/05/07/3290719/0/en/iren-business-update-and-q3-fy26-results.html) and [live MW analysis](https://northwiseproject.com/research/iren-stock-analysis)
- **[12]** [Blockspace on Anthropic, IREN and Nscale](https://blockspace.media/insight/anthropic-iren-cloud-deal-report/)
- **[13]** [Ranking of neoclouds by live power](https://mrkt30.com/biggest-neocloud-companies/)
- **[14]** [DatacenterDynamics on Lambda](https://www.datacenterdynamics.com/en/news/anthropic-signs-35bn-cloud-agreement-with-lambda-report/)
