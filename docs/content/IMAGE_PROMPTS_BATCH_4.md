# Pictures for batch 4 (72 lessons)

Pictures for the 14 batch 4 trails, done one trail at a time. Same slots and rules as `docs/content/IMAGE_PROMPTS_BATCH_3.md`. The diagram prompts are in `docs/content/HOW_IT_WORKS_PROMPTS.md` under **Batch 4**.

**Founder's brief (2026-12-03):** real photos for Discover, Deeper and Review where possible (ChatGPT pictures are acceptable when no real one fits). Diagrams are AI-generated in the batch 3 style: between realistic and cartoon, not hyper-realistic. Every real-photo slot gets **at least 3 options** to choose from in `/_review` (D32).

**How it works:** option 1 for each slot goes into the draft through `pnpm media:add`, with its credit and alt text filled in. All options, option 1 included, are saved in `.media-candidates/<lesson>/` (git-ignored) with `candidates.json`. To switch to another option, pick it in `/_review`, then press **Images checked**.

## Still to do (0 trails)

None.

## Done

### Dinosaurs in Brazil (2026-12-04, waiting for review)

All 18 photo slots have 3 options. Real fossils and museum mounts come from Wikimedia Commons (public domain, CC0, CC BY and CC BY-SA, with each creator credited); museum skeletons, herons and feathers come from Pexels (Pexels License). The six diagrams are ChatGPT pictures.

| Lesson                    | Discover (option 1)                               | Deeper (option 1)                  | Review (option 1)                                     | Why the Review picture gives nothing away |
| ------------------------- | ------------------------------------------------- | ---------------------------------- | ----------------------------------------------------- | ----------------------------------------- |
| `oldest_dinosaurs_brazil` | Rock block holding Buriolestes, Rio Grande do Sul | Painting of Gnathovorax            | Palaeontologist examining a reptile skeleton (Mexico) | No state, age or place                    |
| `dinosaur_colors`         | Sinosauropteryx fossil with feather traces        | Psittacosaurus with preserved skin | Allosaurus skeleton                                   | Bones only: no pigment or colour          |
| `dinosaur_extinction`     | T. rex skeleton                                   | Chicxulub crater relief map        | Fossil skull on rock                                  | No asteroid or birds                      |
| `birds_are_dinosaurs`     | Great blue heron, California                      | Berlin Archaeopteryx               | Wing feathers close-up                                | No family tree or T. rex                  |
| `terror_bird`             | Paraphysornis skeleton, Museu Nacional            | Painting of Paraphysornis          | Red-legged seriema walking                            | No size or flight                         |
| `araripe_fossils`         | Fossil giant water bug, Chapada do Araripe        | Fossil guitarfish (Iansan)         | Vinctifer fossil fish                                 | No basin name or pterosaur                |

**Points to check:**

- Low resolution (under 1000 px on the short side): `oldest_dinosaurs_brazil` Discover 3 and Deeper 3, `dinosaur_colors` Discover 3, and `terror_bird` Deeper 2 and 3. They're kept as options because no better free photos were found.
- Not from Brazil, and said in the alt: `oldest_dinosaurs_brazil` Discover 2 (Herrerasaurus) and Deeper 2 (Herrerasaurus and Eoraptor in a Utah museum, with small labels in the case). Both are Argentine early dinosaurs.
- Artist's reconstructions, not photos: `oldest_dinosaurs_brazil` Deeper 1 (Gnathovorax) and `terror_bird` Deeper 1 (Paraphysornis). Each alt says "painting".
- Cropped from a two-panel figure: `dinosaur_colors` Deeper 1 shows only the photo panel of the Psittacosaurus figure. `dinosaur_extinction` Deeper 1 shows only the top panel of the Chicxulub image.
- `terror_bird` Discover 1's Commons title doesn't name the species. Its Commons category ("Paraphysornis fossils") confirms it.
- `dinosaur_colors` Deeper 2 shows small museum labels on the slab.
- Species and places in the Pexels alts follow Pexels' own captions.

### Weather and our planet (2026-12-04, waiting for review)

