# Trail menu, batch 4 (proposed 2026-12-01)

**How to use:** tick `[x]` the trails and lessons you like, then tell me. Untick a lesson to drop it, and write a note after any line to change it. Trails are broad on purpose. Each lesson shows the question and the expected answer, which a writer keeps only if sources support it. _(verify)_ marks facts I'm not yet sure of.

**Counts:** Technology 4 trails and Art & Music 4 (both new topics), plus 2 for each other topic except History: 18 trails, 108 lessons. Spares and the open questions at the bottom add more. That's more than one batch (batch 3 was 36 lessons), so what you tick can be split into batch 4 and batch 5.

**Already covered (left out to avoid repeats):** Tupi words, Arabic numerals, Latin to Portuguese, the existing myths lessons (microwaves, blue blood, knuckles, lightning) and the memory and attention lessons.

---

## Your decisions (2026-12-02)

- **Picks are by lesson.** Each trail with a ticked lesson is in, keeping only the ticked lessons. The trail boxes stay empty. 119 lessons are picked: 98 in the main menu and 21 in the spare trails (ticked 2026-12-02).
- **Short trails are fine.** Internet, Machines and Why music moves us (2 lessons each) and Germs (3) stay as they are. None of the extra lessons marked **NEW** were picked, but they and the other unticked lessons stay available as spares.
- **Society & Culture is a new topic** (Option A). It holds Money, Words and Heists.
- **Batteries cover phones, laptops and electric cars.** The lesson becomes "Why do batteries wear out?"
- **The colour lesson is headed "Could someone's blue be someone else's yellow?"** That's the main heading on its Discover picture. See trail 9.
- **Split into two batches** (see below). All four spare trails go in batch 4.
- **Content size step 2 (D16) comes before batch 4 is published.** Lesson text will load when a lesson opens, not on the first visit. Writing can start before it's done: the budget only counts published lessons.
- **Living in space revision (2026-12-03):** Drop `brazilian_in_space`, which duplicates the published `marcos_pontes` lesson. The trail ends with `eating_in_space` at five lessons; its link to `cluster_brazil_in_space` stays. No replacement is planned. Batch 4 now has 72 lessons (118 picks across batches 4 and 5).
- **Discover headlines and card text written (2026-12-03).** Claude added `cardText` to all 144 batch 4 variants, using only facts already in each lesson's verified card body. Two titles were sharpened (slugs unchanged): the pororoca lesson is now "How can a wave travel up a river?" and the sleep paralysis lesson "Why do you sometimes wake up unable to move?".

### Batch 4 and batch 5

| Batch | What                                                                                                                                                                                                                                     | Lessons      |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| **4** | Every trail in an existing topic: Senses, Germs, Plants, Dinosaurs, Thinking traps, Sleep, Solar system, Stars, Landscapes, Weather, plus spare trails A–D (Food & caffeine, Life in the ocean, Brain myths, Living in space): 14 trails | 52 + 20 = 72 |
| **5** | The 3 new topics (Technology, Art & Music, Society & Culture): 9 trails, after the app change that adds them                                                                                                                             | 46           |

Batch 4 needs no app change. Writing can start now; publishing waits for step 2.

---

## Writer and verifier handoff (batch 4)

Codex runs batch 4's writer and verifier sessions (founder, 2026-12-02). The founder approved the lessons by ticking them, so a writer session **skips [WRITER.md](WRITER.md) §1** and starts each trail at §2 (sources). Follow `CLAUDE.md` and WRITER.md, with the changes below. Batch 5 is **not** part of this handoff.

### Scope

