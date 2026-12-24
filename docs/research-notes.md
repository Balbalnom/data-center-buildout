# US data center buildout: research notes (Dec 2026)

Rules: only published figures are plotted, with no interpolation. Every source on the page is labeled Official, Research, Industry data, News, Trade press or Legal analysis. The full numbered source list is in the page's Sources section.

## National growth
- LBNL 2024 report (LBNL-2001637, primary): about 60 TWh in 2014–2016 (the LBNL release gives 58 TWh for 2014), 76 TWh / 1.9% in 2018, 176 TWh / 4.4% in 2023. Projection for 2028: 325–580 TWh / 6.7–12.0%.
- LBNL 2025 update (Jun 2026): 192 TWh / 4.7% in 2024 (LBNL slides, Nov 2026); 649 TWh / 11.8% projected for 2030, range 521–843 TWh / 9.5–15.3%. This replaced the 2028 range on the charts.
- BNEF puts the record for new data center demand connected to the US grid in one year at 10 GW. The page used Tom's Hardware's 7.1 GW before.
- BloombergNEF (Jul 2026): 47 GW installed in 2025, 118 GW in 2030, 194 GW in 2035 (up 83% from 106 GW in its Dec 2025 outlook). Share of US electricity: 5.9% today, ~12% in 2030, ~20% in 2035.
- CBRE H2 2025 inventory: N. Virginia 4,039.6 MW; Atlanta 1,459.2 MW; Dallas–Fort Worth 1,067.3 MW; Chicago 904.6 MW; Phoenix 807.3 MW; Silicon Valley 489.2 MW.
- NCSL: more than 4,000 US data centers, nearly 1,000 of them in Virginia.

## Capex (calendar years, from earnings releases and calls)
- 2025: Amazon $128.3B (cash capex, the same basis as its guidance; $131.8B before proceeds), Microsoft ~$118B (the sum of its four quarters), Google $91.4B, Meta $72.2B. Total ≈ $410B.
- 2026 guidance, Oct 2026: Amazon ~$220B, Microsoft ~$170B, Google $195–205B, Meta $135–145B. Total $720–740B.
- Microsoft's ~$170B is not comparable with its earlier ~$190B: about $15B moved to leases that are not counted as capex, and $5B is late third-party capacity.
- Lease treatment differs by company, so the four-company total is approximate.

## Policy layers
- Federal: EO 14318 (Jul 23, 2025) speeds federal permits and offers federal land; DOE picked four federal sites on Jul 24, 2025. FERC's Dec 18, 2025 order directs PJM to create rules for co-located data centers; on Oct 9, 2026 it rejected most of PJM's large-load plan. A permitting law was signed Dec 3, 2026.
- Grid operator (PJM): capacity prices by delivery year were $50.00 (2022/23), $34.13, $28.92, $269.92, $329.17, $333.44, $325.00 and $337.83 (2029/30). Total costs were $3.9B, $2.2B, $2.2B, $14.7B, $16.1B, $16.4B, $16.4B and $16.2B. The independent market monitor attributes $9.3B (2025/26), $7.3B, $6.5B and $6.3B (2028/29) to data center load; it has not published 2029/30. About $6.2B of the 2027/28 figure is forecast load growth at new and existing sites. The 2029/30 auction fell 16,313 MW short of the reliability requirement.
- State regulator: Virginia SCC created the GS-5 rate class (≥25 MW) on Nov 25, 2025, effective Jan 1, 2027, with minimum charges of at least 85% of peak demand for transmission. On Jul 31, 2026 it ordered Dominion to charge some connection costs directly to the large users that cause them.
- Texas PUC, Dec 17, 2026: large users pay transmission charges on at least 85% of contracted peak demand for 15 years or more.
- States: 38 have dedicated incentives (NCSL table). 2026 changes: paused (AZ, IL, OH, MA); cut (NC, WA); new tax (VA, 1.1¢/kWh); moratorium (NY, EO 62). New York's Responsible Data Center Development Act, signed Dec 2026, ends state sales tax breaks at 20 MW or more; the agreed moratorium (36 MW or more, at least through 2027) still needs changes from lawmakers in January.