All 18 photo slots have 3 options. Most are from Pexels (Pexels License). The `earth_seasons` Review photos (Apollo 17, Apollo 8 Earthrise, Blue Marble) and the Hurricane Catarina photos in `brazil_hurricanes` are NASA public-domain images from Wikimedia Commons. The six diagrams are ChatGPT pictures.

| Lesson              | Discover (option 1)                                | Deeper (option 1)                       | Review (option 1)          | Why the Review picture gives nothing away |
| ------------------- | -------------------------------------------------- | --------------------------------------- | -------------------------- | ----------------------------------------- |
| `sky_blue`          | Bright blue sky with clouds                        | Orange and red sunset                   | Large white cloud          | No light path or sunset                   |
| `earth_seasons`     | Maple in autumn colour                             | Rio beach with Sugarloaf                | Whole Earth from Apollo 17 | No axis, Sun or seasons                   |
| `brazil_hurricanes` | Hurricane Catarina off southern Brazil (NASA Aqua) | Catarina's eye from the ISS             | Calm ocean at twilight     | No storm or winds                         |
| `el_nino_brazil`    | Cracked dry earth in Brazil                        | House almost under floodwater in Brazil | Umbrellas on a wet street  | No ocean, map or region                   |
| `clouds_float`      | Puffy cumulus cloud                                | Cumulus seen from above                 | Kites in a clear sky       | No clouds, droplets or rain               |
| `lightning_forms`   | Lightning bolt at night                            | Lightning over a town                   | Storm clouds over farmland | No lightning, ice or charge               |

**Points to check:**

- `brazil_hurricanes` Deeper option 1's Commons "author" field holds only a caption, so the credit is taken from it: "NASA Johnson Space Center, Earth Observations Laboratory (ISS008-E-19646)". Discover option 2 is in Tennessee, and Deeper option 3 (palms in a storm) has no known location.
- `earth_seasons` Review option 2 (Earthrise) is cropped tighter so Earth isn't a dot; it is 1600 px wide.
- The `el_nino_brazil` diagram shows faint country borders, although the prompt asked for none. There is no text.
- The `earth_seasons` diagram's continents stay upright while the axis tilts. The tilt and the season scenes agree.

### Brazil's landscapes (2026-12-04, waiting for review)

All 18 photo slots have 3 options. Most are from Pexels (Pexels License). The `pororoca` photos and two `amazon_no_bridge` Deeper photos are from Wikimedia Commons (public domain, CC0, CC BY and CC BY-SA, with real credits). The six diagrams are ChatGPT pictures.

| Lesson                 | Discover (option 1)                            | Deeper (option 1)                       | Review (option 1)                    | Why the Review picture gives nothing away |
| ---------------------- | ---------------------------------------------- | --------------------------------------- | ------------------------------------ | ----------------------------------------- |
| `sugarloaf_formation`  | Sugarloaf rising from the bay                  | Sugarloaf and Urca Hill with a sailboat | Rio coastline from a hilltop         | No volcano or erosion                     |
| `lencois_lagoons`      | Blue lagoon between white dunes                | Turquoise lagoon beside a dune          | Dry rippled dunes                    | No water, rain or season                  |
| `brazil_earthquakes`   | Snowy Andes near Cusco, Peru                   | Rolling green hills in Brazil           | Ipanema and the Rio skyline          | No plates, faults or tremors              |
| `amazon_flying_rivers` | Mist over Brazilian forest at dawn             | Mist over rainforest hills, Guarujá     | Raindrops on a window                | No forest, vapour or wind                 |
| `pororoca`             | The real pororoca on the Araguari River (USGS) | Qiantang tidal bore, China              | Wooden boat on a calm river, Paraíba | Calm water: no tide or wave               |
| `amazon_no_bridge`     | Boat on the Rio Negro at Manaus                | Rio Negro Bridge at Manaus              | Riverboats at a Manaus dock          | No bridge in frame                        |

**Points to check:**

