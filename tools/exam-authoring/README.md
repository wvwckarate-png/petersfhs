# Exam authoring tools

Source for the generated MCQ exam files in `src/hubs/<hub>/exams/`.
The exam files contain figures as SVG strings, so **edit the pool files here and rebuild** instead of editing
the generated files by hand.

- `p2_*.mjs`, `c_*.mjs`, `b_*.mjs` — question pools (Physics 2, Chemistry, Biology). `S(...)` = ordered (usually numeric) choices,
  `M(...)` = conceptual question (correct choice first; the builder shuffles it), `G(...)` = question set with a shared stimulus.
- `figlib.mjs`, `p2figs.mjs`, `chemfigs.mjs`, `biofigs.mjs` — SVG figure generators (charts, circuits, ray diagrams, PES/mass spectra, pedigrees, gels, …).
- `build.mjs` — builds an exam file from a pool, balances answer positions, and runs checks (unit counts, figure validity, overlap with the practice bank, choice-length bias).
- `v_*.mjs` + `verify.mjs` — independent recomputation of every numeric answer.
- `pool2.mjs` + `p2figs2.mjs` — newer pool format (Physics 2 Exams 5–6): each wrong choice carries its own reason, and the builder writes the "Correct: (X) … (Y) is wrong because …" explanation for the final letters.
- `dataq.mjs`, `bdata_*.mjs`, `cdata_*.mjs`, `pdata_a.mjs` + `build_data.mjs <hub>` — practice questions about graphs, tables and models (v9.57.0) → `src/hubs/<hub>/dataQuestions.js`. Ids like `3-d7`; append only.
- `written.mjs`, `written_bio|chem|phys.mjs` + `build_written.mjs <hub>` — exam skill lessons (`skillLessons.js`, added to the end of a study guide section), written questions with graphs (`graphFrqs.js`, ids `frq-3-g1`) and point drills (`pointDrills.js`, ids `pd-1`). Append only.
- `p2_replacements.mjs` — whole questions swapped into Physics 2 Exams 1–4 (new id = old id + "r"), applied by `apply_overrides.mjs`.
- `apply_overrides.mjs` + `overrides/<hub>.json` — reviewed corrections (full per-choice explanations, fixed stems/choices/keys) applied by question id to the generated exam files; both build scripts re-run it automatically, so rebuilding an exam keeps the corrections.
- `fixlen.py` — helper to rewrite a question's answer choices; `sheet.mjs` — renders a contact sheet of an exam's figures.
- `physics1/` — the older toolchain used for the Physics 1 question text.
- `p1figs.mjs` (scene/graph generators), `p1map1–4.mjs` + `p1map_sample.mjs` (which question gets which figure), `addfigs.mjs` (writes the figures into
  `src/hubs/physics1/exams/exam1–4.js` and `sample-figures.js`, trims each viewBox with headless Chrome, and validates SVG + alt text), `p1sheet.mjs` (contact sheet).
  Physics 1 figures are an overlay on the generated question files: after rebuilding a Physics 1 exam from its pool, re-run `addfigs.mjs`.

```
node tools/exam-authoring/build.mjs p2_e1.mjs
node tools/exam-authoring/verify.mjs physics2 exam1.js v_p2_e1.mjs
node tools/exam-authoring/addfigs.mjs            # Physics 1 figures (all exams + sample)
node tools/exam-authoring/p1sheet.mjs 1 /tmp/f1_ 8   # preview Physics 1 Exam 1 figures
```

## Physics 2 practice questions with pictures

`p2pic_a.mjs` (Units 9-12) and `p2pic_b.mjs` (Units 13-15) hold the questions and draw the figures. Run `node tools/exam-authoring/build_pictures.mjs` to write `src/hubs/physics2/pictureQuestions.js`. Ids are `9-p1`, `9-p2`, … Append only: add new questions at the end of a unit, and never reorder, remove or change the choices of existing ones.
New additions need their own `added` date (ADDED in build_pictures.mjs applies to the first 71).