## Case studies
- **Prince William Digital Gateway (stopped):** the plan amendment began Jul 20, 2021 and was adopted Nov 1, 2022 (5–2). Staff and the Planning Commission recommended denial in Oct–Nov 2023, and the board approved the rezonings 4–3 on Dec 13, 2023. Lawsuits were filed Jan 12, 2024, and the rezonings were voided Aug 7, 2025. The ruling was upheld on appeal Mar 31, 2026, and QTS dropped its appeal Jul 2, 2026.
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
- CoreWeave Q3 2026 (official release, Nov 10, 2026): over 1.7 GW active power, over 4.6 GW contracted, revenue backlog ~$132.5B, expects >1.85 GW active at year-end. Over 1.3 GW of the contracted power is outside the US.
- Contracts:
  - Meta → CoreWeave: ~$35.2B total ($14.2B Sep 2025, plus ~$21B through Dec 2032, Apr 2026).
  - Meta → Nebius: up to $27B ($12B dedicated plus up to $15B).
  - OpenAI → CoreWeave: up to ~$22.4B (Mar, May and Sep 2025).
  - Microsoft → Nebius: $17.4B through 2031, up to $19.4B, Vineland, NJ.
  - Microsoft was 62% of CoreWeave's 2024 revenue (The Register).
  - Anthropic → Nscale: $44.6B, not yet financed. Microsoft → Nscale: up to $43.8B across several agreements; a $3.22B part near London was terminated. Microsoft → IREN: ~$9.7B, Childress, TX.
  - The seven total up to ~$202B including options, ~$185B without them. Anthropic → CoreWeave is undisclosed and left out.
- Landlords:
  - Galaxy Digital Helios, Dickens County, TX: former bitcoin mine. CoreWeave has 15-year leases on all 800 MW of approved gross power (526 MW IT), and Phase I (133 MW IT) was delivered by the end of Jun 2026.
  - Applied Digital Polaris Forge 1, Ellendale, ND: 400 MW of IT load under ~15-year leases, 250 MW of it running in Oct 2026.
  - DataOne, Vineland, NJ (Nebius for Microsoft): remaining tranches slipped into the first half of 2027 (Nebius Q3 letter) during the switch from temporary generators to Bloom fuel cells (Blockspace, Nov 12, 2026).
- Chart rule: a buyer's chain stops at the neocloud unless a source ties that buyer to a specific site. Tied so far: Nebius → DataOne → Vineland and IREN → Childress (both Microsoft), and Nscale → West Virginia (Anthropic).

## Corrections log
- Nov 17, 2026: Anthropic leases Colossus 1, not Colossus 2. Crusoe's 900 MW of on-site power is for the new Microsoft campus. Rainier came online Oct 2025. Marion County's project was withdrawn in Jun 2026. Blog and aggregator sources were replaced.
- Nov 17, 2026 (later): Section 5 was redesigned as left-to-right chains, and neoclouds were added. Amazon → Tucson now runs through Beale (Amazon was the reported end user; AWS said it had no commitments).
- Dec 24, 2026: fact check of the whole page. Fixed: Project Blue was marked stopped, but only the city said no and the developer moved ahead in Pima County; QTS withdrew Jul 2, not Jul 6; county staff recommended denial Oct 27, 2023; the Digital Gateway rezonings were filed by Jul 2022; Oracle owns the chips at Abilene but does not run the building; CoreWeave's contracted power was compared with Northern Virginia although part of it is abroad; "not yet built" was wrong for the $6.2B of PJM costs. Epoch AI site figures are now IT power, so they are not comparable with the earlier ones. Epoch AI now lists Anthropic as a user of Colossus 2 as well, which updates the Nov 17 entry below.
- Dec 24, 2026, not verified because the pages could not be opened: the state incentive list (NCSL) and the Maine, North Carolina and Massachusetts entries, plus CBRE inventory for five of the six markets. These were left as they were.
- Caveats: Epoch AI power figures are estimates. LBNL and BNEF methods differ. The NCSL state list was read from its table; spot-check against the PDF before external publication.