- `pororoca`: only Discover option 1 shows the real pororoca (a USGS aerial photo of the Araguari River). No free photo of it close up was found, so Discover 2–3 and all three Deeper options are tidal bores in China (Qiantang) and Canada (Petitcodiac); each alt names the country.
- `amazon_no_bridge` Review option 3 is cropped so the bridge (the quiz answer) is out of frame. The Deeper options all show the Rio Negro Bridge, which crosses a tributary, as the lesson explains.
- `brazil_earthquakes` Discover options are the Andes in Peru, on purpose: the lesson contrasts them with Brazil.
- `amazon_flying_rivers` Discover option 3 is in the Peruvian Amazon foothills; the alt says so.
- `sugarloaf_formation` Review option 3 shows Sugarloaf from the air. It names no rock type or process, but swap it if a question asks which mountain it is.

### Life in the ocean (2026-12-04, waiting for review)

All 15 photo slots have 3 options. Most are from Pexels (Pexels License); `deep_sea_glow` Deeper uses NOAA deep-sea photos and `challenger_deep` Deeper uses the Trieste and Deepsea Challenger from Wikimedia Commons (public domain and CC BY-SA). The five diagrams are ChatGPT pictures.

| Lesson                   | Discover (option 1)                     | Deeper (option 1)                        | Review (option 1)          | Why the Review picture gives nothing away |
| ------------------------ | --------------------------------------- | ---------------------------------------- | -------------------------- | ----------------------------------------- |
| `why_sea_salty`          | Blue and white ocean waves              | River winding across sand to the sea     | Seashells at low tide      | No rivers, rocks or evaporation           |
| `sea_turtle_natal_beach` | Sea turtle in turquoise water           | Hatchling heading for the waves          | Tropical beach with palms  | No turtles, nests or magnetic cues        |
| `deep_sea_glow`          | Glowing blue plankton in waves at night | NOAA deep-sea jellyfish                  | Dark blue water from above | No animals or light                       |
| `challenger_deep`        | Sunlight fading into deep blue          | Bathyscaphe Trieste before its 1960 dive | Calm ocean horizon         | Surface only: no trench, depth or place   |
| `seafloor_moon_mapping`  | Full moon                               | Ship crossing the ocean from above       | Coral reef                 | No maps, ships or percentages             |

**Points to check:**

- `deep_sea_glow` Discover option 3 is aquarium jellyfish lit by lamps, not their own light; the alt says so. Options 1 and 2 are real glowing plankton at the shore.
- `challenger_deep` Discover option 3 has no known location and may not be the sea. Deeper option 3 (Deepsea Challenger) shows the sub's own name and warning markings.
- `why_sea_salty` Deeper options 2 and 3 are in Malaysia and the Faroe Islands (any river meeting the sea fits the lesson).
- The `deep_sea_glow` diagram's inset uses a small "+" between the two molecules.

### Plants are smarter (2026-12-04, waiting for review)

All 15 photo slots have 3 options, all from Pexels (Pexels License). The five diagrams are ChatGPT pictures. I checked each Amazon photo's location on its Pexels page and replaced two that had none.

| Lesson                     | Discover (option 1)               | Deeper (option 1)                | Review (option 1)                   | Why the Review picture gives nothing away |
| -------------------------- | --------------------------------- | -------------------------------- | ----------------------------------- | ----------------------------------------- |
| `plants_airborne_warnings` | Caterpillars eating a leaf        | Green tomatoes on the vine       | Creeper leaves against dark foliage | No insects, chemicals or neighbours       |
| `water_up_tree`            | Looking up a tall pine            | Sunlight through feathery leaves | Path through a summer forest        | No leaves up close, tubes or water        |
| `autumn_leaf_colors`       | Yellow maple leaves on the ground | Red maple leaves against the sky | Road through an autumn forest       | No pigments or leaf close-ups             |
| `sunflowers_follow_sun`    | Sunflower under a blue sky        | Field of sunflowers              | Honeybee on yellow flowers          | No sunflowers, sun or direction           |
| `amazon_lungs_myth`        | Giant water lilies near Manaus    | Boat on the Amazon in Peru       | Green leaves in the rain            | No forest, oxygen or animals              |

