# "How it works" diagram prompts (53 lessons, plus batches 3 and 4)

ChatGPT prompts for the pictures in Go Deeper's **How it works** box. All 53 were generated on 2026-11-10 by Claude Code on the founder's ChatGPT account and checked for accuracy before being kept; the prompts below are the versions that worked, with any correction folded in.

**Where the pictures are**

- **Batch 2 (31 drafts):** on the site in the new `diagram` slot (D23), waiting for **Images checked** in `/_review`. A lesson with a diagram picture shows it in How it works; the others keep their SVG scene.
- **Published lessons (22):** all added and checked (20 on 2026-11-11, `sleep_memory` and `tupi_words` on 2026-11-12). A picture added later to a published lesson shows in `/_review` under "Published, pictures to check", and `content:validate` fails until it is checked, so none reaches the live site unchecked. The originals are in `~/Downloads/lumen-diagrams/final/`, named `<lesson>_diagram.png`.

## How to use

1. Start a fresh ChatGPT chat (long chats start refusing harmless prompts).
2. Paste a lesson's prompt followed by the **house style** line. Do not attach the SVG reference: with a reference ChatGPT just traces the rough drawing.
3. Check the picture against the **Check** line. ChatGPT often gets arrow directions, lengths and balance wrong; ask for a redo naming the exact fix.
4. Save as `<lesson>_diagram.png` and run `pnpm media:add <folder>`; then fill in alt text and the origin in the lesson's `concept.json`.

The old SVG reference pictures stay in `docs/content/how-it-works/` for comparison.

## Batch 4 (72 lessons, started 2026-12-03)

Same style as batch 3: use the batch 3 style line after each prompt. Each lesson gets a fresh ChatGPT chat. Originals are in `~/Downloads/lumen-diagrams-b4/final/` (every try in `tries/`).

- **Check sizes in space scenes.** ChatGPT drew Pluto almost as big as Neptune, then too small to find. It also drew Earths far too big next to the Sun. Give sizes as fractions or pixel widths ("each Earth about 14 pixels wide"), not "smaller".
- **Ancient Mars got grass.** Say "no green, no vegetation" in the first prompt.

### Solar system's strangest

#### venus_hotter_than_mercury

- **Prompt:** `Why Venus is hotter than Mercury, as one picture in three parts from left to right. At the far left edge, part of the bright yellow Sun. Next to it, small grey cratered Mercury, close to the Sun, with no atmosphere: wavy yellow sunlight arrows hit its surface and wavy red heat arrows leave the surface and go straight back out to space. Further to the right, farther from the Sun, Venus, a bit larger, wrapped in a very thick pale yellow-cream cloudy atmosphere shown as a cutaway so the glowing orange-red rocky surface is visible underneath: yellow sunlight arrows pass through the clouds to the surface, and wavy red heat arrows rise from the surface but bend back down inside the thick atmosphere, trapped, with only one small red arrow escaping. Black starry space background.`
- **Check:** Mercury's heat escapes; Venus's heat curls back down.

#### water_on_mars

- **Prompt:** `Water on Mars, then and now, as one picture split into two halves joined by a long curved arrow from left to right showing the passage of time. Left half, ancient Mars billions of years ago: a reddish landscape with no green and no vegetation, with a winding blue river flowing down into a crater that holds a blue lake, building a fan-shaped delta where it enters, under a hazy pale bluish-tan sky. Right half, Mars today: the same crater, now dry and red, the old river channel and delta still visible as dry dusty ground, under a thin butterscotch-pink sky; the front edge of the ground is shown as a cutaway slice revealing a bright white layer of ice buried just beneath the red soil, and a flat, low white polar ice cap lies on the far curved horizon in the upper right, like a thin white band at the edge of the planet. No rivers or lakes in the right half.`
- **Check:** No green anywhere. The polar cap is a band on the horizon, not snow on a peak.

#### saturn_rings

- **Prompt:** `What Saturn's rings are made of. On the left, the planet Saturn with its broad rings, seen from slightly above at a gentle tilt, pale gold bands on the planet, against black space. A small dashed circle on the rings leads with a dashed line to a large round magnified inset on the right: inside it, countless separate pieces of white and slightly bluish water ice of very different sizes, from tiny sparkling grains and pebbles to a few rough chunks like small boulders, spread apart with black space between them, all drifting in the same direction along thin curved dashed orbit arrows. The inset shows clearly that the ring is not a solid sheet but many separate orbiting pieces.`
- **Check:** The pieces are separate, and the arrows all point the same way.

#### life_on_europa

- **Prompt:** `Inside Jupiter's moon Europa, as a cutaway. In the centre-left, Europa shown as a sphere with a wedge cut out like a slice of cake, revealing its layers: on the outside, a thin bright white-and-pale-tan icy shell criss-crossed by long reddish-brown cracks; beneath the ice, a thick deep-blue liquid water ocean layer; at the centre, a brown-grey rocky interior. Behind it on the right, the giant banded planet Jupiter, large and partly cut off, glowing softly. A small dashed circle on Europa's surface marks a reddish-brown patch, and a thin dashed arrow rises from the blue ocean up through the ice to that patch. No living things, no fish, no creatures, no spacecraft. Black starry space background.`
- **Check:** No life drawn, since none has been found.

#### pluto_dwarf_planet

- **Prompt:** `Why Pluto is a dwarf planet: comparing two orbits around the Sun, seen from above at a slight angle. A small glowing Sun at the far left edge. Two long gently curved orbit paths drawn as thin dashed lines arcing from left to right across the picture, one above the other. The lower, inner orbit belongs to Neptune, a large blue planet sitting on its path; its lane is completely clear and empty, with nothing else near it. The upper, outer orbit belongs to Pluto, a small round tan-and-cream world with a pale heart-shaped patch, the same size as the largest icy bodies around it, with a soft thin glowing ring around it so the eye finds it; its lane is crowded with many other small icy bodies of different sizes, scattered all along and around Pluto's path in a wide band, so Pluto clearly shares its neighbourhood. Black starry space background.`
- **Check:** Neptune is much bigger than Pluto. Pluto is about the size of the largest icy bodies and still easy to find.

#### sun_size

- **Prompt:** `How big the Sun is compared with Earth, at true relative scale. The Sun as a huge glowing orange-yellow disc so big that only its left part fits in the picture: its round edge curves down through the middle of the image and it fills the left half, with soft surface granules and a few small dark sunspots. On the right half, in black space, a single tiny blue-and-white Earth. A thin horizontal dashed line runs straight across the Sun's visible part from its edge towards its hidden centre, with a short row of tiny Earths lined up edge to edge along the start of this line, starting a little in from the left edge of the picture. The Sun's full diameter is about 1600 pixels, so each Earth must be only about 14 pixels wide. Black space background with a few faint stars.`
- **Check:** Measure it: Earth's width × 109 ≈ the Sun's diameter. The kept version comes to about 100.

### Stars and black holes

#### black_hole

- **Prompt:** `What a black hole is, seen side-on against black starry space. In the centre, a perfectly black round sphere with no light coming from it, surrounded by a thin dashed circle just at its edge marking the boundary of no return. Around it, a glowing orange-and-gold disc of hot swirling gas seen at a slight tilt. Three thin light-ray arrows coming in from the left. The two upper rays pass above the black hole: each enters already high, runs perfectly flat and straight until it is directly above the black hole, then curves only downward, towards it, and leaves to the right on a straight line sloping gently downward; the closer ray bends more sharply than the far one, and neither ever rises. The third ray, aimed at the dashed circle, crosses it and curls inward, ending inside, never coming back out. Farther out, a small rocky planet travels safely along a large dashed circular orbit around the black hole.`
- **Check:** Gravity bends light towards the black hole. ChatGPT twice drew the escaping rays bulging away from it.

#### stars_twinkle

- **Prompt:** `Why stars twinkle, as a side view from space down to the ground. At the top left, in black space, a small bright white star sending one thin straight beam of light down and to the right. The beam reaches Earth's atmosphere, shown as a wide band of pale blue air across the middle of the picture, filled with soft swirling translucent pockets of air of slightly different shades, like wavy lenses drifting sideways (small curved arrows show them moving). Inside this band the beam stops being straight: it zigzags and wobbles gently as each pocket bends it a little. Below the air band, at the bottom right, a dark night-time hilltop where a person stands looking up; the wobbly beam reaches their eye, and a small four-pointed sparkle by the star's position shows the star seeming to shimmer. Above the atmosphere the beam is perfectly straight and calm.`
- **Check:** The beam is straight in space and wobbles only in the air.

#### made_of_stardust

- **Prompt:** `Where the atoms in your body came from, as one story in four scenes from left to right, joined by gentle curved arrows. Scene 1, far left: the young universe as a soft glowing haze filled with many tiny pale blue balls (hydrogen atoms), no stars yet. Scene 2: a huge old star in its final explosion, a bright burst throwing outward a spray of new coloured balls: black balls (carbon) and red balls (oxygen), mixed with some pale blue ones. Scene 3: a dark cloud of gas and dust holding these coloured balls, with a young yellow Sun and small planets forming in its centre. Scene 4, far right: a simple friendly person standing on a small curved piece of green Earth, with a few tiny black, red and pale blue balls floating around them to show these atoms are now in their body. Black-blue space background across the picture.`
- **Check:** Only blue (hydrogen) balls before the first stars; black and red ones appear in the explosion.

#### seeing_starlight_past

- **Prompt:** `Why looking at the sky means seeing the past: light takes time to travel. At the right side, the small blue Earth with a tiny person standing on top, looking up and left through a small telescope. Two paths of light come to the person from the left, each drawn as a thin dashed line with small glowing light pulses spaced along it, all heading right towards the person. Upper path: short, from a bright white star fairly close by in the middle of the picture, with only a few pulses on the way. Lower path: much longer, starting at the far left from a small faint spiral galaxy far away, with many pulses spread along the whole long way. In both paths, the pulse nearest the Earth is just reaching the telescope. Black starry space background.`
- **Check:** The galaxy's path is much longer than the star's.

#### expanding_universe

- **Prompt:** `The expanding universe, as three panels side by side from left to right showing the same patch of space at three times, joined by arrows. In each panel, the same five small spiral and elliptical galaxies sit on a faint four-by-four square grid drawn with thin dashed lines. Left panel: the grid squares are small and the galaxies close together. Middle panel: the grid squares are bigger and the galaxies farther apart. Right panel: the grid squares are much bigger and the galaxies much farther apart. Every galaxy is exactly the same size in all three panels: only the space between them grows. Along the bottom of the picture, one long wavy line of light runs under all three panels: under the left panel its waves are short and tightly packed and coloured blue, under the middle panel longer and yellow, under the right panel long, stretched out and red.`
- **Check:** The galaxies don't grow (ChatGPT enlarged them at first), and all three grids are four by four.

### Living in space

#### astronauts_float

- **Prompt:** `Why astronauts float: they are falling around Earth together with their space station. On the left, a large part of the blue Earth, its curved edge filling the lower left. Around it, a dashed circular orbit path, and on it the International Space Station, small but recognisable with its solar panels. From the station, two arrows: a long thick arrow pointing straight down towards the centre of the Earth (gravity, still strong), and an arrow pointing forward along the orbit (its very fast sideways speed). On the right, a large round magnified bubble connected to the station by a dashed line, showing a cutaway of the inside of the station with an astronaut floating in mid-air; the astronaut and the station walls each have an identical small arrow pointing in the same direction towards Earth, showing they fall together at the same rate. Black space background with a few stars.`
- **Fix sent:** inside the station astronauts wear ordinary clothes, not spacesuits (polo shirt, cargo trousers, socks).
- **Check:** The astronaut and the walls have the same arrow; nobody wears a spacesuit indoors.

#### space_effects_on_body

- **Prompt:** `What long stays in space do to the body, as two matching side-view figures of the same astronaut standing side by side on a plain soft grey background, joined by a gentle arrow from left to right. Left figure, on Earth: normal proportions, with a see-through view showing solid white leg and hip bones, full red thigh and calf muscles, and body fluid shown as soft blue shading spread evenly through the body, mostly in the legs. Right figure, after months in space, floating slightly off the ground: the face a little puffier and rounder, the blue fluid shading now gathered in the chest and head, with small upward arrows along the body showing fluid moving towards the head; the legs thinner, the thigh and calf muscles visibly smaller, and the leg and hip bones drawn paler and more porous. A small round inset by the right figure's eye shows the back of the eye slightly flattened.`
- **Check:** Smaller muscles, more porous bones, fluid moving up, flattened eye. First try kept.

#### astronauts_taller

- **Prompt:** `Why astronauts come back slightly taller: their spine stretches without gravity. Two side views of the same astronaut in a simple polo shirt and trousers, with a see-through view of the spine showing the vertebrae as pale bones and the soft discs between them as small blue cushions. Left, on Earth: standing on the ground, a few downward arrows pressing on the head and shoulders, the blue discs slightly squashed flat and the vertebrae close together. Right, floating inside the space station: the same person floating upright, no arrows, the blue discs thicker and rounder and the vertebrae spread a little further apart, so the whole spine is a little longer. A thin horizontal dashed line runs across the picture at the top of the left figure's head, and the right figure's head rises just a little above that line, with a small double-headed arrow showing the small gain in height. Light neutral background.`
- **Fix sent:** remove the planet from the Earth side (plain room instead), and put both figures' feet at the same height so only body length differs.
- **Check:** The comparison is fair: the feet are nearly level and the head is only slightly higher.

#### astronauts_sleep

- **Prompt:** `How astronauts sleep on the space station, in two parts. Left part: a cutaway of a small crew cabin on the space station, about the size of a phone booth, with an astronaut asleep inside a sleeping bag that is strapped flat against the wall with straps at the top and bottom, arms floating gently in front, a small laptop and a lamp fixed to the wall beside them. Right part: the Earth seen from space, half in sunlight and half in night shadow, with the space station small on a dashed circular orbit around it; arrows along the orbit show it going round and round, and at the points where the orbit crosses from the night side into the sunlit side, a small bright sunrise burst marks each new sunrise. Black space background.`
- **Fix sent:** a much smaller station inside the frame, the night half as the same globe in shadow (the first try showed a second copy of the Americas), and sunlight glowing from the left.
- **Check:** One Earth, lit from the left; the station isn't cut off.

