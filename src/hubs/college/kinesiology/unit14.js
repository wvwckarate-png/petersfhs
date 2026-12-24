// Unit 14: Bone, Joint, and Tissue Mechanics (with proprioception)
const N = "#002855", G = "#EAAA00", R = "#C0392B", B = "#2F6FC4", K = "#1d2733", BONE = "#F3E7CF", EDGE = "#A98B55";
const fig = (w, h, label, body, caption) => ({ html: `<figure class="mol-fig"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="width:100%;max-width:${w}px;height:auto;font-family:'Nunito',sans-serif"><defs><marker id="k14a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${R}"/></marker></defs>${body}</svg><figcaption>${caption}</figcaption></figure>` });
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${Math.round((o.s || 14) * 1.2)}" font-weight="${o.w || 800}" fill="${o.c || K}"${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ""}>${s}</text>`;
const arr = (d) => `<path d="${d}" fill="none" stroke="${R}" stroke-width="4" marker-end="url(#k14a)"/>`;
const bar = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${BONE}" stroke="${EDGE}" stroke-width="2.5"/>`;

const LOADS = fig(620, 226, "Five ways to load a bone: compression, tension, shear, bending and torsion",
  bar(38, 62, 44, 90) + arr("M60 16V54") + arr("M60 198V160") + t(60, 220, "Compression")
  + bar(168, 58, 28, 98) + arr("M182 50V12") + arr("M182 164V202") + t(182, 220, "Tension")
  + bar(278, 62, 44, 44) + bar(294, 108, 44, 44) + arr("M236 84H270") + arr("M380 130H346") + t(308, 220, "Shear")
  + `<path d="M496 60Q450 107 496 154L474 166Q414 107 474 48Z" fill="${BONE}" stroke="${EDGE}" stroke-width="2.5"/>` + arr("M528 107H482") + arr("M418 58H454") + arr("M418 156H454") + t(456, 220, "Bending")
  + bar(552, 58, 32, 98) + `<path d="M552 132L584 96M552 108L584 72M556 154L584 120" stroke="${EDGE}" stroke-width="2.5"/>` + arr("M546 40Q568 22 592 40") + arr("M592 174Q568 192 546 174") + t(568, 220, "Torsion"),
  "Five ways to load a bone. Bending is really two at once: the inside of the curve is squeezed and the outside is pulled.");
const CURVE = fig(560, 320, "Load-deformation curve with elastic region, yield point, plastic region and failure point",
  `<path d="M70 270L230 110V270Z" fill="#DCEAFB"/><path d="M230 110Q290 66 400 58V270H230Z" fill="#FBE6D0"/><path d="M70 24V270H530" fill="none" stroke="${K}" stroke-width="2.5"/><path d="M70 270L230 110Q290 66 400 58" fill="none" stroke="${N}" stroke-width="5" stroke-linecap="round"/><circle cx="230" cy="110" r="7" fill="${G}" stroke="${N}" stroke-width="2.5"/><path d="M391 49L409 67M409 49L391 67" stroke="${R}" stroke-width="5"/>`
  + t(218, 98, "Yield point", { a: "end" }) + t(418, 62, "Failure", { a: "start", c: R }) + t(172, 236, "Elastic", { c: B, s: 16 }) + t(172, 254, "springs back", { s: 13, w: 700 }) + t(314, 200, "Plastic", { c: "#A85A12", s: 16 }) + t(314, 218, "stays changed", { s: 13, w: 700 })
  + t(120, 180, "slope = stiffness", { r: -45, s: 13, c: N }) + t(300, 304, "Deformation (how far it's bent, squeezed or stretched)") + t(38, 148, "Load", { r: -90 }),
  "The load–deformation curve. The shaded area under the whole line is the energy the tissue soaks up before it breaks.");
const INJ = fig(560, 300, "Likelihood of injury: a high load injures in one repetition and a low load injures after many",
  `<path d="M70 24Q90 170 520 206V254H70Z" fill="#E3F2E6"/><path d="M70 24Q90 170 520 206V24Z" fill="#F9DEDA"/><path d="M70 20V254H530" fill="none" stroke="${K}" stroke-width="2.5"/><path d="M70 24Q90 170 520 206" fill="none" stroke="${R}" stroke-width="4.5"/>`
  + t(330, 96, "Injury likely", { c: R, s: 17 }) + t(250, 234, "Injury unlikely", { c: "#2C7A3F", s: 17 }) + `<circle cx="80" cy="60" r="7" fill="${R}"/><circle cx="470" cy="194" r="7" fill="${R}"/>` + t(94, 58, "one bad tackle", { a: "start", s: 13 }) + t(470, 180, "the 40,000th footstep", { s: 13 })
  + t(300, 286, "Number of repetitions") + t(38, 138, "Size of each load", { r: -90 }),
  "Two ways to get hurt: one huge load, or a modest load too many times without enough rest.");