**Points to check:**

- `amazon_lungs_myth` Discover option 3 is in the Colombian Amazon (Putumayo) and Deeper option 1 in the Peruvian Amazon; the others are in Brazil.
- `sunflowers_follow_sun` Discover photos are close-ups with no sky direction, so none of them hints at east or west.

### Food, caffeine, sleepiness (2026-12-03, waiting for review)

All 15 photo slots have 3 options, all from Pexels (Pexels License). The five diagrams are ChatGPT pictures.

| Lesson                | Discover (option 1)               | Deeper (option 1)                       | Review (option 1)               | Why the Review picture gives nothing away |
| --------------------- | --------------------------------- | --------------------------------------- | ------------------------------- | ----------------------------------------- |
| `caffeine_adenosine`  | Cup of coffee by a window         | Espresso pouring into a small glass jug | Roasted coffee beans on white   | No receptors, sleep or alertness          |
| `coffee_tolerance`    | Orange mug on a desk              | Rows of paper cups of coffee            | Cappuccino in a blue cup        | No dose, effect or habit                  |
| `eight_glasses_water` | Glass of water by a turquoise sea | Watermelons cut open at a market        | Water splash on blue            | No fruit, drinks or amounts               |
| `sugar_kids_hyper`    | Girl looking at a birthday cake   | Children running in a playground        | Colourful sweets close up       | No children or behaviour                  |
| `sleepy_after_lunch`  | Woman yawning at work             | Waiter carrying plates of food          | Empty office in afternoon light | No food or meal                           |

**Points to check:**

- `sugar_kids_hyper` Review option 3 is a bowl of a well-known brand of chocolate sweets; I put it last because of that.
- `coffee_tolerance` Discover option 2 shows a branded computer mouse (no logo visible).
- `sleepy_after_lunch` Review option 2 is a home office with framed pictures; option 3 is a building wall with air conditioners, a looser fit.

### Germs and immune system (2026-12-03, waiting for review)

All 9 photo slots have 3 options, all from Pexels (Pexels License). The three diagrams are ChatGPT pictures.

| Lesson                | Discover (option 1)                | Deeper (option 1)                        | Review (option 1)              | Why the Review picture gives nothing away |
| --------------------- | ---------------------------------- | ---------------------------------------- | ------------------------------ | ----------------------------------------- |
| `soap_virus_envelope` | Hands covered in lather            | Soap foam bubbles close up               | Stack of handmade soap bars    | No virus, coat or rinsing                 |
| `why_fever`           | Woman on a sofa with a thermometer | Boy with a thermometer (black and white) | Coffee cup beside red knitting | No brain, thermostat or germs             |
| `winter_colds`        | Boy in a red hood with a tissue    | Friends close together at a café window  | Quiet snowy street             | Snow only, no virus or indoor crowd       |

**Points to check:**

- `winter_colds` Deeper option 3 and Review option 2 show readable shop or street signs.
- `why_fever` Deeper options 1 to 3 all show sick children; option 3 is a mother at the bedside.

### Your senses, up close (2026-12-03, waiting for review)

All 12 photo slots have 3 options, all from Pexels (Pexels License). The four diagrams are ChatGPT pictures.

| Lesson                      | Discover (option 1)           | Deeper (option 1)           | Review (option 1)              | Why the Review picture gives nothing away   |
| --------------------------- | ----------------------------- | --------------------------- | ------------------------------ | ------------------------------------------- |
| `more_than_five_senses`     | Slackliner against a blue sky | Yoga balance pose in a park | Sand trickling through fingers | Touch only, no balance or body-position cue |
| `cold_food_bland`           | Woman in red blowing her nose | Woman smelling a hot drink  | Steam over a bowl of soup      | No nose, tongue or senses                   |
| `inverted_color_experience` | Spray paint cans from above   | Brown eye close-up          | Watercolour box with swatches  | No people or vision tests                   |
| `carrots_night_vision`      | Heap of orange carrots        | Misty street at night       | Gloved hands planting lettuce  | No carrots, eyes or darkness                |

**Points to check:**