#### eating_in_space

- **Prompt:** `Why astronauts eat tortillas instead of bread, as two side-by-side scenes inside the space station, separated by a soft vertical divider. Left scene: a slice of bread floating in the air breaking apart, with a cloud of small crumbs drifting away in all directions, some of the crumbs heading towards an air vent grille and towards a control panel with small switches on the wall; a few thin dashed lines show the crumbs drifting. Right scene: a round flat tortilla holding a filling, neatly folded, floating calmly in one piece next to a strip of velcro on the wall holding a sealed food pouch, with no crumbs at all. Light, clean station interior with handrails.`
- **Check:** Crumbs drift towards the vent and the switches; the tortilla has none. First try kept.

### Thinking traps

#### first_price_anchor

- **Prompt:** `The anchoring effect: a first number pulls later guesses towards it, even when it is random. Two matching scenes side by side, each with the same friendly person in casual clothes. In each scene, a colourful prize wheel stands on a small table; the wheel's segments are not numbers but small bars of different heights, from very short to very tall. Left scene: the wheel's pointer has stopped on a very short bar, which glows. Next to the wheel, the person is drawing their own guess as a bar on a small easel board, and the bar they draw is also short; a gentle dashed curved arrow runs from the glowing short bar on the wheel to their short guess bar. Right scene: the wheel's pointer has stopped on a very tall bar, which glows, and the same person draws a tall guess bar on the easel, with the same dashed arrow from the wheel to the guess. Above both people, a small identical thought bubble shows the same simple globe, to show they are guessing about the same question. Soft neutral background.`
- **Fix sent:** `Very good; the left scene is perfect, keep it exactly. Fix the right scene only: rotate its wheel so that the very tall bar sits directly under the red pointer at the top and glows, and the dashed arrow must start from that tall bar and end at the tall bar he is drawing. In the right scene the short bar must not be under the pointer.`
- **Check:** Bars instead of numbers keep the picture text-free. The first try pointed both wheels at the short bar.

#### loss_aversion_context

- **Prompt:** `Loss aversion: in a choice, a possible loss can weigh more than an equal gain. In the centre, a large old-fashioned balance scale on a wooden table. On the left pan, a small stack of five gold coins with a soft green glow and a small green upward arrow above it (the coins you could win). On the right pan, an identical stack of five gold coins with a soft red glow and a small red downward arrow (the same coins you could lose). Even though the two stacks are exactly the same size, the scale tips clearly down on the right, loss side, as if the lost coins were heavier. Beside the table, a thoughtful person in casual clothes stands looking at the tipped scale, one hand on their chin, about to decide whether to accept a coin-toss bet; a single coin spins in the air above their other hand. Soft neutral background.`
- **Check:** The two stacks are the same size; only the loss side is heavier.

#### confirmation_bias_evidence

- **Prompt:** `Confirmation bias: we tend to look only for evidence that fits what we already believe. A dark, wide room seen from the side. In the middle, a curious person in casual clothes holds a torch (flashlight). Above their head, a small thought bubble shows one blue circle: the idea they believe. The torch's bright cone of light falls only on a cluster of blue circles on the floor and wall in front of them, which fit their idea, and they smile at them. All around the edges of the room, outside the beam and only dimly visible in the shadows, there are many orange triangles that do not fit the idea; some are even right behind the person. A faint dashed arc shows where the torch could turn to light them up.`
- **Check:** Only fitting evidence (blue circles) is lit; the rest stays in shadow.

#### sunk_cost_trap

- **Prompt:** `The sunk-cost trap: money already spent is gone whichever way you choose, so only the options ahead should count. A person in casual clothes, holding a paper ticket, stands where a path splits in two, seen from the side. Behind them, back where they came from, a deep round pit holds a pile of gold coins they already spent; a dashed arrow tries to curve back up out of the pit but stops, showing the coins cannot come back either way. Ahead, the path forks: the upper-left branch leads to a grey, gloomy theatre building under a little rain cloud (the event they paid for but no longer want to attend); the lower-right branch leads to a bright, sunny park with friends having a picnic (what they would actually enjoy now). The person looks thoughtfully between the two branches, not back at the pit.`
- **Check:** The spent coins stay in the pit whichever branch is chosen.

#### scarcity_messages

- **Prompt:** `Why 'only a few left' makes things seem more valuable. Two matching scenes side by side in a simple shop, separated by a soft vertical divider, with the same shopper in casual clothes. Left scene: a wooden shelf completely full of identical round glass jars of honey; the shopper strolls past calmly, glancing at them with a relaxed face and hands in pockets. Right scene: the very same shelf, now almost empty, with just three of the identical honey jars left at one end; a soft golden glow surrounds the three jars, the shopper's eyes are wide, and they hurry towards them reaching out a hand, with small motion lines behind them. The jars are exactly the same in both scenes: only how many are left has changed.`
- **Check:** Same jars in both scenes; only the number left changes.

#### placebo_pain

- **Prompt:** `How a placebo trial works, as three groups of people side by side, each group of three seated adults on a simple bench, separated by soft gaps. Every person has a sore knee, shown as a soft red glow on one knee. Group one, on the left: each person holds a small white pill and a glass of water; their red knee glows have shrunk to small faint spots. Group two, in the middle: each holds an identical-looking small white pill, and a small round magnified bubble beside them shows the pill cut open, plain white inside with nothing active (a sugar pill); their red glows have also shrunk, a little less than group one but clearly. Group three, on the right: no pills at all; their red glows have shrunk only slightly. A researcher in a white coat with a clipboard stands at the far right edge, looking across all three groups. Light neutral background.`
- **Check:** Glows go from faintest (real pill) to medium (sugar pill) to strongest (no pill). The differences are gentle, as in real trials.

### Sleep and dreams

#### why_we_dream

- **Prompt:** `Why we dream: scientists have several ideas and no single settled answer. At the bottom centre, a person asleep in bed at night, eyes closed, in a calm bedroom lit by soft moonlight. From their head rises a large soft dream cloud that splits into three separate rounded bubbles side by side, each showing a different idea. Left bubble (memory): floating photographs and a small open book, with gentle glowing threads linking them, like the day's memories being sorted. Middle bubble (emotion): a soft glowing heart surrounded by gentle swirls of warm and cool colours. Right bubble (rehearsal): the same person practising a situation, such as jumping safely over a puddle on a path or giving a speech to a small audience. Between the three bubbles, faint dashed lines connect them, showing the ideas may overlap. Night-blue background with a few stars.`
- **Check:** Three ideas side by side, none shown as the winner.

#### sleep_paralysis

- **Prompt:** `Sleep paralysis: the mind wakes up while the body is still in sleep mode. Three matching side-view panels of the same person lying in the same bed at night, each with a see-through view of the brain and the body. Panel 1, dreaming (REM sleep): eyes closed, the brain glows soft purple with a tiny dream cloud above the head, and the whole body is tinted calm blue to show the muscles are switched to stillness. Panel 2, fully awake: eyes open, the brain glows warm yellow, the body is its normal warm colour, and the person is stretching an arm up. Panel 3, sleep paralysis: eyes open and aware, the brain glows warm yellow like panel 2, but the body is still tinted calm blue like panel 1 and lies completely still; in the dark doorway of the room a very faint, soft dashed outline of a figure hints at the feeling that someone is there, drawn gently, not scary. Thin arrows join panel 1 to panel 2 and panel 1 to panel 3. Night-blue background.`
- **Check:** Awake (yellow) brain with a still (blue) body in panel 3. The doorway figure is a faint dashed outline, not frightening.

#### hypnic_jerks

- **Prompt:** `A hypnic jerk: a sudden jolt just as you drift off to sleep. One wide scene showing the journey from awake to asleep from left to right, like a timeline. Across the whole bottom of the picture runs a long soft band of colour that fades smoothly from warm evening yellow on the left to deep night blue on the right. Above it, the same person appears three times lying on the same long bed: on the left, awake, eyes open, reading a book under a lamp; in the middle, exactly where the yellow turns into blue, the person is drifting off with eyes half closed, but their leg and arm suddenly kick up with small motion lines around them, and a small thought bubble shows a foot slipping off a step, the feeling of falling; on the right, peacefully asleep with eyes closed under the night-blue part. Gentle arrows join the three.`
- **Check:** The jolt happens at the edge of sleep, between yellow and blue.

#### wake_sleepwalker

- **Prompt:** `How to help a sleepwalker safely: gently guide them back to bed rather than shaking them awake. A calm night-time home seen in a wide cut-away side view. On the left, a person in pyjamas is sleepwalking down a dim hallway, eyes half open and blank, arms relaxed, walking slowly. Beside them, a family member in a dressing gown walks calmly, one hand lightly on the sleepwalker's elbow, guiding them with a soft gesture. A gentle dashed path with arrows curves from the sleepwalker back to the right, into a cosy bedroom where a bed with turned-down covers waits under a soft lamp. Along the hallway, safety touches are visible: a small safety gate closed at the top of a staircase in the background, and a few things moved out of the way onto a shelf. Soft moonlight through a window.`
- **Check:** Gentle guiding, no shaking; a closed stair gate.

#### sleep_loss_hunger

- **Prompt:** `Short sleep can shift the body's hunger signals. Two matching scenes side by side of the same person standing in the same kitchen in the morning, separated by a soft vertical divider. Left scene, after a good night's sleep: the person looks fresh and rested, a small full moon and bed icon in a soft bubble above their head; inside their see-through tummy, a small green 'full' signal glows calmly; they reach for a simple balanced breakfast of fruit and a bowl of oats, and an open fridge or snack cupboard behind them does not tempt them. Right scene, after a short night: the person looks tired with heavy eyelids and messy hair, a small thin crescent moon with a short bed icon in their bubble; inside their see-through tummy, a large orange 'hungry' signal glows strongly while the small green 'full' signal is dim; they reach eagerly towards a snack cupboard full of doughnuts, crisps and sweets, which glow invitingly.`
- **Check:** Strong orange hunger signal and dim green fullness signal after the short night. The snack packets carry no brands or text.

### Brain myths

#### left_right_brain_myth

- **Prompt:** `Left-brain versus right-brain is a myth: both halves work together. In the centre, a large human brain seen from above, its two halves clearly visible. Only two small separate patches glow: a soft blue patch on the left half near the side (the language area, with a tiny speech-bubble icon beside it) and a soft orange patch on the right half (with a tiny face icon beside it, for recognising faces). Many fine glowing threads cross the thick bridge in the middle between the halves, showing both sides constantly working together. On the far left and far right, two different friendly people (one painting at an easel, one solving a puzzle), each with a small see-through head in which both halves of the brain glow equally, the same in both people. Light neutral background.`
- **Check:** Local specialisation (two small spots), no "left-brained" or "right-brained" person.

#### mozart_babies_myth

- **Prompt:** `What the famous 'Mozart effect' study really tested. Left side: a calm baby in a crib wearing small headphones, with a large soft grey dashed outline around the crib and a faded look, to show babies were never part of the study. Right side, in full bright colour: three young adult university students sitting at a table, wearing headphones with small music notes floating from them; in front of each student, a paper-folding and cutting puzzle (a folded paper square with holes punched). Above the students, a small gentle glow that rises like a little bump and then fades back down along a soft curved line from left to right, showing a small boost that lasts only a short time. Light neutral background.`
- **Check:** The baby is faded out; the boost is small and brief.

#### learning_styles_myth

- **Prompt:** `The 'learning styles' test: does matching lessons to a person's preferred style help them learn more? Two friendly students side by side. The left student has a small thought bubble with a picture icon (prefers pictures); the right student has a thought bubble with an ear and sound waves (prefers listening). In front of each student are two identical lesson stations: one is a large illustrated poster, the other is a pair of headphones playing. Below each station is a simple glowing growth plant in a pot, showing how much was learned. For both students, the plants under the poster and under the headphones have grown to exactly the same height, whichever style each student prefers. A gentle dashed line runs level across the tops of all four plants to show they are equal. Light neutral background.`
- **Check:** All four plants are the same height.

#### adult_human_neurogenesis

- **Prompt:** `New brain cells in adults: studies find new neurons forming in one small region, the hippocampus, but how many and what they do is still being studied. On the left, a calm adult person seen from the side with a see-through head; inside, the brain is drawn softly, and deep in its middle a small curved seahorse-shaped region (the hippocampus) glows warm gold. A dashed circle around that region connects with a dashed line to a large round magnified view on the right. Inside the magnified view: a network of mature nerve cells drawn in calm blue, with branching connections, and among them a few small young nerve cells glowing gold, with short new branches just starting to reach towards the blue cells. Next to them, a few faint dotted outlines of possible young cells show that the numbers are uncertain. Light neutral background.`
- **Check:** One small region only; dotted outlines show the uncertainty.

#### brain_training_transfer

- **Prompt:** `Brain-training games make you better at the game, but not smarter in general. On the left, a friendly adult sits holding a tablet showing a simple colourful matching game made of shapes. Above them, a series of three small rising steps made of the same coloured shapes, getting higher from left to right, with a small gold star on the top step: their game skill keeps improving. On the right side, separated by a gentle gap, three very different everyday challenges stand in a row: a chess board, a stack of books, and a map with a winding route. Above each of these, a small flat level bar that stays exactly the same height, not rising. A dashed arrow from the person's rising steps tries to reach these three challenges but fades out halfway, showing the skill does not carry over. Light neutral background.`
- **Check:** Game skill rises; the bars over the untrained tasks stay flat.

### Your senses, up close

#### more_than_five_senses