const SENSORS = fig(600, 250, "A muscle spindle lies among the muscle fibers and a Golgi tendon organ lies in the tendon",
  `<path d="M20 118H90Q190 46 320 60Q420 72 450 118H580V138H450Q420 184 320 196Q190 210 90 138H20Z" fill="#E9A59A" stroke="#A94436" stroke-width="2.5"/><path d="M450 118H580V138H450Q440 128 450 118Z" fill="#EFE9DC" stroke="${EDGE}" stroke-width="2.5"/><path d="M20 118H90Q100 128 90 138H20Z" fill="#EFE9DC" stroke="${EDGE}" stroke-width="2.5"/><path d="M110 118Q210 74 320 82Q400 88 436 118M110 140Q210 184 320 174Q400 168 436 138" fill="none" stroke="#C46A5C" stroke-width="2"/>`
  + `<ellipse cx="260" cy="128" rx="84" ry="17" fill="#fff" stroke="${B}" stroke-width="3"/>` + [226, 240, 254, 268, 282, 296].map((x) => `<path d="M${x} 112Q${x + 9} 128 ${x} 144" fill="none" stroke="${B}" stroke-width="3.5"/>`).join("")
  + `<path d="M476 122L488 134L500 122L512 134L524 122" fill="none" stroke="${R}" stroke-width="4" stroke-linejoin="round"/><path d="M260 145V214" stroke="${B}" stroke-width="2.5"/><path d="M500 136V170" stroke="${R}" stroke-width="2.5"/>`
  + t(260, 230, "Muscle spindle", { c: B, s: 16 }) + t(260, 247, "“How long? How fast?”", { s: 13 }) + t(498, 190, "Golgi tendon organ", { c: R, s: 16 }) + t(498, 209, "“How hard is it pulling?”", { s: 13 }) + t(260, 36, "Muscle", { c: "#8A3427" }) + t(528, 106, "Tendon", { c: "#7A6233" }),
  "The spindle lies beside the working fibers, so it feels length. The Golgi tendon organ lies in line with the pull, so it feels tension.");