- `carrots_night_vision` Deeper option 2 has a readable shop sign.
- `carrots_night_vision` diagram: the person with the carrot pile looks like the same young man; the point (no extra night vision) still reads.
- `cold_food_bland` Discover options 1 and 3 come from Pexels photos titled "crying woman"; in the crops they read as blowing the nose or holding a tissue.

### Brain myths (2026-12-03, waiting for review)

All 15 photo slots have 3 options, from Pexels (Pexels License) except two `adult_human_neurogenesis` Discover options from Wikimedia Commons (Jason Snyder, CC BY 2.0). The five diagrams are ChatGPT pictures.

| Lesson                     | Discover (option 1)                | Deeper (option 1)               | Review (option 1)               | Why the Review picture gives nothing away |
| -------------------------- | ---------------------------------- | ------------------------------- | ------------------------------- | ----------------------------------------- |
| `left_right_brain_myth`    | Grey brain model on black          | Sheets of brain scans           | Hand writing in a notebook      | No brain or sides shown                   |
| `mozart_babies_myth`       | Baby in white headphones           | Sheet music on an organ         | Violinists in an orchestra      | No babies, students or puzzles            |
| `learning_styles_myth`     | Young man studying his papers      | Teacher at a whiteboard diagram | Coloured pencil tips            | No learners or lessons                    |
| `adult_human_neurogenesis` | Four-week-old neurons (microscope) | Older man with a tablet         | Older woman painting on a beach | No brain or region shown                  |
| `brain_training_transfer`  | Young man playing a phone game     | Wooden brain-teaser puzzles     | Two chess pieces                | No score or training shown                |

**Points to check:**

- `adult_human_neurogenesis` Discover options 1 and 2 are research images from animal brains, not human ones; the lesson is about humans. Option 3 is a plain microscope.
- `left_right_brain_myth` Deeper option 3 shows small on-screen interface text.
- `brain_training_transfer` Discover option 3 is a recognisable handheld console (no logo visible).

### Sleep and dreams (2026-12-03, waiting for review)

All 15 photo slots have 3 options, all from Pexels (Pexels License). The five diagrams are ChatGPT pictures.

| Lesson              | Discover (option 1)                       | Deeper (option 1)                               | Review (option 1)                   | Why the Review picture gives nothing away       |
| ------------------- | ----------------------------------------- | ----------------------------------------------- | ----------------------------------- | ----------------------------------------------- |
| `why_we_dream`      | Woman with curly hair asleep              | Young woman asleep in white sheets              | Billowing clouds in warm light      | Dreamy mood only, no theory                     |
| `sleep_paralysis`   | Woman lying still in bed                  | Black-and-white bedroom, light through curtains | Bedroom with a glowing bedside lamp | No person or "presence"                         |
| `hypnic_jerks`      | Woman drowsy on a sofa                    | Older man dozing by a train window              | White pillows and bedding           | No person or movement                           |
| `wake_sleepwalker`  | Long dark corridor, red lights at the end | Stone stairs fading into darkness               | Unmade bed by a window              | No stairs or hazards (the quiz asks about them) |
| `sleep_loss_hunger` | Woman searching the fridge at night       | Person eating pizza in bed                      | Bedside alarm clock and lamp        | No food or hunger                               |

**Points to check:**

- `wake_sleepwalker` Discover option 1 is credited to the photographer's Pexels display name, ". what". Option 3 has a figure-like shadow and feels eerie, so it is last.
- `sleep_paralysis` Discover options 1 and 2 are from the same photographer (cottonbro studio).
- `sleep_loss_hunger` Discover option 3 (feet in a decorated fridge) is playful and less clear.

### Thinking traps (2026-12-03, waiting for review)

All 18 photo slots have 3 options, all from Pexels (Pexels License). The six diagrams are ChatGPT pictures.