- **Prompt:** `We have more than five senses. In the centre, a calm person standing on one leg with eyes closed, arms out, balancing on a low wooden beam in a garden. Around them, eight small round picture badges in a ring, each linked to the right body part by a thin dashed line: an eye (sight), an ear (hearing), a nose (smell), a tongue (taste), a fingertip touching a leaf (touch); and three extra badges drawn with a soft gold glow to show they are the ones missing from the classic five: the inside of the ear with its small looping balance canals (balance), a hand with a faint ghost outline showing where it is without looking (body position), and a thermometer with a snowflake and a sun (temperature). Light neutral background.`
- **Check:** The three extra senses glow gold.

#### cold_food_bland

- **Prompt:** `Why food tastes bland with a blocked nose. Two matching side-view cut-away heads of the same person eating a spoonful of strawberry soup, side by side. In each, the inside of the mouth, the nose passage and the smell area high up behind the nose are drawn simply. Left head, healthy: soft pink aroma swirls rise from the food in the mouth, up the back of the throat into the nose passage, and reach the smell area, which glows warmly; a small bright strawberry icon floats beside the head, full of colour. Right head, with a cold: the nose passage is blocked by a soft grey-green plug, the aroma swirls rise but stop at the blockage, the smell area stays dark; only the tongue glows a little, and the small strawberry icon beside the head is pale and washed out. A tissue box sits beside the right person. Light neutral background.`
- **Check:** Aroma reaches the smell area only when the nose is clear; the tongue still works.

#### inverted_color_experience

- **Prompt:** `Could your blue be my yellow? Two friendly people stand side by side looking at the same real blue ball on a small table between them. Above each person's head is a large thought bubble showing how the ball looks to them: the left person's bubble shows the ball blue, the right person's bubble shows the same ball yellow. Between the two thought bubbles, a solid wall-like barrier with a small closed padlock separates them, showing no one can look inside another person's experience. Below, both people point to the same colour on a matching colour chart of plain swatches held by a scientist, showing they still agree when naming and sorting colours. Light neutral background.`
- **Check:** The two private views differ, but both people point at the same swatch.

#### carrots_night_vision

- **Prompt:** `Carrots help night vision only if you lack vitamin A. Two side-by-side night scenes of the same dim garden path under a crescent moon. Left scene: a person who lacks vitamin A walks along the path squinting, and the scene around them is very dark and blurry, with a faint grey haze; in a small round inset, a plate with a single carrot is shown being eaten, and a gentle arrow leads to the right scene. Right scene: the same person after eating carrots now sees the path, a bench and a cat clearly in the moonlight, as a normal healthy person does. In the far right corner, a second healthy person surrounded by a huge pile of carrots sees exactly the same as the right scene and no more, with no glowing or super-vision eyes. Calm night colours.`
- **Fix sent:** Resent the same prompt in a fresh chat; the first chat had picked up an old draft and gave a picture for another lesson.
- **Check:** Carrots restore normal vision; the carrot pile gives no extra night vision.

### Germs and immune system

#### soap_virus_envelope

- **Prompt:** `How soap breaks some viruses. A wide magnified close-up in four steps from left to right, joined by gentle arrows. Step 1: a round virus particle with a fatty outer coat drawn as a smooth yellow double-layer bubble with little spikes on it, sitting on skin. Step 2: many small soap molecules, each drawn as a round head with a short wiggly tail, approach the virus. Step 3: the soap molecules push their tails into the fatty coat, which starts to crack and split open. Step 4: the coat has broken into small pieces, each wrapped in soap molecules, and the virus contents are spilled and harmless; water drops wash all the pieces away down a soft stream. Calm blue and soft yellow colours, light background.`
- **Check:** The fatty coat breaks apart and is rinsed away.

#### why_fever

- **Prompt:** `Why you get a fever: immune signals turn up the brain's thermostat. Left: a person lying in bed with a see-through head; deep in the brain a small region glows, and beside it a large wall thermostat dial is shown being turned up from a cool blue zone to a warm orange zone. Small glowing messenger particles travel from a cluster of white immune cells (in the person's chest area, fighting a few green germs) up a dashed path to the brain. Right: a magnified round view of a few green germs drawn smaller and slower in the warm orange heat, struggling, while white immune cells move in around them. The person shivers under a blanket as the body heats up to the new setting. Light neutral background.`
- **Check:** The thermostat is turned up by immune signals; germs struggle in the heat.

#### winter_colds

- **Prompt:** `Why colds spread more in winter: viruses, not cold air, cause colds. A wide cut-away scene. On the left, outside in the snow, a single person walks alone in a scarf, breathing out a little puff of clean white breath, with no germs around them. On the right, inside a warm cosy room with closed windows, several people sit close together around a table drinking hot drinks; one person sneezes into their elbow, and tiny green virus particles drift through the still indoor air between the people. A small dial on the wall shows a dry-air droplet icon. A gentle arrow from the snowy outside to the warm inside shows people moving indoors in winter. Calm winter colours.`
- **Check:** Viruses spread indoors, not from cold air itself.

### Food, caffeine, sleepiness

#### caffeine_adenosine

- **Prompt:** `How caffeine keeps you awake. A magnified close-up of a nerve cell's surface with several round receiving docks, shown as cup-shaped receptors. Left half, without caffeine: small soft purple 'sleepiness' molecules (adenosine) slot neatly into the docks, and each filled dock glows sleepy purple; a little drowsy moon icon floats above. Right half, with caffeine: brown coffee-bean-shaped caffeine molecules now sit in the docks instead, blocking them, while the purple sleepiness molecules drift around unable to get in, piling up nearby; a little bright sun icon floats above. A small coffee cup at the top right pours the caffeine molecules in. Calm colours, light background.`
- **Check:** Caffeine blocks the docks; the sleepiness molecules are still there, piling up.

#### coffee_tolerance

- **Prompt:** `Why daily coffee stops working as well. Three matching side-by-side scenes of the same person at the same desk drinking the same size cup of coffee, joined by gentle arrows like days passing (a small sun moves across a little sky strip above them). Scene 1, first day: after the coffee, a big bright energy glow surrounds the person, and they sit up very alert. Scene 2, a week later: the same cup gives a medium glow. Scene 3, many weeks later: the same cup gives only a small glow, though still some. Above each person, a simple level bar showing alertness gets shorter from scene to scene but never empty. Light neutral background.`
- **Fix sent:** The first picture showed one sun moving across the sky, which read as a single day. Resent with a tear-off wall calendar that loses pages from scene to scene, with blank pages.
- **Check:** Same cup, shrinking but never empty effect.

#### eight_glasses_water

- **Prompt:** `Where the body's water comes from: not only plain water. In the centre, a friendly person stands with a large see-through outline of a water tank inside their body, about two thirds full of calm blue water. Around them, several sources pour gentle blue streams into the tank: a glass of water, a cup of tea, a bowl of soup, a slice of watermelon, an orange, a plate of salad with cucumber, and a glass of milk. On the right edge, three small scenes with arrows going out of the tank show times you need more: a person jogging in the sun with sweat drops, a hot sun over a beach, and a person resting in bed with a fever. Light neutral background.`
- **Check:** Food and other drinks supply water too; needs change with heat, exercise and illness.

#### sugar_kids_hyper

- **Prompt:** `The sugar-rush experiment: expectations change what parents see. Two matching scenes side by side of a mother and her young son in a living room. In both scenes, the boy is drinking from an identical cup and playing calmly with building blocks in exactly the same way. Left scene: the mother has a thought bubble showing a sugar cube, and she imagines the boy bouncing wildly, shown as faint swirly motion lines and a ghostly outline of the boy jumping around, only inside her imagination bubble; she looks worried. Right scene: the mother's thought bubble shows a plain glass of water, and she watches calmly, smiling. A small inset under both cups shows that both cups hold the same sugar-free drink. Light neutral background.`
- **Fix sent:** The first two attempts returned "Image generation failed" (once read as an edit request). Resent as a simpler, calmer scene, with the boy identical in both halves and the sugar only inside the mother's thought; the cups inset was dropped.
- **Check:** The boy behaves the same; only the mother's expectation differs.

#### sleepy_after_lunch

- **Prompt:** `Why we feel sleepy in the early afternoon. Across the top, a wide gentle curve of daytime alertness drawn as a soft glowing line over a strip of sky moving from sunrise on the left to night on the right: it rises through the morning, dips gently in the early afternoon, rises again in the late afternoon, and falls at night. Under the dip, two people at desks are both yawning: one has just finished a large plate of lunch, the other has skipped lunch and has only a glass of water, showing the dip happens either way. A little clock icon above the dip points to early afternoon without numbers. Light neutral background.`
- **Check:** The dip happens with or without lunch.

### Plants are smarter

#### plants_airborne_warnings

- **Prompt:** `How some plants warn their neighbours through the air. A sunny meadow with two leafy wild plants of the same kind a short distance apart. The left plant is being eaten by green caterpillars, with chewed holes in its leaves; soft pale-green wisps of scent rise from its damaged leaves and drift on a gentle breeze to the right plant. The right plant, where the wisps arrive, has a faint protective golden glow along its leaves, and a caterpillar on it turns away from the leaf. A small magnified round inset shows the wisps as tiny clusters of molecules, drawn as small linked balls, entering a leaf's tiny pores. The plants have no faces. Light neutral background.`
- **Check:** An attacked plant releases airborne chemicals; the neighbour that senses them raises its defences.

#### water_up_tree

- **Prompt:** `How water climbs a tall tree with no pump. A tall tree in cut-away view under a warm sun: inside the trunk, narrow see-through tubes run from the roots all the way up to the leaves, filled with blue water, with small upward arrows along them. At the top, tiny wisps of water vapour leave the undersides of the leaves into the dry air. Two magnified round insets linked to the tree by dashed lines: one at a leaf, showing a tiny pore with water vapour escaping; one at the trunk, showing a tube with a chain of small blue water droplets linked together like beads, the whole chain being pulled upward. At the bottom, the roots take up water from damp soil. Light neutral background.`
- **Check:** Evaporation at the leaves pulls a linked chain of water up narrow tubes; no pump in the trunk.

#### autumn_leaf_colors

- **Prompt:** `Why leaves change colour in autumn. A large leaf of a broadleaf tree shown in steps from left to right, joined by gentle arrows. Step 1, summer: a deep green leaf, with one corner peeled back like a sticker to show yellow and orange colour already hidden underneath the green. Step 2, early autumn: the green is fading away in patches and the yellow and orange that were underneath show through. From step 2 the path splits into two final leaves: an upper one that is fully golden yellow, and a lower one that is bright red, with tiny sparkling sugar crystals inside it, showing the red is newly made. A small tree beside each step shows the season changing. Light neutral background.`
- **Fix sent:** The first two sends failed ("treated as an edit"). Resent as a shorter prompt with a hidden yellow layer showing faintly through the green, instead of a peeled-back corner.
- **Check:** Green fades to reveal yellows that were already there; some reds are newly made from sugars.

#### sunflowers_follow_sun

- **Prompt:** `Young sunflowers follow the sun, mature ones face east. Left half: a young sunflower plant with a small green bud, shown three times under a sky arc as the sun moves: in the morning it bends toward the rising sun on the left, at midday it points upward, and in the evening it bends toward the setting sun on the right; a curved dashed arrow under a crescent moon shows it swinging back to the left during the night. Right half: a fully bloomed mature sunflower with its big yellow head facing the rising morning sun on the left, warm light on its face, with several bees flying to it; a faint midday sun and an evening sun on the right show that it no longer turns. Light neutral background.`
- **Check:** Young plants track the sun and reset at night; open flowers stay facing the morning sun.

#### amazon_lungs_myth

- **Prompt:** `Why the Amazon is not the world's lungs. A cut-away view of a lush rainforest patch beside a wide brown river. The trees release many small soft blue oxygen bubbles upward. But almost all the bubbles curve back down and are used up: some go back into the trees themselves at night under a moon, many go to tiny fungi, insects and microbes breaking down fallen logs and leaves on the forest floor, and some to animals such as a jaguar and monkeys. Only one or two bubbles float free up into the sky. Around the forest, three small round badges show what the forest really matters for: rain clouds forming above the trees, a toucan and a frog for the variety of life, and dark carbon stored in tree trunks and soil. Light neutral background.`
- **Check:** The forest makes oxygen but uses nearly all of it; it matters for rain, life and carbon.

### Life in the ocean

#### why_sea_salty

- **Prompt:** `Why the sea is salty. A wide cut-away landscape from left to right. Left: grey mountains under rain clouds; raindrops fall on the rocks and tiny coloured mineral specks wash out of them into a stream. Middle: a river carries the coloured specks downhill to the sea. Right: the ocean, where the coloured specks spread through the water; above the sea, under a warm sun, only plain pale-blue wisps of water vapour rise to form clouds, while the coloured specks stay behind in the water. On the seafloor at the bottom right, a small crack releases a few more coloured specks. A gentle curved arrow from the clouds back over the mountains shows the rain returning. Light neutral background.`
- **Check:** Rain and rivers carry minerals to the sea; evaporation takes only the water.

#### sea_turtle_natal_beach

- **Prompt:** `How a sea turtle finds her way back to the beach where she hatched. A wide ocean scene with a curved coastline on the left. On the beach, tiny hatchlings crawl from a nest into the sea. A long dashed path loops far out across the open ocean and back to the same beach, where a large adult female turtle, years later, crawls up the sand to dig a nest. Soft glowing curved lines of Earth's magnetic field run across the sea and the coast, and the stretch of coast where she hatched has its own distinct pattern of lines. Near the shore, small scent wisps and a distinctive rock hint at the final cues. Light neutral background.`
- **Check:** A hatchling leaves, an adult returns; magnetic lines mark her home coast, with smell and landmarks near shore.

#### deep_sea_glow