- **Ticked `[x]` lessons only**, in the 14 batch 4 trails listed under "Order". Ignore unticked lessons, lessons marked **NEW** and every batch 5 trail.
- Write each lesson in full, in both locales, per WRITER.md §2–5: `concept.json`, `variant.<locale>.json`, `quiz.<locale>.json`, and the trail's `content/drafts/clusters/<cluster>.json`.
- **Leave `cardText` out.** Claude writes the Discover headline and card text after verification. Use the lesson's menu question as a working `title` (and its slug); Claude may sharpen it.
- **Exception:** trail 9's colour lesson keeps the title "Could someone's blue be someone else's yellow?" Its body follows the note on that line: the inverted-spectrum puzzle is an open question, never a fact.
- **No pictures:** don't run `pnpm media:add` and don't add `media` entries. Set `heroMedia` to `fixture` as WRITER.md describes.
- Everything stays a draft (`reviewStatus`/`publicationStatus: "draft"`, `contentLicense: "pending"`).

### How to run it

- Branch `content/batch-4`, from `main`. Commit each trail on its own, e.g. `content(batch-4): draft Thinking traps trail (write-v1)`. **Never push** without the founder's OK.
- Cluster IDs and topics are in the table under "Order". Lesson keys are snake_case and named by the writer; concept IDs are `concept_<key>`, with `clusterOrder` in menu order.
- The answer after each question is the expected finding, not a fact to copy: write only what the saved snapshots support. Items marked _(verify)_ are unconfirmed. **If a lesson can't be sourced well, or the sources say something different, stop and ask the founder**; don't quietly change or drop the lesson.
- Watch for overlap with published lessons, for example lightning (Everyday science myths) and memory or attention (Brain). `pnpm content:dedupe` flags near-duplicates; ask the founder about any it finds.
- "Two sources" means two different publishers (`highStakes: true`). `reviewAfter` marks lessons whose facts will date.
- Some Cloudflare-protected sites can't be fetched from this machine; choose sources that fetch.
- Run `pnpm content:check-drafts` and `pnpm content:dedupe` before each commit and fix every error.
- Verification is a **separate, new session** per trail ([VERIFIER.md](VERIFIER.md)) that hasn't seen the writer's session.

### Order

| #   | Trail                         | Cluster ID                     | Topic              | Lessons |
| --- | ----------------------------- | ------------------------------ | ------------------ | ------- |
| 1   | 13. Thinking traps            | `cluster_thinking_traps`       | `brain`            | 6       |
| 2   | 14. Sleep and dreams          | `cluster_sleep_and_dreams`     | `brain`            | 5       |
| 3   | C. Brain myths                | `cluster_brain_myths`          | `brain`            | 5       |
| 4   | 15. Solar system's strangest  | `cluster_solar_system_strange` | `space`            | 6       |
| 5   | 16. Stars and black holes     | `cluster_stars_and_universe`   | `space`            | 5       |
| 6   | D. Living in space            | `cluster_living_in_space`      | `space`            | 5       |
| 7   | 9. Your senses, up close      | `cluster_senses_up_close`      | `body`             | 4       |
| 8   | 10. Germs and immune system   | `cluster_germs_immune`         | `body`             | 3       |
| 9   | A. Food, caffeine, sleepiness | `cluster_food_caffeine`        | `body`             | 5       |
| 10  | 11. Plants are smarter        | `cluster_smart_plants`         | `nature`           | 5       |
| 11  | 12. Dinosaurs in Brazil       | `cluster_dinosaurs_brazil`     | `nature`           | 6       |
| 12  | B. Life in the ocean          | `cluster_ocean_life`           | `nature`           | 5       |
| 13  | 17. Brazil's landscapes       | `cluster_brazil_landscapes`    | `everyday_science` | 6       |
| 14  | 18. Weather and our planet    | `cluster_weather_planet`       | `everyday_science` | 6       |

Total: 73 lessons. Trails under 5 lessons are accepted (the validator only warns).

---

## Spare trails A–D (batch 4, picked 2026-12-02)

Your picks from the four spare trails.

