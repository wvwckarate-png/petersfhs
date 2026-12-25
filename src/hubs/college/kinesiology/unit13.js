// Unit 13 — Gait, Running, and Fundamental Movement Patterns
const T = (headers, rows) => ({ table: { headers, rows } });

export default {
  id: 13,
  name: "Gait, Running, and Fundamental Movement Patterns",
  intro: "Walking is controlled falling, a feat of timing so well rehearsed that you do it while texting. Running is the same thing with a flight phase added for drama. This unit pulls the course together: the phases of gait, what changes from walking to running, and how the squat, hinge, jump, and throw all use the same joint-by-joint and muscle-by-muscle rules you have learned.",
  sections: [
    {
      id: "s131", num: "13.1", title: "The Walking Gait Cycle",
      blocks: [
        { p: "A <strong>gait cycle</strong> runs from one heel strike to the next heel strike of the same foot. It is divided into <strong>stance phase</strong> (the foot is on the ground, about 60% of the cycle) and <strong>swing phase</strong> (the foot is in the air, about 40%). Walking always has a period of <strong>double support</strong>, when both feet are on the ground; running does not, because it replaces double support with a flight phase." },
        T(["Phase", "Events", "Main muscle actions"], [
          ["Initial contact (heel strike)", "Foot touches the ground, usually heel first", "Tibialis anterior controls foot lowering eccentrically; hamstrings decelerate the leg; quadriceps and gluteus maximus prepare"],
          ["Loading response", "Weight transfers to the stance leg; shock absorption", "Quadriceps (eccentric), gluteus medius stabilizes the pelvis"],
          ["Mid-stance", "Body passes over the planted foot", "Soleus and gastrocnemius control the tibia (eccentric); gluteus medius holds the pelvis level"],
          ["Terminal stance and push-off", "Heel lifts; body moves forward", "Calf muscles (concentric plantarflexion) and hip flexors"],
          ["Initial and mid-swing", "Leg swings forward to clear the ground", "Hip flexors and tibialis anterior (dorsiflexion for toe clearance)"],
          ["Terminal swing", "Leg decelerates before the next contact", "Hamstrings (eccentric), quadriceps"],
        ]),
        T(["Term", "Meaning", "Typical adult value"], [
          ["Step length", "Heel strike of one foot to heel strike of the other", "About 0.65–0.75 m"],
          ["Stride length", "Heel strike to the next heel strike of the same foot (two steps)", "About 1.3–1.5 m"],
          ["Cadence", "Steps per minute", "About 100–120 steps/min"],
          ["Walking speed", "Step length × cadence", "About 1.2–1.4 m/s"],
        ]),
        { key: "<strong>Walking is an inverted pendulum</strong>: the body vaults over a stiff stance leg, converting kinetic energy to potential energy and back, which recycles energy. Running is more like a bouncing ball (spring-mass), with tendons storing and returning energy. The change from walking to running happens at about 2 m/s because the pendulum no longer pays off." },
        // visuals:begin s131
        { svg: "plot; title=Vertical GRF in walking (one stance); x=% of stance; y=Force (body weights); xlim=0:100; ylim=0:1.4; xticks=0,25,50,75,100; yticks=0,1; line=0,0 10,1.1 25,0.85 50,0.8 75,1.1 90,0.6 100,0 | #C0392B", caption: "Walking: the vertical ground reaction force has two peaks (loading and push-off)." },
        { figId: "leg-muscles", caption: "The calf muscles push off; the tibialis anterior lowers the foot at heel strike." },
        // visuals:end s131
        { recap: [
          "Define the gait cycle, stance and swing phases, and double support.",
          "Describe the major events and muscle actions in walking.",
          "Compare the walking (pendulum) and running (spring) models.",
        ] },
      ],
    },
    {
      id: "s132", num: "13.2", title: "Running Mechanics",
      blocks: [
        { p: "Running adds a <strong>flight phase</strong> in which neither foot touches the ground and doubles the vertical ground reaction force to about 2–3 times body weight. Stance time shrinks as speed rises (from about 0.3 s at jogging pace to about 0.1 s in sprinting)." },
        T(["Feature", "Walking", "Running"], [
          ["Double support", "Yes", "No; flight phase instead"],
          ["Peak vertical GRF", "About 1.1–1.2 BW", "About 2–3 BW (higher in sprinting)"],
          ["Stance phase", "About 60% of the cycle", "About 30–40% (less at higher speed)"],
          ["Energy mechanism", "Inverted pendulum", "Spring-mass system with elastic recoil"],
          ["Joint range at the knee", "Small", "Larger flexion during stance and swing"],
        ]),
        { p: "<strong>Speed = stride length × stride frequency</strong>. Beginners improve speed by increasing stride length, while elite sprinters increase speed mostly by pushing hard against the ground (high force relative to body weight) in a very short contact time. Excessive overstriding (landing with the foot far in front of the body) raises the braking force and the loading on the knee, and a slightly higher cadence is a reasonable way to reduce it." },
        { p: "The <strong>running economy</strong> (the oxygen cost at a given speed) depends on elastic energy return, body size, stride, footwear, and training. Economy differs surprisingly between runners with the same VO₂ max, and it is one reason East African distance runners with long, slender lower legs (low moment of inertia of the swinging leg) and efficient tendons perform so well." },
        { worked: { label: "Worked Example 1", q: "A runner covers 5 m/s with a stride length of 2.5 m. What is the stride frequency, and what happens if she takes 5% shorter strides at the same frequency?", a: "Speed = stride length × stride frequency, so frequency = 5 ÷ 2.5 = <strong>2 strides/s</strong> (120 per minute, or 240 steps/min counting each foot). A 5% shorter stride at the same frequency gives 2.375 m × 2 = <strong>4.75 m/s</strong>, which is 5% slower. To hold pace, she must increase frequency." } },
        // visuals:begin s132
        { svg: "plot; title=Vertical GRF in running (one stance); x=Time (s); y=Force (body weights); xlim=0:0.3; ylim=0:3.5; xticks=0,0.1,0.2,0.3; yticks=0,1,2,3; line=0,0 0.03,2.2 0.06,1.8 0.12,2.7 0.2,1.2 0.25,0 0.3,0 | #C0392B", caption: "Running: a brief impact peak, then the main peak of 2–3 body weights in each stance, followed by a flight phase." },
        { figId: "foot-muscles", caption: "The arch and plantar fascia store and return elastic energy." },
        // visuals:end s132
        { recap: [
          "List how running differs from walking.",
          "Use speed = stride length × stride frequency.",
          "Describe overstriding and running economy.",
        ] },
      ],
    },
    {
      id: "s133", num: "13.3", title: "Squat, Hinge, and Lunge",
      blocks: [
        { p: "The strength and conditioning world organizes most lower-body training around a few movement patterns. Each can be understood with the torque and joint-by-joint ideas of earlier units." },
        T(["Pattern", "Joints and muscles", "Key technique points"], [
          ["Squat", "Hip, knee, and ankle flexion then extension; quadriceps, gluteus maximus, adductors, calves", "Knees track over the toes; neutral spine; adequate ankle dorsiflexion and hip mobility; depth limited by anatomy"],
          ["Hip hinge (deadlift, Romanian deadlift)", "Hip flexion/extension with a neutral spine; gluteus maximus, hamstrings, erector spinae", "Push the hips back; bar stays close; avoid spinal flexion under load"],
          ["Lunge and split squat", "Single-leg hip and knee extension; quadriceps, glutes; gluteus medius stabilizes", "Control of knee valgus and trunk position"],
          ["Step-up", "Closed-chain hip and knee extension", "Height sets the demand; good for single-leg strength"],
        ]),
        { p: "<strong>Why depth matters</strong>: deeper squats require greater ankle, knee, and hip range and recruit more glute and adductor activity. Anatomy varies: hip socket depth and femoral angles mean one person's perfect squat stance is another person's pinch. A stance width and toe angle that is comfortable at depth is the right one." },
        { skill: { label: "Skill: Read the Bar Path", text: "In a barbell squat or deadlift, the efficient path is a vertical line over the mid-foot. If the bar drifts forward, the moment arm from the load to the hip or knee grows, and the lift gets harder. Coaches look for the bar to travel straight up and down." } },
        // visuals:begin s133
        { figId: "gluteal-muscles", caption: "Hip and thigh muscles. The squat and hip hinge load the hip extensors (gluteus maximus and hamstrings), and the squat also loads the quadriceps." },
        { figId: "knee-joint", caption: "Keep the knees tracking over the toes in a squat or lunge." },
        // visuals:end s133
        { recap: [
          "Describe the squat, hinge, and lunge patterns and the muscles used.",
          "Explain why anatomical variation affects squat technique.",
          "Explain the importance of a vertical bar path.",
        ] },
      ],
    },
    {
      id: "s134", num: "13.4", title: "Jumping, Landing, and Throwing",
      blocks: [
        { p: "A <strong>vertical jump</strong> is a sequence of joint extensions: the hips, then knees, then ankles extend in rapid proximal-to-distal order, creating a large impulse against the ground (see the impulse–momentum relationship). A countermovement and an arm swing both increase jump height by lengthening the push and by using the stretch–shortening cycle. Jump height is determined by the velocity at takeoff: <strong>h = v² ÷ (2g)</strong>." },
        { worked: { label: "Worked Example 2", q: "An athlete leaves the ground at 3.0 m/s. How high does their center of mass rise?", a: "h = v² ÷ (2g) = 9 ÷ (2 × 9.81) = <strong>0.46 m</strong>. To jump 0.60 m, takeoff velocity must be √(2 × 9.81 × 0.6) ≈ 3.4 m/s." } },
        { p: "<strong>Landing</strong> is the reverse of jumping and requires the same joints to act eccentrically as brakes. Safe landings use a soft, three-joint strategy (hips, knees, and ankles all flexing), a wide-enough stance, and knees tracking over the toes, so the force is shared across muscles and the stopping time is longer. Stiff, upright landings and knee valgus raise the force and the risk of ACL injury." },
        { p: "<strong>Overhead throwing</strong> follows a <strong>proximal-to-distal sequence</strong>: the legs and hips begin, then the trunk rotates, then the upper arm, the forearm, and finally the hand, each segment accelerating in turn as the previous one decelerates. This transfers momentum from large, slow segments to small, fast ones, and the hand ends with the highest speed. A break in the chain (for example, a stiff trunk) forces the arm to do more, and the shoulder and elbow get injured." },
        { key: "Almost every skilled athletic movement follows the same two rules: a <strong>stable base</strong> and a <strong>proximal-to-distal sequence</strong>. Force starts at the ground and flows up through the legs, trunk, and limbs, which is why strong legs and a strong core make throwers, hitters, and swimmers better." },
        // visuals:begin s134
        { figId: "knee-injury", caption: "A blow from the side forces the knee inward (valgus) and tears the MCL and ACL. Landing with the knees caving inward strains the ACL in the same direction." },
        { figId: "humerus-muscles", caption: "Throwing: energy flows from the legs and trunk up through the shoulder and arm (the kinetic chain)." },
        // visuals:end s134
        { recap: [
          "Apply h = v²/2g to a jump.",
          "Describe safe landing strategy.",
          "Explain the proximal-to-distal sequence in throwing.",
        ] },
      ],
    },
    {
      id: "s135", num: "13.5", title: "Movement Screening, Injury Prevention, and Putting It Together",
      blocks: [
        { p: "A kinesiologist's job is to ask three questions of any movement: <strong>What is happening?</strong> (joints, planes, muscle actions), <strong>Why is it happening?</strong> (forces, torques, muscle strength, mobility, motor control), and <strong>What should change?</strong> (technique, load, strength, or mobility)." },
        T(["Screening tool", "What it checks"], [
          ["Overhead squat assessment", "Ankle, hip, and thoracic mobility; trunk and knee control"],
          ["Single-leg squat or step-down", "Hip abductor strength, knee valgus control"],
          ["Y-balance or star excursion test", "Dynamic balance and reach"],
          ["Hop tests", "Power, symmetry, and readiness to return to sport"],
          ["Functional movement screen (FMS)", "Seven fundamental patterns (research on predicting injury is mixed)"],
        ]),
        { p: "<strong>Injury prevention</strong> rests on a few well-supported ideas: increase training load gradually (the so-called 10% rules are rough guides, with the acute-to-chronic workload ratio as a refined version), strengthen eccentrically, train balance and landing mechanics, rebuild fully before returning to sport, and sleep and recover. A single test almost never predicts an injury, because injuries come from many interacting factors, which is why careful clinicians combine tests, history, and judgment." },
        { key: "The unifying idea of kinesiology is that the body is a system of <strong>levers (bones), motors (muscles), and sensors (the nervous system)</strong> obeying Newton's laws. If you can name the joint, plane, muscle, and torque, you can analyze nearly any movement." },
        // visuals:begin s135
        { figId: "q-angle", caption: "Alignment screens (Q angle, genu valgum) and functional tests help to spot injury risk." },
        // visuals:end s135
        { recap: [
          "Ask what, why, and what-to-change about a movement.",
          "Describe common screening tools and their limits.",
          "State core principles of injury prevention.",
        ] },
      ],
    },
  ],
  practice: [
    ["Define stance phase and swing phase of walking and give their approximate percentages.", "<strong>Stance</strong> is when the foot is on the ground (about 60% of the cycle); <strong>swing</strong> is when it is in the air (about 40%)."],
    ["Why does running have no double-support phase?", "It has a flight phase in which neither foot touches the ground, so the periods when two feet are down disappear."],
    ["A person leaves the ground at 2.5 m/s. How high does their center of mass rise?", "h = v² ÷ 2g = 6.25 ÷ 19.62 ≈ <strong>0.32 m</strong>."],
    ["Describe the proximal-to-distal sequence in throwing.", "Motion starts in the legs and hips, then the trunk, upper arm, forearm, and hand; each segment accelerates as the previous slows, passing momentum outward."],
    ["How can a runner reduce overstriding?", "Slightly increase cadence (shorter steps), landing with the foot closer under the center of mass."],
  ],
  cards: [
    ["Gait cycle", "Heel strike to heel strike of the same foot", null, "{{svg:plot; title=Vertical GRF in walking (one stance); x=% of stance; y=Force (body weights); xlim=0:100; ylim=0:1.4; xticks=0,25,50,75,100; yticks=0,1; line=0,0 10,1.1 25,0.85 50,0.8 75,1.1 90,0.6 100,0 | #C0392B}} One gait cycle runs from heel strike to the next heel strike of the same foot (about 1 s, 1.4–1.5 m at normal walking speed)."],
    ["Stance phase", "Foot on the ground; about 60%", null, "{{svg:plot; title=Vertical GRF in walking (one stance); x=% of stance; y=Force (body weights); xlim=0:100; ylim=0:1.4; xticks=0,25,50,75,100; yticks=0,1; line=0,0 10,1.1 25,0.85 50,0.8 75,1.1 90,0.6 100,0 | #C0392B}} The foot is on the ground about 60% of the walking cycle."],
    ["Swing phase", "Foot in the air; about 40%", null, "The foot is in the air for about 40% of the walking cycle (it is the leg being brought forward)."],
    ["Double support", "Both feet on the ground; walking only", null, "Both feet are on the ground about 20% of the walking cycle (10% at each end of stance): as you walk faster, double support shrinks, and running has none."],
    ["Step length", "Heel strike of one foot to the other", null, "Step length is the distance from the heel strike of one foot to the heel strike of the other: about 0.7 m in walking."],
    ["Stride length", "Two steps; heel strike to the same heel strike", null, "Stride length = two step lengths (heel strike to the next heel strike of the same foot): about 1.4 m."],
    ["Cadence", "Steps per minute", null, "Steps per minute: walking is about 100–120 steps/min; running is 160–180 steps/min."],
    ["Initial contact", "Foot meets the ground", null, "The heel meets the ground (the ankle is dorsiflexed, the tibialis anterior contracts eccentrically to lower the foot)."],
    ["Loading response", "Weight transfer and shock absorption", null, "Right after heel strike, the body weight transfers to the leg: the knee flexes about 15°, the quadriceps absorb the shock."],
    ["Mid-stance", "Body passes over the stance foot", null, "The body passes over the stance foot, and the gluteus medius keeps the pelvis level: the single-limb support phase."],
    ["Push-off", "Calf muscles propel the body forward", null, "The gastrocnemius and soleus plantarflex the ankle and propel the body forward at the end of stance (terminal stance and pre-swing)."],
    ["Terminal swing", "Hamstrings decelerate the leg", null, "The hamstrings contract eccentrically to slow the swinging leg before heel strike: this is when hamstring strains occur in sprinting."],
    ["Inverted pendulum", "Model of walking", null, "In walking, the body vaults over the stiff stance leg like an upside-down pendulum, and the potential and kinetic energy exchange (about 65% recovered), so walking is energy-efficient."],
    ["Spring-mass model", "Model of running", null, "In running, the leg acts like a spring: the body's mass bounces on it, storing elastic energy at landing and returning it at takeoff (mostly in the Achilles tendon and arch)."],
    ["Flight phase", "No foot on the ground during running", null, "In running both feet are off the ground at the same time (a flight phase); walking always has at least one foot on the ground."],
    ["Running vertical GRF", "About 2–3 times body weight", null, "{{svg:plot; title=Vertical GRF in running (one stance); x=Time (s); y=Force (body weights); xlim=0:0.3; ylim=0:3.5; xticks=0,0.1,0.2,0.3; yticks=0,1,2,3; line=0,0 0.03,2.2 0.06,1.8 0.12,2.7 0.2,1.2 0.25,0 0.3,0 | #C0392B}} Peaks of 2–3 body weights, more than twice as high as in walking."],
    ["Speed", "Stride length × stride frequency", null, "Speed = stride length × stride frequency: 2.5 m × 3 strides per second = 7.5 m/s. Faster runners increase both."],
    ["Overstriding", "Foot lands far ahead of the body; raises braking", null, "Landing with the foot well ahead of the center of mass increases the braking force (a longer, high-impact heel strike), so a slightly shorter stride with a faster cadence reduces the load."],
    ["Running economy", "Oxygen cost at a given speed", null, "Two runners at 3.5 m/s: one uses 45 mL O₂/kg/min, the other 50: the first is more economical, and will go faster at the same oxygen uptake (VO₂ max)."],
    ["Squat", "Hip, knee, and ankle flexion then extension", null, "The hips, knees, and ankles flex together on the way down, and extend on the way up; the bar stays above the mid-foot."],
    ["Hip hinge", "Hip movement with neutral spine", null, "A deadlift: push the hips back with a straight spine; the movement happens at the hips (not the low back)."],
    ["Lunge", "Single-leg hip and knee pattern", null, "A single-leg pattern: the front hip and knee flex, the back leg is extended behind the body."],
    ["Bar path", "Efficient lifts keep the bar over the mid-foot", null, "In a barbell lift, the most efficient path is a straight vertical line over the mid-foot, since moving the bar forward lengthens the moment arm at the hips and back."],
    ["Jump height", "h = v² ÷ 2g", null, "A jumper leaves the ground at 3 m/s: h = v² ÷ 2g = 9 ÷ (2 × 9.81) = 0.46 m (46 cm). Doubling takeoff speed quadruples the height."],
    ["Countermovement", "Downward dip that improves jump height", null, "A quick downward dip before the jump loads the elastic structures and lets the muscles build force: jump height rises by about 3–6 cm compared with a squat jump."],
    ["Proximal-to-distal sequence", "Large segments first, small segments last", null, "In a throw: hips first, then the trunk, upper arm, forearm, and hand last: each segment adds speed to the next (the whip effect)."],
    ["Safe landing", "Soft, three-joint flexion, knees over toes", null, "Land softly on the balls of the feet, then roll to the heels while bending the ankles, knees, and hips together, keeping the knees over the toes (not collapsing inward)."],
    ["Knee valgus on landing", "Raises ACL injury risk", null, "Watching a drop-jump landing from the front: if the knees move inward toward each other, the risk of an ACL injury is higher."],
    ["Kinetic chain", "Energy flows from the ground up through the body", null, "A kick: the push from the ground, then the hip, the thigh, the shank, and finally the foot, in order of increasing speed."],
    ["Overhead squat assessment", "Screens mobility and control", null, "Hold a bar overhead and squat: watch for the heels lifting (stiff ankles), knees caving in (weak hips), or the arms falling forward (tight lats/thoracic spine)."],
    ["Y-balance test", "Dynamic balance screen", null, "Stand on one leg and reach with the other foot as far as you can in three directions (anterior, posteromedial, posterolateral): a difference of more than 4 cm between sides is linked to a higher injury risk."],
    ["Hop tests", "Return-to-sport readiness", null, "Single-leg hop for distance: after an ACL reconstruction, the injured leg should reach at least 90% of the healthy leg before returning to sport."],
    ["FMS", "Functional movement screen", null, "The functional movement screen scores 7 movements (deep squat, hurdle step, lunge, shoulder mobility, active straight-leg raise, push-up, rotary stability) from 0 to 3; a total of 14 or less predicts higher injury risk."],
    ["Acute-to-chronic workload ratio", "Compares recent to long-term training load", null, "This week 600 minutes ÷ the average of the last 4 weeks (400 minutes) = 1.5: the 'sweet spot' is about 0.8–1.3, and above 1.5 the injury risk goes up."],
    ["Gradual load progression", "Core principle of injury prevention", null, "The '10% rule': increasing weekly mileage by no more than about 10% (20 miles → 22 miles) gives the tendons and bones time to adapt."],
    ["Eccentric strengthening", "Protects against muscle strain", null, "Nordic hamstring curls and slow eccentric heel drops build tendon and muscle strength and protect against hamstring and Achilles injuries."],
    ["Impulse in jumping", "Force × time against the ground", null, "Jump height depends on the net impulse: pushing with an average net force of 900 N for 0.3 s gives 270 N·s: for an 80 kg jumper, takeoff velocity = 270 ÷ 80 = 3.4 m/s."],
    ["Walking speed", "About 1.2–1.4 m/s", null, "A comfortable adult speed is 1.2–1.4 m/s (about 4.3–5 km/h); walking slower than 0.8 m/s in older adults is a marker for health problems."],
  ],
  questions: [
    ["Gait", "The stance phase of walking is approximately what percentage of the gait cycle?", ["60%", "40%", "20%", "80%"], "Stance (foot on the ground) takes about 60% of the gait cycle and swing takes the remaining 40%. Walking includes periods of double support within stance."],
    ["Gait", "Which feature distinguishes running from walking?", ["A flight phase", "A stance phase", "Heel strike", "Swing phase"], "In running both feet leave the ground for part of every stride. In walking one foot is always down, and for a moment both are. Both gaits have stance and swing phases, so those cannot tell them apart."],
    ["Gait", "Step length is:", ["Heel strike of one foot to the other foot's heel strike", "The distance covered by two steps taken one after the other", "The number of steps per minute", "The length of the foot itself"], "Step length runs from heel strike of one foot to heel strike of the opposite foot. Stride length is the distance between successive heel strikes of the same foot, so it equals two steps."],
    ["Gait", "During walking, the tibialis anterior is most active at:", ["Initial contact and swing", "The push-off phase", "The mid-stance phase of the cycle", "Terminal stance"], "At heel contact tibialis anterior works eccentrically, lowering the foot so it does not slap. In swing it lifts the toes to clear the ground. If it is weak, you get a slapping step or a dragging toe (foot drop)."],
    ["Gait", "The walking gait is best modeled as a(n):", ["Inverted pendulum", "Spring-mass system", "Rolling wheel", "Free-fall system"], "In walking, the center of mass vaults over a fairly straight stance leg, trading kinetic and potential energy like an upside-down pendulum. Running is the spring-mass gait, with the leg compressing and recoiling."],
    ["Running", "Typical peak vertical GRF in running is about:", ["2–3 times body weight", "1 times body weight", "0.5 times body weight", "10 times body weight"], "Runners land from a flight phase, so the ground pushes back with about 2–3 body weights each step, roughly double the peak in walking. One body weight is what you get standing still."],
    ["Running", "Running speed equals:", ["Stride length × stride frequency", "Stride length ÷ stride frequency", "Cadence ÷ stride", "Step width × stride"], "Speed is stride length times stride frequency, so a runner can go faster by lengthening the stride, quickening the cadence, or both."],
    ["Running", "Overstriding increases:", ["Braking force", "Elastic energy return", "Cadence", "Hip extension"], "When the foot lands well ahead of the center of mass, the ground pushes backward on the runner, acting like a brake. A slightly quicker, shorter step reduces that. Overstriding goes with a lower cadence, not a higher one."],
    ["Running", "Which mechanism helps explain good running economy?", ["Elastic energy storage in tendons", "Large braking forces at each landing", "A very long ground contact time", "Low stride frequency"], "The Achilles tendon and arch stretch at landing and spring back at push-off, returning energy the muscles do not have to supply. Large braking forces waste energy, so they make economy worse."],
    ["Patterns", "A hip hinge differs from a squat because the hinge emphasizes:", ["Hip motion with a neutral spine", "Knee flexion and extension", "Ankle plantarflexion at the top", "Shoulder movement and rowing"], "The hips move back while the shin stays near vertical."],
    ["Patterns", "In a barbell lift, an efficient bar path is generally:", ["Vertical over the mid-foot", "A path curved far forward", "Drifting backward toward the heels", "A zigzag path"], "A shorter horizontal distance means smaller torque."],
    ["Patterns", "Which muscle stabilizes the pelvis during a lunge?", ["Gluteus medius", "Rectus abdominis", "Biceps brachii", "Tibialis anterior"], "In a lunge the stance-leg gluteus medius keeps the pelvis level and controls knee valgus, acting as a stabilizer rather than as a prime mover."],
    ["Jump", "Jump height depends mainly on:", ["Takeoff velocity", "Arm length", "Landing technique", "Shoe type"], "Jump height follows from takeoff velocity: h = v² ÷ (2g). Doubling takeoff velocity would quadruple the height."],
    ["Jump", "Landing with bent hips, knees, and ankles:", ["Lengthens stopping time and lowers force", "Increases the peak force on the joints", "Has no effect on the force", "Reduces the stopping time"], "The body has the same momentum to lose either way. Bending the joints spreads that impulse over a longer time, so the average force is smaller. Stiff-legged landings stop you quickly and hit harder."],
    ["Jump", "In overhead throwing, the sequence of segment acceleration is:", ["Proximal to distal", "Distal to proximal", "All together", "Random"], "Large segments start the motion, small ones finish it."],
    ["Screening", "A single screening test:", ["Rarely predicts an injury on its own", "Predicts a future injury with near certainty", "Replaces a clinical history", "Eliminates risk"], "Injuries come from many interacting causes: load, sleep, past injury, and plain luck. One movement test catches too few future injuries and flags too many healthy athletes to forecast anything alone. It can still guide training."],
    ["Screening", "A key principle of injury prevention is:", ["Gradual progression of training load", "Rapid increases in weekly training volume", "Avoiding all eccentric exercise", "Never taking any rest days"], "Bone, tendon, and muscle get stronger when load rises gradually and they have time to recover. Sudden jumps outrun that adaptation. Eccentric exercise and rest days both help prevent injury, so avoiding them is backwards."],
  ],
};