- **Prompt:** `Light made by living things in the deep sea. A cross-section of the ocean: at the very top, a thin band of faint sunlight fades quickly into deep navy darkness. In the dark below, three small scenes: an anglerfish with a glowing lure dangling in front of its mouth, and a small fish swimming toward the lure; a small fish with a row of soft lights along its belly matching the faint light from above, so a predator looking up from below cannot see its outline; and a jellyfish giving off a bright blue flash that startles a predator. A small round inset shows two molecules meeting and releasing a glowing spark, showing the light comes from a chemical reaction. Calm deep-blue colours.`
- **Check:** Chemical light used to lure prey, hide the silhouette and startle predators.

#### challenger_deep

- **Prompt:** `How deep the ocean's deepest point is. A wide cut-away view of the ocean: a ship floats on the surface, and the seafloor drops into a very deep, narrow trench in the middle of the picture. For scale, a tall snowy mountain peak stands with its base on the trench floor, and its summit is still far below the waves. The ship sends curved sound waves down to the bottom and they echo back up. A small deep-diving submersible hovers near the trench floor. A dashed line across the picture marks the depth of a typical ocean floor, about a third of the way down the trench. Calm blue colours, light background above the sea.`
- **Fix sent:** The first picture showed the mountain reaching less than half-way up the trench. Resent with real proportions: the mountain fills about four fifths of the depth and its summit rises above the ordinary-seafloor line, still under water.
- **Check:** The trench is far deeper than the usual ocean floor, deeper than a tall mountain is high; measured by sound and submersibles.

#### seafloor_moon_mapping

- **Prompt:** `Why the Moon's surface is mapped better than our own seafloor. Left: the grey Moon in space with a small spacecraft orbiting it and scanning its cratered surface, which is drawn sharp and detailed everywhere. Right: a cut-away of the ocean; most of the seafloor is drawn as a smooth, blurry, faint outline, with only a few narrow strips drawn sharp and detailed where ships have passed, shown by a ship sending fan-shaped sound beams down to the bottom. A satellite above the ocean sees only the sea surface, which has a gentle bump over an underwater mountain, giving a rough guess of the shape below. Light neutral background.`
- **Check:** The Moon is seen directly from orbit; the seafloor is sharp only where sonar ships have passed.

### Brazil's landscapes

#### sugarloaf_formation

- **Prompt:** `How Sugarloaf Mountain was carved, not erupted. Three cross-section scenes side by side from left to right, joined by arrows, showing a very long time passing. Scene 1: a broad block of land made of rock, with one large rounded body of hard, pale, speckled rock inside it, surrounded by softer, darker rock. Scene 2: rain, rivers and weather wear away the softer rock faster, lowering the land around the hard rock, which begins to stand out; small pieces of rock tumble away. Scene 3: today, the hard rock stands alone as a tall rounded peak beside a bay, next to a smaller hill, with a dip between them where weaker rock wore away. No volcano and no lava. Light neutral background.`
- **Check:** Softer rock wore away faster around a body of hard rock, leaving the peak; no volcano.

#### lencois_lagoons

- **Prompt:** `Why Lençóis Maranhenses has lagoons. Two side-by-side views of the same white sand dunes near the coast. Left, rainy season: grey clouds pour rain, and the hollows between the dunes fill with clear blue and green freshwater lagoons; a small fish swims in one. Right, dry season: a bright sun, the lagoons have shrunk to small pools or vanished, leaving damp sand, while wind blows sand along the dune crests. A curved arrow between the scenes shows the cycle repeating every year. Light neutral background.`
- **Check:** Rain fills the hollows between dunes; many lagoons shrink or vanish in the dry season.

#### brazil_earthquakes

- **Prompt:** `Why Brazil has few big earthquakes. A cut-away view of South America seen at an angle, with the Earth's crust drawn as a thick slab. On the western edge, an ocean plate slides under the continent beneath the Andes mountains, and bright jagged earthquake bursts and stress lines cluster along that edge. Far to the east, in the middle of the plate, the land is calm, with only one or two small, faint tremor rings over old cracks deep in the crust. Light neutral background.`
- **Check:** Big quakes cluster at the plate edge under the Andes; the plate's interior has only small ones.

#### amazon_flying_rivers

- **Prompt:** `The Amazon's flying rivers. A wide aerial view of the Amazon rainforest seen at an angle from high above. On the right, moist air flows in from the Atlantic Ocean. Over the forest, the trees release soft white wisps of water vapour from their leaves, which join into a broad, glowing, see-through ribbon of vapour flowing through the sky like a river without banks. The ribbon reaches the tall wall of the Andes mountains on the left, bends, and flows south-east, where it drops rain over farmland and a distant city. Light natural colours.`
- **Check:** Vapour from the forest's leaves joins winds from the Atlantic, is turned by the Andes and brings rain further south.

#### pororoca

- **Prompt:** `The pororoca, a tide wave that runs upriver. A wide view of a broad brown river mouth on the Amazon coast, with forest along both banks. On the right, the ocean at high tide pushes in, shown with big arrows; the river flows toward the sea, shown with small arrows. Where the river narrows and gets shallow, the incoming tide rises into a long rolling wave front stretching from bank to bank and moving upriver against the current, with a surfer riding it. A small round inset shows a cross-section of the shallow river bed with the tide water piling up into a wave. Light natural colours.`
- **Check:** The incoming tide piles up in a shallow, narrowing river and runs upriver as a wave.

#### amazon_no_bridge

- **Prompt:** `Why there is no bridge over the Amazon. A wide aerial view of the very wide main Amazon River, with dense forest on both banks and only a single small dirt road ending at each bank. Riverboats and ferries carry people, cars and cargo across and along the river. Some forest on the banks is flooded, with water between the trees, and a faint dashed line shows the much higher water level of the wet season. In a small round inset in a top corner, a long cable-stayed bridge crosses a narrower dark-water river beside a city. Light natural colours.`
- **Check:** A very wide river, few roads to link, boats doing the job and big seasonal floods; the Manaus bridge is over a tributary.

### Weather and our planet

#### sky_blue

- **Prompt:** `Why the sky is blue and sunsets are red. A wide cut-away view of the Earth's curved surface with a thin glowing layer of air above it. Left: a person standing at midday under the high sun; a white beam of sunlight, drawn as a bundle of rainbow-coloured lines, comes straight down through a short path of air, and tiny air molecules scatter the blue lines in all directions, so blue light reaches the person from all over the sky. Right: a second person at sunset with the sun low on the horizon; the beam crosses a much longer path through the air, the blue lines are scattered away along the way, and only orange and red lines reach the person. Light neutral background.`
- **Check:** Air scatters blue light all over the sky; at sunset the long path leaves mostly red.

#### earth_seasons

- **Prompt:** `Why seasons happen: Earth's tilt, not its distance from the Sun. A wide picture with a bright Sun in the centre and the Earth shown twice on a gentle oval orbit, at the left and at the right, both tilted the same way with a visible slanted axis line. On the left Earth, the southern half leans toward the Sun and is bathed in warm, direct light, with a small sunny beach scene beside it; the northern half gets slanted light, with a small snowy scene beside it. On the right Earth, the opposite: the northern half leans toward the Sun with a summer scene, the southern half with a winter scene. Faint parallel sunbeams show direct versus slanted light. Dark navy space background with soft stars.`
- **Fix sent:** The first picture drew both axes with the north pole leaning toward the right, which contradicted its season scenes. Resent saying that both axes lean toward the upper left, so the left Earth has northern winter and the right Earth northern summer.
- **Check:** The tilted axis makes one hemisphere lean toward the Sun; the seasons are opposite in north and south.

#### brazil_hurricanes

- **Prompt:** `Why hurricanes are rare near Brazil. A wide cut-away view over the ocean. Left: a warm tropical sea with gentle winds blowing the same way at all heights, shown by matching arrows stacked one above another, and a tall, neat spiral storm cloud growing over it. Right: the South Atlantic, cooler blue-grey water, with winds blowing in different directions and strengths at different heights, shown by mismatched stacked arrows, tearing the top off a young storm cloud and tilting it over so it cannot organise. Faint coastline of a green continent in the far right background. Light neutral background.`
- **Check:** Warm water and steady winds build a hurricane; cool water and wind shear tear storms apart.

#### el_nino_brazil

- **Prompt:** `What El Niño does to Brazil's rain. A wide stylised view of the globe tilted to show South America and the Pacific Ocean. To the left of South America, a broad patch of the equatorial Pacific glows warm orange and red, with curved wind arrows shifting above it. Over the north and north-east of the continent, the sky is clear with a hot sun over dry cracked ground and a thin river. Over the south of the continent, dark rain clouds pour heavy rain over green fields. Gentle arrows link the warm ocean patch to the changed weather. No borders or text. Light neutral background.`
- **Check:** A warm equatorial Pacific shifts the winds: drier north and north-east, wetter south (a tendency, not a promise).

#### clouds_float

- **Prompt:** `Why clouds float. Left: a big fluffy white cloud in a blue sky, with soft rising air arrows coming up from the warm ground beneath it. A round magnified inset taken from the cloud shows countless tiny water droplets spread far apart in the air, each with a small up-arrow from the rising air balancing its slow fall. Right: a dark grey rain cloud where the droplets have joined into much bigger drops, shown in a second inset, and they fall as rain onto the ground. Light neutral background.`
- **Check:** Countless tiny droplets fall slowly and rising air holds them up; grown drops fall as rain.

#### lightning_forms

- **Prompt:** `How lightning forms. A tall thunderstorm cloud drawn in cut-away against a dusky sky, filling the middle of a wide picture. Inside it, strong rising air arrows carry small ice crystals upward while bigger soft hail pellets fall, and they bump into each other with tiny sparkles. The collisions leave the top of the cloud filled with small glowing red dots and the bottom with blue dots, showing separated charge. A bright lightning bolt jumps from the bottom of the cloud to a lone tree on the ground, and a second bolt flashes between two parts of the cloud. Calm dusky colours.`
- **Check:** Ice and hail collide in rising air, separating charge; a big enough difference discharges as lightning.

### Dinosaurs in Brazil

#### oldest_dinosaurs_brazil

- **Prompt:** `Some of the oldest dinosaurs lived in what is now southern Brazil. A wide scene of a Triassic landscape about 230 million years ago: a dry river valley with ferns and early conifer trees. Two small, slender early dinosaurs run on their hind legs, one chasing a large dragonfly; nearby stand bigger reptiles of other kinds, a stocky beaked plant-eater and a crocodile-like animal, showing dinosaurs were still a small part of life then. In the lower right corner, a round inset shows a palaeontologist brushing a small dinosaur skeleton out of reddish rock. Warm natural colours.`
- **Check:** Small early dinosaurs among other, larger reptiles; fossils dug from reddish rock.

#### dinosaur_colors

- **Prompt:** `How scientists find a dinosaur's colours. Left: a fossil of a small feathered dinosaur on a rock slab, with dark feather traces around the bones. A magnifying glass over the feathers leads to a large round microscope view showing tiny sausage-shaped and round pigment grains. In the middle, those grains are matched by arrows with the same shapes found in the feathers of a living bird. Right: the dinosaur brought back to life as a small animal with a darker reddish-brown back and a pale belly, and a striped ringed tail. Light neutral background.`
- **Check:** Tiny pigment structures in fossil feathers, matched with living birds, reveal some colours and patterns.

#### dinosaur_extinction

- **Prompt:** `How the non-avian dinosaurs died out. A wide scene, left to right. Left: a large asteroid streaks toward the sea near a coastline; a giant fiery impact explodes, and dark clouds of dust spread across the sky. Middle: the dark, dusty sky blocks the sun, plants wither and a big dinosaur stands among dying ferns. Far in the background, a volcanic region pours out lava and grey gas, drawn smaller and fainter to show its role is still debated. Right: small birds perched on a branch survive, along with a small furry mammal. Muted natural colours.`
- **Check:** The asteroid's dust blocked sunlight; eruptions also played a part; birds survived.

#### birds_are_dinosaurs

- **Prompt:** `Birds are living dinosaurs. A branching evolutionary tree drawn as a gentle curving branch from left to right. At its base, a small feathered two-legged theropod dinosaur. One side branch leads to a large Tyrannosaurus rex, ending at a dashed line where it goes extinct. The main branch continues through a feathered dinosaur with wings and a long bony tail, then an early bird with teeth and clawed wings, and ends at a modern sparrow, pigeon and heron on the right, all still alive. A faint dashed vertical line marks the asteroid extinction, which only the bird branch crosses. Light neutral background.`
- **Check:** Birds branched from small feathered theropods; T. rex was a cousin branch that died out.

#### terror_bird

- **Prompt:** `The terror birds of South America. A wide grassland scene after the age of dinosaurs. A huge flightless terror bird with a giant hooked beak, powerful running legs and small useless wings strides through the grass; beside it, for scale, a person's silhouette shows it standing taller than the person. Next to it are two smaller terror bird species, one waist-high and one knee-high, showing the group came in many sizes. In the background, a small grey seriema bird, its living relative, watches from a bush. Warm natural colours.`
- **Check:** The largest terror birds were taller than a person, but many species were small; flightless runners.

#### araripe_fossils

- **Prompt:** `The Araripe fossils of Ceará. A wide cut-away view of layered rock in a hillside, with a few distinct layers. In the lower layer, an ancient lake scene is shown as it was: fish swimming, a dragonfly and other insects at the surface, ferns on the shore and a pterosaur with a tall head crest gliding overhead. Above, the same animals are shown as fossils in the rock layers: flat fish in limestone slabs, an insect fossil and a pterosaur skeleton with its long wing bones. A paleontologist splits open a limestone slab to reveal a fish fossil. Warm natural colours.`
- **Check:** Rock layers preserving an ancient lake: fish, insects, plants and pterosaurs.

## Batch 3 (36 lessons, started 2026-11-24)

The founder asked for a style between realistic and cartoon this time, not the realistic house style below. Use the batch 3 style line instead. The founder asked for **one** ChatGPT chat for all of batch 3 (2026-11-24), but a chat stops answering after about 8 to 10 images (the prompt is sent and no reply ever comes, even after a reload), so after `when_rome_fell` each lesson got its own fresh chat, with its fixes sent there.

