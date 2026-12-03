# Batch 4 writer notes: rows 7–14

These notes record source limits, wording decisions, and dedupe results for the founder and the separate verifier sessions. Drafts remain unverified until each trail has its own `verify-v2` pass.

## Row 7 — Your senses, up close

- The WWII carrot publicity campaign is documented. The often-repeated claim that the campaign was designed to hide radar is disputed: the Imperial War Museums' account says it helped conceal radar, while a Royal Air Force Museum curator quoted by _Scientific American_ says the Air Ministry did not set out to fool Germany. The founder approved retaining the lesson with this motive explicitly marked as disputed (2026-12-02).
- The inverted-spectrum question is a philosophical thought experiment, not a finding that two people actually see blue and yellow in reversed ways. The lesson should distinguish this open question from measurable differences in colour vision.
- `content:dedupe` found no new near-duplicate from this trail. It still reports the pre-existing Living in space/Marcos Pontes pair (0.66 pt-BR, 0.62 en), carried forward from row 6.

## Row 8 — Germs and your immune system

- Soap has two supported actions here: surfactants can disrupt the lipid envelope of certain viruses, while washing also traps and rinses microbes away. The explanation does not apply equally to every virus.
- Fever is described as a regulated rise in the hypothalamic temperature setting, usually during infection. The lesson does not suggest every fever is beneficial or give treatment advice.
- The cold-weather lesson avoids claiming that indoor contact is the single or quantitatively dominant cause. Mayo Clinic and CDC support the contact/airflow route; NASA and CDC say environmental effects differ and humidity's real-world role is debated. Colds can occur year round.
- `content:dedupe` found no new near-duplicate; it still reports the row 6 Marcos Pontes pair (0.66 pt-BR, 0.62 en).

## Row 9 — Food, caffeine, and sleepiness

- The caffeine-tolerance lesson says tolerance can be partial and variable. Harvard Chan and Sleep Foundation support adaptation, not a claim that daily coffee loses every effect.
- The eight-glasses lesson distinguishes a practical fluid-intake guide from a universal requirement for eight glasses of _plain water_; NHS and Mayo Clinic both count food and other drinks.
- The sugar lesson addresses immediate hyperactivity in controlled trials. It does not claim that all questions about longer-term diet and behavior are settled. The expectancy example is supported by the Indiana University School of Medicine and Scientific American accounts of the experiment.
- The post-lunch lesson puts the natural afternoon alertness dip first; meals can add to it. Research on meal size and composition varies, so it does not promise a single dietary cause.
- `content:dedupe` found no new near-duplicate; it still reports the row 6 Marcos Pontes pair (0.66 pt-BR, 0.62 en).

## Row 10 — Plants are smarter than you think

- “Warn” describes a measurable chemical signal and neighbor response, not conscious intent. UC Davis and Cornell document different field examples.
- The tall-tree lesson distinguishes transpiration pull and cohesion from capillary action or root pressure alone. OpenStax and Georgia Tech support the mechanism.
- Leaf colors are described for deciduous trees, not every leaf or climate. Yellow/orange pigments can be revealed as chlorophyll falls, while red anthocyanins may form in autumn.
- Sunflower tracking is limited to growing plants; mature heads face east. The Amazon “lungs” claim is treated as a net-oxygen myth while retaining the forest’s carbon, water, and biodiversity importance.
- Writer repair after verifier commit `42835a2` (2026-12-03): the Amazon lesson now has separate claims for carbon storage, water-vapor/rainfall influence, and biodiversity in both locales. Oxford Nature Network and FactCheck.org support carbon and biodiversity; FactCheck.org and WWF Brazil support water and rainfall. The second quiz question now cites all three claims. The verifier's oxygen verdict is preserved; the new claims await a targeted recheck.
- Repair checks passed. `content:dedupe` found no new overlap; the existing Marcos Pontes pair remains (0.66 pt-BR, 0.62 en in this run).
- `content:dedupe` found no new near-duplicate. The pre-existing row 6 Marcos Pontes pair remains (0.66 pt-BR, 0.63 en in this run).

## Row 11 — Dinosaurs and ancient life in Brazil

- The oldest dinosaur wording says “among the oldest definitive fossils” from the southern Brazil and Argentina record, not that dinosaurs first evolved in Brazil. NHM and UFSM both place the fossils near 230 million years ago; older candidates and the fossil record remain uncertain.
- Melanosomes can constrain some pigments and patterns but cannot recover every colour or exact appearance. The Bristol sauropod study explicitly cautions against exact colour identification.
- The asteroid impact is presented as the central explanation for the 66-million-year extinction. Deccan volcanism was active, but its contribution remains debated; birds survived as dinosaurs.
- “Terror bird” refers to a diverse family. Florida Museum and Vienna Natural History Museum support near-three-metre heights for some species, not all of them.
- The Araripe lesson distinguishes the fossils of pterosaurs from dinosaurs and describes several deposits, rather than a single dinosaur graveyard. UNESCO and Ceará cultural sources document fish, insects, pterosaurs, and preservation.
- Writer repair after verifier commit `c8142a6` (2026-12-03): Rio Grande do Sul and the gap between oldest known fossils and evolutionary origin now have separate claims. A new bird-survival claim supports the extinction quiz; the T. rex branch has its own claim in the living-birds lesson. The terror-bird size claim now covers only the near-three-metre species; separate claims cover smaller species, flightlessness of the larger forms, and predatory behavior. The quiz now asks specifically about the larger forms because Florida Museum notes uncertainty about flight in some smaller relatives. The Araripe lesson now cites the Natural History Museums in London and Utah for pterosaurs' classification. New and changed claims await a targeted verifier recheck.
- Repair checks passed. `content:dedupe` found no new overlap; the existing Marcos Pontes pair remains (0.66 pt-BR, 0.62 en).
- `content:dedupe` found no new near-duplicate. The pre-existing row 6 Marcos Pontes pair remains (0.66 pt-BR, 0.62 en in this run).

