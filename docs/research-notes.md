# US data center buildout: research notes (Nov 2026)

Rules: only published figures are plotted, with no interpolation. Every source on the page is labeled Official, Research, Industry data, News, Trade press or Legal analysis. The full numbered source list is in the page's Sources section.

## National growth
- LBNL 2024 report (LBNL-2001637, primary): about 60 TWh in 2014–2016 (the LBNL release gives 58 TWh for 2014), 76 TWh / 1.9% in 2018, 176 TWh / 4.4% in 2023. Projection for 2028: 325–580 TWh / 6.7–12.0%.
- BloombergNEF (Jul 2026): 47 GW installed in 2025, 118 GW in 2030, 194 GW in 2035 (up 83% from 106 GW in its Dec 2025 outlook). Share of US electricity: 5.9% today, ~12% in 2030, ~20% in 2035.
- CBRE H2 2025 inventory: N. Virginia 4,039.6 MW; Atlanta 1,459.2 MW; Dallas–Fort Worth 1,067.3 MW; Chicago 904.6 MW; Phoenix 807.3 MW; Silicon Valley 489.2 MW.
- NCSL: more than 4,000 US data centers, nearly 1,000 of them in Virginia.

## Capex (calendar years, from earnings releases and calls)
- 2025: Amazon ~$131B, Microsoft ~$118B (implied from Microsoft's statement that its ~$190B 2026 plan is up 61%), Google $91.4B, Meta $72.2B. Total ≈ $413B.
- 2026 guidance: Amazon ~$200B, Microsoft ~$190B, Google $180–190B, Meta $125–145B. Total $695–725B.

## Policy layers
- Federal: EO 14318 (Jul 23, 2025) speeds federal permits and offers federal land; DOE picked four federal sites on Jul 24, 2025. FERC's Dec 18, 2025 order directs PJM to create rules for co-located data centers.
- Grid operator (PJM): capacity prices by delivery year were $50.00 (2022/23), $34.13, $28.92, $269.92, $329.17 and $333.44 (2027/28). Total costs were $3.9B, $2.2B, $2.2B, $14.7B, $16.1B and $16.4B. The independent market monitor attributes $6.5B (40%) of 2027/28 to data center load, of which ~$6.2B is for data centers not yet built.
- State regulator: Virginia SCC created the GS-5 rate class (≥25 MW) on Nov 25, 2025, effective Jan 1, 2027, with minimum charges of at least 85% of peak demand for transmission.
- States: 38 have dedicated incentives (NCSL table). 2026 changes: paused (AZ, IL, OH, MA); cut (NC, WA); new tax (VA, 1.1¢/kWh); moratorium (NY, EO 62).

## Case studies
- **Prince William Digital Gateway (stopped):** the plan amendment began Jul 20, 2021 and was adopted Nov 1, 2022 (5–2). Staff and the Planning Commission recommended denial in Oct–Nov 2023, and the board approved the rezonings 4–3 on Dec 13, 2023. Lawsuits were filed Jan 12, 2024, and the rezonings were voided Aug 7, 2025. The appeal was upheld Mar 31, 2026, and QTS dropped its appeal Jul 6, 2026.
- **Project Rainier (built):** county talks began in spring 2023 and the land was bought via Razor5 LLC. The governor named Amazon in Apr 2024. Incentives (10-year, 50% property tax abatement on 870 acres) were approved in Aug 2024, and the campus was activated Oct 2025. In Dec 2025 the county denied a different nearby rezoning.

## Costs and benefits
- Costs:
  - PJM capacity costs (above).
  - JLARC: unconstrained demand could add ~$40/month to Virginia bills by 2040.
  - LBNL: water use was 17B gallons direct and 211B indirect in 2023.
  - JLARC: one-third of Virginia's data centers are near residential areas.
  - xAI Memphis: 15-turbine air permit (Jul 2, 2025), upheld 6–1 (Dec 2025).
- Benefits:
  - JLARC: 74,000 jobs, $5.5B in labor income and $9.1B in GDP a year in Virginia, mostly from construction.
  - GMU: ~50 permanent jobs per site.
  - Loudoun: $1.2B, 39% of the budget (FY2026); $1.3B, 40% (FY2027 projected); ~$26 in tax per $1 of services.
  - JLARC: current rates allocate costs appropriately.
  - IEEE Spectrum: direct water use is ~0.3% of the US public water supply.

## Neoclouds (section 5b)
- Definition used on the page: companies that rent out AI computing (GPU servers) under multi-year contracts, rather than selling general cloud services.
- CoreWeave Q3 2026 (official release, Nov 10, 2026): over 1.7 GW active power, over 4.6 GW contracted, revenue backlog ~$132.5B, expects >1.85 GW active at year-end. 4.6 GW contracted exceeds CBRE's end-2025 Northern Virginia inventory (4,039.6 MW).
- Contracts:
  - Meta → CoreWeave: ~$35.2B total ($14.2B Sep 2025, plus ~$21B through Dec 2032, Apr 2026).
  - Meta → Nebius: up to $27B ($12B dedicated plus up to $15B).
  - OpenAI → CoreWeave: up to ~$22.4B (Mar, May and Sep 2025).
  - Microsoft → Nebius: $17.4B through 2031, up to $19.4B, Vineland, NJ.
  - Microsoft was 62% of CoreWeave's 2024 revenue (eWeek, citing CNBC).
  - The four contracts total up to ~$104B including options, ~$87B without them.
- Landlords:
  - Galaxy Digital Helios, Dickens County, TX: former bitcoin mine. CoreWeave has 15-year leases on all 800 MW of approved gross power (526 MW IT), and Phase I (133 MW IT) was delivered Jul 2026.
  - Applied Digital Polaris Forge 1, Ellendale, ND: 400 MW of IT load under ~15-year leases.
  - DataOne, Vineland, NJ (Nebius for Microsoft): remaining tranches slipped to Q2 2027 during the switch from temporary generators to Bloom fuel cells (Blockspace, Nov 12, 2026).
- Chart rule: a buyer's chain stops at the neocloud unless a source ties that buyer to a specific site. Only Nebius → DataOne → Vineland is tied to a customer (Microsoft).

## Corrections log
- Nov 17, 2026: Anthropic leases Colossus 1, not Colossus 2. Crusoe's 900 MW of on-site power is for the new Microsoft campus. Rainier came online Oct 2025. Marion County's project was withdrawn in Jun 2026. Blog and aggregator sources were replaced.
- Nov 17, 2026 (later): Section 5 was redesigned as left-to-right chains, and neoclouds were added. Amazon → Tucson now runs through Beale (Amazon was the reported end user; AWS said it had no commitments).
- Caveats: Epoch AI power figures are estimates. Microsoft's 2025 capex is implied. LBNL and BNEF methods differ. The NCSL state list was read from its table; spot-check against the PDF before external publication.