- **Check animals foot by foot.** Enlarge the full-size image and count legs and toes on each foot, and look for forked toes (two pads on one stem). ChatGPT drew the gecko with five legs, then four toes, then six; it fixes best when told the one foot and the one toe to change.
- **Check history scenes for anachronisms.** ChatGPT added a Viking ship and the Colosseum to 218 BC, electric footlights to 1876, the finished Leaning Tower to 1202 and modern borders to old maps. Name the object and what to draw instead.
- **If a prompt gets no reply,** send "Please generate the image described in my last message." If that also gets nothing, start a new chat.
- **Done:** all 36 (`gecko_feet` and `hiccups` first, the other 34 the same day), added 2026-11-24 and waiting for **Images checked** in `/_review`. The originals are in `~/Downloads/lumen-diagrams/final/` on the MacBook, and every try is in `~/Downloads/lumen-diagrams/tries/`.
- **For the founder's review:** `hummingbird_hover` (the black stroke-direction arrows in the insets are vague), `herculaneum_fate` (after three tries, either Herculaneum's layer is clearly deeper but Pompeii's pumice only covers the roofs, or the other way round; `tries/herculaneum_fate_try2.png` is the alternative) and `pompeii_in_brazil` (the wall painting is invented, not the real "Dragon and Two Dolphins"; its alt text stays generic).

For the history and Pompeii lessons the style line said "like a modern history textbook" (or "science textbook") instead of "biology textbook", and "Warm historical colours" where it fitted.

### Batch 3 style (add to every batch 3 prompt)

```text
Style: clean educational textbook illustration, halfway between realistic and cartoon: smooth simplified shapes with clean outlines, soft gentle shading and smooth colour fills, accurate anatomy, like a modern biology textbook or a polished explainer video; not photorealistic, no fine fur or scale texture, and not childish. Calm natural colours. Wide landscape, exactly twice as wide as tall, with nothing important near the edges. Absolutely no text, letters, numbers, labels, logos or watermarks; arrows and dashed lines are fine. Reply only with the image.
```

### Animal superpowers

#### gecko_feet: How do geckos walk on ceilings?

- **Prompt:** `How a gecko clings to a ceiling. On the left, one green gecko seen from directly below as it walks upside down across a pale ceiling, in a natural symmetrical walking pose, head pointing right. Anatomy must be correct: exactly four legs (two front, two back), each foot with exactly five slender toes spread in a fan, each toe ending in a widened pad with fine crosswise ridges; one tail. A small dashed circle around one toe pad leads to a round magnified inset in the middle: the underside of that toe pad covered in a dense carpet of tiny hairs, like a fine brush. A dashed line from one single hair leads to a second round inset on the right: that hair branching at its tip into many tiny flat-tipped branches like a broccoli head, the flat tips pressed right against the ceiling surface, with small faint double-headed arrows between the tips and the surface showing a weak pull. No glue droplets, no suction cups. The whole gecko, including its tail, fits inside the picture with a margin. Clean light background.`
- **Check:** Four legs, five separate toes on every foot (no forks); no glue or suction cups. It took three fixes, one foot at a time.

#### bird_navigation: How do migrating birds find their way?

- **Prompt:** `How a migrating bird finds its way. A small songbird, like a European robin, in flight across the middle of the picture, seen from the side, heading right, with correct anatomy: two wings, two legs tucked under, one beak. The sky behind it changes smoothly from day on the left to night on the right. On the left, a bright sun with a thin dashed line running from the sun to the bird's head. On the right, a starry night sky with a small cluster of stars around one brighter star, with a thin dashed line from that star to the bird's head. Below the bird, the curved horizon of the Earth, with several faint curved lines arcing over it like the lines of a magnetic field, and a thin dashed line from those lines to the bird. A dashed circle around the bird's eye leads to a round magnified inset at the top right: a simplified eye with a soft glow at the back, where light meets the magnetic field lines. Clean light background.`
- **Check:** Sun, star and field lines all linked to the bird; two wings, two legs. Kept on the first try.

#### hummingbird_hover: How does a hummingbird hover in mid-air?

- **Prompt:** `How a hummingbird hovers. On the left, a hummingbird with a green back and a red throat hovering in front of a single tubular red flower, seen from the side, body tilted upright, beak at the flower's opening; two wings, two tiny feet, short tail. Wings as soft motion blur, with a thin dashed line tracing the wingtip's path as a flat figure-eight. On the right, two round insets of one wing from the side. First: the down-stroke, with a large bold upward lift arrow. Second: the up-stroke, the same wing flipped over and sweeping back, with an upward arrow about one third the size of the first. A thin dashed line connects the bird to each inset. Clean light background.`
- **Check:** The up-stroke arrow is visibly smaller but not tiny (the lesson gives 75% and 25%). Fixes: flower cut off at the edge, feathers too detailed, then the arrow too small. The stroke-direction arrows in the insets stayed vague after three tries.

#### immortal_jellyfish: Is there an animal that never dies of old age?

- **Prompt:** `The life cycle of the immortal jellyfish, Turritopsis, underwater, as a loop: the adult jellyfish (a transparent bell with a red-orange stomach and fine tentacles) releases a fuzzy oval larva; the larva settles and grows into a small branching polyp colony on a rock; the polyps bud off new jellyfish. Highlighted with glowing orange arrows, the special step: from the adult jellyfish down to a shrunken ball of cells on the seabed, and from that ball back to a new polyp colony. Soft blue-green water, sandy seabed.`
- **Check:** The arrows must run adult, larva, polyp, adult. The first try had the blue arrows backwards (polyp to larva to adult).

#### octopus_colour: How does an octopus change colour in a blink?

- **Prompt:** `How an octopus changes colour. On the left, a whole octopus resting on a rock: one mantle, two eyes, exactly eight arms with suckers. Its skin changes colour in a wave from pale cream to reddish-brown. A small dashed circle on its skin leads to a round inset in the middle: skin seen from above, dotted with pigment sacs, some shrunk to dark dots and others stretched into wide red, yellow and brown discs. A dashed line leads to a second inset on the right showing one sac twice: closed, a tiny dot ringed by relaxed muscle fibres like spokes; open, stretched into a wide disc with the spokes pulled tight and outward arrows; a thin yellow nerve reaches each one. Clean light background.`
- **Check:** Eight arms (count the tips). The first try was too realistic and textured.

#### sloth_slow_life: How do sloths live so slowly?