export default {
  id: 14,
  name: "Bone, Joint, and Tissue Mechanics",
  intro: "Earlier units asked how forces move the body. This one asks what those forces do <em>to</em> it. Bone is not a dry stick in a science classroom. It's living tissue that's constantly being torn down and rebuilt, and it takes notes on how you use it. By the end you'll know why a tibia can shrug off a jump but crack on its 40,000th gentle footstep, why astronauts exercise two hours a day, and how you can touch your nose in the dark.",
  sections: [
    {
      id: "s141", num: "14.1", title: "Five Ways to Load a Body", added: "2026-12-24",
      blocks: [
        { p: "A <strong>load</strong> is any force acting on a tissue. What matters is how big it is, which <strong>direction</strong> it acts in, how <strong>fast</strong> it arrives, and how <strong>often</strong> it comes back." },
        LOADS,
        { table: { headers: ["Load", "What it does", "Example"], rows: [
          ["<strong>Compression</strong>", "Squeezes the ends together", "Vertebrae when you land or lift"],
          ["<strong>Tension</strong>", "Pulls the ends apart", "The Achilles tendon pulling on the heel"],
          ["<strong>Shear</strong>", "Slides one part past another", "The tibia sliding forward under the femur, which the ACL resists"],
          ["<strong>Bending</strong>", "Compression on one side, tension on the other", "The tibia over the top of a ski boot"],
          ["<strong>Torsion</strong>", "Twists", "A planted foot with the body turning over it"],
        ] } },
        { key: "Adult cortical bone is strongest in <strong>compression</strong>, weaker in <strong>tension</strong>, and weakest in <strong>shear</strong>. That's a good match for a skeleton that spends its days holding things up. It's also why a bent bone usually starts to crack on the <strong>tension</strong> side." },
        { p: "Force alone doesn't decide who gets hurt. <strong>Stress</strong> is force divided by the area it acts on: <strong>stress = F ÷ A</strong>, in pascals (N/m²). <strong>Strain</strong> is how much the tissue changes shape, compared with its starting length: <strong>strain = ΔL ÷ L</strong>. It has no units." },
        { worked: { label: "Worked Example: Same Force, Smaller Area", q: "A 2,100 N force presses on a healthy vertebra with an area of 0.0015 m². Then it presses on a smaller one with 0.0010 m². Compare the stresses.", a: "First: 2,100 ÷ 0.0015 = 1,400,000 Pa = <strong>1.4 MPa</strong>. Second: 2,100 ÷ 0.0010 = 2,100,000 Pa = <strong>2.1 MPa</strong>. The same lift puts 50% more stress on the smaller bone." } },
        { trap: "<strong>Stress</strong> and <strong>pressure</strong> have the same units but aren't the same idea. Pressure acts <em>on</em> a surface from the outside. Stress is spread through the <em>inside</em> of the material. And a muscle <em>strain</em> is an injury, while mechanical strain is just a change in shape. Scientists ran out of words." },
        { recap: [
          "Name the five loads and give a body example of each.",
          "Calculate stress from a force and an area.",
          "Say which load bone handles best and which it handles worst.",
        ] },
      ],
    },
    {
      id: "s142", num: "14.2", title: "The Load–Deformation Curve and How Injury Happens", added: "2026-12-24",
      blocks: [
        { p: "Slowly load a piece of bone, measure how far it gives, and plot the two. Every tissue in the body has a curve like this one, and reading it is most of injury mechanics." },
        CURVE,
        { skill: { label: "Skill Builder: Read the Curve Left to Right", text: "<strong>Step 1. Elastic region.</strong> The line is straight. Take the load off, and the tissue goes back to its old shape. Daily life happens here.<br><strong>Step 2. Slope.</strong> Steep means <strong>stiff</strong>: lots of load, little give.<br><strong>Step 3. Yield point.</strong> The end of springing back. Tiny damage begins.<br><strong>Step 4. Plastic region.</strong> The tissue keeps giving, and it stays changed after the load is gone. A sprained ligament that's now loose has been here.<br><strong>Step 5. Failure.</strong> It breaks or tears.<br><strong>Step 6. Area under the curve.</strong> That's the <strong>energy</strong> absorbed on the way." } },
        { table: { headers: ["Word", "Means", "On the curve"], rows: [
          ["Stiff", "Hard to deform", "Steep slope"],
          ["Compliant", "Easy to deform", "Gentle slope"],
          ["Strong", "Takes a big load before failing", "Tall"],
          ["Tough", "Absorbs a lot of energy before failing", "Large area underneath"],
          ["Brittle", "Fails with little plastic change", "Stops soon after the yield point"],
        ] } },
        { trap: "<strong>Stiff isn't the same as strong.</strong> Glass is stiff and brittle. A tendon is much less stiff than bone, but very strong in tension. Ask about the <em>slope</em> for stiffness and the <em>height</em> for strength." },
        { p: "Living tissue is also <strong>viscoelastic</strong>: it behaves differently depending on how fast it's loaded. Bone loaded <strong>quickly</strong> is stiffer and takes a higher load before failing. But it also stores more energy, and when it does fail, all of that is released at once. So a slow twist on skis may leave a clean break, and a car crash may leave many pieces." },
        INJ,
        { p: "The <strong>likelihood-of-injury curve</strong> puts load size against repetitions. One very large load causes an <strong>acute</strong> injury. A smaller load, repeated faster than the tissue can repair itself, causes an <strong>overuse</strong> injury. Rest moves you back toward the safe side. Training, done gradually, lifts the whole curve. Weak bone lowers it." },
        { key: "An injury isn't only about how hard. It's <strong>how hard × how many times × how little rest</strong>, compared with how strong the tissue is today." },
        { recap: [
          "Label the elastic region, yield point, plastic region and failure on a curve.",
          "Tell stiffness, strength and toughness apart.",
          "Use the injury curve to explain acute and overuse injuries.",
        ] },
      ],
    },
    {
      id: "s143", num: "14.3", title: "What Bone Is Made Of", added: "2026-12-24",
      blocks: [
        { p: "Bone is a composite, like reinforced concrete. Each ingredient covers for another's weakness." },
        { table: { headers: ["Ingredient", "Share", "What it gives"], rows: [
          ["<strong>Minerals</strong> (calcium phosphate and calcium carbonate)", "About 60–70% of dry weight", "<strong>Stiffness</strong> and strength in <strong>compression</strong>"],
          ["<strong>Collagen</strong> (protein)", "Most of the rest of the dry weight", "<strong>Flexibility</strong> and strength in <strong>tension</strong>"],
          ["<strong>Water</strong>", "Roughly a quarter of living bone's weight", "Carries nutrients and helps bone absorb energy"],
        ] } },
        { stick: "Soak a chicken bone in vinegar for a week. The acid takes out the mineral, and you can tie what's left in a knot. That's <strong>collagen</strong>. Bake a bone instead, and the collagen is destroyed. What's left is stiff and crumbles. That's <strong>mineral</strong>. You need both." },
        { p: "Children's bones have relatively more collagen, so they may bend and split on one side (a <strong>greenstick</strong> fracture). With age, bone loses collagen quality and gains pores, so it becomes more brittle." },
        { table: { headers: ["", "Cortical (compact)", "Trabecular (spongy, cancellous)"], rows: [
          ["Porosity", "Low: 5–30% is non-mineral space", "High: 30–90%"],
          ["Where", "Outer shell; shafts of long bones", "Ends of long bones; inside the vertebrae"],
          ["Mechanics", "Stiffer; takes more <strong>stress</strong>, but little strain", "Less stiff; takes more <strong>strain</strong> before it breaks, so it cushions"],
          ["Turnover", "Slow", "Fast, so it shows bone loss <strong>first</strong>"],
        ] } },
        { figId: "spongy-bone", caption: "Trabecular bone. The struts aren't random. They line up with the loads the bone usually carries." },
        { figId: "bone-class", caption: "Bones sorted by shape. The shape is a clue to the job." },
        { table: { headers: ["Shape", "Job", "Examples"], rows: [
          ["Long", "Levers for movement", "Femur, humerus, tibia, phalanges"],
          ["Short", "Small movements and shock absorption", "Carpals, tarsals"],
          ["Flat", "Protect organs; wide area for muscles", "Sternum, ribs, scapula, skull"],
          ["Irregular", "Special jobs", "Vertebrae, sacrum"],
          ["Sesamoid", "Change a tendon's angle of pull", "Patella"],
        ] } },
        { p: "The skeleton also has two divisions. The <strong>axial</strong> skeleton (skull, vertebrae, ribs, sternum) protects and supports. The <strong>appendicular</strong> skeleton (limbs and their girdles) moves." },
        { recap: [
          "Say what minerals and collagen each add to bone.",
          "Compare cortical and trabecular bone.",
          "Sort a bone by shape and explain how the shape fits its job.",
        ] },
      ],
    },
    {
      id: "s144", num: "14.4", title: "Building, Growing, and Remodeling", added: "2026-12-24",
      blocks: [
        { figId: "bone-cells", caption: "The crew. Osteogenic cells become osteoblasts, osteoblasts that get walled in become osteocytes, and osteoclasts do the demolition." },
        { stick: "Osteo<strong>b</strong>lasts <strong>b</strong>uild. Osteo<strong>c</strong>lasts <strong>c</strong>arve. Osteo<strong>cytes</strong> are the <strong>sight</strong>: they sense load and call the other two." },
        { table: { headers: ["Process", "What happens", "When"], rows: [
          ["<strong>Osteogenesis</strong> (ossification)", "New bone is made where there wasn't any", "Before birth, during growth, and in fracture healing"],
          ["Growth in <strong>length</strong>", "Cartilage in the <strong>growth plate</strong> multiplies and is replaced by bone", "Until the plates close, usually in the mid to late teens"],
          ["Growth in <strong>width</strong>", "Osteoblasts under the periosteum add bone outside while osteoclasts widen the hollow inside", "Fastest in youth, but possible later"],
          ["<strong>Remodeling</strong>", "Osteoclasts remove old bone, and osteoblasts replace it in the <strong>same place</strong>", "All your life; about 10% of the skeleton each year in adults"],
        ] } },
        { trap: "Osteogenesis makes <strong>new</strong> bone. Remodeling <strong>replaces</strong> old bone. In remodeling, the total goes up or down only if one crew works faster than the other." },
        { key: "<strong>Wolff's law:</strong> bone adapts to the loads placed on it. More load, more bone, right where it's needed. Less load, less bone. A tennis player's racket arm has thicker bone than the other arm. An arm that's been in a cast has less." },
        { p: "Bone responds best to loads that are <strong>large, quick and varied</strong>, with rest between bouts. Jumping, sprinting and lifting build it well. Swimming and cycling are excellent for the heart, but they give the skeleton little to respond to, so those athletes need some impact or lifting too." },
        { p: "There's a schedule. The skeleton gains most of its mineral by about age 20 and reaches <strong>peak bone mass</strong> in the 20s or by about 30. After that, the goal is to keep it. The years around puberty are the best chance anyone gets to put bone in the bank." },
        { p: "Two hormones steer calcium. <strong>PTH</strong> raises blood calcium partly by turning up bone breakdown. <strong>Estrogen</strong> holds osteoclasts back, in both sexes." },
        { recap: [
          "Say what osteoblasts, osteoclasts and osteocytes do.",
          "Tell osteogenesis from remodeling.",
          "Use Wolff's law to choose good exercise for bone.",
        ] },
      ],
    },
    {
      id: "s145", num: "14.5", title: "Osteoporosis: Four Roads to Thin Bone", added: "2026-12-24",
      blocks: [
        { p: "<strong>Osteoporosis</strong> is low bone mass with damaged inner structure, so bones break with little force. <strong>Osteopenia</strong> is the milder stage. A <strong>DXA</strong> scan compares you with a healthy young adult: a T-score of <strong>−2.5 or lower</strong> is osteoporosis, and between −1 and −2.5 is osteopenia. Nothing hurts until something breaks." },
        { table: { headers: ["Type", "Who", "Why it happens"], rows: [
          ["<strong>Postmenopausal</strong> (type I)", "Women, in the years after menopause", "Estrogen falls, so osteoclasts speed up. <strong>Trabecular</strong> bone goes first: the spine and wrist."],
          ["<strong>Age-associated</strong> (type II)", "Both sexes, mostly after 70", "Osteoblasts slow down and calcium absorption falls. Trabecular <strong>and</strong> cortical bone: the hip."],
          ["<strong>Spaceflight or disuse</strong>", "Astronauts, bed rest, paralysis, casts", "No load, so there's no signal to build. Weight-bearing bones can lose about 1% or more <strong>per month</strong>."],
          ["<strong>Female athlete triad</strong>", "Athletes who eat too little for their training", "Low energy → fewer hormones and missed periods → low estrogen → bone loss."],
        ] } },
        { figId: "bone-age", caption: "Bone mass over a lifetime. Notice the peak at around 30 and the steep drop in women at menopause." },
        { figId: "osteoporosis-spine", caption: "When weak vertebrae collapse in front, the upper back rounds and a person loses height." },
        { p: "<strong>The female athlete triad</strong> is three linked problems: <strong>low energy availability</strong>, <strong>menstrual dysfunction</strong>, and <strong>low bone density</strong>. An athlete doesn't need to have all three, or an eating disorder, for it to count. The wider name, <strong>RED-S</strong>, includes men and the effects on the rest of the body." },
        { trap: "Exercise builds bone, so a runner's bones must be safe. Not if they're underfed. Load gives the <em>order</em> to build, but without fuel and hormones the crew has no materials. The first treatment is <strong>more food</strong>." },
        { p: "Astronauts now do about two hours of exercise a day, including heavy resistance exercise on a special machine. With good nutrition, that prevents much of the loss, though not all of it." },
        { p: "<strong>Protecting bone:</strong> lift, jump if it's safe, eat enough, get enough calcium and vitamin D, and don't smoke. For older adults add <strong>balance training</strong>, since most hip fractures come from a fall. The safest fracture is the fall that didn't happen." },
        { recap: [
          "Compare postmenopausal and age-associated osteoporosis.",
          "Explain bone loss in space using Wolff's law.",
          "Name the three parts of the female athlete triad and how they connect.",
        ] },
      ],
    },
    {
      id: "s146", num: "14.6", title: "Bone Injuries", added: "2026-12-24",
      blocks: [
        { p: "A <strong>fracture</strong> is a break in a bone. The pattern is evidence. It tells you what kind of load did it." },
        { figId: "fractures", caption: "Types of fractures. Closed and open describe the skin. The others describe the break." },
        { table: { headers: ["Pattern", "Looks like", "Usual load"], rows: [
          ["Transverse", "Straight across", "Bending or a direct blow"],
          ["Spiral", "Winds around the shaft", "<strong>Torsion</strong>"],
          ["Oblique", "Slanted", "Compression with bending or twisting"],
          ["Comminuted", "Three or more pieces", "High energy, applied fast"],
          ["Impacted / compression", "Ends driven together, or a crushed vertebra", "<strong>Compression</strong>"],
          ["Greenstick", "Bent and cracked on one side", "Bending, in a child's bone"],
          ["Avulsion", "A tendon or ligament pulls off a chip", "<strong>Tension</strong>"],
        ] } },
        { p: "A <strong>stress fracture</strong> comes from the far right of the injury curve. Each step does tiny damage. Remodeling fixes it, but it starts with <em>demolition</em>, so for the first few weeks of harder training the bone is actually a little <strong>weaker</strong>. Pile on more miles then, and small cracks join up. The tibia and metatarsals are the usual places." },
        { stick: "Your bones hire the demolition crew before the builders show up. Raise your mileage as if you've read the schedule." },
        { p: "<strong>Epiphyseal (growth plate) injuries</strong> happen only in young people. The plate is weaker than the ligaments around it, so a force that would sprain an adult's joint may injure a child's growth plate. If it's missed, the bone may grow short or crooked. Overuse can also irritate the spot where a tendon attaches, as in <strong>Osgood–Schlatter disease</strong> just below the knee." },
        { figId: "fracture-repair", caption: "Healing, left to right: a blood clot, a soft callus, a bony callus, and then months of remodeling." },
        { recap: [
          "Match a fracture pattern with the load that caused it.",
          "Explain why a sudden jump in training can cause a stress fracture.",
          "Say why joint injuries in children need a careful look.",
        ] },
      ],
    },
    {
      id: "s147", num: "14.7", title: "Joints Under Load", added: "2026-12-24",
      blocks: [
        { p: "Unit 2 sorted joints by how they're built. Here they are again, sorted by what they do with force." },
        { table: { headers: ["Class", "Movement", "Mechanical job"], rows: [
          ["<strong>Synarthroses</strong>", "None, or nearly", "Hold tight and absorb a little shock (skull sutures, distal tibiofibular joint)"],
          ["<strong>Amphiarthroses</strong>", "Slight", "Cushion: a pad of cartilage gives under load (discs, pubic symphysis)"],
          ["<strong>Diarthroses</strong>", "Free", "Move with almost no friction, inside a fluid-filled capsule"],
        ] } },
        { p: "<strong>Articular cartilage</strong> does two jobs in a diarthrosis. It spreads the load over a wider area, so stress falls. And with synovial fluid it cuts friction to less than that of ice on ice. It has no blood supply. Squeezing and releasing pumps fluid in and out of it, so cartilage is fed by <strong>movement</strong>." },
        { p: "<strong>Articular fibrocartilage</strong>, such as the knee's <strong>menisci</strong> and the spine's discs, spreads load even more and improves the fit. Take out a meniscus, and the same force lands on a much smaller area. Stress = F ÷ A does the rest, and arthritis often follows years later." },
        { figId: "knee-joint", caption: "The knee. In the view from above, the two menisci look like a pair of C-shaped washers under the femur." },
        { table: { headers: ["More stability from…", "…and what it costs"], rows: [
          ["Deep, well-fitted bones (hip)", "Less range of motion"],
          ["Tight ligaments and capsule", "Less range of motion"],
          ["Strong, balanced muscles", "Nothing. This is the one that you can train."],
          ["The <strong>close-packed</strong> position (knee fully straight)", "Surfaces fit best, but there's little give if you're hit"],
        ] } },
        { trap: "Joint <strong>flexibility</strong> and joint <strong>laxity</strong> aren't the same. Flexibility is range you can control. Laxity is looseness in the ligaments and capsule. “More” isn't always better: both very tight and very loose joints are hurt more often." },
        { table: { headers: ["Problem", "What's wrong"], rows: [
          ["Sprain", "A <strong>ligament</strong> is overstretched or torn"],
          ["Dislocation", "The bones come out of position; ligaments and capsule are often damaged"],
          ["Bursitis", "A <strong>bursa</strong> is irritated, often by repeated rubbing"],
          ["<strong>Osteoarthritis</strong>", "Cartilage and the bone beneath it break down with age, injury and load. Usually stiff for under 30 minutes in the morning, and worse with use."],
          ["<strong>Rheumatoid arthritis</strong>", "<strong>Autoimmune</strong>: the immune system attacks the synovial membrane. Often the same joints on both sides, with long morning stiffness."],
        ] } },
        { p: "Does running wear out the knees? For most people, no. Recreational runners don't have more knee arthritis than people who sit, and some studies find less. Old joint injuries and extra body weight are much stronger risks." },
        { recap: [
          "Give the mechanical job of each class of joint.",
          "Explain why losing a meniscus raises stress on cartilage.",
          "Compare osteoarthritis and rheumatoid arthritis.",
        ] },
      ],
    },
    {
      id: "s148", num: "14.8", title: "Proprioception and Stretching", added: "2026-12-24",
      blocks: [
        { p: "Close your eyes and touch your nose. You just used <strong>proprioception</strong>: the sense of where your body parts are and how they're moving. It comes from sensors in muscles, tendons, joints and skin." },
        SENSORS,
        { table: { headers: ["Sensor", "Where", "Feels", "What it leads to"], rows: [
          ["<strong>Muscle spindle</strong>", "Among the muscle fibers, in <strong>parallel</strong>", "<strong>Length</strong>, and how fast it's changing", "The stretched muscle <strong>contracts</strong> (stretch reflex), and its opposite relaxes"],
          ["<strong>Golgi tendon organ</strong> (GTO)", "Where muscle joins tendon, in <strong>series</strong>", "<strong>Tension</strong>", "Tends to <strong>relax</strong> its own muscle and excite the opposite one"],
          ["<strong>Pacinian corpuscle</strong>", "Around joints; deep skin", "Quick changes in pressure and <strong>vibration</strong>", "Reports that movement has started or changed. It adapts quickly."],
          ["<strong>Ruffini ending</strong>", "Joint capsules; deep skin", "Steady pressure, stretch and joint <strong>position</strong>", "Keeps on reporting. It adapts slowly."],
        ] } },
        { stick: "<strong>S</strong>pindle: “I'm being <strong>s</strong>tretched! <strong>S</strong>queeze!” <strong>G</strong>TO: “That's a lot of pull. Let <strong>g</strong>o.” Pacinian is the friend who tells you only when something changes. Ruffini gives you constant updates." },
        { p: "The <strong>stretch reflex</strong> is the knee-jerk test. A tap on the patellar tendon stretches the quadriceps quickly, spindles fire, and the leg kicks before your brain hears about it. When the opposite muscle is told to relax, that's <strong>reciprocal inhibition</strong>." },
        { p: "<strong>Now stretching makes sense.</strong>" },
        { table: { headers: ["Type", "How", "What the sensors do"], rows: [
          ["<strong>Ballistic</strong>", "Bouncing", "Quick stretch sets off <strong>spindles</strong>, so the muscle fights back. More risk, less gain."],
          ["<strong>Static</strong>", "Slow stretch, held for about 30 seconds", "Spindles stay fairly quiet, and their firing fades as you hold"],
          ["<strong>Dynamic</strong>", "Controlled movement through the range", "Warms tissue and rehearses movement; good before sport"],
          ["<strong>PNF</strong>", "Contract, relax, then stretch further", "Often larger gains right away than static stretching"],
        ] } },
        { trap: "Books often say that PNF works because GTOs switch the muscle off. That was the original idea, but the relaxing effect fades within moments of the contraction. The better-supported explanation is <strong>stretch tolerance</strong>: you become able to put up with more stretch. If a class asks for the classic answer, it's the GTO. Now you know both." },
        { p: "Does stretching prevent injury? On its own, it has a small effect at best. A proper warm-up, strength and gradual training do more. Balance training does help: a sprained ankle loses some of its position sense along with its ligament fibers, and practice on one leg lowers the chance of another sprain." },
        { recap: [
          "Compare spindles and Golgi tendon organs: where, what they feel, and what they cause.",
          "Explain why bouncing works against you.",
          "Say why balance practice belongs in ankle rehab.",
        ] },
      ],
    },
    {
      id: "s149", num: "14.9", title: "Lab: Break a Bone (Safely)", added: "2026-12-24",
      blocks: [
        { p: "Choose a load, choose how many times you'll do it today, and choose the bone. <strong>Predict first:</strong> can a load that's less than half of what breaks a bone still injure it?" },
        { html: '<college-lab name="loadtest"></college-lab>' },
        { key: "<strong>What you just saw.</strong> Yes, if you repeat it enough. The left curve is about one big load. The right curve is about all the little ones. A weak bone lowers both, so an ordinary day can end up on the wrong side." },
      ],
    },
  ],
  practice: [
    ["A 1,800 N force acts on a tendon with a cross-section of 0.00006 m². Find the stress in MPa.", "Stress = F ÷ A = 1,800 ÷ 0.00006 = 30,000,000 Pa = <strong>30 MPa</strong>."],
    ["A 40.0 cm bone is shortened by 0.2 cm under load. Find the strain.", "Strain = ΔL ÷ L = 0.2 ÷ 40.0 = 0.005, or <strong>0.5%</strong>. The units cancel."],
    ["A skier's boot stays put while the body twists over it, and the tibia breaks. What pattern do you expect, and why?", "A <strong>spiral</strong> fracture, because the load is <strong>torsion</strong>."],
    ["Two materials reach the same maximum load. A has a steep line and breaks at once. B has a gentler line and gives a lot before breaking. Which is stiffer? Which is tougher?", "<strong>A</strong> is stiffer (steeper slope). <strong>B</strong> is tougher, because the area under its curve, the energy absorbed, is larger."],
    ["Why does a runner's risk of a stress fracture rise a few weeks after a sudden jump in mileage?", "Remodeling starts with osteoclasts removing damaged bone. For a few weeks, bone has been taken away and not yet replaced, so it's temporarily weaker while the loads are higher."],
    ["Why might a competitive cyclist have lower bone density than a gymnast?", "By Wolff's law, bone responds to large, quick loads. A cyclist's weight rests on the saddle and pedaling has no impact. Gymnasts land with many times body weight."],
    ["You step off a curb wrong, and your ankle starts to roll. Which sensors react, and what do they cause?", "Muscle <strong>spindles</strong> in the muscles being stretched on the outside of the ankle fire, and the muscles contract to pull the foot back. Joint receptors report the change in position as well."],
  ],
  cards: [
    ["Compression", "Load that squeezes the ends together", null, "Adult bone handles this load best. Example: vertebrae when you land from a jump."],
    ["Tension", "Load that pulls the ends apart", null, "Tendons and ligaments are built for it. An avulsion fracture is a tension injury to bone."],
    ["Shear", "Load that slides one part past another", null, "Bone is weakest here. The ACL resists the tibia's forward shear at the knee."],
    ["Bending", "Compression on one side and tension on the other", null, "Bone usually starts to crack on the tension side, since it's weaker in tension than in compression."],
    ["Torsion", "Twisting load", null, "{{fig:fractures}} The spiral fracture in the top row is its signature."],
    ["Stress", "Force ÷ area", null, "2,100 N on 0.0015 m² is 1.4 MPa. Cut the area, and the same force gives more stress."],
    ["Strain (mechanical)", "Change in length ÷ original length", null, "A 40 cm bone that shortens by 0.2 cm has a strain of 0.005. Don't mix it up with a muscle strain, which is an injury."],
    ["Elastic region", "Tissue springs back when unloaded", null, "The straight first part of the load–deformation curve. Walking, lifting groceries and most of life happen here."],
    ["Yield point", "Where permanent change begins", null, "It's the end of the elastic region. Past it, tiny damage stays after the load is gone."],
    ["Plastic region", "Tissue stays deformed after unloading", null, "A ligament that's looser after a sprain has been stretched into this region."],
    ["Stiffness", "Slope of the load–deformation curve", null, "Bone is stiffer than tendon. Stiff doesn't mean strong: glass is stiff and breaks easily."],
    ["Toughness", "Energy absorbed before failure: area under the curve", null, "Collagen gives bone toughness. Bone that has lost it is brittle."],
    ["Viscoelastic", "Response depends on how fast the load is applied", null, "Loaded quickly, bone is stiffer and stores more energy, so it may shatter when it fails."],
    ["Likelihood-of-injury curve", "Load size against number of repetitions", null, "One huge load gives an acute injury. Many modest loads without rest give an overuse injury."],
    ["Bone mineral", "Gives stiffness and compressive strength", null, "Calcium phosphate and calcium carbonate. Dissolve them in vinegar, and a chicken bone turns rubbery."],
    ["Collagen in bone", "Gives flexibility and tensile strength", null, "Children's bones have relatively more, so they may bend and split like a green stick."],
    ["Cortical bone", "Dense outer bone; stiff, with low porosity", null, "{{fig:compact-bone}} It makes up the shafts of long bones."],
    ["Trabecular bone", "Porous inner bone; takes more strain; turns over fast", null, "{{fig:spongy-bone}} Because it turns over fast, the spine and wrist show bone loss early."],
    ["Osteoblast", "Cell that builds bone", null, "{{fig:bone-cells}} B is for build."],
    ["Osteoclast", "Cell that breaks bone down", null, "{{fig:bone-cells}} C is for carve. Estrogen keeps these cells in check."],
    ["Osteocyte", "Mature bone cell that senses load", null, "{{fig:bone-cells}} An osteoblast that got walled in. It signals the builders and the demolition crew."],
    ["Osteogenesis", "Making new bone", null, "It happens before birth, at growth plates and in fracture healing."],
    ["Remodeling", "Old bone is removed and replaced in the same place", null, "About 10% of an adult skeleton is replaced each year."],
    ["Wolff's law", "Bone adapts to the loads placed on it", null, "A tennis player's racket arm has thicker bone. An arm in a cast loses bone."],
    ["Peak bone mass", "The most bone you'll ever have, by about age 30", null, "{{fig:bone-age}} The teen years are the best time to add to it."],
    ["Osteoporosis", "Low bone mass and weak structure; T-score of −2.5 or lower", null, "{{fig:osteoporosis-spine}} Collapsed vertebrae round the upper back and take away height."],
    ["Postmenopausal osteoporosis", "Type I: estrogen loss, trabecular bone first", null, "Typical fractures are of the vertebrae and the wrist."],
    ["Age-associated osteoporosis", "Type II: slow loss in both sexes, cortical and trabecular", null, "Typical fracture: the hip, usually after a fall."],
    ["Spaceflight bone loss", "About 1% or more per month in weight-bearing bones", null, "No load, no reason to build. Heavy resistance exercise in orbit prevents much of it."],
    ["Female athlete triad", "Low energy availability, menstrual dysfunction, low bone density", null, "The chain starts with too little food for the training, so eating more is the first treatment."],
    ["Stress fracture", "Tiny cracks from repeated loads that outrun repair", null, "Most common in the tibia and metatarsals. The usual story is a sudden jump in mileage."],
    ["Greenstick fracture", "A child's bone bends and cracks on one side", null, "{{fig:fractures}} It's in the bottom row. Snap a fresh twig to see why it has that name."],
    ["Comminuted fracture", "Bone broken into three or more pieces", null, "{{fig:fractures}} A sign of high energy delivered fast, as in a car crash."],
    ["Growth plate injury", "Damage to the epiphyseal plate in a young person", null, "{{fig:growth-plate}} The plate is weaker than nearby ligaments, and an injury there can affect growth."],
    ["Articular cartilage", "Spreads load and lowers friction; no blood supply", null, "{{fig:synovial-joint}} It gets its nutrients when movement squeezes fluid in and out."],
    ["Osteoarthritis", "Breakdown of cartilage and the bone beneath it", null, "Risks include old injuries, extra weight and age. Recreational running isn't a strong one."],
    ["Rheumatoid arthritis", "Autoimmune attack on the synovial membrane", null, "Often the same joints on both sides of the body, with long morning stiffness."],
    ["Proprioception", "Sense of body position and movement", null, "Touch your nose with your eyes closed. It's worse after an ankle sprain, and practice brings it back."],
    ["Muscle spindle", "Senses length and speed of stretch; causes contraction", null, "It lies parallel to the muscle fibers. The knee-jerk reflex starts here."],
    ["Golgi tendon organ", "Senses tension; tends to relax its own muscle", null, "It lies in series, where the muscle joins the tendon, so it feels every pull."],
    ["Pacinian corpuscle", "Senses quick pressure changes and vibration; adapts fast", null, "It tells you that something changed, and then it goes quiet."],
    ["Ruffini ending", "Senses steady stretch and joint position; adapts slowly", null, "It keeps reporting for as long as the joint holds the position."],
    ["Ballistic stretching", "Bouncing; sets off the spindles", null, "The muscle contracts against the stretch, so you're pulling against yourself."],
  ],
  questions: [
    ["Loads", "Adult cortical bone is strongest in:", ["Compression", "Tension", "Shear", "Torsion"], "The skeleton mostly holds up weight, and bone resists being squeezed better than being pulled, slid or twisted."],
    ["Loads", "A bending load puts a bone in:", ["Compression on one side and tension on the other", "Compression along both sides of the bone at once", "Tension along its whole length", "Shear at both ends and nothing in the middle"], "The inside of the curve is squeezed and the outside is stretched. Cracks usually start on the stretched side."],
    ["Loads", "A 1,500 N force acts on an area of 0.0010 m². The stress is:", ["1.5 MPa", "0.15 MPa", "15 MPa", "150 MPa"], "Stress = F ÷ A = 1,500 ÷ 0.0010 = 1,500,000 Pa, which is 1.5 MPa."],
    ["Loads", "A foot is planted while the body turns over it. The main load on the tibia is:", ["Torsion", "Tension", "Compression", "Pure shear"], "Turning one end of a bone while the other is fixed twists it. A spiral fracture is the typical result."],
    ["Load curve", "On a load–deformation curve, stiffness is shown by the:", ["Slope of the straight part", "Height at the point of failure", "Area under the curve", "Distance past the yield point"], "A steep slope means that a large load causes little deformation. Height shows strength and area shows energy absorbed."],
    ["Load curve", "A ligament is stretched past its yield point but doesn't tear. When the load is removed, it:", ["Stays longer than before", "Returns to its exact original length", "Becomes shorter than before", "Turns stiffer and stronger at once"], "Past the yield point is the plastic region, where some of the deformation is permanent. The joint is left looser."],
    ["Load curve", "Bone that is loaded very quickly, compared with slowly, is:", ["Stiffer, and stores more energy", "Softer, and stores much less energy", "Unchanged in how it behaves", "Weaker, and bends much further"], "Bone is viscoelastic. The extra stored energy is released at failure, so high-speed injuries often leave many pieces."],
    ["Load curve", "An overuse injury fits which part of the likelihood-of-injury curve?", ["Modest load, many repetitions", "Very high load, one repetition", "Very low load, only a few repetitions", "No load, with long rest"], "Loads far below the breaking point still cause injury if they're repeated faster than the tissue can repair itself."],
    ["Bone structure", "If the mineral is dissolved out of a bone, what's left is:", ["Flexible, because collagen remains", "Stiff, because collagen remains", "Brittle, because water remains", "Flexible, because calcium remains"], "Collagen gives flexibility and strength in tension. Mineral gives stiffness and strength in compression."],
    ["Bone structure", "Compared with cortical bone, trabecular bone:", ["Is more porous and takes more strain", "Is stiffer and takes less strain", "Is found mainly in the shafts of long bones", "Is replaced much more slowly"], "Its open structure lets it deform more before failing, so it cushions the ends of bones and the vertebrae."],
    ["Bone structure", "The patella, which changes a tendon's angle of pull, is what type of bone?", ["Sesamoid", "Irregular", "Short", "Flat"], "Sesamoid bones form inside tendons. The patella gives the quadriceps a longer moment arm at the knee."],
    ["Bone remodeling", "Which cells break down bone?", ["Osteoclasts", "Osteoblasts", "Osteocytes", "Chondrocytes"], "Osteoclasts remove bone and osteoblasts build it. Osteocytes sense load, and chondrocytes are cartilage cells."],
    ["Bone remodeling", "Which activity gives bone the strongest signal to grow denser?", ["Jump training", "Easy swimming", "Road cycling", "Floating in a pool"], "Bone responds to large, quickly applied loads. Water and a bike seat hold up most of the body's weight."],
    ["Bone remodeling", "Remodeling differs from osteogenesis because remodeling:", ["Replaces bone that already exists", "Happens only before a baby is born", "Makes bones longer at the growth plate", "Needs no osteoclasts at any stage"], "Osteoclasts clear out old bone and osteoblasts refill the same place. Osteogenesis lays down new bone."],
    ["Osteoporosis", "Rapid bone loss just after menopause is mainly caused by:", ["Loss of estrogen", "Loss of collagen in the diet", "Too much exercise", "Low growth hormone"], "Estrogen holds osteoclasts back. When it falls, breakdown outpaces building, and trabecular bone goes first."],
    ["Osteoporosis", "Astronauts lose bone in orbit mostly because:", ["Their bones carry very little load", "They don't breathe enough oxygen", "Their estrogen level drops to zero in orbit", "Radiation dissolves the mineral"], "By Wolff's law, bone that isn't loaded gets no signal to stay strong. Resistance exercise replaces part of that load."],
    ["Osteoporosis", "The female athlete triad starts with:", ["Low energy availability", "A stress fracture in the shin", "Too much calcium", "Early menopause"], "Too little food for the training slows reproductive hormones. Periods become irregular, estrogen falls and bone is lost."],
    ["Bone injuries", "A child's forearm is bent and cracked on one side only. This is a:", ["Greenstick fracture", "Comminuted fracture", "Compression fracture", "Stress fracture"], "Young bone has relatively more collagen, so it can bend and split without breaking all the way through."],
    ["Bone injuries", "A stress fracture often shows up a few weeks after training increases because:", ["Bone is removed before it's replaced", "Bone stops remodeling when it's loaded", "Muscles pull the growth plate open", "Collagen turns completely into mineral"], "Remodeling begins with osteoclasts, so the bone is briefly weaker just when the loads are greater."],
    ["Joint mechanics", "Removing a meniscus speeds up arthritis mainly because:", ["The same force acts on a smaller area", "The knee makes too much synovial fluid", "The ligaments shorten on both sides", "The friction inside the joint drops to zero"], "Menisci spread load. With less contact area, stress = F ÷ A goes up on the cartilage that's left."],
    ["Joint mechanics", "Articular cartilage gets its nutrients mostly from:", ["Synovial fluid moved by loading", "Its own dense network of capillaries", "The marrow in the shaft", "Nearby muscle tissue"], "Cartilage has no blood supply. Repeated squeezing and release moves fluid in and out."],
    ["Joint mechanics", "Someone has swelling in the same finger joints of both hands and stiffness for two hours each morning. This best fits:", ["Rheumatoid arthritis", "Osteoarthritis", "Bursitis", "A grade I sprain"], "It's an autoimmune disease of the synovial membrane, and it tends to be symmetrical with long morning stiffness."],
    ["Proprioception", "Which sensor responds to how much a muscle is stretched, and how fast?", ["Muscle spindle", "Golgi tendon organ", "Pacinian corpuscle", "Ruffini ending"], "Spindles lie in parallel with the muscle fibers, so they lengthen when the muscle does."],
    ["Proprioception", "Bouncing during a stretch works against you because it:", ["Makes spindles fire, so the muscle contracts", "Shuts down the Golgi tendon organs for good", "Lowers the temperature of the muscle right away", "Turns off reflexes in the spinal cord"], "Quick lengthening sets off the stretch reflex, and the muscle you want to lengthen pulls back."],
    ["Proprioception", "Which receptor adapts quickly and mainly signals vibration and sudden pressure changes?", ["Pacinian corpuscle", "Ruffini ending", "Muscle spindle", "Golgi tendon organ"], "It fires when something changes and then goes quiet. Ruffini endings keep reporting steady stretch and position."],
    ["Proprioception", "Balance training after an ankle sprain helps mainly by:", ["Improving position sense and quick muscle response", "Shortening the torn ligament to its old length", "Making the ankle bones fit together more deeply", "Removing the need for the muscles around the ankle"], "A sprain dulls joint position sense. Practice restores control and lowers the risk of another sprain."],
  ],
};