- [ ] **A. Food, caffeine and sleepiness** (Comida, cafeína e sono) · Body
  - [x] How does caffeine keep you awake? It blocks adenosine, a chemical that builds up during the day and makes you sleepy.
  - [x] Why does daily coffee stop working as well? Tolerance: the brain adapts, so the same dose does less _(verify)_.
  - [x] Do you really need 8 glasses of water a day? There's no fixed rule: food and other drinks count, and thirst is a good guide for healthy people _(verify)_.
  - [x] Does sugar make kids hyper? Studies find no effect; parents who expect it tend to see it.
  - [ ] Why do we get hungry? Hormones such as ghrelin rise when the stomach is empty and signal the brain.
  - [x] Why do we get sleepy after lunch? The body clock has a natural early-afternoon dip; a big meal may add to it _(verify)_.

- [ ] **B. Life in the ocean** (A vida no oceano) · Nature
  - [x] Why is the sea salty? Rivers carry minerals from rocks into the sea; water evaporates and the salt stays.
  - [ ] Why do humpback whales come to Abrolhos? They swim from cold Antarctic feeding waters to warm, shallow water off Bahia to breed and give birth _(verify)_.
  - [x] How do sea turtles find the beach where they hatched? They seem to use Earth's magnetic field; Projeto TAMAR protects nests on Brazil's coast _(verify)_.
  - [x] Why do deep-sea animals glow? Bioluminescence: light made by a chemical reaction, used to hunt, hide and signal.
  - [x] How deep is the deepest point in the ocean? The Challenger Deep in the Mariana Trench, about 11 km down _(verify)_.
  - [x] Is less of the ocean floor mapped than the Moon's surface? Only part of the seafloor is mapped in detail _(verify the share)_.

- [ ] **C. Brain myths** (Mitos sobre o cérebro) · Brain
  - [ ] Do we use only 10% of our brain? No: brain scans show activity all over the brain.
  - [x] Are people "left-brained" or "right-brained"? No: the two halves specialise a little, but everyone uses both.
  - [x] Does listening to Mozart make babies smarter? No: the 1993 study tested adults and found only a brief effect _(verify)_.
  - [x] Do we learn best in our own "learning style"? There's no good evidence that matching lessons to a style helps.
  - [x] Can adults grow new brain cells? Scientists still disagree about whether this happens in humans _(verify)_.
  - [x] Do brain-training games make you smarter? You get better at the games, but there's little evidence the gain carries over _(verify)_.

- [ ] **D. Living in space** (Vivendo no espaço) · Space
  - [x] Why do astronauts float? They're falling around Earth along with the station; gravity up there is still about 90% of Earth's _(verify)_.
  - [x] What does space do to the body? Bones and muscles weaken, fluids shift towards the head and eyesight can change.
  - [x] Why do astronauts come back taller? Without gravity the spine stretches out by a few centimetres _(verify)_.
  - [x] How do astronauts sleep? In sleeping bags fixed to the wall, with about 16 sunrises a day.
  - [x] How do you eat in space? Crumbs float into equipment, so bread is swapped for tortillas and salt and pepper come as liquids _(verify)_.
  - [ ] Has a Brazilian been to space? Dropped 2026-12-03 because the published `marcos_pontes` lesson already covers it.

---

## Technology (new topic)

- [ ] **1. Inside your phone** (Por dentro do seu celular)
  - [x] How does GPS know where you are? It times signals from at least four satellites; their clocks need relativity corrections.
  - [x] How does a touchscreen feel your finger? Your finger disturbs an electric field in a grid, which is why most gloves don't work.
  - [] How does a tiny phone camera take such good photos? It shoots several frames and combines them in software.
  - [x] How does your phone recognise your face? It maps your face (some phones use infrared dots for depth) and compares it with a copy stored on the phone.
  - [x] Why do batteries wear out (phones, laptops, electric cars)? Side reactions inside lithium-ion cells slowly use up lithium; heat and full charges speed it up.
  - [ ] Why does your phone get hot? Chips and the battery turn energy into heat, and phones slow themselves down to cool off.