- **Prompt:** `How a sloth lives slowly. A tall rainforest tree with a branch near the top; a brown-throated three-toed sloth hangs from it, each limb ending in exactly three long curved claws, greenish fur, chewing a leaf. A cutaway on its belly shows a large stomach packed with leaf pieces and a few bubbles. A dashed circle on its fur leads to a round inset at the top right: hairs with tiny green algae cells and one small moth. A long dashed arrow runs down the trunk to the forest floor, where the same sloth sits small beside a shallow hole it has dug. Clean light background with soft foliage.`
- **Check:** Three claws on every limb; nothing touching the edges (the first try's claws touched the top).

#### tardigrades_space: Can a tardigrade survive in space?

- **Prompt:** `How a tardigrade survives in space. On the left, an active tardigrade on a damp moss leaf, seen from the side: plump translucent segmented body, tube-like mouth, exactly eight stubby clawed legs (four pairs). A curved arrow with evaporating water drops leads to the same tardigrade dried out into a small wrinkled barrel with legs and head pulled in. A second arrow leads into space: a small round capsule orbiting above the Earth, its lid open, with a tray of dried tardigrades. The Sun sends wavy violet rays at the tray; those shaded by a small cover look healthy, those in the rays look pale.`
- **Check:** Four legs on the near side and none on the dried barrels. Fixes: the Sun cut off at the corner, then five near-side legs.

### Why your body does weird things

#### hiccups: Why do we get hiccups?

- **Prompt:** `What happens in a hiccup. A calm, simplified side-view cross-section of an adult's head, neck and upper body, facing right, skin in a soft neutral tone. Inside: the two lungs in soft pink, and under them the dome-shaped diaphragm muscle highlighted in warm orange, shown flattening downward with a short bold arrow pointing down beneath it; a faint dashed outline above it shows its relaxed dome position. A light blue stream of air rushes in through the mouth and down the windpipe, with small arrows pointing inward. In the throat, the vocal cords are highlighted, and a dashed line leads to a round magnified inset on the right showing the two vocal folds seen from above snapping shut, with small motion lines. A thin yellow dashed line, a nerve, runs from the base of the brain down the neck to the diaphragm, with a small spark where it meets the muscle. Friendly and clean, not gory.`
- **Check:** The diaphragm flattens downward and air flows in; the vocal folds are closed. ChatGPT drew a three-quarter front view instead of a side cross-section, which the founder kept. This was the sample the founder approved for the style.

#### brain_freeze: What is brain freeze?

- **Prompt:** `What happens in a brain freeze. A side-view cross-section of a young person's head, facing right, holding a spoonful of ice cream at their open mouth. Inside: the brain, and an icy blue cold patch on the roof of the mouth with tiny snowflakes. A thin yellow nerve runs from it up to the forehead. At the front of the brain, one red artery is highlighted, wider in the middle, with small outward arrows. The middle of the forehead glows with soft red rings. A dashed line leads to a round inset on the right showing that artery narrow, then widened. Friendly, not gory. Clean light background.`
- **Check:** Cold on the palate, pain in the forehead, the artery widening. Kept on the first try.

#### contagious_yawning: Why is yawning contagious?

- **Prompt:** `How a yawn spreads. Five figures in a row: a woman yawning widely; close beside her, her teenage son also yawning; a friend beginning to yawn; a casual acquaintance further away with only a slight yawn; a stranger reading a book, not yawning. Curved dashed arrows carry the yawn from the woman: thick to her son, thinner to the friend, thin to the acquaintance, and very faint, fading out, to the stranger. A small dog at her feet also yawning. Clean light background.`
- **Check:** Arrows thin out with social distance. Kept on the first try.

#### foot_falling_asleep: Why does your foot "fall asleep"?

- **Prompt:** `Why a foot falls asleep. An adult sitting on a chair, side view, one leg crossed over the other knee. The crossed leg is a soft cutaway: a yellow nerve wraps around the outer side of the knee where it rests on the other knee, with a thin red vessel beside it, both squeezed narrow by two small inward arrows. Below the squeeze the nerve is grey and the lower leg and foot are pale bluish. A dashed circle leads to a round inset: the nerve as a pinched bundle of fibres, some dark and silent, others sparking. A curved arrow leads to a second inset: the same foot after uncrossing, with tiny prickly sparkles for pins and needles. Clean light background.`
- **Check:** Only the crossed leg is affected; the first try tinted the supporting leg blue too.

#### goosebumps: Why do we get goosebumps?

- **Prompt:** `How goosebumps form. On the left, a bare forearm with goosebumps and tiny snowflakes above it. A dashed circle leads to a large skin cross-section with two hair follicles. Left, relaxed: the hair slanted almost flat, its tiny strap-shaped muscle long and relaxed, the skin flat. Right, contracted: the muscle shorter, thicker and red, pulling the hair upright, the skin raised in a small bump. A thin yellow nerve fibre comes from below and touches the contracted muscle, with a small spark. Clean light background.`
- **Check:** The muscle sits on the side the hair slopes toward (as in Gray's Anatomy). Kept on the first try.

#### wrinkly_fingers: Why do fingers wrinkle in water?

- **Prompt:** `Why fingers wrinkle in water. On the left, a relaxed hand resting in a bowl of warm water with gentle steam, thumb and four fingers, wrinkled fingertips. A dashed circle around one fingertip leads to two round cross-section insets. Before: a plump smooth fingertip with wide red vessels. After: the vessels much narrower, the pulp slightly shrunk and the skin folded into grooves; a thin yellow nerve runs to the vessels with small sparks and inward arrows. A small arrow between the insets. Clean light background.`
- **Check:** The whole bowl inside the frame (the first try cut it off); thumb plus four fingers; vessels clearly thinner after.

### Rome: what lasted

#### gladiators_death: Did gladiators fight to the death?

- **Prompt:** `How a Roman gladiator fight could end without a death. Inside a sunlit amphitheatre, on the sand: a winner with a rectangular shield and crested helmet lowers his sword; the loser kneels with his shield on the ground, raising one index finger to ask for mercy; between them, a referee in a white tunic with a long staff holds the winner back. The crowd waves white cloths. In a decorated box, the sponsor of the games in a white toga leans forward with an open hand raised, deciding. No blood, no wounds, no thumbs-down.`
- **Check:** No thumbs-down, no gore. Kept on the first try (the referee holds the winner by the shield rather than the sword arm).

#### latin_to_portuguese: How did Latin turn into Portuguese?

- **Prompt:** `How Latin became Portuguese, as an illustrated map of the western Mediterranean with accurate geography and no modern borders. From Rome, a red dashed arrow with a small Roman galley crosses west to the Iberian Peninsula, which takes a soft red tint. The north-west corner of the peninsula glows green, and green arrows run south from it along the Atlantic side to the south coast, the land that is Portugal today. Small Roman soldiers and farmers by the red arrow; medieval knights and a cart by the green arrows. Parchment land, soft blue sea.`
- **Check:** The ship must be a Roman galley (oars, ram, square sail) and Rome must not show the Colosseum: the first try had both wrong.

#### roman_concrete: Why is Roman concrete still standing?

- **Prompt:** `Why Roman concrete lasts. On the left, a Roman harbour wall in the sea. A dashed circle below the waterline leads to a large round inset: grey mortar with chunks of reddish volcanic rock and brick, small white lime lumps and pores where seawater has seeped in, with pale blue plate- and needle-shaped crystals growing inside them. A dashed line from a lime lump leads to a second inset showing a crack in two steps: a thin crack reaching a lime lump with water trickling in, then the crack sealed with white mineral. Clean light background.`
- **Check:** Crystals in the pores; the crack sealed at a lime lump. Kept on the first try.

#### roman_roads: How did Roman roads last 2,000 years?

- **Prompt:** `How a Roman road was built, as a cutaway block of road running into an Italian countryside with cypresses. Layers from the bottom: fist-sized stones; broken stone in lime mortar; crushed brick and pottery in lime; and on top large, tightly fitted, many-sided dark lava paving stones. The surface is higher in the middle, with kerb stones, and the road sits on a raised bank of earth with a shallow ditch along each side. Light rain, and blue arrows show water running off the surface into the ditches.`
- **Check:** Raised on a bank, not sunk in a trench; polygonal paving; a Roman villa, not a farmhouse (all three wrong in the first try).

#### when_rome_fell: When did the Roman Empire fall?

- **Prompt:** `When the Roman Empire fell, in two parts. Top two-thirds: a map of the Mediterranean, the empire split by a dashed line through the Balkans to Libya; the western half faded grey with a toppled crown near Rome, the eastern half bright gold with a shining crown over Constantinople, drawn as a small walled city with domes. Bottom third: two ribbons like a timeline without numbers, both starting at the same point on the left: a short grey one ending at a broken column, and a gold one about three times longer ending at massive city walls. Parchment land, soft blue sea.`
- **Check:** Both ribbons start together (the first try started the gold one where the grey ended); Italy shaped like a boot. Made in a new chat after the batch 3 chat stopped answering.

### Middle Ages myths

#### armour_weight: Could knights in armour barely move?

- **Prompt:** `How well a knight could move in armour. The same knight in 15th-century plate armour three times on a grassy field: mounting a horse on his own, one foot in the stirrup, no crane or ladder; running with long strides, with small downward arrows spread evenly over his shoulders, chest, hips, arms and legs; and getting up from the ground with one hand and one knee. The horse has four legs.`
- **Check:** No help to mount; the weight arrows spread over the body. Kept on the first try.

#### black_death_wages: Why did wages soar after the Black Death?

- **Prompt:** `Why wages rose after the Black Death, as the same English village and wheat field before and after. Before: many peasants harvesting and a long queue in front of a landowner who hands each one a single coin. After: only three workers, wheat left standing, cottages boarded up with no chimney smoke; the landowner holds out three coins, a second landowner beckons another worker with a bag of coins, and an official holds up a sealed parchment that everyone ignores. No bodies, no illness shown.`
- **Check:** The scroll has no readable text. Kept on the first try (the clothes lean Tudor).

#### flat_earth_myth: Did medieval people think the Earth was flat?

- **Prompt:** `Medieval scholars knew the Earth was round. Left two-thirds: a medieval university classroom; a teacher points at the small round Earth at the centre of a brass armillary sphere, students on benches, and an illuminated manuscript showing a round Earth inside circles with only decorative lines for writing. Right third, behind a dashed line, in sepia like an old engraving: a 19th-century writer at a desk by an oil lamp, imagining a flat disc-shaped Earth with a ship tipping over its edge.`
- **Check:** No text in the manuscript. Kept on the first try.

#### horned_helmets: Did Vikings wear horned helmets?

- **Prompt:** `Where the horned Viking helmet came from, as three scenes along a timeline arrow. Bronze Age: two bronze ceremonial helmets with long curved horns, small eyes and a beak, left as an offering at a misty Danish bog. Viking Age: a warrior with a round shield in a plain rounded iron cap with a spectacle-like eye guard and no horns, a longship on a fjord behind. 19th century: an opera singer on stage in a horned costume helmet, with a painter at an easel.`
- **Check:** No horns on the Viking. The first try had electric footlights in 1876; gas flames now.

#### medieval_bathing: Did people in the Middle Ages never bathe?

- **Prompt:** `A medieval town bathhouse as a cutaway with the front wall removed: townspeople bathing modestly in round wooden tubs, seen from the shoulders up; an attendant pouring hot water; a worker stoking a fire under a copper cauldron; next door, a bakery whose brick oven sends wavy orange heat arrows through the shared wall to the bath water. Outside, a crier rings a hand bell and two people walk in carrying towels. Fully modest, no nudity, no signs.`
- **Check:** Modest; the bakery heats the water. Kept on the first try.

#### medieval_life_expectancy: Did people in the Middle Ages die at 30?

- **Prompt:** `Why the medieval average age of death was so low. A horizontal path like a timeline without numbers, from a cradle on the left to an old man with a stick on the right. At the start, a dense cluster of small plain grave markers with flowers (no bodies); then a few young adults; then a big crowd of middle-aged adults; then a smaller group of elderly people. A thin dashed vertical line topped by a small balance scale rises about one third of the way along, in the near-empty gap: the average falls where hardly anyone is.`
- **Check:** The grave markers carry only a small cross; the first try had letter-like carvings.

### Medieval inventions

#### arabic_numerals: Why do we write "Arabic" numerals?

- **Prompt:** `How our digits travelled to Europe, as a map from India on the right to Spain and Italy on the left. A glowing golden dashed route runs from India to Baghdad, along North Africa to the coast of Algeria, then north to Pisa, with a branch into Spain. Along it: an Indian scholar writing on palm leaves; an Arab scholar with a book and an astrolabe in Baghdad; a young Italian merchant's son learning from an Arab teacher at an Algerian harbour; in Pisa, the same man grown up with a thick book, an old abacus pushed aside. Parchment land, no text or digits anywhere.`
- **Check:** No borders and no Leaning Tower (both in the first try). The geography is only approximate.

#### eyeglasses_invention: Who invented eyeglasses?

- **Prompt:** `How the first eyeglasses helped people read. An elderly friar reading by candlelight, holding up the earliest spectacles: two round convex lenses riveted together with no arms; a glass reading stone on the page. Two round insets of an eye looking at a page: without glasses, the rays meet behind the back of the eye and a small page icon is blurry; with a convex lens in front, the rays meet on the back of the eye and the page is sharp.`
- **Check:** Focus behind the eye without the lens, on the retina with it. Kept on the first try.

#### gutenberg_press: How did Gutenberg's press spread books so fast?

- **Prompt:** `How Gutenberg's workshop worked, around 1450, as four steps joined by arrows: a typesetter at a slanted type case lines up metal letters in a composing stick; a worker inks the locked type with two leather ink balls; a printer pulls the long bar of a big wooden screw press; printed sheets dry on cords and a stack of identical pages sits beside a bound book. A round inset shows one metal type block. Printed pages show only grey lines too small to read.`
- **Check:** No readable letters. Kept on the first try.

#### mechanical_clocks: How did mechanical clocks change the day?

- **Prompt:** `How a medieval tower clock worked, around 1300. A stone church tower as a cutaway: a bronze bell with a hammer at the top; below, an iron frame where a heavy weight hangs on a rope wound round a drum, falling slowly down a shaft; the drum turns a toothed wheel that catches on a vertical rod with two small flags (the verge), topped by a swinging bar with a weight at each end (the foliot). A dashed circle leads to an inset of the verge and foliot. No clock face or hands. Townspeople and a monk look up as the bell rings.`
- **Check:** No dial or hands. Kept on the first try (the crown wheel is drawn as an ordinary gear).

#### medieval_universities: Why are universities a medieval idea?

- **Prompt:** `How the first university worked in medieval Bologna, where the students were in charge. A vaulted lecture hall: a teacher lectures from a raised canopied chair; students from many lands sit on benches with books. In front, a student hands the teacher a purse of coins as his pay, beside the elected student rector in a red robe with a staff of office and a classmate holding a parchment of rules with a red seal. Bologna's brick towers through the window. Only faint lines in the books.`
- **Check:** The student pays the teacher. Kept on the first try.

### Pompeii

#### herculaneum_fate: Why was Herculaneum's fate different?

- **Prompt:** `Why Herculaneum's fate was different, as a cross-section through the ground with a quiet Vesuvius behind. Left, Pompeii: houses buried in light grey pumice up to their roofs, with a short dashed double-headed arrow. Right, seaside Herculaneum: houses buried under a layer of solid brown volcanic mud about three times deeper, with a much longer arrow, and arched stone vaults on the old shore. A dashed circle in one house leads to an inset of blackened wooden furniture that kept its shape: a cradle, a bed and a door with nails. No people, no skeletons.`
- **Check:** Pompeii's houses must be inside the pumice and Herculaneum's layer much deeper. Three tries never got both at once: try 2 has the houses filled but the layer only 1.5 times deeper, try 3 (kept) is about four times deeper but the pumice only covers the roofs.

#### herculaneum_scrolls_ai: How is AI reading the burned scrolls?

- **Prompt:** `How scientists read a burned scroll without opening it, as four steps: a black, cracked carbonised papyrus scroll on a padded stand; the scroll in a scanner with an X-ray beam from a ring-shaped machine; on a monitor, a glowing 3D spiral of its layers with one highlighted; on a second monitor, that layer virtually unrolled flat, with faint ink strokes highlighted in orange that form no real letters. A young student at a laptop beside them.`
- **Check:** No readable letters on the screens. Kept on the first try.

#### pompeii_body_casts: How were Pompeii's body casts made?

- **Prompt:** `How the Pompeii plaster casts were made, as four cross-section panels through the same ground, calm and respectful: a simple featureless grey figure curled on an old Roman street, being covered by ash; centuries later, only a hollow in its shape inside the hardened ash, with a few bone fragments; an archaeologist on the surface pours liquid plaster down a small hole into the hollow; workers dig down to reveal the white plaster figure on the old street. The street stays at the bottom, the ash above it, and earth and grass on top.`
- **Check:** The layer order. The first try put the paved street on top, with the hollow under it.

#### pompeii_graffiti: What does Pompeii's graffiti say?

- **Prompt:** `A Pompeii street wall as a noticeboard before the eruption: a signwriter on a ladder paints a large red notice shown only as abstract red brush strokes; townspeople have scratched drawings into the plaster (a gladiator, a ship, a caricature face, a heart) and a woman scratches another; a child draws a gladiator in charcoal; two men laugh and point. Shops behind, Vesuvius quiet and green. No readable text.`
- **Check:** No real letters; no smoke on Vesuvius (the first try had a plume).

#### pompeii_in_brazil: Is there a piece of Pompeii in Brazil?

- **Prompt:** `How pieces of Pompeii reached Brazil and survived a fire, in three scenes: a 19th-century sailing frigate with crates and a framed fragment of Roman wall painting crosses from the Bay of Naples to the bay of Rio de Janeiro; a pale neoclassical palace museum burning at night, firefighters spraying water; restorers in white coats piecing together the fragments of a Roman wall painting with a dark background, about half reassembled. No flags.`
- **Check:** Kept on the first try. The painting is invented (a dolphin and an octopus), not the real "Dragon and Two Dolphins", so the alt text only says "a Roman wall painting".

#### pompeii_street_food: Did Romans eat fast food?

- **Prompt:** `A Roman street-food counter, a thermopolium, in Pompeii at lunchtime: an L-shaped masonry counter with large clay jars sunk into its top, some steaming; its front painted with two mallard ducks hanging upside down, a rooster and a dog on a lead. A cook ladles stew; amphorae and a brazier behind; customers eat, pay and wait; a small dog sleeps in a corner. A round inset shows one jar in cross-section. Vesuvius quiet in the distance. No signs.`
- **Check:** The counter paintings match the lesson. Kept on the first try.

#### vesuvius_eruption_79: What happened the day Vesuvius erupted?

- **Prompt:** `The eruption of Vesuvius in AD 79 across the Bay of Naples. On the right, Vesuvius sends up a huge ash column that spreads flat at the top like an umbrella pine; the wind carries the cloud south-east, where ash and pumice rain on walled Pompeii. On the near slope a glowing avalanche of hot gas and ash races toward seaside Herculaneum. On the far left, at Misenum, a young Roman in a toga watches from a terrace, and Roman galleys row across the bay toward the volcano.`
- **Check:** Misenum across the bay, Pompeii under the ash cloud, the flow heading to Herculaneum. Kept on the first try; it shows the daytime column and the night-time flows together.

## House style (add to every prompt)

```text
Polished educational illustration in the style of a high-end museum or textbook infographic: soft shading, gentle gradients, realistic but clean, calm natural colours. Wide landscape, exactly twice as wide as tall, with nothing important near the edges. Absolutely no text, letters, numbers, labels, logos or watermarks; arrows and dashed lines are fine. Reply only with the image.
```

## Brazil in space

#### equator_launch_alcantara: Why launch rockets near the equator?

- **Prompt:** `Why rockets launch near the equator. On the left, a realistic Earth seen from space, South America facing us, very slightly wider at the equator than at the poles (a faint dashed circle shows a perfect sphere for comparison). A thin golden dashed line marks the equator, and a small glowing blue dot marks Alcântara on Brazil's north-east coast, just south of the equator. Two teal arrows on the surface show the speed of Earth's spin from west to east: a long arrow at the equator and a short arrow at a higher latitude. A curved arrow above the North Pole shows the spin direction. On the right, a white rocket climbs away from near the equator towards the east on a curved dashed path, with faint speed streaks behind it. Deep navy space with faint stars.`
- **Check:** Spin and launch are west to east (left to right on the near side); the equator arrow is clearly longer; Alcântara is just south of the equator on Brazil's north-east coast.

#### vls_accident_2003: What happened at Alcântara in 2003?

- **Prompt:** `A calm technical illustration of a historic Brazilian satellite launch vehicle, the VLS-1, standing on its launch pad on a tropical coast in daylight. A tall white mobile service tower on the left; two thin red-and-white lightning masts behind; low green scrub and the ocean in the distance. The rocket is slim and white with a pointed nose: a central core with four strap-on boosters around its base (three visible). One booster is softly outlined in a warm golden glow, and a thin dashed line leads from its bottom to a round magnified inset on the right showing its small cylindrical ignition unit. Peaceful scene, no people.`
- **Check:** ChatGPT refuses the words accident and detonator; keep the wording neutral. Four boosters; nothing violent.

#### inpe_amazon_monitoring: How does INPE watch the Amazon from space?

- **Prompt:** `How satellites watch the Amazon. At the top centre, a small Earth-observation satellite with solar panels, its field of view a pale translucent cone reaching down to the rainforest. Below, an aerial view of dense green Amazon rainforest crossed by a straight dirt road with side roads branching off it, and rectangular brown clearings along them in the typical fishbone pattern of deforestation; one cluster of clearings is outlined with a dashed rectangle, as if just detected. On the left, a round dial with twelve segments (one measurement a year); on the right, a small bell with a row of dots (daily alerts); thin dashed lines link the satellite to both.`
- **Check:** Fishbone pattern of roads and clearings; satellite looks down; no words, dates or charts.

#### cbers_program: What is CBERS?

- **Prompt:** `An Earth-observation satellite at work. A boxy satellite wrapped in gold foil orbits above the curve of the Earth, with a single long dark-blue solar panel wing on one side only. A camera under its body looks down; its field of view is a pale translucent trapezoid on the land below, where a river winds through green and brown terrain. On the left, a small stack of satellite photos of land and rivers floats as what it sends back. On the right, a small ground station with an antenna sends faint signal arcs up to the satellite. Deep space with faint stars.`
- **Check:** ChatGPT refused the version that said the satellite is built by two countries. One solar wing only; no flags.

#### amazonia_1: What was Amazonia-1?

- **Prompt:** `An exploded technical view of a modular satellite, explaining a reusable platform. At the bottom centre, a box-shaped service module (the platform) with a long dark-blue solar panel to the right and a small thruster nozzle underneath. Above it, two alternative top modules float: on the left a solid module with a camera lens, joined to the platform by a solid teal arrow; on the right a ghosted, translucent module with a small dish antenna, joined by a dashed arrow, showing the same platform can carry other instruments. On the far left, a framed aerial view of green Amazon forest with a winding river shows what the camera observes. Clean light background.`
- **Check:** The idea is one platform, interchangeable payloads; no rocket, no launch, no India.

#### marcos_pontes: Who was the first Brazilian in space?

- **Prompt:** `A Soyuz spacecraft approaching the International Space Station to dock, above Earth's curved horizon with a thin glowing blue atmosphere. A dashed path rises from Earth to the Soyuz on the left: a round orbital module at the front, a bell-shaped descent module and a cylindrical service module with two small solar panels. On the right, the space station with its long horizontal truss, several pairs of large golden solar arrays and a cluster of white modules in the middle. A short dashed arrow between them shows the docking approach. Deep space with a few faint stars. The dashed path's arrowhead is at the Soyuz end, so it clearly rises from Earth.`
- **Check:** The first try put the arrowhead at Earth, like a return trip.

## Amazon survival tricks

#### electric_eel: How does an electric eel make electricity?

- **Prompt:** `How an electric eel makes electricity. A long, dark olive electric eel swims in clear Amazon river water, head on the right, with a long fin running along its belly and no tall back fin. A cutaway window along most of its body reveals thousands of thin, flat cells stacked in rows like coins in a battery, glowing softly in gold and coral. A small plus symbol floats above the head end and a minus symbol above the tail end. Bright golden zigzag discharges leave the head towards two small fish on the right. Soft underwater light.`
- **Check:** The electric organs run along most of the body; head end positive; body shaped like a knifefish, not a true eel.

#### boto_echolocation: How does the boto hunt in muddy water?

- **Prompt:** `How the Amazon river dolphin (boto) hunts in muddy water by echolocation. An underwater view of a murky, brownish-green Amazon river, the wavy surface along the top, submerged tree trunks and roots of the flooded forest behind. On the left, a pink boto facing right: long thin beak, a rounded bulging forehead (the melon), small eyes, a low ridge on its back instead of a tall fin. Golden curved sound waves spread from its forehead towards a small silver fish on the right, half hidden in the murk; fainter dashed teal echo waves bounce back from the fish towards the dolphin.`
- **Check:** Long beak, melon, no tall dorsal fin; echoes return from the fish.

#### pirarucu_air_breathing: Why does the pirarucu drown if it can't reach the surface?

- **Prompt:** `Why the pirarucu must breathe air. A huge pirarucu (arapaima) in a warm, greenish Amazon lake, tilted upwards with its mouth breaking the water surface to gulp air, a few bubbles above. Its body is long and dark olive, with bright red scales on the rear half and tail. A cutaway along its back shows the swim bladder as a long, spongy, lung-like organ full of small air pockets, glowing slightly. Faint gill arches behind the head. Below the fish, a curved dashed loop and a small clock face without numbers show that it has to come up again and again. Soft underwater light.`
- **Check:** Red colouring on the rear and tail; the lung-like bladder is along the back; no numbers on the clock.

#### leafcutter_farming: Do leafcutter ants eat leaves?

- **Prompt:** `Leafcutter ants farming fungus, as a cross-section of rainforest ground. Above the surface on the left, a leafy plant; a line of reddish-brown leafcutter ants walks towards a small nest mound, each holding a green leaf fragment over its head. A tunnel leads down from the mound to a large underground chamber filled with a spongy, white-grey fungus garden. Inside the chamber, ants place leaf pieces on the fungus and one ant eats from the fungus. A curved dashed arrow runs from the leaves to the fungus. Warm earthy soil tones.`
- **Check:** Ants eat the fungus, never the leaves; ants have three body parts and six legs.

#### poison_frog_diet: Where do poison dart frogs get their poison?

- **Prompt:** `Where poison dart frogs get their poison, as two rows separated by a thin dashed line. Top row (in the wild): a green rainforest leaf, an arrow, a small ant and a tiny red mite, an arrow, then a brilliant yellow-and-black poison dart frog with two small drops of toxin glistening above it. Bottom row (in captivity): a fruit fly and a cricket, an arrow, then the same kind of frog shown pale and plain, with a small crossed-out drop symbol next to it. Clean light background.`
- **Check:** Toxin flows from diet (ants and mites) to the frog; the captive frog has no toxin.

#### giant_water_lily: How can a giant water lily leaf carry so much weight?

- **Prompt:** `Why a giant water lily leaf can carry weight, in two views. Left: a side view of a huge round lily leaf floating on calm water, very thin and flat with a low upturned rim; five small weights sit evenly spread across the top, each with a small downward arrow; beneath the thin leaf, a shallow network of ribs only a few centimetres deep, like the beams under a floor, with small air pockets between them; the long stalk goes straight down from the centre. Right: the same leaf seen from underneath as a large circle, reddish-purple, with thick ribs radiating from the centre, rings of cross-ribs connecting them, small air-filled pockets and scattered sharp spines. Soft natural light.`
- **Check:** The first try drew the ribs as a deep cone. Weight evenly spread; underside reddish and spiny.

## Everyday science myths

#### blue_veins: Is the blood in your veins blue?

- **Prompt:** `Why veins look blue though blood is red, as a cross-section of human skin. A thin pale outer layer over a thicker pink layer; a small dark-red vein lies just under the surface on the left, and a larger dark-red vein lies deeper on the right. A soft light source in the upper left sends two beams into the skin: a red beam travels deep and reaches the deep vein; a blue beam enters only a little way, scatters into small blue dots and bounces back up to a human eye in the upper right. On the surface, the skin above the shallow vein has a faint reddish tint and above the deep vein a faint bluish tint.`
- **Check:** Both veins are dark red, never blue; red light goes deeper than blue.

#### falling_coin: Could a coin dropped from a skyscraper kill someone?

- **Prompt:** `Why a coin dropped from a skyscraper can't kill anyone. Light sky background. On the left, a tall glass skyscraper seen from the side. Beside it, the same small copper coin at four moments of its fall, top to bottom; under each coin an amber speed arrow: short under the first coin, clearly longer under the second, and the longest under the third and fourth, which are exactly equal. At the lowest coin, a teal arrow pointing up (air resistance) exactly as long as an amber arrow pointing down (weight), with faint air swirls. On the right, a minimal graph with two unlabelled axes: a teal curve rises steeply, then levels off; a faint dashed line keeps climbing (a fall without air).`
- **Check:** Speed arrows grow, then stay equal; up and down arrows at the bottom are equal (the first try drew all arrows the same and the forces unequal).

#### knuckle_cracking: Does cracking your knuckles cause arthritis?

- **Prompt:** `A simple, friendly textbook diagram (not photorealistic, no skin or blood) of a finger joint in a neat cut-away. Two smooth ivory bone ends with pale cartilage caps face each other inside a soft translucent capsule of clear pale-blue fluid. Two arrows on the bones point outwards as they are gently pulled apart. In the fluid between them, a single round gas bubble forms. Soft golden sound arcs rise above the joint.`
- **Check:** A realistic version was blocked by ChatGPT's output filter; keep it stylised. The bubble is forming, not bursting.

#### lightning_strikes_twice: Does lightning never strike the same place twice?

- **Prompt:** `Why lightning strikes the same place many times. Dark grey storm clouds fill the top. On the right, a tall, pointed, isolated granite hill with a small statue with open arms on its summit; three lightning bolts, one bright and two fainter as if at different moments, all strike the statue. On a low hill on the left, a lone tall tree is struck by one fainter bolt. Small low houses in the valley between are untouched. A row of short tally marks glows faintly in the sky on the right. Dramatic but clear lighting.`
- **Check:** Tall, pointed, isolated places get struck; the low houses are not.

#### microwave_inside_out: Do microwaves cook food from the inside out?

- **Prompt:** `How a microwave really heats food, as a block of food cut in half and seen in cross-section. The outer band is hot amber-orange, a middle band is warm gold and the centre is still cool pale blue. Wavy golden microwave arrows come in from both sides and stop within the outer band. Small dashed teal arrows point inwards from the warm band towards the cool centre, showing heat spreading by conduction. In the lower right corner, a small water molecule (one red atom and two white atoms) with a curved arrow showing it spinning. Clean light background.`
- **Check:** The centre is the coolest part; microwaves stop in the outer layer.

#### mpemba_effect: Does hot water freeze faster than cold?

- **Prompt:** `The disputed Mpemba effect. On the left, an open freezer compartment with frosty walls holding two identical glasses: one of hot water with rising steam and one of cold water, with a small snowflake symbol. On the right, a clean minimal graph with two axes and no labels: two temperature curves, amber for hot and teal for cold, fall towards a dashed horizontal freezing line, the hot one starting higher; near the freezing line a soft grey cloud of uncertainty covers the place where they might or might not cross. Light background.`
- **Check:** The graph must not show the hot water clearly winning; no numbers.

#### radioactive_foods: Are bananas and Brazil nuts radioactive?

- **Prompt:** `Why bananas and Brazil nuts carry a tiny amount of natural minerals from the soil. In the centre, a tall Brazil nut tree with a cross-section of the soil below showing its very wide, spreading roots; the soil holds scattered tiny amber specks, and some specks sit along the roots. A dashed arrow runs up the trunk to a round, hard woody pod in the canopy; beside the tree, an opened pod with the nuts packed inside. On the left, a ripe banana with a few tiny amber specks around it. Calm, matter-of-fact natural colours.`
- **Check:** Tiny doses: no warning symbols or glow.

## Brazil's three capitals

#### salvador_first_capital: Why was Salvador Brazil's first capital?

- **Prompt:** `Colonial Salvador in the 1600s, shown as a cross-section from the bay. On the left, the calm sea with a sailing ship. At sea level, the Lower Town with warehouses along the port. A steep escarpment rises to the Upper Town on top, with whitewashed houses, a church with two bell towers and fortified walls. A tall, simple wooden hoist or lift shaft connects the two levels, and a dashed double-headed arrow beside the cliff shows its height. In the upper-left corner, a small inset map shows the city on a peninsula between a large bay and the open ocean. Warm historical colours.`
- **Check:** Upper Town on top of a steep escarpment above the port; peninsula between bay and ocean.

#### rio_capital_1763: Why did the capital move to Rio in 1763?

- **Prompt:** `Why the capital moved to Rio in 1763, as an illustrated 18th-century-style map of south-eastern Brazil, land on the left and the Atlantic on the right. Inland, green mountains with gold nuggets glinting among them (the gold mines). A dashed route runs down from the mines to a port city on the coast, beside a rounded granite peak at the mouth of a bay; a sailing ship leaves the port heading out to sea. Far up the coast, a faded crown marks the old capital; a curved dashed arrow carries the crown down the coast to the port city, where a bright golden crown now sits.`
- **Check:** Mines inland, north of the port; the old capital far up the coast; no names.

#### court_in_rio_1808: How did Rio become the capital of a European empire?

- **Prompt:** `The Portuguese court crossing the Atlantic in 1808, as an illustrated map. Brazil's coast on the left, Portugal and the Iberian coast at the top right. A dark arrow presses into Portugal from the east, standing for the invading army. A small fleet of sailing ships follows a dashed route from Lisbon across the ocean, stops at a port on Brazil's north-east coast, then continues south to a bay further down the coast, where a golden crown sits. Aged-parchment ocean colours.`
- **Check:** Route Lisbon, then Salvador, then Rio; no portraits or flags.

#### inland_capital_idea: When did the idea of an inland capital begin?

- **Prompt:** `The idea of moving Brazil's capital inland, as an illustrated map of Brazil (recognisable outline) with the rest of South America around it to the north, west and south as plain, pale land with thin borders, and the sea only on the east. A marker sits on the south-east coast; a dashed arrow leads from it inland to the central plateau, where a dashed rectangle marks out an area containing a small flat-topped plateau and a golden star. A couple of rivers cross the country. Near the bottom, a 19th-century surveyor's theodolite on a wooden tripod. Clean cartographic style.`
- **Check:** The first try drew Brazil as an island. The rectangle sits in the centre of the country.

#### building_brasilia: How was Brasília built so fast?

- **Prompt:** `Brasília being built in the late 1950s on the red earth of the central plateau under a strong sun. From the left, an open truck loaded with workers drives in along a dirt road. A tall construction crane lifts a load. In the middle, two tall slender towers rise inside scaffolding; on the right, a shallow upturned bowl and a low dome stand on a long low platform. Small worker figures carry materials. In the top right corner, a row of twelve small blocks, ten of them filled in, shows the work nearly finished. Warm, dusty light.`
- **Check:** Two towers, an upturned bowl and a dome; figures small and generic.

#### brasilia_plan_shape: Why is Brasília shaped like an airplane?

- **Prompt:** `Brasília's Plano Piloto from directly above as an elegant planning drawing. A straight axis runs left to right, with government buildings and a small triangular square at its right end by a large blue lake. Crossing it is one single smooth C-shaped curved road, like a drawn bow: its middle, at the crossing, sits furthest to the left and both ends sweep evenly to the right towards the lake, parallel to the curved rows of residential blocks on either side. One faint dashed straight vertical line through the crossing shows where a straight axis would have been, with a small dashed arrow from it to the curved road. Soft greens and sandy tones. Do not draw an airplane.`
- **Check:** Took three tries: the curved axis came out straight, then S-shaped. It must be one smooth arc.

## Where your attention goes

#### cocktail_party_effect: How do you hear your own name across a noisy room?

- **Prompt:** `How your own name cuts through the noise of a party. On the left, a cloud of faded, blank grey speech bubbles. One bright purple speech bubble holds a small golden star, standing for the listener's name. On the right, a head in profile facing left, drawn as a smooth, softly shaded translucent silhouette with no facial features, showing the brain and a funnel-shaped filter inside. Dotted grey lines from the faded bubbles fade out just before the ear; a solid purple arrow carries the star bubble into the ear, through the funnel, and lights up a glowing spot in the brain.`
- **Check:** The first try drew a realistic face with the arrow entering the forehead.

#### invisible_gorilla: How did half the viewers miss a gorilla?

- **Prompt:** `The invisible gorilla experiment. A simple indoor court with six small players, three in white shirts and three in black shirts, passing two orange basketballs; dashed purple arcs trace the passes of the white team only, and a small purple tally of marks in the top left counts them. Right in the middle of the scene, a large person in a gorilla suit stands thumping its chest, drawn faint and semi-transparent with a dashed outline, as if unnoticed. Soft indoor lighting.`
- **Check:** Only the white team's passes are traced; the gorilla is in plain sight in the middle.

#### multitasking_switching: Can you really do two things at once?

- **Prompt:** `Why switching between tasks costs time. At the top, two task cards: on the left, simple arithmetic symbols; on the right, a triangle, a square and a circle. Between them, two small interlocking gears. Below, two timelines: the top one is one long purple block followed by one long teal block; the bottom one alternates short purple and teal blocks with small grey gaps between them and ends noticeably later. A dashed vertical line and a purple arrow show the extra time. Clean light background.`
- **Check:** The switching timeline must end later than the one-at-a-time timeline.

#### saccadic_suppression: Why don't you see the world blur when your eyes jump?

- **Prompt:** `Why you don't see a blur when your eyes jump. A wide landscape panel with two small target dots, left and right, and a purple arc arrow showing the gaze jumping from one to the other; the middle of the panel is smeared and darkened, as the blurred view the eye would get during the jump. Below, a realistic human eye looking sideways, and under it a timeline bar: teal (seeing), then a dark segment (vision switched off) that starts just before a small dashed marker for the start of the eye movement, then teal again.`
- **Check:** The dark segment starts slightly before the eye movement. The current picture only brackets the dark segment; ask for it to start clearly before the eye-movement marker if you redo it.

#### stopped_clock_illusion: Why does a clock's second hand seem to stop when you glance at it?

- **Prompt:** `The stopped-clock illusion. On the left, a realistic human eye; a dashed arrow arcs from it to a classic analogue wall clock on the right with a thin purple second hand. Below, a timeline of seconds: the first block, purple, is about twice as long as the three equal teal blocks after it. A curved purple arrow points backwards from the start of the first block to a small dashed marker before it, showing the image stretched back in time. Clean light background; the clock face has marks but no numbers.`
- **Check:** Only the first second is longer; the later seconds are equal; no numbers on the clock.

#### time_slows_fear: Does time really slow down when you're scared?

- **Prompt:** `Why a scare seems to last longer. On the left, a tall free-fall tower against the sky; a small figure falls backwards, lying flat, towards a large safety net at the bottom; a small wrist display beside it shows rapidly flickering blocks. On the right, two film strips starting at the same point: the upper one has four frames; the lower one is noticeably longer and packed with more, denser frames. A golden arrow marks the extra length. Clean light background.`
- **Check:** The memory strip is longer, not the actual fall; no numbers.

## The Moon shapes Earth (published)

#### moon_tidal_locking: Why does the Moon always show the same face?

- **Prompt:** `Why the Moon always shows the same face. A realistic Earth in the centre of a dashed circular orbit; the Moon is shown at four positions around it: top, right, bottom and left. At every position the same distinctive dark patch on the Moon faces Earth, so the patch turns a quarter turn each time. Small arrows along the orbit show the direction of travel. Deep navy space with faint stars.`
- **Check:** The same patch always faces Earth.

#### tides: Why are there two high tides a day?

- **Prompt:** `Why there are two high tides a day. Deep navy space with faint stars. On the left, a realistic Earth seen from above the North Pole, with blue oceans, recognisable continents and soft white clouds. Around it, a translucent aqua layer of ocean water drawn as an exaggerated oval that bulges out equally on two sides: one bulge towards the Moon and one on the opposite side. On the right, a smaller realistic grey Moon with craters. Between them, a few subtle golden arrows pointing from Earth towards the Moon, showing the Moon's pull.`
- **Check:** Two equal bulges; the arrows point towards the Moon (the first try pointed them at Earth). No Sun.

#### day_lengthening: Are Earth's days getting longer?

- **Prompt:** `Why Earth's days slowly get longer. On the left, a realistic Earth with a translucent ocean layer bulging gently and equally on both sides along the Earth-Moon line and a curved arrow showing its spin slowing, a small translucent clock face without numbers overlaid on it. On the right, the Moon with a small arrow pointing away from Earth, as it slowly drifts outward. A faint dotted arc of tidal pull links them. Deep navy space with faint stars.`
- **Check:** The first try showed only one bulge; tides make two.

#### eclipses_rare: Why isn't there an eclipse every month?

- **Prompt:** `Why eclipses are rare. The glowing Sun on the left, the Moon in the middle and Earth on the right, lined up, with a faint shadow cone from the Moon reaching Earth and a small dark spot where it lands. A thin tilted ellipse shows the Moon's orbit, tilted against the line from Sun to Earth, with two faded Moons at other points on the orbit sitting above and below the line. Not to scale. Deep space background.`
- **Check:** The Moon's orbit is tilted, so it usually passes above or below the line.

## How memory works (published)

#### forgetting_curve: How fast do you forget?

- **Prompt:** `The forgetting curve. A clean minimal graph with two axes and no labels: a faint dashed curve drops steeply and then levels out low. Over it, a bold teal line drops, jumps back up at three review moments marked with small glowing mint circles, and drops more gently after each review, levelling out higher each time. Clean light background.`
- **Check:** Forgetting is fastest at first; each review slows it.

#### spacing_effect: Why does spacing out your study work better?

- **Prompt:** `Spaced study. A tidy wall calendar with a grid of days, no numbers; a few study sessions are marked as small open books on separate, spread-out days, the rest of the days empty. Beside it, a small plant that has grown taller with each session. Clean light background.`
- **Check:** Sessions spread out, not grouped; no numbers or dates.

#### testing_effect: Why does trying to remember teach more than rereading?

- **Prompt:** `The testing effect. On the left, a closed book and a blank flashcard with a large question mark; a dashed teal path leads from the card to a glowing purple spark inside a soft mint circle on the right, a memory being pulled out. Below the spark, a small tick mark appears as the answer is checked. Clean light background.`
- **Check:** Recall before checking, not rereading.

#### retrieval_cues: Why can a cue bring a memory back?

- **Prompt:** `How a cue brings a memory back. On the left, a purple luggage-style label tag with a small piece of fruit drawn on it; a dashed teal line leads from it to a wooden cabinet of six drawers on the right. One drawer is pulled open and glows softly, showing small objects inside; the other drawers stay closed. Clean light background.`
- **Check:** The cue opens one drawer among several.

#### sleep_memory: What does your brain do with your memories while you sleep?

- **Prompt:** `Memory during sleep. A person sleeping peacefully under a blanket on the left, seen from behind, with a purple crescent moon above the bed. On the right, a soft translucent network of glowing mint nodes joined by teal lines, with a few connections brightening, as memories being linked during sleep. Calm night colours. No letter Z symbols.`
- **Check:** Keep it suggestive; the person seen from behind.

## Kitchen chemistry (published)

#### maillard_reaction: Why do bread, steak and coffee turn brown and smell so good?

- **Prompt:** `The Maillard reaction. On the left, a golden-brown crusty loaf of bread on a board; in the middle, a seared steak in a hot dry pan; on the right, a cup of coffee with roasted beans. Small translucent aroma molecules, drawn as linked spheres, rise from all three. Warm kitchen light.`
- **Check:** Browning on dry, very hot surfaces; no boiling water.

#### onion_tears: Why does cutting onions make you cry?

- **Prompt:** `Why cutting onions makes you cry. On a cutting board on the left, a halved onion with a knife; small translucent puffs of gas rise from the cut surface and drift right towards a single human eye, drawn alone, with one tear forming below it. Clean light background.`
- **Check:** Gas appears only from the cut surface; show the eye alone, not a face.

#### salt_boiling: Does salt make pasta water boil faster?

- **Prompt:** `What salt really does to boiling water. A pot of water on a stove with bubbles rising; salt grains fall in from a salt shaker above, and around each grain a small burst of bubbles forms. A thermometer beside the pot rises just a hair above its usual mark. Clean kitchen background.`
- **Check:** The bubbles form on the grains; salt slightly raises the boiling point; no numbers.

#### altitude_boiling: Why does water boil below 100 °C up a mountain?

- **Prompt:** `Why water boils at a lower temperature up a mountain. A snowy mountain, with a small camping pot steaming near the summit and another pot at its foot; a column of air arrows presses down, many arrows at the foot and fewer near the summit. On the right, two thermometers: the summit one reads lower than the one at the foot. Clear sky.`
- **Check:** Less air pressure up high, lower boiling temperature; no numbers.

## The body renews itself (published)

#### red_blood_cells: How long does a red blood cell live?

- **Prompt:** `Red blood cells on their journey. A cut-away blood vessel running across the image, with many red blood cells flowing through it: each a smooth red disc dimpled on both sides, seen at different angles. On the left, a cross-section of spongy bone marrow releasing new cells into the stream. Soft medical-illustration lighting.`
- **Check:** Discs dimpled on both sides, no nucleus.

#### bone_remodeling: Is your skeleton alive?

- **Prompt:** `Bone remodelling. A long bone with a magnified cut-away window into its spongy inner structure. Inside, large cells nibble away a small pit of old bone, and nearby smaller cells line up laying down fresh new bone matrix. A curved arrow underneath shows the continuing cycle of removal and rebuilding. Soft medical-illustration lighting.`
- **Check:** Removal and rebuilding side by side, as a cycle.

#### seven_year_myth: Does your entire body replace itself every seven years?

- **Prompt:** `Different parts of the body renew at different speeds. A translucent human figure seen from the front with a few highlighted areas: the stomach lining, the blood, the skin and the brain. Beside each, a small circular arrow of a different size and speed: small fast circles for the stomach lining, medium ones for blood and skin, and a still, solid ring for the brain's neurons. Clean light background.`
- **Check:** Many different timetables, no single cycle; no numbers.

#### skin_renewal: Where does your old skin go?

- **Prompt:** `How skin renews itself, as a cross-section of the outer skin. At the base, round, plump new cells; above them, cells that grow flatter layer by layer; at the surface, thin flat dead cells, with a few flakes lifting away into the air. A dashed arrow on the side points upward. Soft medical-illustration lighting.`
- **Check:** New cells at the base move up, flatten and flake off.

#### stomach_lining: Why doesn't your stomach digest itself?

- **Prompt:** `Why the stomach doesn't digest itself. A cut-away human stomach with its muscular wall; a thick glistening layer of protective mucus lines the inside of the wall; inside the stomach, droplets of acid stay kept away from the wall by the mucus layer. A small magnified inset shows the surface cells under the mucus. Soft medical-illustration lighting.`
- **Check:** The mucus layer separates acid from the wall.

## The Portuguese language in Brazil (published)

#### tordesillas: Why does Brazil speak Portuguese rather than Spanish?

- **Prompt:** `The Treaty of Tordesillas line. An aged parchment map of the Atlantic and South America in 15th-century style, with a dashed north-south line drawn down the map, cutting through the eastern bulge of South America; the land east of the line is lightly tinted one colour and the land to the west another. A compass rose in the lower right and a small sailing ship in the ocean. No words or names on the map.`
- **Check:** The line runs north to south and cuts off the eastern part of South America.

#### lingua_geral: What language did colonial São Paulo speak?

- **Prompt:** `The general language of colonial São Paulo. A winding river through forest, with a small colonial village of whitewashed houses and a chapel on the riverbank, and a canoe on the water. Above, two blank speech bubbles overlap in soft brown and mint, standing for two languages mixing. Warm historical colours.`
- **Check:** The speech bubbles are blank, with no letters.

#### pombal_directorate: How did the Crown try to impose Portuguese in Brazil?

- **Prompt:** `An 18th-century royal decree. An official document on aged paper covered in illegible handwritten lines, a red wax seal with ribbons at the bottom, a quill and inkwell beside it, on a dark wooden desk. Warm candlelit colours.`
- **Check:** The writing is illegible marks, not real words.

#### tupi_words: Which everyday Portuguese words came from Tupi?

- **Prompt:** `Things whose Portuguese names come from Tupi, arranged as a friendly still life: a pineapple, a toco toucan perched on a branch, a capybara, a bowl of popcorn and cassava roots. Bright natural colours on a light background.`
- **Check:** The toco toucan is black with a white throat and a large orange beak; no written words.
