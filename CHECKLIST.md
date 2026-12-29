# Peters Family Homeschool — site work checklist

Work through this top to bottom. Check a box (`- [x]`) when a step is finished and pushed live.
Ask Claude to "pick up the checklist" to continue from the first unchecked step.

**Ground rules**
- Extra material beyond the AP course is fine; nothing in the official course description should be missing.
- Add content only for real gaps, not just to add it.
- Never rename saved-progress keys or question ids (Matthew's data depends on them).
- Bump the version for every change, and push only after approval.

---

## A. Coverage against the official AP course descriptions

The College Board publishes a free Course and Exam Description for each AP subject. Each audit compares it, statement by statement, with the study guide, MCQs, FRQs and practice exams. Reports go to `~/Desktop/petersfhs-gap-reports/<subject>/`.

### A1. AP Chemistry
- [x] Audit against the Fall 2024 course description (172 of 241 statements fully covered)
- [x] Batch 1: real gaps and Unit 8 practice — 23 study-guide additions, 52 MCQs (v8.5.5)
- [x] Batch 2: smaller thin items — 31 study-guide additions, 51 MCQs (v8.5.6)
  - [x] One-sentence study-guide fixes (Coulomb's law, amu and molar mass, C–H bonds nonpolar, solids and liquids have similar molar volumes, complementary phase changes, heat versus work, and others listed in the report)
  - [x] Graph and diagram questions (described in words): Maxwell-Boltzmann curves, gas-law graphs, chromatograms, particle diagrams of solutions and hydrogen bonding, energy diagrams for physical changes
  - [x] Unit 9 table calculations: ΔS° from absolute entropies, ΔG° from ΔG°f
  - [x] Sigma versus pi bonds, cis/trans isomers, square pyramidal shape
- [x] FRQ decision: 4 new unit FRQs (Kp, weak-acid titration with indicators, catalyzed mechanism with Maxwell-Boltzmann, ΔS°/ΔG° from tables); practice exams left unchanged so saved exam scores stay valid (v8.6.1)

### A2. AP Biology
- [x] Download the course description and run the audit (Fall 2025 edition; reports in ~/Desktop/petersfhs-gap-reports/biology/)
- [x] Review the gap report and choose what to add (batch 1: real gaps)
- [x] Build and check batch 1 — 18 study-guide additions incl. new sections 6.6 Biotechnology and 8.6 Animal Behavior, 44 MCQs (v8.5.7)
- [x] Batch 2: thin items from the report — 34 study-guide additions, 44 MCQs (v8.5.8); 5 items skipped as already covered

### A3. AP Physics 2
- [x] Download the course description and run the audit (Fall 2024 edition; reports in ~/Desktop/petersfhs-gap-reports/physics2/)
- [x] Review the gap report and choose what to add (all missing items and the substantive thin ones)
- [x] Build and check the additions — 57 study-guide additions, 155 MCQs, 41 figures (v8.6.0)
- [x] FRQ decision: 5 new unit FRQs (P–T extrapolation, equipotentials and plates, RC graphs and meters, single/double slit and grating, blackbody and Compton); practice exams unchanged (v8.6.1)
- [x] Deep dive for the May 2027 exam (Matthew's target: a 5): all 615 practice MCQs and 177 exam MCQs re-solved, no wrong keys; 8 off-syllabus questions in Exams 1-4 replaced; Exams 5 and 6 added (84 questions, 52 with a figure); equation sheet matched to the current course; AP estimate cutoffs raised and labeled multiple choice only (v9.41.0)
- [x] Every dashboard (9 AP, 16 College, 5 Language Arts books, 2 SAT vocabulary) compared with known saved progress on computer and phone: all counts, accuracy, exam scores, clear and reset correct (v9.41.0)
- [x] AP Physics 2: 71 picture-based practice questions, 10-11 per unit, 686 in all (v9.42.0)
- [x] AP Physics 2 lenses: the Lens Lab (drag the object or the image, live math, 7 step-by-step lessons, endless practice), 21 more lens questions with pictures (707 in all), 2 lab/reasoning FRQs, and a five-places picture set in study guide 13.4 (v9.43.0)
- [x] AP Physics 2 plan, "Club 5" (My Plan): 54 skills with Khan Academy videos, all 707 practice questions, 1/3/7-day reviews, second chances for missed and flagged questions, a calendar that reshuffles, belts, and the same report on the parent page; the belt stays in view while working, in Physics 2 and across the SAT pages; Club 5 crest that lights up a mark per unit, a matching finish on the 800 Club patch, and a coach's voice throughout; adult belts (white, blue, purple, brown, black) with four stripes each; animated moments for gold marks, patches, stripes and belts in Club 5 and the 800 Club (v9.44.0). Check it with scripts/check-physics-plan.mjs
- [x] Floating study timer on every page: any time from 1 minute to 12 hours, counts down, pause, shrinks to a circle, draggable, bell at the end (v9.45.0)
- [x] SAT vocabulary: answers can be changed until Check is pressed, in the daily words and the Question Bank (v9.45.1)
- [x] AP explanations: after a miss, the line about the choice the student picked is bold, in practice, exam reports and Club 5 (v9.46.0)
- [ ] APES, AP Lang and AP Lit: about half or more of the explanations still need a line for each wrong choice
- [x] West Virginia history course with Golden Horseshoe test prep, inside High School: version 1 live in v9.47.0 (62 lessons, 277 practice questions, flashcards, adaptive plan, one 50-question practice test, Map Lab, belts and crest, parent page)
- [x] West Virginia history, second pass: all 62 lessons fact-checked, 19 new maps, charts, drawings and timelines, Practice Tests 2 and 3, a true horseshoe shape on the club crest (v9.48.0)
- [x] Club 5 daily plan, belts and crest for AP Biology and AP Chemistry, starting from work already done; parent page shows both (v9.48.0)
- [x] Wall of Fame (/wall): framed crests and belts from every club, plus medals for milestones across the site; opened from the profile panel and the home page (v9.49.0)
- [ ] West Virginia history, later: practice tests 2 and 3 (drafts are saved outside the repo; test 3 needs one question cut)
- [ ] Offered, not approved: figure-based practice MCQs for every unit (none of the 615 has a figure)

### A4. Remaining AP subjects (optional; decide after A1–A3)
- [x] AP Physics 1 — audit against the Fall 2024 course description (183 of 293 statements fully covered; reports in ~/Desktop/petersfhs-gap-reports/physics1/), then all gaps filled (v8.8.0):
  - [x] 5 new sections: 1.8 Reference Frames and Relative Motion, 2.10 Circular Motion, 2.11 Universal Gravitation and Orbits, 6.5 Work Done by a Torque, 6.6 Orbiting Satellites
  - [x] 38 study-guide additions across all 8 units (motion diagrams, FBD conventions, apparent weight, energy and momentum bar charts, U = −GMm/r, p-t and ω-t graphs, lever arm and force diagrams, rolling bar charts, SHM equations, fluids at the particle level, and more)
  - [x] 158 MCQs (Physics 1 now 678), 12 new unit FRQs (labs, loop-the-loop, orbits and escape speed, bar charts, meterstick, heavy pulley, yo-yo), 49 figures; every item independently checked
  - [x] Existing-text fixes: potential energy belongs to a system (3.3), "lever arm" now means the perpendicular distance (5.2 text and 6 questions), 4-25 and 4-55 reworded to "the system's momentum changes", frq-5-1(a) asks for a force diagram, incline caption notes components stay off the FBD
- [ ] AP Environmental Science
- [ ] AP US Government
- [ ] AP US History
- [ ] AP English Language
- [ ] AP English Literature

---

## B. Question quality

- [x] B1. 54 of the 55 held-back AP Language revision questions rewritten, checked and shown (262 revision questions now shown); u5-2w-6 stays hidden because it duplicated a shown question (v8.6.1)
- [x] B2. 53 course/exam questions rewritten as content questions: APUSH 40, Government 9, Biology 1 (the other Biology candidates were real content), Chemistry 2. Each new version has the old id plus "r", so old saved answers no longer count, and it shows as New (v8.6.1)
- [x] B3. Government 4-51, Government 3-65 and APUSH 9-61 fixed (same ids, same answer letters) (v8.6.1)
- [x] B4. Spot-checked a random 225 questions (25 per AP subject): 0 wrong keys, 0 false statements; 16 explanations improved. Also added the "Correct: (X) answer" opener to the 2,521 explanations that lacked it (v8.6.1)
- [x] B5 (sciences). Chemistry, Biology, Physics 1 and Physics 2: all 846 explanations without a reason for each wrong choice were rewritten in full and independently checked; every one of the 2,498 science MCQs now explains the right answer and each wrong choice. 12 flawed Chemistry questions fixed along the way (same answer letters) (v8.6.2)
- [x] B6. Audit of FRQ Practice, MCQ Exams and FRQ Exams in Chemistry, Biology, Physics 1 and Physics 2: all 856 exam MCQs re-solved and given full per-choice explanations (no answer key changed); 172 unit FRQs and 15 FRQ exams re-solved part by part, with about 150 fixes to steps, prompts, model answers and rubric wording (v8.6.3)
- [ ] B5 (other subjects, later): APES, AP Language and AP Literature explanations still lack per-choice reasons

## C. Decisions for you

- [x] C1. Saved answers on the 5 questions whose answer keys were corrected (APUSH 8-2; AP Lit Unit 9 4-11, 1-12 and 5-10; AP Lang Unit 9 1-3) are cleared on each student's next visit so they count correctly (v8.7.5)
- [ ] C2. Test the draggable home-page cards with a real finger on a phone or tablet

## E. College Hub

- [x] E1. Organic Chemistry 1 rebuilt as a primary learning resource around WVU CHEM 233 (McMurry 9e, exam blocks from the most recent public syllabus) with Klein's OCSL as the skills companion: tutor-voice rewrite of every unit, new "On the Exam", "Make It Stick" and "Know These Cold" boxes, a WVU/McMurry column in each companion box, a Game Plan section, an exam-prep capstone per unit, and a new Unit 13 NMR Spectroscopy (WVU teaches it in 233). 54 → 160 sections, 414 → 968 questions, 618 → 1,169 flashcards, 517 worked examples; every unit independently checked. McMurry's values used throughout (NH₃ pKa 36, π bond 350 kJ/mol). Two flawed Unit 10 questions (10-28, 10-30) rewritten and their saved answers cleared (v8.9.0)
- [x] E2. Organic Chemistry 2 rebuilt the same way around WVU CHEM 234 (McMurry Ch. 14-25 and the WVU 'Synthetic Transformations' and organometallics blocks; exam blocks from the Summer 2019 syllabus): Unit 1 refocused as a spectroscopy toolkit with a CHEM 234 Game Plan, two new units in WVU order (13 Alcohols, Phenols, Ethers and Epoxides; 14 Carbonyl Toolkit: oxidation, reduction, Grignard, protecting groups, Gilman, Suzuki), biomolecule units rebuilt (metabolism kept as a labeled bonus); 49 → 186 sections, 394 → 1,052 questions, 609 → 1,277 flashcards, 600 worked examples; every unit independently checked; four flawed questions (2-24, 9-22, 9-24 and their stems) rewritten with saved answers cleared (v8.10.0)

- [ ] E3. Freshman foundation courses as full College courses (replace the AP links), built from the WVU syllabi in ~/Desktop/petersfhs-syllabi: BIOL 115 (Coltogirone), CHEM 115 (Mersing), BIOL 117 (Stewart/Cunningham, Freeman 7e), CHEM 116 (Tinsley). One at a time, unit map approved first.
  - [x] BIOL 115 Principles of Biology: 17 units, 148 sections, 1,276 questions, 1,903 flashcards (v8.11.0, 2026-12-11).
  - [x] CHEM 115 (Mersing): done in v8.12.0 (14 units, visual step-by-step walkthroughs, OpenStax values course-wide).
  - [ ] BIOL 117 (Stewart/Cunningham, Freeman 7e).
  - [ ] CHEM 116 (Tinsley).
- [ ] E4. LATER (orgo is sophomore year): update Organic Chemistry 1 and 2 for WVU's 2024 switch to Karty, Organic Chemistry: Principles and Mechanisms 3e (Perrone, Richards-Babb, Osbourn): Game Plan sections, companion McMurry/Karty chapter lines, exam-block statements in On the Exam boxes; NMR/IR/MS now in CHEM 234 Exam 1; ACS standardized final confirmed (CHEM 234 covers both semesters).
- [ ] E5. LATER: Physics 101/102 the same way (Vogtman 2024 syllabi saved)

## D. Ideas

- [x] D1. A parent view of each child's progress (/parent, v9.38.0)
- [ ] D2. One shared template for the nine near-identical AP subject pages, so layout fixes happen once
- [ ] D3. Open each subject on its Dashboard instead of the last tab used

---

## Done

| Version | What |
|---|---|
| v8.10.0 | Organic Chemistry 2 rebuilt around WVU CHEM 234 and McMurry: 14 units in WVU order (new Alcohols/Ethers and Carbonyl Toolkit units), 186 sections, 1,052 questions, 1,277 flashcards; spectrum labels no longer collide |
| v8.9.0 | Organic Chemistry 1 rebuilt around WVU CHEM 233 and McMurry: 13 units (new NMR unit), 160 sections, 968 questions, 1,169 flashcards, tutor voice with exam, memory and must-know boxes; wide College tables scroll on phones; unlabeled spectrum peaks now draw |
| v8.8.0 | Physics 1 gaps: 5 new sections (incl. Circular Motion and Gravitation), 38 study-guide additions, 158 MCQs (Physics 1 now 678), 12 new FRQs, 49 figures; 4-25/4-55, lever-arm and PE wording fixes |
| v8.7.0 | Recipes section: 73 recipes with printable 4x6 cards, favorites synced to each profile, home-page card |
| v8.6.3 | Exam and FRQ audit for the four sciences: 856 exam explanations rewritten; about 125 unit-FRQ fixes; 21 FRQ-exam fixes; 3 figure-description fixes; no answer keys changed |
| v8.6.2 | Science explanations complete: 846 Chemistry, Biology, Physics 1 and Physics 2 explanations rewritten with a reason for every wrong choice; 12 flawed Chemistry questions fixed |
| v8.6.1 | 9 new FRQs (Chemistry 4, Physics 2 5) with New badges; 54 AP Language revision questions rewritten and shown; 53 course/exam questions rewritten; 3 flawed questions fixed; 225-question spot-check; consistent "Correct: (X)" openers |
| v8.6.0 | Physics 2 gaps: 57 study-guide additions, 155 MCQs (Physics 2 now 615), 41 figures; fixed the 10.2 grounding sentence |
| v8.5.9 | Visuals pass on the new Chemistry and Biology material: 42 figures, tables and worked examples (Chemistry 13 figures + 4 worked examples; Biology 24 figures + 1 table), placed inside the "New" boxes |
| v8.5.8 | Biology gaps, batch 2: 34 study-guide additions, 44 MCQs (Biology now 622) |
| v8.5.7 | Biology gaps, batch 1 (18 study-guide additions, 44 MCQs); "New material" markers: Dashboard card, MCQ "New" filter, New tags in the study guide (including sections finished before the additions) |
| v8.5.6 | Chemistry gaps, batch 2: 31 study-guide additions, 51 MCQs (Chemistry now 741) |
| v8.5.5 | Chemistry gaps, batch 1: 23 study-guide additions, 52 MCQs |
| v8.5.4 | Answer-key reviews of Chemistry 1, 2, 4, 6, 9, all of APES, Biology 1, 3, 7 (no wrong keys; 8 text fixes); 208 AP Language revision questions shown |
| v8.5.3 | Sign-out from an expired or deleted profile |
| v8.5.2 | Draggable home-page cards |
| v8.5.1 | MCQ Practice remembers your place; clickable question bar |
| v8.5.0 | Home page redesign and per-student customizable layout |