## Row 12 — Life in the ocean

- The sea-salt lesson includes both rock weathering via rivers and seafloor inputs, and says long-term inputs and removals can balance. Evaporation leaves dissolved salts behind; it does not create them.
- Magnetic navigation is supported by sea-turtle studies, but the exact return mechanism and final beach-scale cues remain uncertain. The draft says turtles return near a natal region rather than promising the identical patch of sand. Projeto TAMAR's nest monitoring is separately sourced to the Brazilian museum registry.
- Challenger Deep is rounded to about 11 km; NOAA's modern estimate is 10,935 m, while JAMSTEC's older figure is 10,911 m. The difference does not change the lesson's rounded scale.
- The Moon comparison explicitly distinguishes global coarse seafloor maps from direct, more detailed sonar surveys. Seabed 2030's **28.7%** figure is dated April 2026; it is not a claim that 71.3% of the seafloor is wholly unmapped. GEBCO and NASA directly support the comparative topography claim.
- Writer repair after verifier commit `f5b87e7` (2026-12-03): the salt lesson now has separate claims for seafloor mineral inputs, salts left by evaporation, ion removal by organisms and seafloor rock, and regional salinity variation. NOAA, USGS, WHOI, and WHOI Sea Grant snapshots support them; the evaporation quiz now cites its own claim. The Seabed 2030 sentence and quiz now say only that 28.7% was reported as mapped in April 2026, without equating that share to direct sonar coverage. Its update lists satellite-derived bathymetry and multibeam surveys among contributed data. Both variants have `reviewAfter` set for 2027-04-01. New and changed claims await targeted verification.
- Repair checks passed. `content:dedupe` found no new overlap; the existing Marcos Pontes pair remains (0.66 pt-BR, 0.62 en).
- `content:dedupe` found no new near-duplicate. The pre-existing row 6 Marcos Pontes pair remains (0.66 pt-BR, 0.62 en in this run).

## Row 13 — Brazil's strange landscapes

- Brazil's low frequency of large earthquakes is inferred from its location inside the South American plate and the concentration of most earthquakes at plate boundaries. This does not say Brazil has no earthquakes.
- Sugarloaf is described as resistant gneiss exposed by differential erosion, as supported by IUGS and a Brazilian Geological Survey account. Rock fractures and past geological processes make a one-sentence formation story incomplete.
- The Lençóis rain-and-lagoon claim is supported directly by Maranhão tourism and NASA Earth Observatory snapshots. A federal tourism page was found but could not be saved as a usable snapshot, so it is not cited.
- “Flying rivers” names atmospheric water-vapor transport; the draft says it can contribute to rainfall elsewhere, not that it supplies all such rain. The pororoca is a tidal bore, with the Araguari example tied to tidal conditions.
- “No bridge” refers to the Amazon's main channel, not tributaries such as the Negro. Sparse roads, river navigation, width, and changing water levels are separate factors; no claim says construction is impossible. The seasonal floodplain detail is supported by a separate DNIT snapshot.
- Writer repair after verifier commit `f5b87e7` (2026-12-03): the Lençóis lesson now has a separate seasonal-drying claim based on NASA Earth Observatory's saved snapshot, and its second quiz cites that claim. The Amazon lesson now separates its main-channel no-bridge claim (LiveScience and Deccan Herald) from the Manaus Negro River bridge detail (Deccan Herald); its first quiz cites the latter. The no-bridge lesson has a 2027-06-01 review date because that status could change. These new and changed claims await targeted verification.
- Repair checks passed: `pnpm content:check-drafts` exited 0 with no partial claims, and `pnpm content:dedupe` exited 0. Dedupe still flags only the existing Marcos Pontes pair (0.66 pt-BR, 0.62 en); no landscape pair was flagged.
- `content:dedupe` found no new near-duplicate. The pre-existing row 6 Marcos Pontes pair remains (0.66 pt-BR, 0.62 en).

## Row 14 — Weather and our planet

- The sky and season lessons use the familiar mechanisms of scattering and axial tilt. Distance to the Sun is not used to explain the opposite seasons of the hemispheres.
- The hurricane lesson says hurricanes are rare in the South Atlantic, not that Brazil has no damaging storms. NOAA and NASA both support the wind-shear and Catarina claims; NOAA separately supports relatively cool waters. Catarina's exact intensity and classification have been discussed in the literature, so the lesson says “hurricane-strength” and gives no precise category.
- El Niño is described as a shift in rainfall _risk_, with regional and seasonal variation. INMET supports both Brazilian tendencies; NOAA's climate patterns support drier northern South America and wetter southern Brazil. No city is promised drought or flooding.
- Cloud droplets fall slowly and air motion can help keep them aloft. The precipitation claim is narrowly about droplets growing heavy enough to fall, directly supported by UCAR and the Met Office. This avoids treating a cloud as a weightless object or claiming that every cloud needs a strong updraft.
- Thunderstorm charge separation is a model whose details remain under study. The lesson distinguishes the electric flash from the sound of thunder.
- `content:dedupe` found no new near-duplicate, including for lightning. The pre-existing row 6 Marcos Pontes pair remains (0.66 pt-BR, 0.62 en).