| Lesson                       | Discover (option 1)                      | Deeper (option 1)                 | Review (option 1)                    | Why the Review picture gives nothing away |
| ---------------------------- | ---------------------------------------- | --------------------------------- | ------------------------------------ | ----------------------------------------- |
| `first_price_anchor`         | Blank price tag on a red garment         | Arcade prize wheel                | Fruit and vegetable market stall     | No anchor or comparison shown             |
| `loss_aversion_context`      | Hand holding up two coins                | Hand holding a coin over grass    | Two wooden dice                      | Chance only, no gain or loss              |
| `confirmation_bias_evidence` | Older man reading a newspaper on a train | Magnifying glass over a book page | Library shelves                      | No search or evidence shown               |
| `sunk_cost_trap`             | Cinema ticket and popcorn                | Empty red theatre seats           | Crowd at a night concert             | No ticket or choice shown                 |
| `scarcity_messages`          | Shopper reaching for a supermarket shelf | Half-empty supermarket shelves    | Woman with shopping bags in a street | No stock levels or messages               |
| `placebo_pain`               | Hands holding red and white capsules     | Pills spilling from a pill bottle | Doctor with a stethoscope            | No pills or trial groups                  |

**Points to check:**

- `first_price_anchor` Review options 2 and 3 and Deeper option 3 show small market price signs; they hint at prices, not at the answer.
- `sunk_cost_trap` Discover 2 and all three Deeper options are from the same theatre series (Tima Miroshnichenko).
- `loss_aversion_context` Deeper option 2 (poker chips) has a casino feel.

### Stars and black holes (2026-12-03, waiting for review)

All 15 photo slots have 3 options, from Wikimedia Commons: Webb, Hubble, ESO and NASA pictures plus a few by photographers (licences in each credit; several are CC BY 4.0 or CC BY-SA 4.0). The five diagrams are ChatGPT pictures.

| Lesson                  | Discover (option 1)               | Deeper (option 1)                     | Review (option 1)              | Why the Review picture gives nothing away   |
| ----------------------- | --------------------------------- | ------------------------------------- | ------------------------------ | ------------------------------------------- |
| `black_hole`            | First black hole image, M87 (EHT) | NASA simulation of a black hole (SVS) | M87 galaxy and its jet, Hubble | No event horizon or orbit shown             |
| `stars_twinkle`         | Milky Way over the Atacama (ESO)  | Laser guide star at Paranal (ESO)     | Star trails over Kitt Peak     | Trails come from Earth turning, not the air |
| `made_of_stardust`      | Pillars of Creation, Webb         | Crab Nebula, Webb (CC BY)             | Cosmic Cliffs, Webb            | A star nursery, not an exploding star       |
| `seeing_starlight_past` | Alpha Centauri (ESO, CC BY)       | Webb's First Deep Field               | Pleiades cluster               | No distance or travel time shown            |
| `expanding_universe`    | Hubble Ultra Deep Field           | Stephan's Quintet, Webb               | Pinwheel Galaxy (CC BY)        | One galaxy alone, no redshift               |

**Points to check:**

- `black_hole` Discover option 3 and Deeper option 1 are a NASA computer simulation, not a photo; the alt text says so.
- `made_of_stardust` Discover option 2 (Cas A) is a square picture at the top of the card with plain black below it.
- `expanding_universe` Review option 3 (Sombrero in infrared) has a red ring of dust that could make someone think of redshift; it is option 3 for that reason.
- `seeing_starlight_past` Deeper option 3 is 1026 px wide, slightly under the 1200 target.
- Several sources appear in two slots (Crab, Cas A, Andromeda, the deep fields), framed differently.

### Living in space (2026-12-03, waiting for review)

All 15 photo slots have 3 options. Every photo is from the NASA Image and Video Library (public domain), credited to the astronaut who took it where NASA names one. The five diagrams are ChatGPT pictures.