- [ ] **2. How the internet works** (Como a internet funciona)
  - [x] How does the internet cross the ocean? Through fibre-optic cables on the seabed; Fortaleza is a major landing point _(verify)_.
  - [ ] What happens when you type a website's address? DNS servers, a kind of phone book, return the site's numeric address.
  - [x] How does Wi-Fi send data through the air? Radio waves carry bits by changing their shape very quickly.
  - [] Why is "the cloud" actually on the ground? It runs in huge data centres that use a lot of electricity and water.
  - [] How does Pix move money in seconds? A Central Bank system settles payments between banks instantly, 24/7 (since November 2020).
  - [] Why does a scratched QR code still work? It stores extra data for error correction; invented by Denso Wave in 1994.
  - [] _Optional, sensitive:_ How does Brazil's electronic voting machine work? Strictly how it works: offline, in use since 1996, prints a tally _(verify)_.
  - [ ] **NEW:** How do messaging apps keep your chats private? End-to-end encryption scrambles each message with keys that only the two phones hold.
  - [ ] **NEW:** Why is a long password safer than a short, complicated one? Every extra character multiplies the number of guesses needed.
  - [ ] **NEW:** Why is Wi-Fi weaker in some rooms? Walls, metal and water (people included) absorb or block the radio waves.
  - [ ] **NEW:** What do 4G and 5G mean? They're generations of mobile networks; 5G uses more radio frequencies to carry more data _(verify)_.

- [ ] **3. How everyday machines work** (Como funcionam as máquinas do dia a dia)
  - [x] How does a fridge make things cold? It pumps heat out: a fluid absorbs heat as it evaporates inside and releases it outside.
  - [ ] How do planes stay in the air? Wings push air down and the air pushes back up; the "equal transit time" story is a myth.
  - [ ] Why are LEDs so much more efficient than old bulbs? Old bulbs made light by heating a wire, wasting most energy as heat.
  - [ ] Why don't lifts fall when the cable breaks? Safety brakes grip the rails; Elisha Otis showed his in 1854.
  - [ ] How does a car engine turn fuel into motion? Small explosions push pistons, which turn a crankshaft.
  - [x] How does a key open a lock? Its cuts lift pins to exactly the right height so the cylinder can turn (pin tumbler lock).
  - [ ] **NEW:** How does Itaipu turn a river into electricity? Falling water spins turbines that drive generators; it's one of the world's largest hydroelectric plants _(verify)_.
  - [ ] **NEW:** How does a solar panel make electricity? Light knocks electrons loose in silicon, and the panel collects them as a current.
  - [ ] **NEW:** How does an induction hob heat the pan but not your hand? A changing magnetic field makes currents flow in a metal pan, which heats it from inside.
  - [ ] **NEW:** Why are electric cars so quick off the line? Electric motors give full turning force from a standstill, with no gears to work through.

