# Image prompts for batch 3 (36 lessons)

ChatGPT prompts and photo search briefs for every picture slot in the six batch 3 trails (D29). Same workflow, house style and slots as `docs/content/IMAGE_PROMPTS.md`; read its **How to use** section first and paste its **house style** once at the start of each ChatGPT chat.

**Order:** the lessons are verified drafts awaiting review. `pnpm media:add` writes to the draft (`content/drafts/lessons/`), and approving a lesson carries its pictures into the library. Make a lesson's pictures, run `pnpm media:add <folder>`, look at them in `/_review`, replace any you don't like (same file name, run it again), then press **Images checked**.

**Slots:** _Discover_ is the full-screen card (9:16, white title over the bottom). _Deeper_ is the Go Deeper hero (cropped to 12:7). _Review_ is the quiz picture (cropped to 16:9) and **must not give the answer away**; each Review line says what to avoid, taken from the lesson's three quiz answers.

**AI or real:** the two nature and body trails are AI-first (`DISCOVER:`/`DEEPER:`/`REVIEW:` prompts to paste into ChatGPT). The four history trails are **real-first**: named objects, places, artworks and manuscripts must be real photos or public-domain scans, with the real creator, license and page URL recorded. A history slot marked _(AI ok)_ is a generic scene that may be generated if no real picture fits.

**Real photos** (Pexels, Unsplash, Wikimedia Commons, The Met Open Access): download the full-size original from the source page and keep the page link for the credit. On Commons, check the license (public domain, CC0, CC BY or CC BY-SA) and the author. A Discover source shorter than 9:16 is pre-cropped to 9:16 around the subject before `media:add`; never use the blurred fill. Use `-up20` (or another percentage) on a Discover file name to lift the subject above the title.

**AI origin record:** `{ "kind": "generated", "tool": "ChatGPT (Plus)", "createdBy": "Founder", "createdAt": "<date>" }`, plus alt text in pt-BR and en.

## In progress: real photos to replace fake-looking AI pictures (founder, 2026-11-19)