| Lesson                  | Discover (option 1)                       | Deeper (option 1)                      | Review (option 1)                     | Why the Review picture gives nothing away |
| ----------------------- | ----------------------------------------- | -------------------------------------- | ------------------------------------- | ----------------------------------------- |
| `astronauts_float`      | Reid Wiseman in the Cupola, toy giraffe   | Randy Bresnik dwarfed by solar arrays  | Soccer ball floating in the Cupola    | Shows floating, not why it happens        |
| `space_effects_on_body` | Jasmin Moghbeli on the treadmill          | Luca Parmitano on the treadmill        | City lights and aurora at night       | Nothing about the body                    |
| `astronauts_taller`     | Mark Lee's height measured on the shuttle | Helicopter leaving for a Soyuz landing | Soyuz undocking over snowy mountains  | No spine or measuring                     |
| `astronauts_sleep`      | Samantha Cristoforetti in her crew cabin  | Orbital sunrise over Earth's edge      | Scott Tingle repairing a camera light | No sleeping bag or sunrise                |
| `eating_in_space`       | Robert Behnken with a floating tortilla   | Terry Virts' tortilla "cheeseburger"   | Rick Mastracchio with floating fruit  | No bread, tortillas or crumbs             |

**Points to check:**

- `astronauts_float` Review option 2 is a US flag, which may feel too national for the app; option 1 is neutral.
- `eating_in_space` Deeper option 1 is the same photo as Discover option 2, framed wider.
- Several NASA photos had their photo-number strip cropped off the bottom.
- Some Soyuz shots were taken through a window and have dark corners (`astronauts_taller` Deeper 2, Review 2).

### Solar system's strangest (2026-12-03, waiting for review)

All 18 photo slots have 3 options. Most are NASA or ESA photos from Wikimedia Commons (public domain unless noted). The six diagrams are ChatGPT pictures.

| Lesson                      | Discover (option 1)                       | Deeper (option 1)                                 | Review (option 1)                | Why the Review picture gives nothing away |
| --------------------------- | ----------------------------------------- | ------------------------------------------------- | -------------------------------- | ----------------------------------------- |
| `venus_hotter_than_mercury` | Venus's clouds, Mariner 10                | Maat Mons radar view (heights ×10)                | Mercury, MESSENGER               | Shows Mercury, a wrong answer, not Venus  |
| `water_on_mars`             | Ice-filled Korolev crater (ESA, CC BY-SA) | Kodiak delta butte, Perseverance                  | Curiosity selfie at Namib Dune   | No ice, rivers or water traces            |
| `saturn_rings`              | Saturn's sunlit side, Cassini 2004 mosaic | Natural-colour ringlets, Cassini (Justin Cowart)  | Titan in front of Saturn         | Rings edge-on, no particles               |
| `life_on_europa`            | Europa's cracked ice, Galileo             | Ice rafts, Galileo                                | Jupiter and moons, Voyager 1     | Europa only as a dot                      |
| `pluto_dwarf_planet`        | Pluto in natural-looking colour           | Pluto's blue haze ring, New Horizons              | Charon                           | No orbit or neighbourhood                 |
| `sun_size`                  | Sun with sunspots, SDO (CC BY)            | Surface cells "the size of Texas", Inouye (CC BY) | Sunspot close-up, Inouye (CC BY) | No size or mass comparison                |

**Points to check:**

- The Venus radar views have heights exaggerated (10× and 22.5×) and simulated colour; the alt text says they are computer-generated.
- The Discover caption on the SDO Sun was painted out in black.
- The SDO gold Sun (Discover option 3) is cropped to fill the card, because its glow runs off the square frame.
- Mars Discover option 3 is 1013 px wide, slightly under the 1024 target.
- The Sun diagram's Earths come to about 100 across the Sun, not quite the true 109. It took three tries to get that close.
- `saturn_rings` Discover and Deeper were replaced on 2026-12-04 at the founder's request. The old Discover options showed a small planet in a lot of black, and the old Deeper options were whole-planet views again. Discover is now three tall crops: two Cassini mosaics, plus Hubble with an ultraviolet aurora laid over it (a montage; 954 px wide). Deeper is now ring close-ups: Cassini ringlets in natural colour (processed by Justin Cowart), the B ring from the Grand Finale, and translucent ring arcs. A fourth Deeper option is a ChatGPT illustration of the ice pieces up close, because no camera can show the particles. The first version made the planet look like Jupiter and the ice look like rocks on the ground, so it was redone in the same chat.
