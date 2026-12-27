// The Lens Lab's step-by-step lessons. Each step has words and a picture drawn from the numbers by RayFig.
// `id` is saved with the student's progress: never change one, and add new lessons anywhere in the list.
export const LESSONS = [
  { id: "bend", title: "What a lens does", time: "Start here", steps: [
    { t: "Light from far away arrives as parallel rays. A **converging lens** is thick in the middle, and it bends every one of those rays toward a single point.", fig: { bundle: true, f: 20 } },
    { t: "That point is the **focal point, F**. Its distance from the lens is the **focal length, f**. There is an F on each side, because light can come from either way. 2F just means twice as far.", fig: { bundle: true, f: 20 } },
    { t: "A **diverging lens** is thin in the middle, and it spreads the rays apart. Trace them backward (dashed) and they seem to come from the F on the side the light came from. That's why its focal length counts as **negative**.", fig: { bundle: true, f: -20 } },
    { t: "Quick way to remember: **light bends toward the thick part of the glass.** Thick middle: rays come together. Thick edges: rays spread out.", fig: { bundle: true, f: -20 } },
  ], ask: "A lens is thicker at its edges than in its middle. What does it do to parallel light?", ans: "It spreads the light. Light bends toward the thick part, and here that's the edges, so it's a diverging lens with a negative f." },
  { id: "rays", title: "Draw the three rays", time: "The skill the test wants", steps: [
    { t: "Start at the **top of the object**. Every ray you draw starts there. The bottom sits on the axis, so its image sits on the axis too.", fig: { so: 35, f: 14, show: [], img: false } },
    { t: "**Ray 1 (red): in parallel, out through F.** Go straight across to the lens, then bend down through the F on the far side.", fig: { so: 35, f: 14, show: [1], img: false } },
    { t: "**Ray 2 (gold): straight through the middle.** The center of the lens acts like flat glass, so this ray doesn't bend at all. It's the easiest one. Draw it every time.", fig: { so: 35, f: 14, show: [1, 2], img: false } },
    { t: "**Where they cross is the top of the image.** Two rays are enough. Draw the image from the axis to the crossing point. This one is upside down and smaller.", fig: { so: 35, f: 14, show: [1, 2] } },
    { t: "**Ray 3 (green): in through F, out parallel.** It's ray 1 in reverse, and it's your check. If it misses the crossing point, one of the others is off.", fig: { so: 35, f: 14 } },
  ], ask: "You only have time for two rays. Which two, and what do they tell you?", ans: "Any two work, but parallel-then-F and straight-through-the-middle are the quickest. Where they cross is the top of the image, and that one point gives you its place, its size and which way up it is." },
  { id: "zones", title: "Same lens, five places", time: "The big picture", steps: [
    { t: "**Beyond 2F: real, upside down, smaller.** The image lands between F and 2F on the other side. This is a camera, and it's your eye.", fig: { so: 45, f: 15 } },
    { t: "**At 2F: real, upside down, same size.** The image is at 2F too. This is the balance point.", fig: { so: 30, f: 15 } },
    { t: "**Between F and 2F: real, upside down, larger.** As the object moves in, the image moves out and grows. This is a projector.", fig: { so: 22, f: 15 } },
    { t: "**At F: no image.** The rays leave parallel, so they never cross. This is where everything is about to flip.", fig: { so: 15, f: 15 } },
    { t: "**Inside F: virtual, right side up, larger.** The rays are still spreading when they leave. Trace them back and they meet behind the object. This is a magnifying glass.", fig: { so: 9, f: 15 } },
  ], ask: "The object crosses 2F, moving toward the lens. Later it crosses F. What changes at each one?", ans: "At 2F only the size changes: smaller becomes larger. At F the image flips: real and upside down becomes virtual and right side up. 2F is about size. F is about real or virtual." },
  { id: "real", title: "Real or virtual?", time: "The part that trips people up", steps: [
    { t: "**Real: the light really gets there.** The rays cross on the far side of the lens. Put a screen at that spot and a picture appears on it.", fig: { so: 26, f: 15, screen: true } },
    { t: "**Virtual: the light only seems to come from there.** The solid rays are spreading and never cross. Your eye follows them straight back (dashed) to a spot where no light ever was. A screen there would show nothing.", fig: { so: 9, f: 15 } },
    { t: "So ask one question: **do the solid lines cross?** Yes: real. Only the dashed lines: virtual.", fig: { so: 9, f: 15, show: [1, 2] } },
    { t: "For one lens, two pairs always go together: **real and upside down**, or **virtual and right side up**. Know one and you know the other. If an answer choice says \"real and upright\" for a single lens, cross it out.", fig: { so: 26, f: 15, show: [1, 2] } },
  ], ask: "You can see a clear image in a lens, but it won't show up on a sheet of paper wherever you hold it. What do you know about it?", ans: "It's virtual, so it's right side up and on the same side of the lens as the object. If the lens is converging, the object must be inside F." },
  { id: "div", title: "The diverging lens", time: "One answer, every time", steps: [
    { t: "**Ray 1: in parallel, out as if from the near F.** It bends away from the axis. Lay your ruler from the F on the object's side to the point where the ray hits the lens, and draw the solid part beyond the lens.", fig: { so: 36, f: -18, show: [1], img: false } },
    { t: "**Ray 2: straight through the middle.** Same as always.", fig: { so: 36, f: -18, show: [1, 2], img: false } },
    { t: "The solid lines never cross. The **dashed** line and ray 2 do, on the object's side. That's the image: **virtual, right side up, smaller**.", fig: { so: 36, f: -18, show: [1, 2] } },
    { t: "Move the object closer and the image grows a little, but it's never larger than the object and never real. **Virtual, upright, smaller, every single time.** That's a free point on the test.", fig: { so: 12, f: -18, show: [1, 2] } },
  ], ask: "Can a diverging lens on its own ever put a picture on a screen?", ans: "No. A screen needs light that really comes together, and a diverging lens spreads it. Its image is always virtual, wherever the object is." },
  { id: "math", title: "The math in four moves", time: "No calculator tricks needed", math: { so: 15, f: 10 }, steps: [
    { t: "**Move 1. Write down f with its sign.** Converging is plus, diverging is minus. Here f = +10 cm and the object is at 15 cm. Before any math, look: 15 is between F (10) and 2F (20), so expect **real, upside down, larger**.", fig: { so: 15, f: 10, show: [], img: false } },
    { t: "**Move 2. Get 1/sᵢ alone:** 1/sᵢ = 1/f − 1/sₒ = 1/10 − 1/15. Use a common denominator: 3/30 − 2/30 = **1/30**.", fig: { so: 15, f: 10, show: [1], img: false } },
    { t: "**Move 3. Flip it.** You found 1/sᵢ, not sᵢ. Turn 1/30 upside down: **sᵢ = 30 cm**. Forgetting to flip is the most common lost point on lenses.", fig: { so: 15, f: 10, show: [1, 2] } },
    { t: "**Move 4. Magnification, then read the signs.** M = −sᵢ/sₒ = −30/15 = **−2**. sᵢ is plus, so it's real. M is minus, so it's upside down. The 2 means twice as tall. That matches what you expected in move 1.", fig: { so: 15, f: 10 } },
  ], ask: "You get 1/sᵢ = −1/20. What's the image distance, and what does the minus sign say?", ans: "sᵢ = −20 cm. The image is virtual, 20 cm from the lens on the same side as the object, and right side up." },
  { id: "signs", title: "Signs, and lens or mirror", time: "Mix-ups to avoid", steps: [
    { t: "**sᵢ plus: real. sᵢ minus: virtual.** That's true for lenses and for mirrors. What differs is where \"real\" is.", fig: { so: 26, f: 15, show: [1, 2] } },
    { t: "Light goes **through** a lens, so a real image is on the **far side**. Light bounces **back** from a mirror, so a real image is on the **same side** as the object. Ask, \"Where does the light end up?\" Real images are there.", fig: { so: 26, f: 15, show: [1, 2], screen: true } },
    { t: "**M plus: right side up. M minus: upside down.** Then drop the sign and look at the number. More than 1 is larger, less than 1 is smaller.", fig: { so: 45, f: 15, show: [1, 2] } },
    { t: "Two favorite test questions. **Cover half the lens:** the whole image is still there, just dimmer, because every point's light passes through every part of the lens. **Graph 1/sᵢ against 1/sₒ:** you get a straight line, and it crosses both axes at 1/f.", fig: { so: 26, f: 15, show: [1, 2] } },
  ], ask: "A concave mirror and a converging lens both have sᵢ = +12 cm. Where is each image?", ans: "Both are real. The mirror's image is 12 cm in front of it, on the object's side. The lens's image is 12 cm beyond it, on the far side." },
];
