// The rest of the grammar lessons (December 30, 2026). The College Board's list of what it tests names each of these separately, so each one gets its own lesson.
// Their questions come from two places: ones that used to sit in "bound" and "form" (they keep their old ids, see SPLIT in types.js) and new ones in core1.js.
export default [
{
  id: "commas", name: "Commas, dashes and extra information", area: "grammar", share: "About 3 of the 54 questions",
  spot: ["Words in the middle of a sentence that you could lift out.", "Choices with a comma, a dash, a parenthesis or **no mark at all**."],
  method: ["Lift the words out. Does the sentence still work and still mean the same thing?", "**Yes, it's extra:** the same mark on both sides. Two commas, two dashes, or two parentheses.", "**No, it's needed:** no marks.", "Look at the far side first. The mark that's already there tells you the one you need."],
  traps: ["One lonely comma between a subject and its verb.", "A comma on one side and a dash on the other.", "Adding a mark because you'd take a breath there. Breathing isn't a rule."],
  demo: ["The octopus—a relative of the ______ has three hearts. (clam, / clam— / clam)", "“a relative of the clam” is extra, and it opened with a **dash**. Close it with a dash: **clam—**"],
},
{
  id: "colons", name: "Colons and lists", area: "grammar", share: "About 1 or 2 of the 54 questions",
  spot: ["A list or an explanation right after the blank.", "Choices with a colon, a semicolon, a comma or nothing."],
  method: ["Cover everything after the blank. Is what's left a **full sentence**?", "**Not full:** no colon. Done.", "**Full, and the rest is a list or an explanation:** a colon works (so does a dash).", "**Items with commas inside them:** semicolons between the items, all the way through."],
  traps: ["A colon after *are, include, such as* or *like*.", "A list that starts with semicolons and gives up halfway."],
  demo: ["The soup needs only three ______ onions, water, and time. (things, / things: / things)", "“The soup needs only three things” is full, and a list follows. **things:**"],
},
{
  id: "pronouns", name: "Pronouns and what they point to", area: "grammar", share: "About 1 of the 54 questions",
  spot: ["Choices like *it, they, its, their, that, those, who, whom, which*."],
  method: ["Find the noun the pronoun stands for. Put your finger on it.", "One or many? Match it.", "Two nouns it could be? Choose the answer that **names** the noun.", "*Who* or *whom*: try *he* or *him*. *Him* goes with *whom*."],
  traps: ["Calling a team, a company or a species “they.” It's one thing: *it*.", "Matching the nearest noun and not the right one."],
  demo: ["The committee will share ______ report on Friday. (its / their)", "One committee: **its**. In real life people say “their” all day long. On this test it's *its*."],
},
{
  id: "apos", name: "Apostrophes: its, it's, dogs, dog's, dogs'", area: "grammar", share: "About 1 of the 54 questions",
  spot: ["Choices that differ only by an apostrophe: *writers, writer's, writers'*.", "*its / it's, their / they're / there, whose / who's*."],
  method: ["Does this word **own** the next thing? No: no apostrophe.", "Yes: write the owner first. One dog, or two dogs?", "Then add the apostrophe to the end of that word: dog's, dogs', children's.", "Pronouns: say the long version. “It is tail”? Silly, so *its*."],
  traps: ["*It's* for *its*. The one with the apostrophe always means *it is* or *it has*.", "Two nouns in a row where only the first one owns something."],
  demo: ["The river overflowed ______ banks. (its / it's)", "“It is banks” is silly. The banks belong to the river: **its**."],
},
{
  id: "tense", name: "Verb tense: when did it happen?", area: "grammar", share: "About 1 of the 54 questions",
  spot: ["The same verb in different times: *builds, built, has built, had built, will build*."],
  method: ["Circle the time words: *in 1920, since, by the time, now*.", "No time words? Match the verbs around it.", "**since / for years now:** has or have.", "**Earlier than another past event:** had.", "**A plot, or always true:** present."],
  traps: ["Choosing *had* because it sounds old and serious. It needs a **second** past event to be earlier than.", "Switching tense in the middle of a list."],
  demo: ["In 1969, two astronauts walked on the moon while a third ______ in orbit. (remains / remained)", "“In 1969” and “walked” are both past. Nothing moves us. **remained**"],
},
{
  id: "verbform", name: "Main verbs and matching lists", area: "grammar", share: "About 1 or 2 of the 54 questions",
  spot: ["Choices that mix *runs, running, to run* and *having run*.", "A list or a pair: “to stretch, to drink, and ___.”"],
  method: ["Find the main verb. Ignore any verb right after *that, which* or *who*.", "**No main verb yet:** choose one that can stand alone: *runs, ran, has run*.", "**Already have one:** choose *running* or *to run*.", "**A list:** make the last item the same shape as the first ones."],
  traps: ["*-ing* sounds fancy and leaves you with no sentence at all.", "A second full verb after a comma, which makes a comma splice."],
  demo: ["The bridge, designed by a team of students, ______ two parks. (connecting / connects)", "Take out the extra part: “The bridge ___ two parks.” It needs a main verb: **connects**."],
},
{
  id: "modifiers", name: "Opening descriptions that dangle", area: "grammar", share: "About 1 of the 54 questions",
  spot: ["A description, a comma, and then a long blank.", "Four choices with nearly the same words in a different order."],
  method: ["Read only the opening description.", "Ask “**who or what** is that?”", "Look at the **first noun** in each choice. Pick the one that answers the question.", "Two left? Read the whole sentence for sense."],
  traps: ["A possessive in front: “**Rosa's** paintings” starts with *paintings*, not Rosa.", "Choices that start with *it was* or *there is*."],
  demo: ["Trained as a chemist, ______ (Ball's work led to a cure. / Ball found a cure.)", "Who was trained as a chemist? **Ball**, not her work. **Ball found a cure.**"],
},
];