- [ ] **4. Computers and AI** (Computadores e inteligência artificial)
  - [x] Why do computers think in 0s and 1s? Two states (on and off) are easy to build and hard to confuse.
  - [ ] Who wrote the first computer program? Ada Lovelace, in 1843, for Charles Babbage's never-built Analytical Engine.
  - [x] How do chips fit billions of switches? Transistors shrank for decades, roughly doubling in number every two years (Moore's law).
  - [ ] How does AI learn to recognise a cat? A neural network adjusts millions of numbers while looking at labelled examples.
  - [x] How do chatbots write? They predict the next piece of text again and again, learned from huge amounts of writing.
  - [x] Why does AI sometimes make things up? It produces likely-sounding text, not checked facts ("hallucinations").

## Art & Music (new topic)

- [ ] **5. Secrets of famous paintings** (Segredos de pinturas famosas)
  - [x] Why does the Mona Lisa's smile seem to change? Soft shading (sfumato) looks different in central and side vision.
  - [x] Did Michelangelo paint the Sistine ceiling lying on his back? No: standing on scaffolding he designed, craning his neck.
  - [] Why is The Night Watch not a night scene? Darkened varnish made a daytime scene look like night; the name came later.
  - [x] Did Van Gogh really sell only one painting? He sold very few; his sister-in-law Jo van Gogh-Bonger made him famous _(verify)_.
  - [x] Is anyone screaming in The Scream? Munch described a scream passing through nature: the figure hears it.
  - [x] Was Brazil's independence really like Pedro Américo's painting? No: painted in 1888, it idealises the scene; Dom Pedro probably rode a mule _(verify)_.

- [ ] **6. Why music moves us** (Por que a música mexe com a gente)
  - [ ] Why do songs get stuck in your head? "Earworms" are involuntary musical imagery, often from simple, repetitive tunes.
  - [ ] Why does music give you chills? Peak moments can release dopamine in the brain's reward system.
  - [ ] Why do minor keys sound sad? Partly cues like sad speech, partly learned from culture; still debated.
  - [ ] What is perfect pitch, and can you learn it? A rare ability, more common with early training and tonal languages.
  - [x] Why do we love the music of our teenage years? Music from about ages 10 to 30 sticks in memory most (the "reminiscence bump") _(verify)_.
  - [x] Why does a beat make us want to move? Rhythm engages the brain's movement areas even when we sit still.
  - [ ] **NEW:** Why does your recorded voice sound strange? You usually hear your own voice partly through the bones of your skull, which makes it sound deeper.
  - [ ] **NEW:** Do lullabies sound alike all over the world? Studies suggest people can recognise lullabies even from cultures they don't know _(verify)_.
  - [ ] **NEW:** Does music help you study? The evidence is mixed: songs with lyrics tend to distract during reading _(verify)_.
  - [ ] **NEW:** Why do some songs make us cry? Sad music can be enjoyable and comforting; researchers are still studying why _(verify)_.

- [ ] **7. The sounds of Brazil** (Os sons do Brasil)
  - [x] Where did samba come from? Afro-Brazilian traditions from Bahia to Rio; "Pelo Telefone" (1916) was the first recorded samba _(verify)_.
  - [x] What is choro, Brazil's first urban music? A 19th-century Rio style mixing European dances with Afro-Brazilian rhythm; Pixinguinha made it famous.
  - [x] How was bossa nova born? Late-1950s Rio, samba rhythm with jazz harmonies; "Chega de Saudade" (1958).
  - [x] Does "forró" come from the English "for all"? No: that story is a myth; it comes from "forrobodó", a party _(verify)_.
  - [x] Where did Carnival come from? From the Portuguese "entrudo", a pre-Lent street festival of throwing water and flour _(verify)_.
  - [x] What was Tropicália? A late-1960s movement (Caetano Veloso, Gilberto Gil) that mixed Brazilian music with rock, under the dictatorship.

- [ ] **8. How art was made** (Como a arte era feita)
  - [x] Were Greek statues really white? No: they were painted in bright colours that wore off.
  - [x] Why was blue once worth more than gold? Ultramarine was ground from lapis lazuli mined in Afghanistan.
  - [ ] How did painters learn to show depth? Linear perspective, worked out by Brunelleschi in Florence around 1420.
  - [x] Why didn't people smile in old portraits? Social customs more than long exposure times _(verify)_.
  - [x] How was Christ the Redeemer built? Reinforced concrete covered in soapstone tiles, finished in 1931.
  - [x] Who was Aleijadinho? Brazil's great baroque sculptor, who kept working through a disabling illness.

## Human Body & Biology

- [ ] **9. Your senses, up close** (Seus sentidos de perto)
  - [x] Do we really have only five senses? No: balance, temperature, pain and the sense of where your limbs are count too.
  - [ ] Why can't you tickle yourself? Your brain predicts your own touch and dampens it.
  - [x] Why does food taste bland when you have a cold? Most of "flavour" is smell.
  - [x] **Could someone's blue be someone else's yellow?** _(This is the main heading on the Discover picture.)_ Nobody can check, because no one can compare what a colour feels like inside someone else's head; philosophers call this the inverted-spectrum puzzle. What science can measure is that colour vision really does differ between people: colour blindness is usually a missing or altered type of cone cell, and it's more common in men. The open question stays an open question, never a fact.
  - [ ] Why do your ears pop on a plane? Air pressure on each side of the eardrum evens out through a small tube.
  - [x] Do carrots help you see in the dark? Only if you lack vitamin A; the myth was spread in World War II to hide radar.

- [ ] **10. Germs and your immune system** (Os germes e seu sistema imune)
  - [ ] Are there more bacteria in you than human cells? About the same number; the old "10 to 1" figure was wrong.
  - [x] Why does soap kill some viruses? It breaks the fatty coat that holds them together.
  - [x] Why do you get a fever? The body raises its temperature on purpose to fight infection.
  - [ ] How does a vaccine train your body? It shows the immune system a harmless piece or version of a germ so it remembers it.
  - [ ] Why don't antibiotics work on colds? Colds are viruses, and antibiotics only work on bacteria.
  - [x] Why do we catch more colds in cold weather? Mostly time spent indoors together, plus how some viruses survive in cold, dry air _(verify)_.
  - [ ] **NEW:** Does the five-second rule work? No: bacteria move onto food at once, though more of them with longer contact and on wet food _(verify)_.
  - [ ] **NEW:** Why do we sneeze? It's a reflex that blasts irritants out of the nose, and it can spread germs metres away _(verify)_.
  - [ ] **NEW:** Why does a healing cut itch? Nerves react to chemicals released while the skin repairs itself _(verify)_.

## Nature & Animals

- [ ] **11. Plants are smarter than you think** (As plantas são mais espertas do que parecem)
  - [x] Do plants warn each other? Some release chemicals into the air when attacked; neighbours respond.
  - [x] How does a tall tree get water to the top? Water evaporating from leaves pulls a column of water up, with no pump.
  - [x] Why do leaves change colour in autumn? Green chlorophyll breaks down, revealing yellow pigments; reds are made fresh.
  - [x] Do sunflowers follow the sun? Young ones do; mature flowers stay facing east.
  - [ ] Why does the Brazil nut tree need bees and agoutis? Large bees pollinate it and agoutis bury the seeds.
  - [x] Is the Amazon "the lungs of the world"? Not really: the forest uses up most of the oxygen it makes.

- [ ] **12. Dinosaurs and ancient life in Brazil** (Dinossauros e vida antiga no Brasil)
  - [x] Were some of the oldest dinosaurs Brazilian? Yes: fossils from Rio Grande do Sul are among the oldest known, about 230 million years old _(verify)_.
  - [x] How do we know what colour dinosaurs were? Fossil pigment structures (melanosomes) survive in some feathers.
  - [x] What really killed the dinosaurs? An asteroid impact 66 million years ago, plus volcanic eruptions; birds survived.
  - [x] Are birds dinosaurs? Yes: birds descend from small feathered dinosaurs.
  - [x] What was the giant "terror bird"? A flightless predator up to about 3 m tall that lived in South America _(verify)_.
  - [x] Why is Ceará famous for fossils? The Araripe basin kept fish, pterosaurs and insects in fine detail _(verify)_.

## Brain & Behavior

- [ ] **13. Thinking traps** (Armadilhas do pensamento)
  - [x] Why does the first price you see stick? Anchoring: the first number pulls later guesses towards it.
  - [x] Why does losing hurt more than winning feels good? Loss aversion: losses weigh roughly twice as much.
  - [x] Why do we only notice evidence we agree with? Confirmation bias.
  - [x] Why is it hard to quit something you've paid for? The sunk-cost trap.
  - [x] Why do "only 3 left!" messages work? Scarcity makes things seem more valuable.
  - [x] Can a fake pill make you feel better? Yes, the placebo effect is real for symptoms like pain.

- [ ] **14. Sleep and dreams** (Sono e sonhos)
  - [x] Why do we dream? Several theories (memory, emotion, simulation); no settled answer.
  - [x] What is sleep paralysis? Waking while the body's sleep paralysis is still on, sometimes with vivid images.
  - [x] Why do we jerk awake when falling asleep? Hypnic jerks are common and harmless; the cause isn't fully known.
  - [x] Is it dangerous to wake a sleepwalker? No, though they may be confused; the danger is the sleepwalking itself.
  - [ ] Why do teenagers sleep late? Their body clock shifts later in adolescence.
  - [x] Why does a sleepless night make you hungry? Sleep loss shifts the hormones that control appetite.

## Space

- [ ] **15. The solar system's strangest places** (Os lugares mais estranhos do sistema solar)
  - [x] Why is Venus hotter than Mercury? Its thick carbon dioxide atmosphere traps heat.
  - [x] Is there water on Mars? Yes, frozen at the poles and underground; liquid water flowed long ago.
  - [x] Why does Saturn have rings? Ice and rock in orbit, possibly from a broken moon; age debated.
  - [x] Could there be life on Jupiter's moon Europa? It has a salty ocean under its ice; missions are checking.
  - [x] Why isn't Pluto a planet anymore? In 2006 astronomers required a planet to clear its orbit, which Pluto doesn't.
  - [x] How big is the Sun? About 109 Earths across, and over 99% of the solar system's mass.

- [ ] **16. Stars, black holes and the universe** (Estrelas, buracos negros e o universo)
  - [x] What is a black hole? A region where gravity is so strong that not even light escapes.
  - [x] Why do stars twinkle? Moving air in our atmosphere bends their light.
  - [x] Are we made of stardust? Yes: most elements in your body were made inside stars.
  - [] What is a light-year? A distance: how far light travels in a year, about 9.5 trillion km.
  - [x] When you look at a star, are you seeing the past? Yes: its light left it long ago.
  - [x] Is the universe getting bigger? Yes: galaxies are moving apart, and the expansion is speeding up.

## Everyday Science (Planet Earth and geography go here)

- [ ] **17. Brazil's strange landscapes** (As paisagens estranhas do Brasil)
  - [x] Why does Brazil have almost no big earthquakes? It sits in the middle of a tectonic plate, far from the edges.
  - [x] How did Rio's Sugarloaf Mountain form? A dome of old, hard rock left standing as softer rock wore away _(verify)_.
  - [x] How do the Lençóis Maranhenses have lagoons in a "desert"? It rains a lot, and water pools between the dunes: it isn't a true desert.
  - [x] What are the Amazon's "flying rivers"? Huge flows of moisture carried by air from the forest to central and southern Brazil.
  - [x] What is the pororoca? A tidal bore that pushes a wave far up rivers near the Amazon's mouth.
  - [x] Why is there no bridge over the Amazon River? Few roads to connect, a very wide river and shifting banks _(verify)_.

- [ ] **18. Weather and our planet** (O tempo e o nosso planeta)
  - [x] Why is the sky blue? Air scatters blue sunlight more than red.
  - [x] Are summers hot because Earth is closer to the Sun? No: Earth's tilt causes the seasons.
  - [x] Why do hurricanes almost never hit Brazil? The South Atlantic is cooler and has strong high winds; Catarina (2004) was a rare exception.
  - [x] What is El Niño, and why does it matter in Brazil? Warmer Pacific waters shift rain: drought in the North and Northeast, floods in the South.
  - [x] How do heavy clouds float? Their droplets are tiny and spread out, held up by rising air.
  - [x] How does lightning form? Ice and water colliding inside storm clouds build up electric charge.

---

## Spares (one per existing topic, if you'd rather swap one in)

_The four you ticked now have full lesson menus near the top: **Spare trails A–D**._

- [x] **Body: food, caffeine and sleepiness.** What caffeine does, the "8 glasses of water" myth, sugar and hyper kids (a myth), why we get hungry, the after-lunch slump.
- [x] **Nature: life in the ocean.** Why the sea is salty, humpback whales at Abrolhos, how sea turtles find their birth beach (Projeto TAMAR), deep-sea glow, the deepest ocean.
- [x] **Brain: brain myths.** The 10% myth, "left-brained vs right-brained", the Mozart effect, learning styles.
- [x] **Space: living in space.** Why astronauts float (they're falling), what space does to the body, sleeping and eating on the ISS.
- [ ] **Everyday Science: physics of everyday things.** Why ice floats, why mirrors flip left and right, why bubbles are round.

## Where should these go? (money, words, heists)

You wanted these three. History already has 6 trails, so here's the question of where they should live. **Decided 2026-12-02: Option A.**

- [x] **Option A: a new broad topic, "Society & Culture"** (Sociedade e Cultura), holding money, language, crime and mysteries, and later sports, food traditions, laws and customs. **My recommendation.** It gives Money a home, keeps History from growing lopsided, and fits your "culture and humanity" idea. That's a third new topic (9 in all), and it needs 2+ trails to start, which these three already give it.
- [ ] **Option B: no new topic.** Money under Everyday Science, words and heists under History.

- [ ] **How money works** (Como o dinheiro funciona)
  - [x] What gives money its value? Trust: today's money isn't backed by gold.
  - [x] Where did coins come from? Lydia, in today's Turkey, around the 7th century BC.
  - [x] What is inflation? Prices rising overall, so the same money buys less.
  - [x] How did the Plano Real end hyperinflation? In 1994, via a temporary unit (the URV) and then the real _(verify)_.
  - [x] Why can't a government just print more money? More money chasing the same goods pushes prices up.
  - [x] Why do prices end in ,99? We read the first digit and the price feels lower.

- [ ] **Words with a story** (Palavras com história)
  - [x] Why do Brazilians say "você"? It shrank from "Vossa Mercê" ("your grace").
  - [x] Why are Portuguese weekdays numbered, like "segunda-feira"? Church Latin numbered the days; Martin of Braga dropped the pagan names _(verify)_.
  - [ ] Which Portuguese words came from Arabic? Hundreds, from Muslim rule in Iberia: azeite, açúcar, almofada, oxalá.
  - [ ] Which Brazilian words came from African languages? Caçula, cafuné and moleque come from Bantu languages such as Kimbundu _(verify)_.
  - [x] Where does "OK" come from? A joke abbreviation of "oll korrect" in a Boston newspaper in 1839.
  - [x] Were Roman soldiers paid in salt? "Salary" is linked to salt, but there's no good evidence they were paid in it.

- [ ] **Great heists and unsolved mysteries** (Grandes roubos e mistérios sem solução)
  - [x] How did a theft make the Mona Lisa world famous? Vincenzo Peruggia took it in 1911; two years of headlines made it a star.
  - [x] How did thieves tunnel into Brazil's Central Bank? Fortaleza, 2005: a fake grass shop, a tunnel of about 80 m, about R$164 million _(verify)_.
  - [x] What happened to Brazil's Jules Rimet trophy? Kept after the 1970 World Cup, stolen in Rio in 1983, probably melted down _(verify)_.
  - [x] Who robbed the Gardner Museum? In 1990, men dressed as police took 13 works in Boston; never solved.
  - [x] Who was D. B. Cooper? A 1971 hijacker who parachuted away with US$200,000 and was never identified.
  - [x] Can anyone read the Voynich manuscript? A 15th-century book in an unknown script that no one has deciphered.

## After you tick

New topics need a small app change, which I'll plan separately: permanent topic IDs, names and slugs in both languages, icon, colour, topic picture and the onboarding interest chips. Then writer sessions run trail by trail, as in batch 3.