The founder judged these ChatGPT pictures too fake-looking for a learning app and wants real photos instead (AI is still fine where it looks real, e.g. Amazon survival's dolphin, ants and frogs). Two real candidates per slot, all from Wikimedia Commons, are on a private comparison page in the founder's claude.ai artifacts ("Picture Picks: Batch 3 Animals", https://claude.ai/artifact/4jiAXBDDCwJu4fMBkFn41V) with each option cropped like the app crops it. **Next step:** the founder picks A, B or AI per slot; then download the chosen **full-size originals** from the Commons pages below, pre-crop Discover sources to 9:16 around the animal, run `pnpm media:add`, and fill in `origin` (`kind: "licensed"`, creator, `platform: "Wikimedia Commons"`, license, `sourceUrl`) and new alt text in both languages. Not judged yet (ask the founder): bird_navigation, immortal_jellyfish, octopus_colour, tardigrades_space, and the goosebumps fox.

| Lesson / slot              | Option | Commons page                                                                                                                                                                                        | Creator                   | License       | Size                                  |
| -------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------- | ------------------------------------- |
| sloth_slow_life discover   | A      | [Bradypus.jpg](https://commons.wikimedia.org/wiki/File:Bradypus.jpg)                                                                                                                                | Stefan Laube (Tauchgurke) | Public domain | 1536×2048                             |
| sloth_slow_life discover   | B      | [Brown-throated sloth … (9372893872).jpg](<https://commons.wikimedia.org/wiki/File:Brown-throated_sloth_(Bradypus_variegatus)_(9372893872).jpg>)                                                    | Pavel Kirillov            | CC BY-SA 2.0  | 3240×4320                             |
| sloth_slow_life deeper     | A      | [Brown-throated three-toed sloth female face.JPG](https://commons.wikimedia.org/wiki/File:Brown-throated_three-toed_sloth_female_face.JPG)                                                          | Charles J. Sharp          | CC BY-SA 3.0  | 3997×2665                             |
| sloth_slow_life deeper     | B      | [Brown-throated sloth … female 2.jpg](<https://commons.wikimedia.org/wiki/File:Brown-throated_sloth_(Bradypus_variegatus)_female_2.jpg>)                                                            | Charles J. Sharp          | CC BY-SA 4.0  | 4743×3162                             |
| gecko_feet discover        | A      | [Hemidactylus mabouia … e02.jpg](https://commons.wikimedia.org/wiki/File:Hemidactylus_mabouia_in_Coulibistrie,_Dominica_e02.jpg)                                                                    | Postdlf                   | CC BY-SA 3.0  | 2208×3496                             |
| gecko_feet discover        | B      | [Hemidactylus mabouia … e01.jpg](https://commons.wikimedia.org/wiki/File:Hemidactylus_mabouia_in_Coulibistrie,_Dominica_e01.jpg)                                                                    | Postdlf                   | CC BY-SA 3.0  | 1926×2928                             |
| gecko_feet deeper          | A      | [Lamellae.jpg](https://commons.wikimedia.org/wiki/File:Lamellae.jpg)                                                                                                                                | FurryScaly                | CC BY-SA 2.0  | 2020×1944                             |
| gecko_feet deeper          | B      | [Foot of Hemidactylus frenatus.jpg](https://commons.wikimedia.org/wiki/File:Foot_of_Hemidactylus_frenatus.jpg)                                                                                      | Wee Hong                  | CC BY-SA 4.0  | 2592×1944                             |
| gecko_feet review          | A      | [Asian House Gecko close up from bangalore.jpg](https://commons.wikimedia.org/wiki/File:Asian_House_Gecko_close_up_from_bangalore.jpg)                                                              | Firos AK                  | CC BY-SA 4.0  | 5184×3456                             |
| gecko_feet review          | B      | [Hemidactylus mabouia (Dominica).jpg](<https://commons.wikimedia.org/wiki/File:Hemidactylus_mabouia_(Dominica).jpg>)                                                                                | Hans Hillewaert           | CC BY-SA 4.0  | 2400×1800                             |
| hummingbird_hover discover | A      | [Eupetomena macroura 428.jpg](https://commons.wikimedia.org/wiki/File:Eupetomena_macroura_428.jpg)                                                                                                  | Dario Sanches             | CC BY-SA 2.0  | 1952×1736 (a little small for a card) |
| hummingbird_hover discover | B      | [Tawny-bellied hermit … in flight San Isidro.jpg](<https://commons.wikimedia.org/wiki/File:Tawny-bellied_hermit_(Phaethornis_syrmatophorus)_in_flight_San_Isidro.jpg>)                              | Charles J. Sharp          | CC BY-SA 4.0  | 3806×3806                             |
| hummingbird_hover deeper   | A      | [Fawn-breasted brilliant … in flight Paz de las Aves 2.jpg](<https://commons.wikimedia.org/wiki/File:Fawn-breasted_brilliant_(Heliodoxa_rubinoides_aequatorialis)_in_flight_Paz_de_las_Aves_2.jpg>) | Charles J. Sharp          | CC BY-SA 4.0  | 5057×3371                             |
| hummingbird_hover deeper   | B      | [Eugenes spectabilis in Costa Rica 01.jpg](https://commons.wikimedia.org/wiki/File:Eugenes_spectabilis_in_Costa_Rica_01.jpg)                                                                        | Bernard Gagnon            | CC0           | 4329×2886                             |
| hummingbird_hover review   | A      | [Fronte violeta.jpg](https://commons.wikimedia.org/wiki/File:Fronte_violeta.jpg)                                                                                                                    | RafaelMenegucci           | CC BY-SA 4.0  | 4343×3257                             |
| hummingbird_hover review   | B      | [Thalurania glaucopis-10.jpg](https://commons.wikimedia.org/wiki/File:Thalurania_glaucopis-10.jpg)                                                                                                  | Dario Sanches             | CC BY-SA 2.0  | 2485×2005                             |
| goosebumps discover        | A      | [Goose bumps on arm of female at beach.jpg](https://commons.wikimedia.org/wiki/File:Goose_bumps_on_arm_of_female_at_beach.jpg)                                                                      | Pilettes                  | CC BY-SA 3.0  | 2848×2136                             |
| goosebumps discover        | B      | [2003-09-17 Goose bumps.jpg](https://commons.wikimedia.org/wiki/File:2003-09-17_Goose_bumps.jpg)                                                                                                    | Ildar Sagdejev (Specious) | CC BY-SA 3.0  | 1908×1743 (a little small for a card) |

Before adding, re-read each chosen file's Commons page for the exact author and license, as the rules above require.

## History trails: briefs (all four trails done)

Middle Ages, medieval inventions and Rome got their real pictures on 2026-11-18, and Pompeii on 2026-11-26 (see **Already done**). The briefs below are kept for replacing a picture later.

### Myths about the Middle Ages (real photos preferred)

#### flat_earth_myth: Did medieval people think the Earth was flat?

- **Discover:** A medieval manuscript illustration of a round Earth, e.g. from Sacrobosco's _De sphaera_ or Gossuin's _Image du monde_ (Commons, public domain).
- **Deeper:** A page of a _De sphaera_ manuscript or early printed edition with its spherical diagrams (Commons).
- **Review:** A medieval monastery cloister _(AI ok)_. _Don't show: a flat or round Earth, globes, the Moon, ships, Columbus, 19th-century books._
- **Search:** Commons: "De sphaera mundi", "Image du monde", "spherical Earth medieval".

#### horned_helmets: Did Vikings wear horned helmets?

- **Discover:** The Gjermundbu helmet (Museum of Cultural History, Oslo; Commons, check license).
- **Deeper:** The Oseberg or Gokstad Viking ship (Viking Ship Museum; Commons or Unsplash).
- **Review:** A Norwegian fjord _(AI ok)_. _Don't show: helmets of any kind, horns, opera or costumes, the Viksø helmets._
- **Search:** Commons: "Gjermundbu helmet", "Oseberg ship". Unsplash: "Viking ship museum".

#### armour_weight: Could knights in armour barely move?

- **Discover:** A complete 15th- or 16th-century suit of field armour on display (The Met Open Access, CC0; or Commons).
- **Deeper:** A reenactor in full plate armour running, or mounting a horse (Commons, check license).
- **Review:** A medieval castle courtyard _(AI ok)_. _Don't show: horses, stirrups, stools, squires, scales or weights, armour._
- **Search:** The Met: "armor for field". Commons: "plate armour reenactment".

#### medieval_bathing: Did people in the Middle Ages never bathe?

- **Discover:** A 15th-century manuscript miniature of a public bathhouse, e.g. the bathhouse scene in a Valerius Maximus manuscript (Commons, public domain).
- **Deeper:** Another medieval bathing scene (Commons category "Bathing in medieval art").
- **Review:** A narrow medieval street of half-timbered houses _(AI ok)_. _Don't show: bathers, tubs, water buckets, Paris, plague doctors, dates or counts._
- **Search:** Commons: "medieval bathhouse", "Valerius Maximus bath".

#### medieval_life_expectancy: Did people in the Middle Ages die at 30?

- **Discover:** A medieval "Ages of Man" illumination (Commons, public domain).
- **Deeper:** Effigies on a medieval English tomb (Commons).
- **Review:** A medieval village of thatched cottages _(AI ok)_. _Don't show: children, graves or cradles, old people, numbers._
- **Search:** Commons: "Ages of Man medieval", "medieval tomb effigy England".

#### black_death_wages: Why did wages soar after the Black Death?

- **Discover:** The burial of plague victims in Tournai, from Gilles Li Muisis's chronicle, 1349 (Commons, public domain).
- **Deeper:** Medieval peasants harvesting or ploughing, e.g. the Luttrell Psalter or the _Très Riches Heures_ (Commons, public domain).
- **Review:** A golden wheat field with a stone farmhouse _(AI ok)_. _Don't show: coins, wage figures, laws or scrolls, coffins or death, maps of Europe._
- **Search:** Commons: "Tournai plague 1349", "Luttrell Psalter ploughing".

### Medieval inventions we still use (real photos preferred)

#### eyeglasses_invention: Who invented eyeglasses?

- **Discover:** Tommaso da Modena's 1352 fresco of Hugh of Saint-Cher wearing spectacles, Treviso (Commons, public domain).
- **Deeper:** Medieval rivet spectacles, e.g. the Wienhausen glasses or a replica (Commons, check license).
- **Review:** A Gothic cathedral nave _(AI ok)_. _Don't show: glasses, lenses, magnifiers, books up close, friars, Italy._
- **Search:** Commons: "Tommaso da Modena Hugh of Saint-Cher", "rivet spectacles".

#### medieval_universities: Why are universities a medieval idea?

- **Discover:** Laurentius de Voltolina's miniature of a lecture at Bologna, 1350s (Commons, public domain).
- **Deeper:** A medieval college quadrangle at Oxford, e.g. Merton's Mob Quad (Commons or Unsplash).
- **Review:** A stone Gothic archway and courtyard _(AI ok)_. _Don't show: Coimbra, guild emblems, money, Brazil._
- **Search:** Commons: "Laurentius de Voltolina", "Mob Quad". Unsplash: "Oxford college".

#### mechanical_clocks: How did mechanical clocks change the day?

- **Discover:** The Salisbury Cathedral clock, about 1386, with no dial (Commons).
- **Deeper:** A medieval tower clock mechanism or the Wells Cathedral clock (Commons).
- **Review:** A bell tower over a medieval town square at dawn, no clock face _(AI ok)_. _Don't show: dials, hands, sundials, hourglasses, numbers._
- **Search:** Commons: "Salisbury Cathedral clock", "Wells Cathedral clock".

#### arabic_numerals: Why do we write "Arabic" numerals?

- **Discover:** A page of a _Liber abaci_ manuscript (Biblioteca Nazionale Centrale di Firenze; Commons, public domain).
- **Deeper:** The Codex Vigilanus (976), the earliest Western European manuscript with these numerals (Commons, public domain).
- **Review:** Old leather-bound books on a shelf _(AI ok)_. _Don't show: digits or Roman numerals, merchants or market stalls, India, maps._
- **Search:** Commons: "Liber abaci", "Codex Vigilanus numerals".

#### gutenberg_press: How did Gutenberg's press spread books so fast?

- **Discover:** A page of the Gutenberg Bible (Commons, public domain).
- **Deeper:** A reconstructed Gutenberg press (Gutenberg Museum, Mainz; Commons), or metal type in a composing stick.
- **Review:** A stack of old books on a desk _(AI ok)_. _Don't show: metal type, presses, ink, China or Korea, Brazil or the Portuguese court._
- **Search:** Commons: "Gutenberg Bible", "Gutenberg press replica". Unsplash: "letterpress type".

### Rome: what lasted (real photos preferred)

#### roman_concrete: Why is Roman concrete still standing?

- **Discover:** The Pantheon's dome and oculus from inside (Pexels or Unsplash).
- **Deeper:** Close-up of Roman concrete with white lime lumps, or a Roman harbour structure in the sea (Commons, check license).
- **Review:** The Pont du Gard aqueduct (Pexels or Unsplash). _Don't show: volcanoes or ash, seawater or harbours, white lumps, cracks._
- **Search:** Unsplash: "Pantheon dome". Commons: "Roman concrete", "opus caementicium".

#### roman_roads: How did Roman roads last 2,000 years?

- **Discover:** The Via Appia Antica's paving stones lined with umbrella pines (Pexels, Unsplash or Commons).
- **Deeper:** A Roman street in Pompeii with its stepping stones and cart ruts, or a Roman road in Britain (Commons).
- **Review:** A Roman stone bridge over a river, e.g. Ponte Fabricio _(real)_. _Don't show: road surfaces or curvature, rain runoff, gravel, signs naming the Appian Way._
- **Search:** Pexels/Unsplash: "Appian Way". Commons: "Roman road".

#### gladiators_death: Did gladiators fight to the death?

- **Discover:** The Colosseum's arena floor and hypogeum from above (Pexels or Unsplash).
- **Deeper:** A Roman gladiator mosaic, e.g. the Zliten mosaic or the Borghese gladiator mosaic (Commons, public domain).
- **Review:** The Colosseum's outer arches at dusk. _Don't show: thumbs or hand gestures, skeletons, wounds, coins, Ephesus._
- **Search:** Pexels: "Colosseum interior". Commons: "Zliten mosaic", "Borghese gladiator mosaic".

#### when_rome_fell: When did the Roman Empire fall?

- **Discover:** Hagia Sophia, Istanbul (Pexels or Unsplash).
- **Deeper:** The Theodosian Walls of Constantinople (Commons).
- **Review:** The Roman Forum's ruins at sunset. _Don't show: Hagia Sophia, Istanbul, city walls, dates, coins with emperors, Ottoman flags._
- **Search:** Unsplash: "Hagia Sophia". Commons: "Theodosian Walls".

#### latin_to_portuguese: How did Latin turn into Portuguese?

- **Discover:** The Roman temple of Évora, Portugal (Pexels, Unsplash or Commons).
- **Deeper:** A page of the _Cancioneiro da Ajuda_, Galician-Portuguese songs from about 1300 (Commons, public domain).
- **Review:** An olive grove on a hillside _(AI ok)_. _Don't show: maps of Iberia, Portuguese flags, written words, soldiers, flowers._
- **Search:** Unsplash: "Évora temple". Commons: "Cancioneiro da Ajuda".

### Pompeii: a city frozen in time (real photos preferred)

#### vesuvius_eruption_79: What happened the day Vesuvius erupted?

- **Discover:** Vesuvius rising behind the ruins of Pompeii (Pexels or Unsplash).
- **Deeper:** Karl Bryullov's _The Last Day of Pompeii_ (1833; Commons, public domain). The alt text says it is a 19th-century painting.
- **Review:** The Bay of Naples at dawn. _Don't show: eruptions, ash clouds or flows, letters or writing, calendars._
- **Search:** Unsplash: "Pompeii Vesuvius". Commons: "The Last Day of Pompeii".

#### pompeii_body_casts: How were Pompeii's body casts made?

- **Discover:** Plaster casts in Pompeii's Garden of the Fugitives (Commons, check license). Choose a respectful, distant view.
- **Deeper:** A portrait of Giuseppe Fiorelli (Commons, public domain), or a single cast in a display case.
- **Review:** Pompeii's amphitheatre. _Don't show: casts or plaster, bracelets, children, DNA or labs._
- **Search:** Commons: "Garden of the Fugitives", "Giuseppe Fiorelli".

#### pompeii_graffiti: What does Pompeii's graffiti say?

- **Discover:** A painted election notice in red letters on a Pompeii wall (Commons).
- **Deeper:** Graffiti scratched into the plaster of a Pompeii wall (Commons).
- **Review:** A Pompeii house atrium with frescoes. _Don't show: any writing, red letters, gladiators, numbers._
- **Search:** Commons: "Pompeii electoral inscription", "Pompeii graffiti".

#### pompeii_street_food: Did Romans eat fast food?

- **Discover:** A Pompeii thermopolium counter with its built-in jars, e.g. the one excavated in Regio V in 2020 or the Thermopolium of Vetutius Placidus (Commons, check license).
- **Deeper:** The painted panels of the Regio V thermopolium (Commons, check license).
- **Review:** A Pompeii street with stepping stones. _Don't show: counters, jars, food, ducks or animals, bones._
- **Search:** Commons: "thermopolium Pompeii", "Thermopolium Regio V".

#### herculaneum_fate: Why was Herculaneum's fate different?

- **Discover:** The Herculaneum excavations seen from above, with the modern town's houses on the cliff behind them, showing how deep the city lay (Pexels, Unsplash or Commons).
- **Deeper:** Carbonised wood from Herculaneum, e.g. a charred wooden door or bed (Commons, check license).
- **Review:** A Herculaneum street of Roman houses. _Don't show: skeletons, boat vaults, charred wood or food, mud layers._
- **Search:** Commons: "Herculaneum excavations", "Herculaneum carbonized wood".

#### herculaneum_scrolls_ai: How is AI reading the burned scrolls?

- **Discover:** A carbonised Herculaneum papyrus scroll (Commons, check license).
- **Deeper:** The Getty Villa in Malibu, built as a copy of the Villa of the Papyri where the scrolls were found (Pexels, Unsplash or Commons). The alt text says it is a modern copy.
- **Review:** A fragment of a Roman marble column in soft light _(AI ok)_. _Don't show: scrolls, scanners, computers, the colour purple, Greek letters._
- **Search:** Commons: "Herculaneum papyri", "Getty Villa".

#### pompeii_in_brazil: Is there a piece of Pompeii in Brazil?

- **Discover:** The National Museum of Brazil (Paço de São Cristóvão), Rio de Janeiro (Commons).
- **Deeper:** A portrait of Empress Teresa Cristina (Commons, public domain).
- **Review:** The gardens of Quinta da Boa Vista, Rio. _Don't show: fire or smoke, Naples, the empress, frescoes._
- **Search:** Commons: "Museu Nacional Rio de Janeiro", "Teresa Cristina".

## Already done

### Pompeii: a city frozen in time (real pictures, 2026-11-26)

Curated by Claude from Wikimedia Commons, each checked in the app's own crops (Discover with the card's shade over the bottom half). The first pick is in each slot; two or three **picture options** per slot sit in `/_review` with **Use this one** (D32), from the git-ignored `.media-candidates/` folder. All wait for **Images checked**. The full spec (crops, focus points) and the downloads are in `~/Downloads/lumen-pompeii/` on the Mac mini.

- **Originals:** every first pick comes from its full-size original except Bryullov's painting, a 632-megapixel file, where Commons' 3840 px rendition is used on purpose. upload.wikimedia.org throttled downloads (HTTP 429) partway through, so some alternates come from Commons' 3840 px or 1920 px renditions, which give the same result at the app's 1200 px. Fetch the original before keeping one of those alternates for good.
- **Edits to sources:** the two Stephen Chappell photos (Apollo, Lararium) had a "© Stephen Chappell" mark along the bottom edge, which the crop leaves out; he is credited by name. The carbonised scroll (`herculaneum_scrolls_ai` Discover) is a photo from a 2021 paper on a white background. The background was darkened to the card's ink, with the scroll itself unchanged, and the option's note says so.
- **Weaker slots:** Commons has only one real photo of a carbonised scroll, so the scroll Discover's alternatives are the Getty Villa and the bronze runners from the Villa of the Papyri. The Regio V counter (2019–2020) has only phone photos under a free licence (Jamie Heath); its painted rooster panel is the Go Deeper pick. The Quinta da Boa Vista park photos are pleasant, not striking.
- **Review pictures avoid the answers:** no eruption on the Vesuvius quiz, no casts on the body-casts quiz (the amphitheatre), no writing on the graffiti quiz (a peristyle), no counters or food on the street-food quiz (stepping stones), no scrolls or purple on the scrolls quiz (a Corinthian capital), no fire or empress on the Brazil quiz (the park lake).

#### vesuvius_eruption_79

- **Discover:** A bronze statue of Apollo (a copy of the original) at the Temple of Apollo in Pompeii, with Mount Vesuvius behind the ruins. [Stephen Chappell (Chappsnet)](https://commons.wikimedia.org/wiki/File:Sanctuary_of_Apollo,_Pompeii.jpg), CC BY-SA 4.0. Options: 2. [Jerzy Strzelecki](<https://commons.wikimedia.org/wiki/File:Vesuvius_from_Pompeii_(SE)_01(js).jpg>), CC BY-SA 3.0; 3. [The Dronaut](https://commons.wikimedia.org/wiki/File:Parco_nazionale_vesuvio.jpg), CC BY-SA 4.0; 4. [Ad Meskens](https://commons.wikimedia.org/wiki/File:Pompeii,_Forum_05.jpg), CC BY-SA 4.0.
- **Deeper:** The Last Day of Pompeii, a painting by Karl Bryullov from 1833: terrified people flee as buildings and statues fall under a red sky. [Karl Bryullov](https://commons.wikimedia.org/wiki/File:Karl_Brullov_-_The_Last_Day_of_Pompeii_-_Google_Art_Project.jpg), Public domain. Options: 2. [Pierre-Henri de Valenciennes; photo by Didier Descouens](https://commons.wikimedia.org/wiki/File:Augustins_-_Eruption_du_Vesuve_-_Pierre-Henri_de_Valenciennes_78_1_1.jpg), Public domain; 3. [Pierre-Jacques Volaire](https://commons.wikimedia.org/wiki/File:Pierre-Jacques_Volaire_-_Eruption_of_Vesuvius_-_M.Ob.2762_MNW_-_National_Museum_in_Warsaw.jpg), Public domain; 4. [Roman wall painting, House of the Centenary, Pompeii; photo by Stephen Chappell (Chappsnet)](https://commons.wikimedia.org/wiki/File:Lararium_fresco_of_Bacchus_and_Vesuvius,_House_of_the_Centenary,_Pompeii.jpg), CC BY-SA 4.0.
- **Review:** The silhouette of Mount Vesuvius across the Bay of Naples at sunrise. [Stiller Beobachter](https://commons.wikimedia.org/wiki/File:Vesuvio_Sunrise_-_Flickr_-_Stiller_Beobachter.jpg), CC BY 2.0. Options: 2. [Ввласенко](https://commons.wikimedia.org/wiki/File:The_harbor_of_Naples_and_Vesuvius_at_dawn._Italy.jpg), CC BY-SA 3.0; 3. [Cinzia la fotografa](https://commons.wikimedia.org/wiki/File:All%27aurora.jpg), CC BY-SA 4.0; 4. [PaestumPaestum](https://commons.wikimedia.org/wiki/File:Vesuvio_e_nave_a_Napoli.jpg), CC BY-SA 4.0.

#### pompeii_body_casts

- **Discover:** The plaster cast of a Pompeii victim sitting with knees drawn up and hands over the face, on a black background. [Jebulon](https://commons.wikimedia.org/wiki/File:Cast_sitting_victim_Pompeii.jpg), CC0. Options: 2. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_161.jpg), CC BY-SA 4.0; 3. [Sailko](https://commons.wikimedia.org/wiki/File:Pompei,_regio_I,_insula_21,_orto_dei_fuggiaschi,_01.jpg), CC BY-SA 4.0.
- **Deeper:** Plaster casts of victims lying on the ground in Pompeii's Garden of the Fugitives, behind glass. [Sparrow (麻雀)](https://commons.wikimedia.org/wiki/File:Pompeii_casts_07.jpg), CC BY-SA 4.0. Options: 2. [Sparrow (麻雀)](https://commons.wikimedia.org/wiki/File:Pompeii_casts_08.jpg), CC BY-SA 4.0; 3. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_160.jpg), CC BY-SA 4.0; 4. [Unknown engraver, Rivista italiana di numismatica (1896)](<https://commons.wikimedia.org/wiki/File:Giuseppe_Fiorelli_(portrait)_Rivista_italiana_di_numismatica_1896_(page_120_crop).jpg>), Public domain.
- **Review:** The outer arches of Pompeii's amphitheatre in warm evening light, with umbrella pines behind. [Marco Ober](https://commons.wikimedia.org/wiki/File:Amphitheatre_of_Pompeii,_Exterior,_Sunset.jpg), CC BY-SA 4.0. Options: 2. [Norbert Nagel](https://commons.wikimedia.org/wiki/File:Ancient_Roman_Pompeii_-_Pompeji_-_Campania_-_Italy_-_July_10th_2013_-_05.jpg), CC BY-SA 3.0; 3. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_261.jpg), CC BY-SA 4.0; 4. [Jebulon](https://commons.wikimedia.org/wiki/File:Amphitheatre_1_Pompeii.jpg), CC0.

#### pompeii_graffiti

- **Discover:** Large red painted letters of an ancient notice on a plastered wall in Pompeii. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_224.jpg), CC BY-SA 4.0. Options: 2. [Tyler Bell](<https://commons.wikimedia.org/wiki/File:Graffito_(43004753422).jpg>), CC BY 2.0; 3. [Dave & Margie Hill / Kleerup](<https://commons.wikimedia.org/wiki/File:Strolling_Pompeii_(7238687208).jpg>), CC BY-SA 2.0; 4. [Marco Ebreo](https://commons.wikimedia.org/wiki/File:Propaganda_Pompei.jpg), CC BY-SA 4.0.
- **Deeper:** A sailing ship scratched into the plaster of a wall in Pompeii. [Jebulon](https://commons.wikimedia.org/wiki/File:Engraved_boat_Pompeii.jpg), CC0. Options: 2. [Tyler Bell](<https://commons.wikimedia.org/wiki/File:Graffito_(43004753422).jpg>), CC BY 2.0; 3. [Marco Ebreo](https://commons.wikimedia.org/wiki/File:Propaganda_Pompei.jpg), CC BY-SA 4.0.
- **Review:** The courtyard of a Pompeii house, ringed by red and white columns around a garden pool. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_182-184_HDR.jpg), CC BY-SA 4.0. Options: 2. [Commonists](<https://commons.wikimedia.org/wiki/File:The_peristyle_of_the_House_of_Menander_(Regio_I),_Pompeii.jpg>), CC BY-SA 4.0; 3. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_227-229_HDR.jpg), CC BY-SA 4.0; 4. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_203.jpg), CC BY-SA 4.0.

#### pompeii_street_food

- **Discover:** A Roman street-food counter in Pompeii, with a large clay jar set into its masonry top. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_226.jpg), CC BY-SA 4.0. Options: 2. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_222.jpg), CC BY-SA 4.0; 3. [Stefano Canziani](https://commons.wikimedia.org/wiki/File:Bancone.JPG), CC BY-SA 4.0; 4. [Miguel Hermoso Cuesta](https://commons.wikimedia.org/wiki/File:Pompeya._Thermopolium_de_Vetutius_Placidus._02.JPG), CC BY-SA 4.0.
- **Deeper:** The street-food counter uncovered in Pompeii's Regio V in 2019 and 2020, with painted animals including a rooster on its front. [Jamie Heath](<https://commons.wikimedia.org/wiki/File:Thermopolium_-_Pompeii_Scavi_(54537661224).jpg>), CC BY-SA 2.0. Options: 2. [Jamie Heath](<https://commons.wikimedia.org/wiki/File:Thermopolium_-_Pompeii_Scavi_(54537716223).jpg>), CC BY-SA 2.0; 3. [Jebulon](https://commons.wikimedia.org/wiki/File:Thermopolium_Lucius_Vetutius_Placidus_Pompeii.jpg), CC0; 4. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_222.jpg), CC BY-SA 4.0.
- **Review:** Large stepping stones crossing a paved Roman street in Pompeii. [Norbert Nagel](https://commons.wikimedia.org/wiki/File:Ancient_Roman_Pompeii_-_Pompeji_-_Campania_-_Italy_-_July_10th_2013_-_16.jpg), CC BY-SA 3.0. Options: 2. [Jebulon](https://commons.wikimedia.org/wiki/File:Street_chauss%C3%A9e_Pompeii.jpg), CC0; 3. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Pompeya,_Italia,_2023-03-27,_DD_167.jpg), CC BY-SA 4.0; 4. [Bernard Gagnon](<https://commons.wikimedia.org/wiki/File:Via_di_Mercurio_(Pompeii).jpg>), CC BY 4.0.

#### herculaneum_fate

- **Discover:** The excavated houses of Herculaneum at the bottom of a deep pit, with trees at the modern ground level high above. [Norbert Nagel](https://commons.wikimedia.org/wiki/File:Herculaneum_-_Ercolano_-_Campania_-_Italy_-_July_9th_2013_-_28.jpg), CC BY-SA 3.0. Options: 2. [Bernard Gagnon](https://commons.wikimedia.org/wiki/File:View_of_Herculanum_04.jpg), CC BY 4.0; 3. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Herculano,_Italia,_2023-03-27,_DD_01.jpg), CC BY-SA 4.0.
- **Deeper:** Carbonised wooden window shutters from Herculaneum, still in place in a wall. [Jebulon](https://commons.wikimedia.org/wiki/File:Ancient_roman_burnt_window_shutters_Herculaneum.jpg), CC0. Options: 2. [Jebulon](https://commons.wikimedia.org/wiki/File:Wooden_burned_beams_Hall_of_Augustals_Herculaneum.jpg), CC0; 3. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Herculano,_Italia,_2023-03-27,_DD_105.jpg), CC BY-SA 4.0.
- **Review:** A sunny street in Herculaneum beside the House of the Great Portal, with its brick columns. [Bernard Gagnon](<https://commons.wikimedia.org/wiki/File:Casa_del_Gran_Portale_(Herculaneum)_01.jpg>), CC BY 4.0. Options: 2. [Jebulon](https://commons.wikimedia.org/wiki/File:Street_in_Herculaneum.jpg), CC0; 3. [Jebulon](https://commons.wikimedia.org/wiki/File:Street_Herculaneum.jpg), CC0; 4. [Diego Delso](https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Herculano,_Italia,_2023-03-27,_DD_12.jpg), CC BY-SA 4.0.

#### herculaneum_scrolls_ai

- **Discover:** A carbonised papyrus scroll from Herculaneum, black and wrinkled like a lump of charcoal. [Sara Stabile, Francesca Palermo, Inna Bukreeva and others](https://commons.wikimedia.org/wiki/File:Herculaneum_papyri.jpg), CC BY 4.0 (photo from a 2021 paper; white background darkened, scroll unchanged). Options: 2. [Dale Cruse](https://commons.wikimedia.org/wiki/File:Getty_Villa_-_Outer_Peristyle_Garden_-_Pacific_Palisades1.jpg), CC BY 4.0; 3. [Yair Haklai](<https://commons.wikimedia.org/wiki/File:Bronze_runners_from_the_Villa_of_the_Papyri_(Herculaneum).jpg>), CC BY-SA 4.0.
- **Deeper:** The garden of the Getty Villa in California, a modern copy of the Villa of the Papyri, with its long pool and colonnade. [Dale Cruse](https://commons.wikimedia.org/wiki/File:Getty_Villa_-_Outer_Peristyle_Garden_-_Pacific_Palisades.jpg), CC BY 4.0. Options: 2. [Dale Cruse](https://commons.wikimedia.org/wiki/File:Getty_Villa_-_Outer_Peristyle_Garden_-_Pacific_Palisades1.jpg), CC BY 4.0; 3. [Dale Cruse](https://commons.wikimedia.org/wiki/File:Getty_Villa_-_Inner_Peristyle_Garden_-_Malibu.jpg), CC BY 4.0; 4. [Dale Cruse](https://commons.wikimedia.org/wiki/File:Getty_Villa_-_Outer_Peristyle_Colonnade_-_Pacific_Palisades,_Los_Angeles.jpg), CC BY 4.0.
- **Review:** Close-up of a carved Corinthian capital from Pompeii, with acanthus leaves and curling volutes. [Commonists](https://commons.wikimedia.org/wiki/File:Corinthian_capital_in_Pompeii.jpg), CC BY-SA 4.0. Options: 2. [Jebulon](https://commons.wikimedia.org/wiki/File:Capital_corbel_Pompeii.jpg), CC0; 3. [Jebulon](https://commons.wikimedia.org/wiki/File:Capital_Pompeii_Italy.jpg), CC0; 4. [PaestumPaestum](https://commons.wikimedia.org/wiki/File:Capitello_dorico_a_Pompei.jpg), CC BY 4.0.

#### pompeii_in_brazil

- **Discover:** The National Museum of Brazil, the former imperial palace in Rio de Janeiro's Quinta da Boa Vista, framed by palm trees. [Fabiokhaled](https://commons.wikimedia.org/wiki/File:Museu_Nacional_do_Rio_de_Janeiro_MN-UFRJ.jpg), CC BY-SA 4.0. Options: 2. [Marcus Guimarães](https://commons.wikimedia.org/wiki/File:Imperial_Palace_of_Brazil.jpg), CC BY 2.0; 3. [Gabriel Hering](https://commons.wikimedia.org/wiki/File:Fachada_Museu_Nacional.jpg), CC BY-SA 4.0; 4. [Demetrius William Lima](https://commons.wikimedia.org/wiki/File:Front%C3%A3o_do_Pal%C3%A1cio_de_S%C3%A3o_Crist%C3%B3v%C3%A3o.jpg), CC BY-SA 4.0.
- **Deeper:** A 19th-century painting of the frigate Constituição arriving in Rio de Janeiro in 1843 with Teresa Cristina, surrounded by decorated ships. [Unknown artist, Museu Histórico Nacional (Brasiliana Iconográfica)](https://commons.wikimedia.org/wiki/File:Chegada_da_Fragata_Constitui%C3%A7%C3%A3o_ao_Rio_de_Janeiro,_da_cole%C3%A7%C3%A3o_Museu_Hist%C3%B3rico_Nacional.jpg), Public domain. Options: 2. [Alessandro Cicarelli](https://commons.wikimedia.org/wiki/File:Casamento_por_procura%C3%A7%C3%A3o_da_imperatiz_d._Teresa_Cristna.jpg), Public domain.
- **Review:** A winding lake in the Quinta da Boa Vista park in Rio de Janeiro, with lawns and palm trees. [Celso Abreu](https://commons.wikimedia.org/wiki/File:Museu_Nacional,_UFRJ_-_Quinta_da_Boa_Vista_7.jpg), CC BY 2.0. Options: 2. [Dornicke](https://commons.wikimedia.org/wiki/File:Quinta_da_Boa_Vista_-_Lago_02.jpg), CC BY-SA 4.0; 3. [Fernanda Scovino](https://commons.wikimedia.org/wiki/File:Quinta_da_Boa_Vista_-_Jardim_de_entrada_do_Museu_Nacional.jpg), CC BY-SA 4.0.

Pictures generated on the founder's ChatGPT account on 2026-11-18 and added to the drafts; each still needs **Images checked** in `/_review`. Notes in italics record what had to change from the first brief.

### Animal superpowers (AI, or real photos)

Animals can be AI or real. Check the species against the accuracy note before keeping a picture. If you prefer real photos, the **Search** line gives terms.

#### gecko_feet: How do geckos walk on ceilings?

- **Discover:** `DISCOVER: A Mediterranean house gecko clinging to a rainy night window, photographed from the other side of the glass: head pointing up, pale belly against the glass, a dark wooden window frame along the left edge and the bottom, raindrops, a softly blurred warm living room with a lamp behind it.` _Used instead of the ceiling view, which read as upside down and floating. Spell out the toes ("digit 1 shortest, like a thumb … count 5 + 5 + 5 + 5 = 20") and check every foot: ChatGPT kept drawing four toes; the back feet needed one follow-up._ _Accuracy: wide, flattened toe pads with fine ridges (lamellae) across the underside; no suction cups, no glue, no drips._
- **Deeper:** `DEEPER: Extreme macro of the underside of a gecko's foot pressed against glass, the toe pads showing rows of fine pale ridges, soft green background.`
- **Review:** `REVIEW: A gecko resting on a mossy tree trunk at dusk, side view.` _Don't show: suction cups, glue, a frying pan or non-stick coating, peeling toes, microscopic hairs._
- **Search:** "gecko glass", "tokay gecko", "gecko foot macro".

#### octopus_colour: How does an octopus change colour in a blink?

- **Discover:** `DISCOVER: A common octopus on a dark reef at night, its skin mid-change, mottled red-brown on one side and pale sandy on the other, arms curling below it, soft blue light from above.` _Accuracy: eight arms with two rows of suckers, a rounded mantle, a horizontal slit pupil._
- **Deeper:** `DEEPER: Macro of octopus skin filling the frame, a pattern of tiny red, yellow and brown dots of different sizes, some opened wide and some shrunk to pinpoints.`
- **Review:** `REVIEW: An octopus tucked into a rocky crevice, one even colour, only its eye and two arms showing.` _Don't show: colour changing mid-way, muscles or nerves, an eye close-up, anything about energy._
- **Search:** "octopus reef", "octopus skin macro", "Octopus vulgaris".

#### hummingbird_hover: How does a hummingbird hover in mid-air?

- **Discover:** `DISCOVER: A green hummingbird hovering in front of a red tubular flower in the Atlantic Forest, wings a soft blur, body perfectly still, dark green forest behind, the lower part fading to black.` _Accuracy: long thin straight bill, iridescent green back, tiny feet tucked up; wings blurred, not frozen in a bird-like flap._
- **Deeper:** `DEEPER: Side view of a hummingbird hovering with its wings frozen at the top of a stroke, wings swept back and nearly flat, against a soft out-of-focus background.`
- **Review:** `REVIEW: A hummingbird perched on a thin twig in daylight, wings folded.` _Don't show: wing-motion trails or arrows, a sleeping bird at night, a map of Brazil, numbers._
- **Search:** "hummingbird hovering", "beija-flor".

#### sloth_slow_life: How do sloths live so slowly?

- **Discover:** `DISCOVER: A brown-throated three-toed sloth hanging from a high branch in the Amazon canopy at dawn, long arms hooked over the branch, morning mist below, the lower part fading to dark green shadow.` _Accuracy: three long curved claws on each front limb, a dark stripe through each eye like a mask, a shaggy grey-brown coat._
- **Deeper:** `DEEPER: Close-up of a three-toed sloth's calm face among leaves, its shaggy coat faintly tinted green.`
- **Review:** `REVIEW: The Amazon rainforest canopy seen from above in morning mist.` _Don't show: a sloth on the ground, green fur close-ups, leaves being eaten, calendars._
- **Search:** "three-toed sloth", "Bradypus variegatus".

#### bird_navigation: How do migrating birds find their way?

- **Discover:** `DISCOVER: A long V-shaped skein of migrating geese flying high across a deep blue dusk sky …` _Ask for every bird in a different wing position (the first try was copy-pasted silhouettes) and only a thin, dim orange line at the horizon, so the title area stays dark._
- **Deeper:** `DEEPER: A flock of migrating birds flying low over the open sea at sunset, wide view.`
- **Review:** `REVIEW: A small songbird perched on a branch in soft morning light.` _Don't show: stars, the sun, a compass, magnetic field lines, an eye close-up, a planetarium._
- **Search:** "geese migration sky", "bird migration flock".

#### immortal_jellyfish: Is there an animal that never dies of old age?

- **Discover:** `DISCOVER: A tiny transparent jellyfish drifting in dark blue water, its bell glowing faintly, a vivid red-orange stomach in the centre and a fringe of fine white tentacles around the rim, specks of plankton around it for scale, the lower part dark.` _Accuracy: Turritopsis is a few millimetres across, bell about as tall as wide, clear with a red-orange centre and many thin tentacles. Not a large moon jelly._
- **Deeper:** `DEEPER: Several tiny transparent jellyfish with red-orange centres drifting among plankton in dark water.`
- **Review:** `REVIEW: The calm surface of the sea seen from just below, rays of sunlight in blue water.` _Don't show: polyps, a fish eating a jellyfish, a lab or aquarium, a scientist._
- **Search:** real photos are rare; Commons "Turritopsis dohrnii" (check license).

#### tardigrades_space: Can a tardigrade survive in space?

- **Discover:** `DISCOVER: A tardigrade walking along a strand of green moss, seen very close, plump translucent segmented body with eight stubby legs ending in tiny claws, dark background below.` _Accuracy: eight legs in four pairs, a rounded snout, no antennae, no tail._
- **Deeper:** `DEEPER: A small uncrewed capsule orbiting high above Earth …` _Ask for a plain ball-shaped return capsule on a cylindrical equipment module, no windows, hatch or solar wings (closer to the Foton capsule); the first try looked crewed._
- **Review:** `REVIEW: Macro of damp green moss on a rock, soft light.` _Don't show: space, the Sun, a capsule, a dried-out shrunken tardigrade, the year 2007._
- **Search:** Commons "tardigrade" (electron micrographs, check license).

### Why your body does weird things (AI)

No recognisable faces (house style). Anatomy must be correct and unlabelled.

#### hiccups: Why do we get hiccups?

- **Discover:** `DISCOVER: A person seen from behind in a dim kitchen at night, shoulders jolting up mid-hiccup, holding a glass of water, warm light from above, the lower part dark.`
- **Deeper:** `DEEPER: A translucent human torso in soft studio light showing the dome-shaped diaphragm beneath the lungs, no labels.` _Accuracy: the diaphragm is a dome under the lungs and heart, above the liver and stomach._
- **Review:** `REVIEW: A glass of water on a wooden kitchen table in morning light.` _Don't show: throats, vocal cords, the diaphragm, frogs, tadpoles or other amphibians._

#### goosebumps: Why do we get goosebumps?

- **Discover:** `DISCOVER: Macro of a forearm covered in goosebumps, fine hairs standing up, cool blue light, the lower part dark.`
- **Deeper:** `DEEPER: A red fox in frosty air with its fur fluffed up thick against the cold, snowy background.`
- **Review:** `REVIEW: Hands in a wool sweater wrapped around a warm mug by a frosty window.` _Don't show: hair muscles, fluffed fur, mice, stem cells._

#### contagious_yawning: Why is yawning contagious?

- **Discover:** `DISCOVER: A person seen from behind at a window at dusk, arms stretched high over their head in a big yawn, warm room light, the lower part dark.`
- **Deeper:** `DEEPER: A chimpanzee yawning wide in a forest, teeth showing.` _Accuracy: a chimpanzee, not a gorilla or monkey._
- **Review:** `REVIEW: Two coffee cups on a café table late at night.` _Don't show: chimpanzees, families or groups of friends, anyone yawning._

#### brain_freeze: What is brain freeze?

- **Discover:** `DISCOVER: A hand holding an ice-cream cone with a big bite taken out of it, frost on the cone, against a dark background, the lower part dark.`
- **Deeper:** `DEEPER: A tall glass of frozen slushy drink with frost on the glass, close-up.`
- **Review:** `REVIEW: A bowl of vanilla ice cream with a spoon on a café table.` _Don't show: anyone eating fast, a forehead or head, the mouth, clocks or stopwatches, blood vessels._

#### wrinkly_fingers: Why do fingers wrinkle in water?

- **Discover:** `DISCOVER: Close-up of wrinkled fingertips just lifted out of bath water, droplets falling, soft light from above, the lower part dark.`
- **Deeper:** `DEEPER: A hand reaching into clear water to pick up a smooth wet pebble, seen from the side.`
- **Review:** `REVIEW: A bathtub full of still water in a softly lit bathroom.` _Don't show: wrinkled fingers, nerves, blood vessels, hands gripping objects._

#### foot_falling_asleep: Why does your foot "fall asleep"?

- **Discover:** `DISCOVER: Bare feet of a person sitting cross-legged on a wooden floor, seen from above, soft window light, the lower part dark.`
- **Deeper:** `DEEPER: A translucent human leg in soft studio light showing the nerve running down the thigh and wrapping around the outside of the knee, no labels.` _Accuracy: the common fibular nerve curves around the outside of the leg just below the knee._
- **Review:** `REVIEW: A cosy armchair with a folded blanket.` _Don't show: crossed legs, nerves, a knee, pins or needles._
