// Unit 1 — Biology and the Tree of Life
const T = (headers, rows) => ({ table: { headers, rows } });

export default {
 "id": 1,
 "name": "Biology and the Tree of Life",
 "companion": {
  "items": [
   [
    "Freeman, Biological Science 7e (Mastering)",
    "Ch. 1 Biology and the Tree of Life (the cell theory, the theory of evolution by natural selection, the tree of life, doing biology) and the BioSkills appendix on reading graphs, statistics, and phylogenetic trees"
   ],
   [
    "OpenStax Biology 2e (free)",
    "Ch. 1 The Study of Life: 1.1 The Science of Biology; 1.2 Themes and Concepts of Biology"
   ],
   [
    "Khan Academy",
    "Biology library: Intro to biology (the scientific method, experimental design, what is life?) and Tree of life (phylogenetic trees)"
   ]
  ],
  "note": "First pass (now): read OpenStax 1.1 and 1.2 (about two hours), then work through sections 1.1 to 1.7 here in order, trying every Worked Example before opening the answer. Do the flashcards in daily sets of 15 and the MCQs topic by topic. Second pass (week one of BIOL 115): do Freeman Ch. 1 and its Get Ready for Class assignment in Mastering, then reread sections 1.5 to 1.7 here, because experimental design and figure reading are tested all semester. Practice the Skill Builders on every graph Freeman shows. Pre-test week for Exam 1: do the 1.8 warm-ups and the practice set closed-book, then mix this unit's MCQs with Units 2 to 6. Read section 1.0 once now and again on the first day of class."
 },
 "intro": "This unit is about two questions: <strong>what is life</strong>, and <strong>how do we know anything about it</strong>? The first half gives you biology's two great unifying ideas. The <strong>cell theory</strong> says every living thing is built of cells and every cell comes from another cell. The <strong>theory of evolution by natural selection</strong> says all those cells and organisms are related, descended with modification from common ancestors. Put the two together and you get the <strong>tree of life</strong>: one family tree, with three great branches, Bacteria, Archaea, and Eukarya, that you can read like a genealogy. The second half teaches the method that built those ideas: hypotheses that could be wrong, experiments with real controls, and graphs you can read with confidence. That half is not a warm-up. Designing experiments and interpreting figures is one of BIOL 115's two official course objectives, so the skills here will be tested on every exam, from respiration to gene regulation. And before any of that, section 1.0 shows you how the course works and how to use this site to walk into WVU already knowing the plot. The big idea: <strong>all life is related, and we know it because scientists kept trying, and failing, to prove it wrong.</strong>",
 "sections": [
  {
   "id": "s10",
   "num": "1.0",
   "title": "Your Game Plan for BIOL 115 at WVU",
   "blocks": [
    {
     "p": "Welcome to Principles of Biology. Before we talk about a single cell, let's talk about the course, because students who understand how a course is built earn better grades than equally smart students who don't. BIOL 115 is the first of WVU's four-course integrated biology core, it carries 3 credits, and it has a separate co-requisite lab, BIOL 116. It is organized around three themes that come back all semester (the course marks them with symbols throughout): <strong>cellular and molecular biology</strong>, <strong>genetics</strong>, and <strong>evolution</strong>. Every unit on this site maps onto one or more of them."
    },
    {
     "p": "The course has two learning objectives, and the second one is the one that surprises people. The first is to understand and apply the core concepts of those three themes. The second is to <strong>analyze and interpret figures, form hypotheses, design experiments, and make predictions</strong>. That means the exams do not just ask \"What is a ribosome?\" They show you a graph or describe an experiment and ask what it means or what would happen if something changed. This site trains both skills: every unit has data, figure, and prediction questions, and this first unit spends half its time on exactly how scientists design and read experiments."
    },
    {
     "p": "Here is how the course ran in the most recent available syllabus (Fall 2021; your instructor may adjust the details, so read your own syllabus the first week). Materials are <strong>Pearson Mastering Biology</strong> (which includes the e-textbook, Freeman's <em>Biological Science</em>, 7th edition), an <strong>iClicker</strong> for in-class questions, and eCampus. Exams are taken online with Respondus LockDown Browser or at the WVU Testing Center, and there is no class on exam days."
    },
    {
     "table": {
      "headers": [
       "Component",
       "Weight",
       "What it really is"
      ],
      "rows": [
       [
        "Get Ready for Class (Mastering)",
        "12%",
        "Short assignments before lecture: a first look at the material"
       ],
       [
        "Lecture activities and clicker",
        "12%",
        "In-class questions; showing up and thinking counts"
       ],
       [
        "Weekly quizzes",
        "12%",
        "Small, frequent checks; never skip one"
       ],
       [
        "Pre-tests (4)",
        "12%",
        "One the week before each exam, two attempts each, built to cover most of the exam's material"
       ],
       [
        "Exams 1, 2, 3",
        "12% each (36%)",
        "True/false, multiple choice, and matching"
       ],
       [
        "Cumulative final",
        "16%",
        "Same formats; covers everything"
       ]
      ]
     }
    },
    {
     "html": "<!--apv:b115u1-grades-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 408\" role=\"img\" aria-label=\"Bar chart of BIOL 115 grade weights\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"28\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Where your BIOL 115 grade comes from (2021 syllabus weights)</tspan></text><text x=\"288\" y=\"77\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Get Ready for Class (Mastering)</tspan></text><rect x=\"300\" y=\"60\" width=\"216\" height=\"24\" rx=\"4\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"524\" y=\"77\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">12%</tspan></text><text x=\"288\" y=\"111\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Lecture activities and clicker</tspan></text><rect x=\"300\" y=\"94\" width=\"216\" height=\"24\" rx=\"4\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"524\" y=\"111\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">12%</tspan></text><text x=\"288\" y=\"145\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Weekly quizzes</tspan></text><rect x=\"300\" y=\"128\" width=\"216\" height=\"24\" rx=\"4\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"524\" y=\"145\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">12%</tspan></text><text x=\"288\" y=\"179\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Pre-tests (4, two attempts each)</tspan></text><rect x=\"300\" y=\"162\" width=\"216\" height=\"24\" rx=\"4\" fill=\"#C99700\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"524\" y=\"179\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">12%</tspan></text><text x=\"288\" y=\"213\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Exam 1</tspan></text><rect x=\"300\" y=\"196\" width=\"216\" height=\"24\" rx=\"4\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"524\" y=\"213\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">12%</tspan></text><text x=\"288\" y=\"247\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Exam 2</tspan></text><rect x=\"300\" y=\"230\" width=\"216\" height=\"24\" rx=\"4\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"524\" y=\"247\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">12%</tspan></text><text x=\"288\" y=\"281\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Exam 3</tspan></text><rect x=\"300\" y=\"264\" width=\"216\" height=\"24\" rx=\"4\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"524\" y=\"281\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">12%</tspan></text><text x=\"288\" y=\"315\" text-anchor=\"end\" font-size=\"13.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"288\" dy=\"0\">Cumulative final</tspan></text><rect x=\"300\" y=\"298\" width=\"288\" height=\"24\" rx=\"4\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"596\" y=\"315\" text-anchor=\"start\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"596\" dy=\"0\">16%</tspan></text><rect x=\"40\" y=\"342\" width=\"220\" height=\"52\" rx=\"8\" fill=\"#e6f3f4\" stroke=\"#0F7C86\" stroke-width=\"1.5\"/><text x=\"150\" y=\"364\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#0F7C86\"><tspan x=\"150\" dy=\"0\">Steady weekly work: 36%</tspan></text><text x=\"150\" y=\"384\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"150\" dy=\"0\">earned a little at a time</tspan></text><rect x=\"270\" y=\"342\" width=\"220\" height=\"52\" rx=\"8\" fill=\"#fbf3d9\" stroke=\"#C99700\" stroke-width=\"1.5\"/><text x=\"380\" y=\"364\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#8a6a00\"><tspan x=\"380\" dy=\"0\">Pre-tests: 12%</tspan></text><text x=\"380\" y=\"384\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"380\" dy=\"0\">practice exams that count</tspan></text><rect x=\"500\" y=\"342\" width=\"220\" height=\"52\" rx=\"8\" fill=\"#fbe7e1\" stroke=\"#D2451E\" stroke-width=\"1.5\"/><text x=\"610\" y=\"364\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"610\" dy=\"0\">Exams: 52%</tspan></text><text x=\"610\" y=\"384\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"610\" dy=\"0\">T/F, multiple choice, matching</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Nearly half the grade (48%) is low-stakes work you control week by week, and the 12% for pre-tests is essentially a reward for doing practice exams. Read it as a strategy: never skip a Get Ready for Class assignment, and treat every pre-test as a dress rehearsal for the exam that follows. Weights are from the most recent available syllabus (2021); check your own syllabus.</p>\n  </div>\n<!--/apv:b115u1-grades-->"
    },
    {
     "p": "Grade cutoffs in that syllabus were A 89.45, B 79.45, C 69.45, D 59.45. Read those numbers carefully: there is no rounding gift at 89.4. The good news is in the chart above. Nearly half the grade comes from things you control completely by being consistent, and the pre-tests are a gift: they are practice exams that count, taken the week before the real exam, with two attempts."
    },
    {
     "key": "The exam format is <strong>true/false, multiple choice, and matching</strong>. Those formats reward precise vocabulary (one wrong word makes a true/false statement false), clean distinctions between look-alike terms (matching), and the ability to reason from a figure or experiment (multiple choice). Study for that: definitions you can state exactly, contrasts you can draw in a table, and practice with data."
    },
    {
     "p": "<strong>Help is built in, and it's free.</strong> Office hours, undergraduate teaching assistants (UTAs), and free BIOL 115 tutoring on Monday through Thursday evenings. There is also the <strong>Success in Biology (SiB)</strong> program: in that syllabus, asking a tutor, UTA, or the instructor a real content question earned 2% extra credit on the next midterm. That is free points for doing something you should be doing anyway. Bring a question from this site's practice set."
    },
    {
     "p": "The table below maps the whole semester. The exam groupings are <strong>estimates</strong>: the official schedule was a linked spreadsheet that is not included in the syllabus, so we grouped units the way the course content naturally falls. Use the Freeman column when you have Mastering; the OpenStax column is a free, legal textbook you can read right now."
    },
    {
     "table": {
      "headers": [
       "Unit",
       "Topic, with the Freeman 7e chapter",
       "OpenStax Biology 2e (free)",
       "Estimated exam"
      ],
      "rows": [
       [
        "1",
        "<strong>Biology and the Tree of Life; the scientific method</strong><br>Freeman Ch. 1 Biology and the Tree of Life",
        "Ch. 1 The Study of Life",
        "Exam 1"
       ],
       [
        "2",
        "<strong>Water, Carbon, and the Chemistry of Life</strong><br>Freeman Ch. 2 Water and Carbon: The Chemical Basis of Life",
        "Ch. 2 The Chemical Foundation of Life",
        "Exam 1"
       ],
       [
        "3",
        "<strong>Protein Structure and Function</strong><br>Freeman Ch. 3 Protein Structure and Function",
        "3.4 Proteins",
        "Exam 1"
       ],
       [
        "4",
        "<strong>Nucleic Acids and the RNA World; Carbohydrates</strong><br>Freeman Ch. 4 Nucleic Acids and the RNA World; Ch. 5 An Introduction to Carbohydrates",
        "3.2 Carbohydrates; 3.5 Nucleic Acids",
        "Exam 1"
       ],
       [
        "5",
        "<strong>Lipids, Membranes, and the First Cells</strong><br>Freeman Ch. 6 Lipids, Membranes, and the First Cells",
        "3.3 Lipids; Ch. 5 Structure and Function of Plasma Membranes",
        "Exam 1"
       ],
       [
        "6",
        "<strong>Inside the Cell</strong><br>Freeman Ch. 7 Inside the Cell",
        "Ch. 4 Cell Structure",
        "Exam 1"
       ],
       [
        "7",
        "<strong>Energy and Enzymes</strong><br>Freeman Ch. 8 Energy and Enzymes: An Introduction to Metabolism",
        "Ch. 6 Metabolism",
        "Exam 2"
       ],
       [
        "8",
        "<strong>Cellular Respiration and Fermentation</strong><br>Freeman Ch. 9 Cellular Respiration and Fermentation",
        "Ch. 7 Cellular Respiration",
        "Exam 2"
       ],
       [
        "9",
        "<strong>Photosynthesis</strong><br>Freeman Ch. 10 Photosynthesis",
        "Ch. 8 Photosynthesis",
        "Exam 2"
       ],
       [
        "10",
        "<strong>Cell-Cell Interactions and Signaling</strong><br>Freeman Ch. 11 Cell-Cell Interactions",
        "Ch. 9 Cell Communication",
        "Exam 2"
       ],
       [
        "11",
        "<strong>The Cell Cycle and Mitosis</strong><br>Freeman Ch. 12 The Cell Cycle",
        "Ch. 10 Cell Reproduction",
        "Exam 2"
       ],
       [
        "12",
        "<strong>Meiosis</strong><br>Freeman Ch. 13 Meiosis",
        "Ch. 11 Meiosis and Sexual Reproduction",
        "Exam 3"
       ],
       [
        "13",
        "<strong>Mendelian Genetics and Chromosomes</strong><br>Freeman Ch. 14 Mendel and the Gene",
        "Ch. 12 Mendel's Experiments and Heredity; Ch. 13 Modern Understandings of Inheritance",
        "Exam 3"
       ],
       [
        "14",
        "<strong>DNA and the Gene: Synthesis and Repair</strong><br>Freeman Ch. 15 DNA and the Gene: Synthesis and Repair",
        "Ch. 14 DNA Structure and Function",
        "Exam 3"
       ],
       [
        "15",
        "<strong>How Genes Work: Transcription, RNA Processing, and Translation</strong><br>Freeman Ch. 16 How Genes Work; Ch. 17 Transcription, RNA Processing, and Translation",
        "Ch. 15 Genes and Proteins",
        "Exam 3"
       ],
       [
        "16",
        "<strong>Control of Gene Expression</strong><br>Freeman Ch. 18 Control of Gene Expression in Bacteria; Ch. 19 Control of Gene Expression in Eukaryotes",
        "Ch. 16 Gene Expression",
        "Final"
       ],
       [
        "17",
        "<strong>Biotechnology and Genomics</strong><br>Freeman Ch. 20 The Molecular Revolution: Biotechnology and Beyond; Ch. 21 Genomics and Beyond",
        "Ch. 17 Biotechnology and Genomics",
        "Final"
       ]
      ]
     }
    },
    {
     "p": "Freeman's edition numbers chapters a little differently from older editions, so always go by chapter <em>title</em>. BIOL 115 covers roughly the first 21 chapters; BIOL 117 (Introductory Physiology) picks up next semester with evolutionary processes, diversity, and plant and animal physiology. In BIOL 115, evolution appears as a theme that ties everything together (the tree of life, the chemical evolution of life's molecules, the RNA world, endosymbiosis, mutation as raw material), not yet as population genetics."
    },
    {
     "html": "<!--apv:b115u1-passes-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 362\" role=\"img\" aria-label=\"Three study passes: before the course, during the week the unit is taught, and exam week\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"28\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">How to use this site: three passes through every unit</tspan></text><rect x=\"24\" y=\"50\" width=\"208\" height=\"270\" rx=\"10\" fill=\"#e6f3f4\" stroke=\"#0F7C86\" stroke-width=\"2\"/><text x=\"128\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0F7C86\"><tspan x=\"128\" dy=\"0\">PASS 1: NOW</tspan></text><text x=\"128\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"128\" dy=\"0\">before you arrive at WVU</tspan></text><text x=\"40\" y=\"124\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"40\" dy=\"0\">Read each section; pause</tspan></text><text x=\"40\" y=\"148\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"40\" dy=\"0\">at every Worked Example</tspan></text><text x=\"40\" y=\"172\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"40\" dy=\"0\">and try it first</tspan></text><text x=\"40\" y=\"196\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"40\" dy=\"0\">Flashcards (15 a day)</tspan></text><text x=\"40\" y=\"220\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"40\" dy=\"0\">MCQs for the unit</tspan></text><text x=\"40\" y=\"244\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"40\" dy=\"0\">Goal: nothing in lecture</tspan></text><text x=\"40\" y=\"268\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"40\" dy=\"0\">is brand new</tspan></text><rect x=\"276\" y=\"50\" width=\"208\" height=\"270\" rx=\"10\" fill=\"#e8eff9\" stroke=\"#2E6BC6\" stroke-width=\"2\"/><text x=\"380\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"380\" dy=\"0\">PASS 2: DURING</tspan></text><text x=\"380\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">the week the unit is taught</tspan></text><text x=\"292\" y=\"124\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"292\" dy=\"0\">Get Ready for Class first</tspan></text><text x=\"292\" y=\"148\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"292\" dy=\"0\">Lecture + clicker</tspan></text><text x=\"292\" y=\"172\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"292\" dy=\"0\">Same evening: reread the</tspan></text><text x=\"292\" y=\"196\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"292\" dy=\"0\">matching section here</tspan></text><text x=\"292\" y=\"220\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"292\" dy=\"0\">Redo worked examples</tspan></text><text x=\"292\" y=\"244\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"292\" dy=\"0\">with the answer hidden</tspan></text><text x=\"292\" y=\"268\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"292\" dy=\"0\">Ask a tutor a question (SiB)</tspan></text><rect x=\"528\" y=\"50\" width=\"208\" height=\"270\" rx=\"10\" fill=\"#fbe7e1\" stroke=\"#D2451E\" stroke-width=\"2\"/><text x=\"632\" y=\"76\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"632\" dy=\"0\">PASS 3: EXAM WEEK</tspan></text><text x=\"632\" y=\"96\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"632\" dy=\"0\">the pre-test week</tspan></text><text x=\"544\" y=\"124\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">Pre-test attempt 1, cold</tspan></text><text x=\"544\" y=\"148\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">Exam Prep section: the</tspan></text><text x=\"544\" y=\"172\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">Know These Cold list</tspan></text><text x=\"544\" y=\"196\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">and the warm-ups</tspan></text><text x=\"544\" y=\"220\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">Mixed MCQs from all</tspan></text><text x=\"544\" y=\"244\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">units on the exam</tspan></text><text x=\"544\" y=\"268\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">Pre-test attempt 2</tspan></text><text x=\"544\" y=\"292\" text-anchor=\"start\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"544\" dy=\"0\">Sleep. Then the exam.</tspan></text><line x1=\"234\" y1=\"185\" x2=\"272\" y2=\"185\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><line x1=\"486\" y1=\"185\" x2=\"524\" y2=\"185\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><text x=\"380\" y=\"346\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">Spacing the same material across months is what moves it into long-term memory.</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">The site is built to be met three times. The first pass, now, turns lectures into review. The second pass, alongside lectures, fills gaps while the topic is fresh. The third, in pre-test week, is retrieval practice: answering questions from memory, which builds durable memory far better than rereading.</p>\n  </div>\n<!--/apv:b115u1-passes-->"
    },
    {
     "p": "<strong>How each unit on this site is built.</strong> Every section opens with the big idea, then the mechanism, then figures whose captions tell you what to look at, then <em>Worked Examples</em> written in exam style. Colored boxes do specific jobs: <em>Key Idea</em> (the sentence to remember), <em>Watch Out</em> (the classic mistake), <em>Skill Builder</em> (a step-by-step procedure), <em>Make It Stick</em> (an image or mnemonic for the hardest idea), and <em>On the Exam</em> (how BIOL 115 tests it). Each unit ends with an Exam Prep section built like a pre-test, followed by practice problems, flashcards, and multiple-choice questions."
    },
    {
     "skill": {
      "label": "Skill Builder: Run a Pre-Test-Style Self-Check",
      "text": "<strong>Step 1.</strong> Close the notes. Do the unit's MCQs or the Exam Prep warm-ups cold, the way you would take attempt 1 of a pre-test. <strong>Step 2.</strong> For every miss, write one line: <em>what I picked, why it was tempting, what the right idea is</em>. <strong>Step 3.</strong> Reread only the section that explains each miss. <strong>Step 4.</strong> Wait at least a day, then redo the questions you missed plus a fresh mixed set (attempt 2). <strong>Step 5.</strong> For true/false items, practice the habit of finding the single word that makes a statement false and correcting it out loud."
     }
    },
    {
     "worked": {
      "label": "Worked Example 1: Reading the Grade Math",
      "q": "Suppose your averages are 95% on Get Ready for Class, clicker, and quizzes, 90% on pre-tests, and 80% on all three exams and the final. What is your course grade, and which change would raise it most: +5 points on all three exams, or +5 points on the final?",
      "a": "Weighted sum: 0.36 × 95 = 34.2; 0.12 × 90 = 10.8; 0.36 × 80 = 28.8; 0.16 × 80 = 12.8. Total = <strong>86.6</strong>, a B. Raising all three exams by 5 adds 0.36 × 5 = <strong>1.8</strong> points; raising the final by 5 adds 0.16 × 5 = <strong>0.8</strong>. The lesson: the three midterms together outweigh the final by more than two to one, so consistent performance all semester matters more than a heroic final. (And notice what the 48% of steady work did: with 80s on every exam, it still lifted this student to a solid B.)"
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Planning a Pre-Test Week",
      "q": "Your Exam 1 pre-test opens on Monday and the exam is the following Monday. You have this site's Units 1 to 6. Sketch a plan.",
      "a": "<strong>Monday:</strong> pre-test attempt 1, cold, to find weak spots. <strong>Tuesday to Thursday:</strong> for each weak unit, reread its Exam Prep section and Know These Cold list, then redo its worked examples with answers hidden; do one mixed MCQ set each day. <strong>Friday:</strong> visit tutoring with one real question (Success in Biology credit). <strong>Saturday:</strong> pre-test attempt 2. <strong>Sunday:</strong> flashcards only and sleep. The principle: test first, study the gaps, test again."
     }
    },
    {
     "trap": "<strong>Rereading is not studying.</strong> Highlighted pages feel familiar, and familiarity feels like knowing. It isn't. The test of knowing is retrieval: can you produce the answer with the page closed? Students who reread three times usually score lower than students who read once and then quizzed themselves twice. Also: don't skip the low-stakes assignments because each one is \"only\" a few points; together they are 36% of your grade."
    },
    {
     "stick": "Think of BIOL 115 as a three-act play you've already read. Act one (Pass 1, now): you learn the plot. Act two (Pass 2, lecture): you watch it performed and notice the details. Act three (Pass 3, pre-test week): you recite your lines without a script. Nobody gets stage fright in a play they've rehearsed."
    },
    {
     "exam": "Expect every exam to mix three item types. <strong>True/false</strong>: one word decides it (\"always,\" \"only,\" \"all\" are red flags; a correct definition with one swapped term is false). <strong>Matching</strong>: two columns of look-alike terms (hypothesis, theory, prediction; independent, dependent, control variable). <strong>Multiple choice</strong>: often a figure or experiment with a question about interpretation or prediction. Pre-tests are your best preview of all three."
    },
    {
     "p": "One last thing. You are starting this course already knowing the plot. When your classmates are meeting the Calvin cycle for the first time in lecture, you will be meeting it for the second time, and the second time is when biology starts to feel beautiful instead of overwhelming. Biology is the science of how matter becomes alive, how it keeps itself alive, and how it changes over time. It is the foundation of medicine and of every question a physician will ever ask. Let's go learn it properly."
    },
    {
     "recap": [
      "State the three course themes and the two learning objectives.",
      "List the grading components and their weights, and explain why pre-tests matter.",
      "Name the three exam formats and one strategy for each.",
      "Describe the three-pass plan for using this site."
     ]
    }
   ]
  },
  {
   "id": "s11",
   "num": "1.1",
   "title": "What Is Life? Five Attributes and the Levels of Organization",
   "blocks": [
    {
     "p": "Try to define \"alive\" in one sentence. It's harder than it sounds. \"It moves\"? So does a river. \"It grows\"? So does a salt crystal. \"It reproduces\"? A mule can't, and a mule is definitely alive (ask anyone who has been kicked by one). Biologists solve this not with a single property but with a <strong>set</strong> of attributes that every living thing shares, all at once. <strong>Biology</strong> is the study of life, and Freeman opens with five attributes that, together, define it."
    },
    {
     "html": "<!--apv:b115u1-five-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 380\" role=\"img\" aria-label=\"Five attributes of life arranged around a central circle\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><line x1=\"380\" y1=\"210\" x2=\"150\" y2=\"150\" stroke=\"#2E7D32\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"2 6\"/><line x1=\"380\" y1=\"210\" x2=\"220\" y2=\"330\" stroke=\"#7A3FB8\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"2 6\"/><line x1=\"380\" y1=\"210\" x2=\"540\" y2=\"330\" stroke=\"#2E6BC6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"2 6\"/><line x1=\"380\" y1=\"210\" x2=\"610\" y2=\"150\" stroke=\"#0F7C86\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"2 6\"/><line x1=\"380\" y1=\"210\" x2=\"380\" y2=\"72\" stroke=\"#E8734A\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"2 6\"/><text x=\"380\" y=\"28\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Freeman's five attributes shared by every living thing</tspan></text><rect x=\"288\" y=\"38\" width=\"184\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#E8734A\" stroke-width=\"2.5\"/><text x=\"380\" y=\"60\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#E8734A\"><tspan x=\"380\" dy=\"0\">ENERGY</tspan></text><text x=\"380\" y=\"80\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">acquires and uses energy</tspan></text><text x=\"380\" y=\"97\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"380\" dy=\"0\">(metabolism: ATP)</tspan></text><rect x=\"518\" y=\"116\" width=\"184\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#0F7C86\" stroke-width=\"2.5\"/><text x=\"610\" y=\"138\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0F7C86\"><tspan x=\"610\" dy=\"0\">CELLS</tspan></text><text x=\"610\" y=\"158\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"610\" dy=\"0\">made of one or more</tspan></text><text x=\"610\" y=\"175\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"610\" dy=\"0\">membrane-bound cells</tspan></text><rect x=\"448\" y=\"296\" width=\"184\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#2E6BC6\" stroke-width=\"2.5\"/><text x=\"540\" y=\"318\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"540\" dy=\"0\">INFORMATION</tspan></text><text x=\"540\" y=\"338\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"540\" dy=\"0\">processes hereditary info</tspan></text><text x=\"540\" y=\"355\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"540\" dy=\"0\">in DNA → RNA → protein</tspan></text><rect x=\"128\" y=\"296\" width=\"184\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#7A3FB8\" stroke-width=\"2.5\"/><text x=\"220\" y=\"318\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#7A3FB8\"><tspan x=\"220\" dy=\"0\">REPLICATION</tspan></text><text x=\"220\" y=\"338\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"220\" dy=\"0\">makes copies of itself</tspan></text><text x=\"220\" y=\"355\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"220\" dy=\"0\">(reproduction)</tspan></text><rect x=\"58\" y=\"116\" width=\"184\" height=\"68\" rx=\"10\" fill=\"#fff\" stroke=\"#2E7D32\" stroke-width=\"2.5\"/><text x=\"150\" y=\"138\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"150\" dy=\"0\">EVOLUTION</tspan></text><text x=\"150\" y=\"158\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"150\" dy=\"0\">populations change</tspan></text><text x=\"150\" y=\"175\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"150\" dy=\"0\">over generations</tspan></text><circle cx=\"380\" cy=\"210\" r=\"62\" fill=\"#002855\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"380\" y=\"206\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"380\" dy=\"0\">LIFE</tspan></text><text x=\"380\" y=\"228\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#dbe4f0\"><tspan x=\"380\" dy=\"0\">all five at once</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">An object counts as alive only if it has all five attributes together. A virus has information and evolves, but it has no cells and no metabolism of its own and cannot replicate outside a host cell, which is why most biologists place it at the edge of life. Notice that evolution is on the list: life is defined partly by its history.</p>\n  </div>\n<!--/apv:b115u1-five-->"
    },
    {
     "table": {
      "headers": [
       "Attribute",
       "What it means",
       "Example"
      ],
      "rows": [
       [
        "Energy",
        "Living things acquire energy and use it to build, maintain, and reproduce; the chemical reactions involved are called <strong>metabolism</strong>",
        "You break down glucose to make ATP; a plant captures light energy"
       ],
       [
        "Cells",
        "Living things are made of one or more <strong>cells</strong>, membrane-bound compartments that separate inside from outside",
        "A bacterium is one cell; you are roughly 30 trillion"
       ],
       [
        "Information",
        "Living things process hereditary information encoded in <strong>genes</strong> (stretches of DNA) and expressed as RNA and protein",
        "The insulin gene directs the making of insulin"
       ],
       [
        "Replication",
        "Living things make copies of themselves; for a cell this is cell division, for an organism, reproduction",
        "E. coli divides about every 20 minutes in rich medium"
       ],
       [
        "Evolution",
        "Populations of living things change over generations",
        "Bacteria evolve antibiotic resistance"
       ]
      ]
     }
    },
    {
     "p": "Other textbooks (including OpenStax) list more properties: <strong>order</strong> (highly organized structure), <strong>sensitivity or response</strong> to stimuli, <strong>reproduction</strong>, <strong>adaptation</strong>, <strong>growth and development</strong>, <strong>regulation</strong>, <strong>homeostasis</strong> (keeping internal conditions stable), and <strong>energy processing</strong>. These are not a different definition; they unpack Freeman's five. Homeostasis and regulation are what the energy and information attributes accomplish; adaptation is what evolution produces. Know both lists, because an exam may use either vocabulary."
    },
    {
     "key": "No single attribute defines life. An entity is alive when it has <strong>all</strong> of them together: it is made of cells, uses energy, processes genetic information, replicates, and belongs to a population that evolves."
    },
    {
     "p": "<strong>Edge cases sharpen the definition.</strong> A <strong>virus</strong> is a package of genetic material (DNA or RNA) in a protein coat. It has information, and viral populations evolve fast (that is why you need a new flu vaccine every year). But a virus is not a cell, has no metabolism of its own, and can replicate only by hijacking a host cell's machinery. Most biologists therefore treat viruses as not alive, or at least as sitting at the border of life. A <strong>prion</strong> is even less: a misfolded protein that converts normal copies of itself into the misfolded shape, causing diseases such as Creutzfeldt-Jakob disease. It has no genes at all. Fire \"eats,\" grows, and spreads, but has no cells and no heritable information. A mule is alive though sterile: the attribute of replication applies to its cells (which divide constantly) and to the species it belongs to."
    },
    {
     "table": {
      "headers": [
       "Is it alive?",
       "Cells?",
       "Own metabolism?",
       "Genetic information?",
       "Replicates?",
       "Evolves?",
       "Verdict"
      ],
      "rows": [
       [
        "Bacterium",
        "Yes",
        "Yes",
        "Yes (DNA)",
        "Yes, by itself",
        "Yes",
        "Alive"
       ],
       [
        "Influenza virus",
        "No",
        "No",
        "Yes (RNA)",
        "Only inside a host cell",
        "Yes",
        "Not alive (border case)"
       ],
       [
        "Prion",
        "No",
        "No",
        "No",
        "Converts proteins only",
        "No genes",
        "Not alive"
       ],
       [
        "Fire",
        "No",
        "\"Consumes\" fuel",
        "No",
        "Spreads",
        "No",
        "Not alive"
       ],
       [
        "Mule",
        "Yes",
        "Yes",
        "Yes",
        "Its cells divide; the animal is sterile",
        "Belongs to evolving lineages",
        "Alive"
       ]
      ]
     }
    },
    {
     "p": "<strong>Levels of biological organization.</strong> Life is organized in a hierarchy, and each level is built from the one below it. Atoms form <strong>molecules</strong> (including <strong>macromolecules</strong> such as proteins and DNA); molecules form <strong>organelles</strong> (structures within cells, such as the nucleus or a mitochondrion); organelles work together in <strong>cells</strong>; similar cells form <strong>tissues</strong>; tissues form <strong>organs</strong>; organs form <strong>organ systems</strong>; organ systems make an <strong>organism</strong>. Above the individual: a <strong>population</strong> is all the individuals of one species in an area; a <strong>community</strong> is all the populations of different species in an area; an <strong>ecosystem</strong> is a community plus its physical environment; the <strong>biosphere</strong> is all ecosystems on Earth."
    },
    {
     "html": "<!--apv:b115u1-levels-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 454\" role=\"img\" aria-label=\"Twelve levels of biological organization in two columns from atom to biosphere\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"28\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Levels of biological organization, from atom to biosphere</tspan></text><rect x=\"24\" y=\"52\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#8e8e8e\" stroke-width=\"2\"/><rect x=\"24\" y=\"52\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#8e8e8e\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"52\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#8e8e8e\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"44\" y=\"83\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"44\" dy=\"0\">1</tspan></text><text x=\"76\" y=\"73\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#8e8e8e\"><tspan x=\"76\" dy=\"0\">Atom</tspan></text><text x=\"76\" y=\"92\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"76\" dy=\"0\">smallest unit of an element</tspan></text><text x=\"358\" y=\"73\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"358\" dy=\"0\">a carbon atom</tspan></text><line x1=\"44\" y1=\"103\" x2=\"44\" y2=\"113\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"114\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#7a6fb0\" stroke-width=\"2\"/><rect x=\"24\" y=\"114\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#7a6fb0\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"114\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#7a6fb0\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"44\" y=\"145\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"44\" dy=\"0\">2</tspan></text><text x=\"76\" y=\"135\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#7a6fb0\"><tspan x=\"76\" dy=\"0\">Molecule</tspan></text><text x=\"76\" y=\"154\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"76\" dy=\"0\">atoms joined by bonds</tspan></text><text x=\"358\" y=\"135\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"358\" dy=\"0\">glucose, DNA</tspan></text><line x1=\"44\" y1=\"165\" x2=\"44\" y2=\"175\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"176\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#7A3FB8\" stroke-width=\"2\"/><rect x=\"24\" y=\"176\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"176\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"44\" y=\"207\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"44\" dy=\"0\">3</tspan></text><text x=\"76\" y=\"197\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#7A3FB8\"><tspan x=\"76\" dy=\"0\">Organelle</tspan></text><text x=\"76\" y=\"216\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"76\" dy=\"0\">a structure inside a cell</tspan></text><text x=\"358\" y=\"197\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"358\" dy=\"0\">nucleus, mitochondrion</tspan></text><line x1=\"44\" y1=\"227\" x2=\"44\" y2=\"237\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"238\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#2E6BC6\" stroke-width=\"2\"/><rect x=\"24\" y=\"238\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#2E6BC6\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"238\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#2E6BC6\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"44\" y=\"269\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"44\" dy=\"0\">4</tspan></text><text x=\"76\" y=\"259\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"76\" dy=\"0\">Cell</tspan></text><text x=\"76\" y=\"278\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"76\" dy=\"0\">smallest unit of life</tspan></text><text x=\"358\" y=\"259\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"358\" dy=\"0\">a neuron</tspan></text><line x1=\"44\" y1=\"289\" x2=\"44\" y2=\"299\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"300\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#1f7fa6\" stroke-width=\"2\"/><rect x=\"24\" y=\"300\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#1f7fa6\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"300\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#1f7fa6\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"44\" y=\"331\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"44\" dy=\"0\">5</tspan></text><text x=\"76\" y=\"321\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#1f7fa6\"><tspan x=\"76\" dy=\"0\">Tissue</tspan></text><text x=\"76\" y=\"340\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"76\" dy=\"0\">similar cells working together</tspan></text><text x=\"358\" y=\"321\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"358\" dy=\"0\">cardiac muscle</tspan></text><line x1=\"44\" y1=\"351\" x2=\"44\" y2=\"361\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"362\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#0F7C86\" stroke-width=\"2\"/><rect x=\"24\" y=\"362\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"362\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"44\" y=\"393\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"44\" dy=\"0\">6</tspan></text><text x=\"76\" y=\"383\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#0F7C86\"><tspan x=\"76\" dy=\"0\">Organ</tspan></text><text x=\"76\" y=\"402\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"76\" dy=\"0\">several tissues, one job</tspan></text><text x=\"358\" y=\"383\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"358\" dy=\"0\">the heart</tspan></text><rect x=\"392\" y=\"52\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#2b8a5e\" stroke-width=\"2\"/><rect x=\"392\" y=\"52\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#2b8a5e\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"422\" y=\"52\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#2b8a5e\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"412\" y=\"83\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"412\" dy=\"0\">7</tspan></text><text x=\"444\" y=\"73\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#2b8a5e\"><tspan x=\"444\" dy=\"0\">Organ system</tspan></text><text x=\"444\" y=\"92\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"444\" dy=\"0\">organs that cooperate</tspan></text><text x=\"726\" y=\"73\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"726\" dy=\"0\">circulatory system</tspan></text><line x1=\"412\" y1=\"103\" x2=\"412\" y2=\"113\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"392\" y=\"114\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#2E7D32\" stroke-width=\"2\"/><rect x=\"392\" y=\"114\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#2E7D32\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"422\" y=\"114\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#2E7D32\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"412\" y=\"145\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"412\" dy=\"0\">8</tspan></text><text x=\"444\" y=\"135\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"444\" dy=\"0\">Organism</tspan></text><text x=\"444\" y=\"154\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"444\" dy=\"0\">one whole living individual</tspan></text><text x=\"726\" y=\"135\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"726\" dy=\"0\">you</tspan></text><line x1=\"412\" y1=\"165\" x2=\"412\" y2=\"175\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"392\" y=\"176\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#7d8f1f\" stroke-width=\"2\"/><rect x=\"392\" y=\"176\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#7d8f1f\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"422\" y=\"176\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#7d8f1f\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"412\" y=\"207\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"412\" dy=\"0\">9</tspan></text><text x=\"444\" y=\"197\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#7d8f1f\"><tspan x=\"444\" dy=\"0\">Population</tspan></text><text x=\"444\" y=\"216\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"444\" dy=\"0\">one species in one area</tspan></text><text x=\"726\" y=\"197\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"726\" dy=\"0\">all the pines in a forest</tspan></text><line x1=\"412\" y1=\"227\" x2=\"412\" y2=\"237\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"392\" y=\"238\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#C99700\" stroke-width=\"2\"/><rect x=\"392\" y=\"238\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#C99700\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"422\" y=\"238\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#C99700\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"412\" y=\"269\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"412\" dy=\"0\">10</tspan></text><text x=\"444\" y=\"259\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#C99700\"><tspan x=\"444\" dy=\"0\">Community</tspan></text><text x=\"444\" y=\"278\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"444\" dy=\"0\">all species in one area</tspan></text><text x=\"726\" y=\"259\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"726\" dy=\"0\">pines, deer, fungi, ticks</tspan></text><line x1=\"412\" y1=\"289\" x2=\"412\" y2=\"299\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"392\" y=\"300\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#E8734A\" stroke-width=\"2\"/><rect x=\"392\" y=\"300\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"422\" y=\"300\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"412\" y=\"331\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"412\" dy=\"0\">11</tspan></text><text x=\"444\" y=\"321\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#E8734A\"><tspan x=\"444\" dy=\"0\">Ecosystem</tspan></text><text x=\"444\" y=\"340\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"444\" dy=\"0\">community + nonliving setting</tspan></text><text x=\"726\" y=\"321\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"726\" dy=\"0\">forest + soil, water, climate</tspan></text><line x1=\"412\" y1=\"351\" x2=\"412\" y2=\"361\" stroke=\"#9aa0a6\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"392\" y=\"362\" width=\"344\" height=\"50\" rx=\"9\" fill=\"#fff\" stroke=\"#D2451E\" stroke-width=\"2\"/><rect x=\"392\" y=\"362\" width=\"40\" height=\"50\" rx=\"9\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"422\" y=\"362\" width=\"10\" height=\"50\" rx=\"0\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"412\" y=\"393\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"412\" dy=\"0\">12</tspan></text><text x=\"444\" y=\"383\" text-anchor=\"start\" font-size=\"14.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"444\" dy=\"0\">Biosphere</tspan></text><text x=\"444\" y=\"402\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"444\" dy=\"0\">all ecosystems on Earth</tspan></text><text x=\"726\" y=\"383\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"726\" dy=\"0\">the whole planet</tspan></text><path d=\"M 368 77 C 380 77, 380 77, 380 77\" fill=\"none\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"380\" y=\"438\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">Column 1 builds the individual (1 to 6); column 2 continues from organ system up to the whole planet (7 to 12).</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Each level is built from the one before it, and each has <strong>emergent properties</strong> that its parts lack. The two pairs students mix up most are population vs community (one species vs every species) and community vs ecosystem (an ecosystem adds the nonliving surroundings).</p>\n  </div>\n<!--/apv:b115u1-levels-->"
    },
    {
     "p": "Notice the boundaries in the ladder: one pine tree is an organism, all the pines are a population, all species together are a community, and only when you add soil, water, and climate do you have an ecosystem. Each level has <strong>emergent properties</strong>, features that appear only when the parts are assembled."
    },
    {
     "p": "That last idea deserves its own sentence. An <strong>emergent property</strong> is a property of a system that its individual parts do not have. A single neuron cannot remember your phone number; a network of billions can. A single heart muscle cell contracts, but only an organized heart pumps blood. Water is wet; a lone water molecule is not. Emergence is why biologists study each level in its own right, and why a full understanding of a molecule never quite predicts everything about the cell."
    },
    {
     "figId": "b115-u01-diversity",
     "caption": "Four living things that share all five attributes: (a) <em>E. coli</em> bacteria (note the 2 µm scale bar), (b) a hot spring whose colors come from microbial mats (heat-loving archaea and bacteria), (c) a sunflower, (d) a lion. They look nothing alike, yet all are made of cells, run on ATP, store information in DNA using the same genetic code, replicate, and evolve. That shared core is the strongest evidence that all life descends from a common ancestor (OpenStax Biology 2e)."
    },
    {
     "skill": {
      "label": "Skill Builder: Decide Whether Something Is Alive",
      "text": "<strong>Step 1.</strong> Cells: is it made of at least one membrane-bound cell? <strong>Step 2.</strong> Energy: does it carry out its own metabolism (making ATP, building molecules)? <strong>Step 3.</strong> Information: does it carry heritable information in nucleic acid that it uses to make its own proteins? <strong>Step 4.</strong> Replication: can it make copies of itself <em>without</em> borrowing another cell's machinery? <strong>Step 5.</strong> Evolution: does it belong to a population whose heritable traits can change over generations? A \"no\" on any step means it falls short of the full definition; say which attribute is missing."
     }
    },
    {
     "worked": {
      "label": "Worked Example 1: The Mars Sample",
      "q": "A rover finds microscopic spheres in Martian rock. In a nutrient solution, the spheres grow larger and some split in two. A skeptic says that is not enough evidence of life. Using the five attributes, list three additional observations that would make the case much stronger.",
      "a": "Growth and splitting suggest replication, but crystals and oil droplets can do both. Stronger evidence: (1) <strong>cells</strong>: a membrane that separates an internal chemistry different from the surroundings; (2) <strong>energy</strong>: metabolism, such as taking up a labeled nutrient (for example, carbon-14 glucose) and releasing labeled CO₂, which stops if the sample is sterilized by heat (a control); (3) <strong>information</strong>: an information-carrying polymer that is copied and passed to the daughter spheres; and, over many generations, (4) <strong>evolution</strong>: heritable change, such as a population becoming better at using a new nutrient. The heat-sterilized control is the key design feature: a chemical reaction would continue, a metabolism would stop."
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Matching Levels",
      "q": "Match each item to its level of organization: (1) all the white-tailed deer in Monongalia County; (2) a mitochondrion; (3) the deer, oak trees, ticks, and fungi of a forest; (4) the forest community plus soil, streams, and climate; (5) cardiac muscle; (6) the heart.",
      "a": "(1) <strong>Population</strong>: one species, one area. (2) <strong>Organelle</strong>. (3) <strong>Community</strong>: many species, no nonliving component. (4) <strong>Ecosystem</strong>: community plus the physical environment. (5) <strong>Tissue</strong>: similar cells working together. (6) <strong>Organ</strong>: several tissues (muscle, connective, nervous, epithelial) forming a structure with a function. The two most often confused are population vs community (one species vs many) and community vs ecosystem (ecosystem includes nonliving factors)."
     }
    },
    {
     "trap": "<strong>Three classic slips.</strong> (1) Calling a virus a cell or a \"tiny bacterium.\" Viruses are not cells and are much smaller (about 100 nm vs about 1 µm). (2) Mixing up population and community: a population is <em>one</em> species. (3) Thinking any single attribute is enough: crystals grow, fire consumes fuel, computer viruses replicate. Only living things have all five attributes at once."
    },
    {
     "stick": "Remember the five attributes as <strong>\"Every Cell Is Really Evolving\"</strong>: Energy, Cells, Information, Replication, Evolution. And for viruses, picture a USB stick full of instructions: pure information, completely useless until you plug it into a computer (the host cell) that has the power and hardware to run it."
    },
    {
     "exam": "Expect true/false items such as \"Viruses are considered living because they contain genetic material\" (false: they lack cells and their own metabolism), matching items pairing levels of organization with examples, and multiple choice asking which attribute a given observation demonstrates. Memorize the five attributes, the full ladder from molecule to biosphere, and the definitions of population, community, ecosystem, and emergent property."
    },
    {
     "recap": [
      "List Freeman's five attributes of life and give an example of each.",
      "Explain why viruses and prions sit outside (or at the edge of) the definition.",
      "Put the levels of organization in order, from molecule to biosphere.",
      "Define emergent property and give an example."
     ]
    }
   ]
  },
  {
   "id": "s12",
   "num": "1.2",
   "title": "The Cell Theory: All Organisms Are Made of Cells, and All Cells Come From Cells",
   "blocks": [
    {
     "p": "In 1665, Robert Hooke pointed a primitive microscope at a thin slice of cork and saw rows of tiny boxes. They reminded him of the small rooms monks lived in, so he called them <strong>cells</strong>. What he actually saw were the empty cell walls of dead plant tissue: the first view of cells was of cells that were no longer alive. Two centuries of microscopes, arguments, and one beautifully designed experiment later, biologists had the <strong>cell theory</strong>, one of the two great unifying theories of biology (the other is evolution by natural selection)."
    },
    {
     "figId": "b115-u01-hooke-cork",
     "caption": "Robert Hooke's drawing of cork from <em>Micrographia</em> (1665). Look at the regular, box-like compartments: these are the walls left behind by dead plant cells. Hooke named them, but he had no idea they were the basic units of all life."
    },
    {
     "p": "The story moves in steps. In the 1670s, <strong>Antoni van Leeuwenhoek</strong>, a Dutch cloth merchant who ground superb single lenses, saw living single-celled organisms swimming in pond water and in scrapings from his own teeth; he called them \"animalcules.\" In 1838 and 1839, <strong>Matthias Schleiden</strong> (studying plants) and <strong>Theodor Schwann</strong> (studying animals) concluded that all plants and animals are made of cells. In 1855 <strong>Rudolf Virchow</strong> popularized the second half of the theory with the phrase <em>omnis cellula e cellula</em>: \"every cell from a cell.\""
    },
    {
     "key": "The <strong>cell theory</strong> has two parts: (1) <strong>all organisms are made of cells</strong>, and (2) <strong>all cells come from preexisting cells</strong>. Modern versions add that the cell is the basic unit of structure and function in living things and that hereditary information passes from cell to cell during division."
    },
    {
     "p": "Freeman makes a point worth adopting as a habit of mind: a scientific theory has two components, a <strong>pattern</strong> and a <strong>process</strong>. The pattern is something observed in nature that needs explaining; the process is the mechanism that produces it. For the cell theory, the <em>pattern</em> is that all organisms are made of cells, and the <em>process</em> is that cells come only from the division of preexisting cells. (For evolution, next section, the pattern is that species change through time and are related by common ancestry; the process is natural selection.)"
    },
    {
     "p": "The process half was controversial because it contradicted <strong>spontaneous generation</strong>, the ancient idea that living things arise from nonliving matter: maggots from rotting meat, mice from grain, microbes from broth. Francesco Redi had shown in 1668 that maggots appear on meat only if flies can land on it (covered jars stayed maggot-free), but microbes were another matter. They seemed to appear in any nutrient broth left standing, even after boiling. Defenders of spontaneous generation argued that air carried a \"vital force\" needed to create life, so sealing a flask ruined the experiment."
    },
    {
     "html": "<!--apv:b115u1-pasteur-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 412\" role=\"img\" aria-label=\"Pasteur's swan-necked flask experiment in three steps\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Pasteur's swan-necked flask experiment (1859 to 1862)</tspan></text><text x=\"110\" y=\"60\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"110\" dy=\"0\">1. Boil nutrient broth</tspan></text><text x=\"110\" y=\"78\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"110\" dy=\"0\">(kills microbes already present)</tspan></text><text x=\"380\" y=\"60\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">2. Neck left intact</tspan></text><text x=\"380\" y=\"78\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"380\" dy=\"0\">air gets in; dust is trapped in the bend</tspan></text><text x=\"640\" y=\"60\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"640\" dy=\"0\">3. Neck broken off</tspan></text><text x=\"640\" y=\"78\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"640\" dy=\"0\">dust falls straight into the broth</tspan></text><circle cx=\"95\" cy=\"210\" r=\"46\" fill=\"#d6ecf7\" stroke=\"#4a6b80\" stroke-width=\"2.5\"/><rect x=\"49\" y=\"164\" width=\"92\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"1.5\"/><path d=\"M 49 210 A 46 46 0 0 1 86 165 L 86 168\" fill=\"none\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"95\" cy=\"210\" r=\"46\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\"/><path d=\"M 86 168 L 86 140 C 86 100, 135 90, 145 130 C 153 160, 180 160, 187 114\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 104 168 L 104 140 C 104 112, 127 106, 133 132 C 141 172, 187 174, 199 116\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"87\" y=\"162\" width=\"16\" height=\"8\" rx=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"1.5\"/><path d=\"M 70 270 Q 80 256 90 270 Q 100 256 110 270 Q 120 256 130 270\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"100\" y=\"292\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"100\" dy=\"0\">heat</tspan></text><circle cx=\"355\" cy=\"210\" r=\"46\" fill=\"#d6ecf7\" stroke=\"#4a6b80\" stroke-width=\"2.5\"/><rect x=\"309\" y=\"164\" width=\"92\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"1.5\"/><path d=\"M 309 210 A 46 46 0 0 1 346 165 L 346 168\" fill=\"none\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"355\" cy=\"210\" r=\"46\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\"/><path d=\"M 346 168 L 346 140 C 346 100, 395 90, 405 130 C 413 160, 440 160, 447 114\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 364 168 L 364 140 C 364 112, 387 106, 393 132 C 401 172, 447 174, 459 116\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"347\" y=\"162\" width=\"16\" height=\"8\" rx=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"401\" cy=\"144\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"403.2\" cy=\"147\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"405.4\" cy=\"144\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"407.6\" cy=\"147\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"409.8\" cy=\"144\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"412\" cy=\"147\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"615\" cy=\"210\" r=\"46\" fill=\"#d9c27a\" stroke=\"#4a6b80\" stroke-width=\"2.5\"/><rect x=\"569\" y=\"164\" width=\"92\" height=\"30\" rx=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"1.5\"/><path d=\"M 569 210 A 46 46 0 0 1 606 165 L 606 168\" fill=\"none\" stroke=\"none\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"615\" cy=\"210\" r=\"46\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\"/><path d=\"M 606 168 L 606 140\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 624 168 L 624 140\" fill=\"none\" stroke=\"#4a6b80\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"607\" y=\"162\" width=\"16\" height=\"8\" rx=\"0\" fill=\"#fff\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"627\" cy=\"218\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"601\" cy=\"225.7\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"617.3\" cy=\"202.5\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"635.1\" cy=\"233.7\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"601.2\" cy=\"216.5\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"632.7\" cy=\"211.2\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"607.7\" cy=\"234.2\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"598.9\" cy=\"199.4\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"630\" cy=\"221.3\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"593.7\" cy=\"223.3\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"627.7\" cy=\"201.7\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"626.1\" cy=\"239.2\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"599.4\" cy=\"212.6\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"639.4\" cy=\"214.8\" r=\"3\" fill=\"#8a5a1a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"600\" cy=\"112\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"613\" cy=\"121\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"626\" cy=\"130\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"605\" cy=\"139\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"618\" cy=\"148\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"631\" cy=\"157\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"610\" cy=\"166\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"623\" cy=\"175\" r=\"2.2\" fill=\"#6b4b2a\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"200\" y1=\"200\" x2=\"250\" y2=\"200\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><line x1=\"470\" y1=\"200\" x2=\"535\" y2=\"200\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><rect x=\"270\" y=\"300\" width=\"200\" height=\"46\" rx=\"8\" fill=\"#e6f3f4\" stroke=\"#0F7C86\" stroke-width=\"1.5\"/><text x=\"370\" y=\"320\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#0F7C86\"><tspan x=\"370\" dy=\"0\">Broth stays CLEAR</tspan></text><text x=\"370\" y=\"337\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"370\" dy=\"0\">for months (some still clear today)</tspan></text><rect x=\"530\" y=\"300\" width=\"200\" height=\"46\" rx=\"8\" fill=\"#fbe7e1\" stroke=\"#D2451E\" stroke-width=\"1.5\"/><text x=\"630\" y=\"320\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"630\" dy=\"0\">Broth turns CLOUDY</tspan></text><text x=\"630\" y=\"337\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"630\" dy=\"0\">microbes grow within days</tspan></text><text x=\"380\" y=\"376\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Only one thing differs between flasks 2 and 3: whether airborne particles can reach the broth.</tspan></text><text x=\"380\" y=\"396\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"380\" dy=\"0\">Air (and its supposed &quot;vital force&quot;) reaches both broths, so the result tests the hypothesis of spontaneous generation directly.</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Read this like an experiment, not a story. Hypothesis tested: cells arise only from preexisting cells (which arrive on dust). Treatment: neck broken, so dust reaches the broth. Control: neck intact. Dependent variable: whether microbes grow. The design is clever because both flasks are open to air, which defenders of spontaneous generation insisted was necessary for life to arise.</p>\n  </div>\n<!--/apv:b115u1-pasteur-->"
    },
    {
     "p": "<strong>Louis Pasteur's</strong> answer (around 1859 to 1862) was a flask with a long, S-shaped \"swan\" neck. He boiled broth in it to kill existing microbes. Air could flow freely in and out through the open neck, but dust and the microbes riding on it settled in the low bend and never reached the broth. The broth stayed sterile indefinitely. When he broke off the neck (or tipped the flask so broth touched the dust in the bend), microbes grew within days. Same broth, same air; the only difference was whether preexisting cells could get in. Spontaneous generation predicted growth in both flasks. Cell theory predicted growth only where cells could enter. The data matched the cell theory."
    },
    {
     "table": {
      "headers": [
       "Element of the design",
       "In Pasteur's experiment"
      ],
      "rows": [
       [
        "Hypothesis tested",
        "Cells arise only from preexisting cells (cell theory)"
       ],
       [
        "Competing (null) hypothesis",
        "Cells arise spontaneously from broth exposed to air"
       ],
       [
        "Independent variable (what he changed)",
        "Whether airborne particles could reach the broth (neck intact vs broken)"
       ],
       [
        "Dependent variable (what he measured)",
        "Whether microbes grew (broth turned cloudy)"
       ],
       [
        "Held constant",
        "Broth recipe, boiling, exposure to air, temperature"
       ],
       [
        "Result",
        "Growth only when particles reached the broth: supports cell theory, rejects spontaneous generation"
       ]
      ]
     }
    },
    {
     "p": "<strong>Two kinds of cells.</strong> Every cell has a plasma membrane, cytoplasm, ribosomes, and DNA. Beyond that, cells come in two basic architectures. <strong>Prokaryotic</strong> cells (Bacteria and Archaea) lack a nucleus; their DNA sits in a region of the cytoplasm called the nucleoid. They are usually small (about 1 to 5 µm). <strong>Eukaryotic</strong> cells (plants, animals, fungi, and the many single-celled protists) have a membrane-bound <strong>nucleus</strong> (Greek <em>eu</em>, true, and <em>karyon</em>, kernel) and other membrane-bound organelles, and are usually 10 to 100 µm across. Unit 6 tours the inside of both."
    },
    {
     "figId": "b115-u01-ecoli",
     "caption": "A cluster of <em>Escherichia coli</em> cells in a colorized scanning electron micrograph (the scale bar is 1 µm). Each rod is a complete prokaryotic organism about 2 µm long, with no nucleus. Notice the scale: a thousand of these laid end to end would span about 2 mm."
    },
    {
     "html": "<!--apv:b115u1-scale-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 400\" role=\"img\" aria-label=\"Logarithmic size scale from atoms to a frog egg with the resolution ranges of the eye and microscopes\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">The scale of life (each tick is 10 times the one to its left)</tspan></text><line x1=\"50\" y1=\"230\" x2=\"720\" y2=\"230\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"224\" x2=\"50\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"50\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"50\" dy=\"0\">0.1 nm</tspan></text><line x1=\"117\" y1=\"224\" x2=\"117\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"117\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"117\" dy=\"0\">1 nm</tspan></text><line x1=\"184\" y1=\"224\" x2=\"184\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"184\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"184\" dy=\"0\">10 nm</tspan></text><line x1=\"251\" y1=\"224\" x2=\"251\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"251\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"251\" dy=\"0\">100 nm</tspan></text><line x1=\"318\" y1=\"224\" x2=\"318\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"318\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"318\" dy=\"0\">1 µm</tspan></text><line x1=\"385\" y1=\"224\" x2=\"385\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"385\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"385\" dy=\"0\">10 µm</tspan></text><line x1=\"452\" y1=\"224\" x2=\"452\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"452\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"452\" dy=\"0\">100 µm</tspan></text><line x1=\"519\" y1=\"224\" x2=\"519\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"519\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"519\" dy=\"0\">1 mm</tspan></text><line x1=\"586\" y1=\"224\" x2=\"586\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"586\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"586\" dy=\"0\">1 cm</tspan></text><line x1=\"653\" y1=\"224\" x2=\"653\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"653\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"653\" dy=\"0\">10 cm</tspan></text><line x1=\"720\" y1=\"224\" x2=\"720\" y2=\"236\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"720\" y=\"252\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"720\" dy=\"0\">1 m</tspan></text><line x1=\"50\" y1=\"173\" x2=\"50\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"50\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"50\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"50\" dy=\"0\">atom</tspan></text><line x1=\"117\" y1=\"128\" x2=\"117\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"117\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"117\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"117\" dy=\"0\">glucose</tspan></text><line x1=\"173.6\" y1=\"187\" x2=\"173.6\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"173.6\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"173.6\" y=\"159\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"173.6\" dy=\"0\">protein</tspan><tspan x=\"173.6\" dy=\"15\">(~5-10 nm)</tspan></text><line x1=\"210.7\" y1=\"128\" x2=\"210.7\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"210.7\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"210.7\" y=\"120\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"210.7\" dy=\"0\">ribosome</tspan></text><line x1=\"251\" y1=\"173\" x2=\"251\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"251\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"251\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"251\" dy=\"0\">flu virus</tspan></text><line x1=\"338.2\" y1=\"142\" x2=\"338.2\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"338.2\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"338.2\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"338.2\" dy=\"0\">E. coli</tspan><tspan x=\"338.2\" dy=\"15\">(~2 µm)</tspan></text><line x1=\"378.5\" y1=\"187\" x2=\"378.5\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"378.5\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"378.5\" y=\"159\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"378.5\" dy=\"0\">red blood</tspan><tspan x=\"378.5\" dy=\"15\">cell (~8 µm)</tspan></text><line x1=\"431.8\" y1=\"142\" x2=\"431.8\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"431.8\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"431.8\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"431.8\" dy=\"0\">typical plant</tspan><tspan x=\"431.8\" dy=\"15\">or animal cell</tspan></text><line x1=\"530.8\" y1=\"173\" x2=\"530.8\" y2=\"222\" stroke=\"#666\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><circle cx=\"530.8\" cy=\"230\" r=\"4.5\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"530.8\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"530.8\" dy=\"0\">frog egg</tspan></text><rect x=\"452\" y=\"268\" width=\"268\" height=\"26\" rx=\"6\" fill=\"#e3f2e4\" stroke=\"#2E7D32\" stroke-width=\"1.5\"/><text x=\"586\" y=\"286\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"586\" dy=\"0\">unaided eye (down to ~0.1 mm)</tspan></text><rect x=\"271.2\" y=\"300\" width=\"247.8\" height=\"26\" rx=\"6\" fill=\"#e8eff9\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><text x=\"395.1\" y=\"318\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"395.1\" dy=\"0\">light microscope (down to ~0.2 µm)</tspan></text><rect x=\"137.2\" y=\"332\" width=\"314.8\" height=\"26\" rx=\"6\" fill=\"#efe6f8\" stroke=\"#7A3FB8\" stroke-width=\"1.5\"/><text x=\"294.6\" y=\"350\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#7A3FB8\"><tspan x=\"294.6\" dy=\"0\">electron microscope (~2 nm, biological samples)</tspan></text><text x=\"380\" y=\"384\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">Cells sit between about 1 and 100 µm: too small to see, big enough for a light microscope.</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">A logarithmic axis gives each power of ten the same width, so an atom and a frog egg fit on one line. Notice why cell biology waited for the microscope: almost every cell is smaller than the 0.1 mm the eye can resolve, and viruses and ribosomes needed the electron microscope. Sizes are typical values.</p>\n  </div>\n<!--/apv:b115u1-scale-->"
    },
    {
     "worked": {
      "label": "Worked Example 1: Designing Redi's Control",
      "q": "Redi placed meat in open jars and in jars sealed tightly. Critics said sealing the jars kept out \"fresh air\" needed for spontaneous generation. Design a better experiment that answers the critics.",
      "a": "Keep air flowing but block the flies. Redi did exactly this: he covered some jars with fine <strong>gauze</strong>. Air passed through; flies could not reach the meat. Prediction if spontaneous generation is true: maggots appear in both open and gauze-covered jars. Prediction if maggots come only from flies' eggs: maggots in open jars only (flies laid eggs on the gauze itself). Result: no maggots on the gauze-covered meat. The logic is the same as Pasteur's flask two centuries later: change only the access of preexisting organisms, and keep the factor the critics care about (air) the same."
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Predict the Flask",
      "q": "Pasteur's assistant boils broth in a swan-necked flask, but the boiling is too brief and some heat-resistant bacterial spores survive. What happens in the intact flask, and what would a naive observer conclude?",
      "a": "The surviving spores germinate and the intact flask turns cloudy, even though no dust reached the broth. A naive observer might conclude spontaneous generation happened. In fact, the result comes from a failed treatment step: the broth was never sterile. This is why Pasteur's controls mattered and why later researchers (John Tyndall, in the 1870s) explained inconsistent results with hay infusions by heat-resistant spores. The lesson for experimental design: confirm that each step did what you assumed (here, check that the broth is sterile) before interpreting the outcome."
     }
    },
    {
     "worked": {
      "label": "Worked Example 3: Scale Arithmetic",
      "q": "A typical animal cell is about 20 µm across; an E. coli cell is about 2 µm long; an influenza virus is about 100 nm. How many times bigger is the animal cell than the bacterium, and the bacterium than the virus?",
      "a": "Animal cell to bacterium: 20 µm / 2 µm = <strong>10 times</strong> (in diameter). Bacterium to virus: 2 µm = 2,000 nm, and 2,000 / 100 = <strong>20 times</strong>. In volume the differences are far larger, because volume scales with the cube of length: 10³ = 1,000 bacteria could fit, very roughly, inside a 20 µm cell. Units to know cold: 1 mm = 1,000 µm; 1 µm = 1,000 nm."
     }
    },
    {
     "trap": "<strong>Classic slips.</strong> (1) Saying Hooke discovered living cells: he saw dead cork walls. Leeuwenhoek was the first to see living single-celled organisms. (2) Saying Pasteur proved cells come from cells: experiments <em>support</em> a hypothesis and <em>reject</em> alternatives; they never prove. (3) Forgetting why the swan neck was clever: it let air in, removing the critics' objection while still blocking particles."
    },
    {
     "stick": "Picture Pasteur's swan neck as a bouncer with a strict policy: <em>air may enter, dust may not</em>. The party (the broth) stays empty no matter how long you wait, until someone knocks the bouncer out (breaks the neck) and the microbial crowd rushes in."
    },
    {
     "exam": "Know the two parts of the cell theory word for word, who contributed what (Hooke named cells; Leeuwenhoek saw living microbes; Schleiden and Schwann: all organisms are made of cells; Virchow: cells from cells; Pasteur: experimental refutation of spontaneous generation), and be ready to identify the independent variable, dependent variable, and control in Pasteur's design. Matching items pairing scientists with contributions are common. Also know the prokaryote vs eukaryote distinction (nucleus or not) and approximate sizes."
    },
    {
     "recap": [
      "State both parts of the cell theory and its pattern and process.",
      "Explain how the swan-necked flask experiment tested spontaneous generation and why its design answered the critics.",
      "Distinguish prokaryotic from eukaryotic cells.",
      "Convert between mm, µm, and nm and place cells and viruses on a size scale."
     ]
    }
   ]
  },
  {
   "id": "s13",
   "num": "1.3",
   "title": "The Theory of Evolution by Natural Selection",
   "blocks": [
    {
     "p": "The cell theory explains what living things are made of. It doesn't explain why there are millions of different kinds of them, or why a whale's flipper has the same bones as your hand, or why your antibiotic stopped working. That is the job of biology's other unifying theory. In 1858, Charles Darwin and Alfred Russel Wallace, working independently, presented the same idea to the Linnean Society in London, and in 1859 Darwin published it at length in <em>On the Origin of Species</em>. The geneticist Theodosius Dobzhansky later summed up its importance in a famous line: nothing in biology makes sense except in the light of evolution."
    },
    {
     "p": "Start with the vocabulary, because exams will test it precisely. <strong>Evolution</strong> is a change in the heritable characteristics of a population over time. <strong>Natural selection</strong> is the process in which individuals with certain heritable traits survive and reproduce more successfully than individuals without those traits, so those traits become more common in the next generation. Darwin's pattern was <strong>descent with modification</strong>: species are related through common ancestors and have changed over time. His process was natural selection."
    },
    {
     "key": "Natural selection occurs whenever four conditions hold: (1) individuals in a population <strong>vary</strong> in their traits; (2) some of that variation is <strong>heritable</strong> (passed from parents to offspring); (3) more offspring are produced than can survive (<strong>overproduction</strong>, which creates competition); and (4) individuals with certain heritable traits <strong>leave more offspring</strong> than others. If all four are true, the population <em>must</em> change: evolution is the logical consequence."
    },
    {
     "html": "<!--apv:b115u1-selection-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 396\" role=\"img\" aria-label=\"Four postulates of natural selection and a bacterial population becoming antibiotic resistant\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Natural selection in four postulates, watched in a bacterial infection</tspan></text><rect x=\"14\" y=\"44\" width=\"168\" height=\"84\" rx=\"10\" fill=\"#eef6ee\" stroke=\"#2E7D32\" stroke-width=\"2\"/><text x=\"98\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"98\" dy=\"0\">1  VARIATION</tspan></text><text x=\"98\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"98\" dy=\"0\">Individuals in a population</tspan><tspan x=\"98\" dy=\"15\">differ in their traits.</tspan></text><line x1=\"185\" y1=\"86\" x2=\"197\" y2=\"86\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><rect x=\"200\" y=\"44\" width=\"168\" height=\"84\" rx=\"10\" fill=\"#eef6ee\" stroke=\"#2E7D32\" stroke-width=\"2\"/><text x=\"284\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"284\" dy=\"0\">2  HERITABILITY</tspan></text><text x=\"284\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"284\" dy=\"0\">Some of that variation is</tspan><tspan x=\"284\" dy=\"15\">passed on to offspring.</tspan></text><line x1=\"371\" y1=\"86\" x2=\"383\" y2=\"86\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><rect x=\"386\" y=\"44\" width=\"168\" height=\"84\" rx=\"10\" fill=\"#eef6ee\" stroke=\"#2E7D32\" stroke-width=\"2\"/><text x=\"470\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"470\" dy=\"0\">3  OVERPRODUCTION</tspan></text><text x=\"470\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"470\" dy=\"0\">More offspring are produced</tspan><tspan x=\"470\" dy=\"15\">than can survive.</tspan></text><line x1=\"557\" y1=\"86\" x2=\"569\" y2=\"86\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><rect x=\"572\" y=\"44\" width=\"168\" height=\"84\" rx=\"10\" fill=\"#eef6ee\" stroke=\"#2E7D32\" stroke-width=\"2\"/><text x=\"656\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"656\" dy=\"0\">4  DIFFERENTIAL SUCCESS</tspan></text><text x=\"656\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"656\" dy=\"0\">Individuals with certain</tspan><tspan x=\"656\" dy=\"15\">traits leave more offspring.</tspan></text><rect x=\"150\" y=\"140\" width=\"460\" height=\"32\" rx=\"8\" fill=\"#002855\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"380\" y=\"161\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"380\" dy=\"0\">RESULT: the next generation has more of the favored trait (evolution)</tspan></text><rect x=\"16\" y=\"192\" width=\"184\" height=\"130\" rx=\"10\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"108\" y=\"342\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"108\" dy=\"0\">Before the drug: rare resistant cells</tspan></text><rect x=\"36\" y=\"206\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"67\" y=\"214\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"103.1\" y=\"204\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"144.4\" y=\"212\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"44.6\" y=\"236\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"84.2\" y=\"242\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"123.8\" y=\"234\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"161.6\" y=\"242\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"34.3\" y=\"268\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"72.2\" y=\"276\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"110\" y=\"268\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"149.6\" y=\"276\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"49.8\" y=\"298\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"96.2\" y=\"298\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"135.8\" y=\"300\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"166.8\" y=\"302\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><rect x=\"288\" y=\"192\" width=\"184\" height=\"130\" rx=\"10\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"380\" y=\"342\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">During the drug: susceptible die</tspan></text><rect x=\"356.2\" y=\"242\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"560\" y=\"192\" width=\"184\" height=\"130\" rx=\"10\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"652\" y=\"342\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"652\" dy=\"0\">Weeks later: resistant population</tspan></text><rect x=\"580\" y=\"206\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"611\" y=\"214\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"647.1\" y=\"204\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"688.4\" y=\"212\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"588.6\" y=\"236\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"628.2\" y=\"242\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"667.8\" y=\"234\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"705.6\" y=\"242\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"578.3\" y=\"268\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"616.2\" y=\"276\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"654\" y=\"268\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"693.6\" y=\"276\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"593.8\" y=\"298\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"640.2\" y=\"298\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"679.8\" y=\"300\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><rect x=\"710.8\" y=\"302\" width=\"24\" height=\"12\" rx=\"6\" fill=\"#D2451E\" stroke=\"#8c2a10\" stroke-width=\"1.5\"/><line x1=\"208\" y1=\"256\" x2=\"280\" y2=\"256\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><text x=\"244\" y=\"244\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"244\" dy=\"0\">antibiotic</tspan></text><line x1=\"480\" y1=\"256\" x2=\"552\" y2=\"256\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><text x=\"516\" y=\"236\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"516\" dy=\"0\">survivors</tspan></text><text x=\"516\" y=\"249\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"516\" dy=\"0\">divide</tspan></text><rect x=\"250\" y=\"370\" width=\"260\" height=\"22\" rx=\"6\" fill=\"#fff\" stroke=\"none\" stroke-width=\"1.5\"/><rect x=\"160\" y=\"368\" width=\"18\" height=\"10\" rx=\"5\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"184\" y=\"377\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"184\" dy=\"0\">resistant (mutation already present)</tspan></text><rect x=\"460\" y=\"368\" width=\"18\" height=\"10\" rx=\"5\" fill=\"#9bbbe0\" stroke=\"#2E6BC6\" stroke-width=\"1.5\"/><text x=\"484\" y=\"377\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"484\" dy=\"0\">susceptible</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">The drug does not create the resistance mutation; the red cell was already there before treatment began, produced by a random copying error. The drug only changes who survives to reproduce. Trace all four postulates in the bottom row: variation (red and blue), heritability (daughters of red cells are red), overproduction (bacteria double fast), and differential success (only red cells survive the drug).</p>\n  </div>\n<!--/apv:b115u1-selection-->"
    },
    {
     "p": "Two terms come out of this logic. <strong>Fitness</strong> is an individual's ability to produce surviving, fertile offspring <em>relative to other individuals in the same population</em>. It has nothing to do with gym membership: a frail-looking moth that leaves 300 offspring is fitter than a robust one that leaves 100. An <strong>adaptation</strong> is a heritable trait that increases an individual's fitness in a particular environment, such as a thick beak that cracks hard seeds or an enzyme that destroys penicillin."
    },
    {
     "p": "<strong>Darwin's evidence started with breeders.</strong> Pigeon fanciers and dog breeders produce wildly different varieties by choosing which individuals reproduce. This <strong>artificial selection</strong> works on exactly the same four conditions; the breeder simply decides condition 4. A single wild mustard species, <em>Brassica oleracea</em>, was selected by farmers into cabbage, broccoli, cauliflower, kale, kohlrabi, and Brussels sprouts. Darwin's leap was to see that nature does the choosing too, through competition for food, mates, and survival."
    },
    {
     "figId": "b115-u01-finches",
     "caption": "Heads of four Galápagos finches from Darwin's <em>Journal of Researches</em> (1845), drawn by John Gould. Compare the beaks: (1) the deep, crushing beak of the large ground finch, (2) the medium ground finch, (3) the small tree finch (Darwin's <em>Geospiza parvula</em>, now <em>Camarhynchus parvulus</em>), (4) the slender, probing beak of the warbler finch. Closely related species on neighboring islands, each with a beak matched to its food, suggested to Darwin that one ancestral species had diversified."
    },
    {
     "p": "<strong>Natural selection caught in the act.</strong> Peter and Rosemary Grant studied medium ground finches (<em>Geospiza fortis</em>) on the tiny Galápagos island of Daphne Major for decades, measuring nearly every bird. In the 1977 drought, plants produced few seeds; the small, soft seeds were eaten first, leaving mostly large, hard ones. Most of the island's medium ground finches died. The survivors had, on average, deeper beaks, which can crack hard seeds. Because beak depth is highly heritable, the offspring hatched after the drought had deeper beaks too. Evolution, measured in a single generation."
    },
    {
     "html": "<!--apv:b115u1-finch-data-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 378\" role=\"img\" aria-label=\"Left: distribution of beak depth before a drought and among survivors. Right: offspring beak depth plotted against parents' beak depth.\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"15.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Data from Daphne Major: selection on beak depth in medium ground finches</tspan></text><line x1=\"60\" y1=\"300\" x2=\"340\" y2=\"300\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"300\" x2=\"60\" y2=\"100\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"200\" y=\"338\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"200\" dy=\"0\">Beak depth (mm)</tspan></text><text x=\"26\" y=\"200\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\" transform=\"rotate(-90 26 200)\"><tspan x=\"26\" dy=\"0\">Number of birds</tspan></text><line x1=\"60\" y1=\"300\" x2=\"60\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"60\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"60\" dy=\"0\">7</tspan></text><line x1=\"106.7\" y1=\"300\" x2=\"106.7\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"106.7\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"106.7\" dy=\"0\">8</tspan></text><line x1=\"153.3\" y1=\"300\" x2=\"153.3\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"153.3\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"153.3\" dy=\"0\">9</tspan></text><line x1=\"200\" y1=\"300\" x2=\"200\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"200\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"200\" dy=\"0\">10</tspan></text><line x1=\"246.7\" y1=\"300\" x2=\"246.7\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"246.7\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"246.7\" dy=\"0\">11</tspan></text><line x1=\"293.3\" y1=\"300\" x2=\"293.3\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"293.3\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"293.3\" dy=\"0\">12</tspan></text><line x1=\"340\" y1=\"300\" x2=\"340\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"340\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"340\" dy=\"0\">13</tspan></text><path d=\"M 60.0 293.0 L 63.5 291.5 L 67.0 289.7 L 70.5 287.6 L 74.0 285.2 L 77.5 282.5 L 81.0 279.3 L 84.5 275.8 L 88.0 271.8 L 91.5 267.3 L 95.0 262.4 L 98.5 257.0 L 102.0 251.1 L 105.5 244.8 L 109.0 238.1 L 112.5 230.9 L 116.0 223.4 L 119.5 215.7 L 123.0 207.7 L 126.5 199.6 L 130.0 191.5 L 133.5 183.4 L 137.0 175.5 L 140.5 167.9 L 144.0 160.7 L 147.5 154.1 L 151.0 148.0 L 154.5 142.7 L 158.0 138.3 L 161.5 134.7 L 165.0 132.1 L 168.5 130.5 L 172.0 130.0 L 175.5 130.5 L 179.0 132.1 L 182.5 134.7 L 186.0 138.3 L 189.5 142.7 L 193.0 148.0 L 196.5 154.1 L 200.0 160.7 L 203.5 167.9 L 207.0 175.5 L 210.5 183.4 L 214.0 191.5 L 217.5 199.6 L 221.0 207.7 L 224.5 215.7 L 228.0 223.4 L 231.5 230.9 L 235.0 238.1 L 238.5 244.8 L 242.0 251.1 L 245.5 257.0 L 249.0 262.4 L 252.5 267.3 L 256.0 271.8 L 259.5 275.8 L 263.0 279.3 L 266.5 282.5 L 270.0 285.2 L 273.5 287.6 L 277.0 289.7 L 280.5 291.5 L 284.0 293.0 L 287.5 294.3 L 291.0 295.4 L 294.5 296.3 L 298.0 297.0 L 301.5 297.6 L 305.0 298.1 L 308.5 298.5 L 312.0 298.8 L 315.5 299.1 L 319.0 299.3 L 322.5 299.5 L 326.0 299.6 L 329.5 299.7 L 333.0 299.8 L 336.5 299.8 L 340.0 299.9\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 60.0 299.6 L 63.5 299.5 L 67.0 299.3 L 70.5 299.2 L 74.0 298.9 L 77.5 298.6 L 81.0 298.3 L 84.5 297.8 L 88.0 297.3 L 91.5 296.7 L 95.0 296.0 L 98.5 295.1 L 102.0 294.1 L 105.5 292.9 L 109.0 291.5 L 112.5 290.0 L 116.0 288.2 L 119.5 286.3 L 123.0 284.1 L 126.5 281.7 L 130.0 279.1 L 133.5 276.3 L 137.0 273.3 L 140.5 270.1 L 144.0 266.8 L 147.5 263.4 L 151.0 259.9 L 154.5 256.4 L 158.0 252.8 L 161.5 249.4 L 165.0 246.1 L 168.5 242.9 L 172.0 240.0 L 175.5 237.4 L 179.0 235.1 L 182.5 233.2 L 186.0 231.7 L 189.5 230.7 L 193.0 230.1 L 196.5 230.0 L 200.0 230.4 L 203.5 231.3 L 207.0 232.6 L 210.5 234.4 L 214.0 236.6 L 217.5 239.1 L 221.0 241.9 L 224.5 245.0 L 228.0 248.3 L 231.5 251.7 L 235.0 255.2 L 238.5 258.7 L 242.0 262.2 L 245.5 265.7 L 249.0 269.1 L 252.5 272.3 L 256.0 275.3 L 259.5 278.2 L 263.0 280.9 L 266.5 283.3 L 270.0 285.6 L 273.5 287.6 L 277.0 289.4 L 280.5 291.0 L 284.0 292.5 L 287.5 293.7 L 291.0 294.8 L 294.5 295.7 L 298.0 296.5 L 301.5 297.1 L 305.0 297.7 L 308.5 298.1 L 312.0 298.5 L 315.5 298.8 L 319.0 299.1 L 322.5 299.3 L 326.0 299.4 L 329.5 299.6 L 333.0 299.7 L 336.5 299.8 L 340.0 299.8\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"172\" y1=\"300\" x2=\"172\" y2=\"128\" stroke=\"#2E6BC6\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\"/><line x1=\"195.3\" y1=\"300\" x2=\"195.3\" y2=\"228\" stroke=\"#D2451E\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\"/><text x=\"74\" y=\"112\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"74\" dy=\"0\">Before the 1977 drought</tspan></text><text x=\"251.3\" y=\"196\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"251.3\" dy=\"0\">Survivors</tspan></text><text x=\"251.3\" y=\"212\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#D2451E\"><tspan x=\"251.3\" dy=\"0\">(fewer birds,</tspan></text><text x=\"251.3\" y=\"227\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#D2451E\"><tspan x=\"251.3\" dy=\"0\">deeper beaks)</tspan></text><line x1=\"174.3\" y1=\"92\" x2=\"197.7\" y2=\"92\" stroke=\"#D2451E\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ahr)\"/><text x=\"186\" y=\"82\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"186\" dy=\"0\">mean shifts</tspan></text><line x1=\"450\" y1=\"300\" x2=\"720\" y2=\"300\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"450\" y1=\"300\" x2=\"450\" y2=\"100\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"585\" y=\"338\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"585\" dy=\"0\">Parents' average beak depth (mm)</tspan></text><text x=\"416\" y=\"200\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\" transform=\"rotate(-90 416 200)\"><tspan x=\"416\" dy=\"0\">Offspring beak depth (mm)</tspan></text><line x1=\"450\" y1=\"300\" x2=\"450\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"450\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"450\" dy=\"0\">8</tspan></text><line x1=\"445\" y1=\"300\" x2=\"450\" y2=\"300\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"304\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">8</tspan></text><line x1=\"540\" y1=\"300\" x2=\"540\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"540\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"540\" dy=\"0\">9</tspan></text><line x1=\"445\" y1=\"233.3\" x2=\"450\" y2=\"233.3\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"237.3\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">9</tspan></text><line x1=\"630\" y1=\"300\" x2=\"630\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"630\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"630\" dy=\"0\">10</tspan></text><line x1=\"445\" y1=\"166.7\" x2=\"450\" y2=\"166.7\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"170.7\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">10</tspan></text><line x1=\"720\" y1=\"300\" x2=\"720\" y2=\"305\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"720\" y=\"319\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"720\" dy=\"0\">11</tspan></text><line x1=\"445\" y1=\"100\" x2=\"450\" y2=\"100\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"104\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">11</tspan></text><circle cx=\"486\" cy=\"260\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"504\" cy=\"266.7\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"522\" cy=\"226.7\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"540\" cy=\"246.7\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"549\" cy=\"213.3\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"567\" cy=\"220\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"576\" cy=\"193.3\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"585\" cy=\"213.3\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"603\" cy=\"180\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"612\" cy=\"193.3\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"621\" cy=\"160\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"639\" cy=\"173.3\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"648\" cy=\"146.7\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"666\" cy=\"153.3\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"684\" cy=\"120\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><circle cx=\"693\" cy=\"140\" r=\"5\" fill=\"#0F7C86\" stroke=\"#0a5a61\" stroke-width=\"1\"/><line x1=\"477\" y1=\"273.3\" x2=\"702\" y2=\"120\" stroke=\"#E8734A\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"463.5\" y=\"116.7\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#E8734A\"><tspan x=\"463.5\" dy=\"0\">Steep, tight slope:</tspan></text><text x=\"463.5\" y=\"132.7\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#E8734A\"><tspan x=\"463.5\" dy=\"0\">beak depth is highly heritable</tspan></text><text x=\"200\" y=\"360\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"200\" dy=\"0\">Selection: who survived</tspan></text><text x=\"585\" y=\"360\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"585\" dy=\"0\">Heritability: does it pass on?</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Natural selection needs both panels. Left: during the 1977 drought on Daphne Major, the small, soft seeds ran out, most finches died, and survivors had deeper beaks on average (by roughly half a millimeter) because only they could crack the large, hard seeds that were left. Right: offspring resemble their parents in beak depth, so the shift was passed on, and the next generation hatched with deeper beaks. Curves and points are schematic, drawn in the pattern Peter and Rosemary Grant reported.</p>\n  </div>\n<!--/apv:b115u1-finch-data-->"
    },
    {
     "p": "<strong>The medical version.</strong> The same logic explains antibiotic resistance, one of the most serious problems in medicine. In a patient with tuberculosis, the bacterium <em>Mycobacterium tuberculosis</em> population numbers in the billions. Random mutations in the bacterial gene <em>rpoB</em>, which encodes part of RNA polymerase (the target of the drug rifampin), occasionally change the protein so the drug no longer binds well. When the patient takes rifampin, susceptible cells die and the rare resistant cells survive and multiply. If treatment is stopped early or a single drug is used, the resistant cells take over. That is why TB is treated with several drugs at once for months: a cell is very unlikely to carry resistance mutations to all of them simultaneously."
    },
    {
     "skill": {
      "label": "Skill Builder: Explain Any Adaptation With the Four Conditions",
      "text": "<strong>Step 1. Variation:</strong> name the trait and say how individuals differ (beak depth from 8 to 11 mm; rifampin binding strong vs weak). <strong>Step 2. Heritability:</strong> say why the trait passes to offspring (genes; offspring resemble parents). <strong>Step 3. Overproduction:</strong> note that not all offspring survive (drought, drug). <strong>Step 4. Differential success:</strong> say which variant survives and reproduces more, and why, in <em>this</em> environment. <strong>Step 5. Result:</strong> state the change in the <em>population</em> (the average beak got deeper; resistant cells became the majority). Never write that individuals changed or tried to adapt."
     }
    },
    {
     "worked": {
      "label": "Worked Example 1: Spot the Misconception",
      "q": "A student writes: \"During the drought, the finches needed bigger beaks to crack hard seeds, so their beaks grew deeper, and they passed the deeper beaks to their chicks.\" Identify every error.",
      "a": "Three errors. (1) <strong>Need does not create traits.</strong> Selection acts only on variation that already exists; the deep-beaked birds were born with deep beaks before the drought. (2) <strong>Individuals do not evolve.</strong> No bird's beak got deeper; the population's <em>average</em> changed because shallow-beaked birds died at higher rates. (3) <strong>Acquired traits are not inherited.</strong> Even if a bird's beak had changed through use, that change would not be in its DNA (this was Lamarck's idea, and it is wrong for traits like this). Correct version: birds varied in beak depth; deep-beaked birds survived the drought at higher rates and passed their genes for deep beaks to their offspring."
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Read the Data",
      "q": "In the figure above (right panel), offspring beak depth is plotted against the average beak depth of each pair of parents, and the points fall close to a line with a steep positive slope. What does this show, and what would the plot look like if beak depth were not heritable?",
      "a": "The tight positive relationship means parents with deep beaks tend to have offspring with deep beaks: beak depth is <strong>highly heritable</strong>, satisfying condition 2. If beak depth were determined entirely by the environment (for example, by what the chicks happened to eat), offspring depth would be unrelated to parent depth: a <strong>flat, scattered cloud</strong> of points with a slope near zero. In that case the drought would have changed the survivors, but not the next generation, and no evolution would have occurred."
     }
    },
    {
     "worked": {
      "label": "Worked Example 3: Predict the Outcome",
      "q": "A hospital stops using antibiotic X for five years. Before the change, 60% of Staphylococcus isolates were resistant to X. Resistance costs the bacteria something: resistant cells grow slightly more slowly than susceptible cells when X is absent. Predict what happens to the percentage of resistant isolates, and explain.",
      "a": "Predict a <strong>decrease</strong> (likely gradual). Without the drug, the resistant cells no longer have a survival advantage, and because they grow more slowly, susceptible cells leave more offspring: selection now favors susceptibility. The trait does not vanish, because resistance genes remain at some frequency and many resistance mutations carry little cost, so resistance can return quickly if X is used again. Fitness depends on the environment: the same trait can be favorable in one setting and costly in another."
     }
    },
    {
     "trap": "<strong>The big three evolution misconceptions,</strong> all tested: (1) <strong>Individuals evolve.</strong> No: populations evolve; individuals are selected. (2) <strong>Organisms evolve traits because they need them.</strong> No: selection is not goal-directed and cannot anticipate future needs; it can only favor variants already present. (3) <strong>\"Fittest\" means strongest or fastest.</strong> No: fitness means reproductive success relative to others. Also watch for \"the drug caused the mutation\": antibiotics select resistant variants; they do not create them."
    },
    {
     "stick": "Natural selection is an editor, not an author. It can't write a single new word (mutation does that, at random); it can only delete the sentences that don't work in this particular story. Change the story (the environment), and the same editor deletes different sentences."
    },
    {
     "exam": "Very commonly tested: the four conditions (often as \"Which is NOT required for natural selection?\"), true/false statements built on the misconceptions above, and a scenario (finches, bacteria, insects and pesticides) where you must predict the population change or identify which condition is illustrated. Know the definitions of evolution, natural selection, fitness, adaptation, and artificial selection exactly, and know that Darwin and Wallace proposed the theory independently."
    },
    {
     "recap": [
      "Define evolution and natural selection, and state the pattern and process of the theory.",
      "List the four conditions for natural selection and apply them to finch beaks and antibiotic resistance.",
      "Define fitness and adaptation precisely.",
      "Correct the common misconceptions: individuals evolve, need creates traits, fittest means strongest."
     ]
    }
   ]
  },
  {
   "id": "s14",
   "num": "1.4",
   "title": "The Tree of Life: Phylogeny, Three Domains, and Naming Organisms",
   "blocks": [
    {
     "p": "If all organisms descend from common ancestors, as the cell theory and evolution together imply, then all of life is one enormous family, and there must be a family tree. Darwin saw this in 1837, years before he published, when he sketched a branching diagram in his notebook and wrote above it two cautious words: \"I think.\" The <strong>tree of life</strong> is the family tree of all organisms, and drawing it accurately is one of the great projects of modern biology."
    },
    {
     "figId": "b115-u01-darwin-1837",
     "caption": "Darwin's 1837 notebook sketch, headed \"I think.\" Notice the logic, which is the logic of every modern tree: one ancestor (1) at the base, lineages splitting over time, some branches ending (extinction), and living groups (A, B, C, D) at the tips. Groups that share a recent branch point, like B and C, are close relatives."
    },
    {
     "p": "A <strong>phylogeny</strong> is the evolutionary history of a group of organisms, and a <strong>phylogenetic tree</strong> is a diagram of it. The parts have names you must know. The <strong>root</strong> is the common ancestor of everything on the tree. <strong>Branches</strong> represent populations through time. A <strong>node</strong> is a point where one lineage split into two; it represents the most recent common ancestor of everything beyond it. The <strong>tips</strong> are the groups being compared, usually living species. <strong>Sister groups</strong> share a node with nothing else and are each other's closest relatives. A <strong>monophyletic group</strong>, or <strong>clade</strong>, is an ancestor plus <em>all</em> of its descendants. An <strong>outgroup</strong> is a group known to have branched off earlier, used to root the tree."
    },
    {
     "html": "<!--apv:b115u1-tree-read-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 336\" role=\"img\" aria-label=\"A labeled phylogenetic tree with root, nodes, a shaded clade, sister groups, and an outgroup\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">How to read a phylogenetic tree</tspan></text><line x1=\"40\" y1=\"205\" x2=\"80\" y2=\"205\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M 80 205 L 80 280 L 330 280\" fill=\"none\" stroke=\"#9aa0a6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 80 205 L 80 150 L 140 150\" fill=\"none\" stroke=\"#232323\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 140 150 L 140 95 L 230 95\" fill=\"none\" stroke=\"#2E7D32\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 140 150 L 140 195 L 250 195\" fill=\"none\" stroke=\"#2E7D32\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 230 95 L 230 70 L 330 70\" fill=\"none\" stroke=\"#2E7D32\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 230 95 L 230 120 L 330 120\" fill=\"none\" stroke=\"#2E7D32\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 250 195 L 250 170 L 330 170\" fill=\"none\" stroke=\"#2E7D32\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 250 195 L 250 220 L 330 220\" fill=\"none\" stroke=\"#2E7D32\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"130\" y=\"56\" width=\"236\" height=\"180\" rx=\"12\" fill=\"#2E7D32\" stroke=\"none\" stroke-width=\"1.5\" opacity=\"0.07\"/><text x=\"344\" y=\"75\" text-anchor=\"start\" font-size=\"15\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"344\" dy=\"0\">A</tspan></text><text x=\"344\" y=\"125\" text-anchor=\"start\" font-size=\"15\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"344\" dy=\"0\">B</tspan></text><text x=\"344\" y=\"175\" text-anchor=\"start\" font-size=\"15\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"344\" dy=\"0\">C</tspan></text><text x=\"344\" y=\"225\" text-anchor=\"start\" font-size=\"15\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"344\" dy=\"0\">D</tspan></text><text x=\"344\" y=\"285\" text-anchor=\"start\" font-size=\"15\" font-weight=\"bold\" fill=\"#666\"><tspan x=\"344\" dy=\"0\">E</tspan></text><circle cx=\"80\" cy=\"205\" r=\"6\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1.5\"/><circle cx=\"140\" cy=\"150\" r=\"6\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1.5\"/><circle cx=\"230\" cy=\"95\" r=\"6\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1.5\"/><circle cx=\"250\" cy=\"195\" r=\"6\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1.5\"/><text x=\"36\" y=\"229\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#666\"><tspan x=\"36\" dy=\"0\">root</tspan></text><text x=\"226\" y=\"83\" text-anchor=\"end\" font-size=\"12\" font-weight=\"bold\" fill=\"#E8734A\"><tspan x=\"226\" dy=\"0\">node</tspan></text><text x=\"220\" y=\"302\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"220\" dy=\"0\">shaded = a clade (monophyletic group): one ancestor + ALL its descendants</tspan></text><text x=\"360\" y=\"285\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"360\" dy=\"0\">← outgroup</tspan></text><text x=\"220\" y=\"322\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#666\"><tspan x=\"220\" dy=\"0\">time runs left to right →</tspan></text><rect x=\"470\" y=\"52\" width=\"274\" height=\"58\" rx=\"8\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"482\" y=\"71\" text-anchor=\"start\" font-size=\"13\" font-weight=\"bold\" fill=\"#002855\"><tspan x=\"482\" dy=\"0\">Node (orange dot)</tspan></text><text x=\"482\" y=\"88\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">a common ancestor where one</tspan></text><text x=\"482\" y=\"103\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">lineage split into two</tspan></text><rect x=\"470\" y=\"118\" width=\"274\" height=\"58\" rx=\"8\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"482\" y=\"137\" text-anchor=\"start\" font-size=\"13\" font-weight=\"bold\" fill=\"#002855\"><tspan x=\"482\" dy=\"0\">Sister groups</tspan></text><text x=\"482\" y=\"154\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">A and B share a node no one else</tspan></text><text x=\"482\" y=\"169\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">shares: each other's closest relative</tspan></text><rect x=\"470\" y=\"184\" width=\"274\" height=\"58\" rx=\"8\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"482\" y=\"203\" text-anchor=\"start\" font-size=\"13\" font-weight=\"bold\" fill=\"#002855\"><tspan x=\"482\" dy=\"0\">Read relatedness from nodes</tspan></text><text x=\"482\" y=\"220\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">C is as closely related to A as to B:</tspan></text><text x=\"482\" y=\"235\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">same most recent common ancestor</tspan></text><rect x=\"470\" y=\"250\" width=\"274\" height=\"58\" rx=\"8\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"482\" y=\"269\" text-anchor=\"start\" font-size=\"13\" font-weight=\"bold\" fill=\"#002855\"><tspan x=\"482\" dy=\"0\">Rotating is allowed</tspan></text><text x=\"482\" y=\"286\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">Swap A and B (or C and D) and it is</tspan></text><text x=\"482\" y=\"301\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"482\" dy=\"0\">the SAME tree; tip order means nothing</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Trace relationships through the nodes, never along the row of tips. A and B are sister groups; C and D are sister groups; and the shaded clade A to D is monophyletic because it includes one ancestor and every one of its descendants. E, the outgroup, branched off first and roots the tree.</p>\n  </div>\n<!--/apv:b115u1-tree-read-->"
    },
    {
     "p": "<strong>How do we know who is related to whom?</strong> For most of history, biologists compared visible traits: bones, flowers, embryos. That fails for microbes, which mostly look like tiny rods and spheres. In the 1970s, Carl Woese at the University of Illinois found a better way: compare the sequence of a molecule that every cell has. He chose the RNA of the small ribosomal subunit (<strong>small-subunit rRNA</strong>; 16S rRNA in prokaryotes, 18S in eukaryotes). It is ideal because (1) every cell has ribosomes; (2) its function in protein synthesis is so essential that it changes slowly, so even distant relatives can be aligned and compared; and (3) it does change, so the number of differences between two organisms reflects how long ago their lineages split. The logic: <strong>the more similar the sequences, the more recently the organisms shared a common ancestor</strong>."
    },
    {
     "figId": "b115-u01-woese-tree",
     "caption": "The universal tree of life based on small-subunit rRNA (after Woese and colleagues). Find the three major branches: Bacteria (blue), Archaea (red), and Eukarya (brown). Notice where animals, plants, and fungi sit: three small twigs near the tip of one branch. Most of life's genetic diversity is microbial. Also notice that the Archaea and Eukarya branches share a node that Bacteria do not: archaea are more closely related to us than to bacteria."
    },
    {
     "p": "Woese's data held a shock. A group of microbes that looked like bacteria, many of them living in hot springs, salt ponds, and oxygen-free mud, turned out to be as different from bacteria in their rRNA as bacteria are from humans. Woese and George Fox identified them in 1977, and in 1990 Woese, Kandler, and Wheelis proposed that life be divided into <strong>three domains</strong>: <strong>Bacteria</strong>, <strong>Archaea</strong>, and <strong>Eukarya</strong>. This replaced the older five-kingdom system (Monera, Protista, Fungi, Plantae, Animalia), which lumped all prokaryotes together."
    },
    {
     "table": {
      "headers": [
       "",
       "Bacteria",
       "Archaea",
       "Eukarya"
      ],
      "rows": [
       [
        "Nucleus",
        "No (prokaryotic)",
        "No (prokaryotic)",
        "Yes"
       ],
       [
        "Membrane-bound organelles",
        "No",
        "No",
        "Yes (mitochondria; chloroplasts in plants and algae)"
       ],
       [
        "Typical size",
        "About 1 to 5 µm",
        "About 1 to 5 µm",
        "About 10 to 100 µm"
       ],
       [
        "Examples",
        "<em>E. coli</em>, <em>Streptococcus</em>, cyanobacteria",
        "Methanogens, extreme halophiles, many thermophiles (and many ordinary soil and ocean microbes)",
        "Protists, fungi, plants, animals"
       ],
       [
        "Causes human disease?",
        "Many pathogens",
        "No well-established pathogens known",
        "Some (malaria parasite, fungi, worms)"
       ],
       [
        "Closest relatives",
        "(outgroup to the other two)",
        "Eukarya",
        "Archaea"
       ]
      ]
     }
    },
    {
     "key": "\"Prokaryote\" describes a cell type (no nucleus), not a branch of the tree. Bacteria and Archaea are both prokaryotic, but they are not each other's closest relatives: Archaea share a more recent common ancestor with Eukarya. So the prokaryotes do not form a monophyletic group."
    },
    {
     "p": "The tree has one twist that matters for later units. Mitochondria descend from bacteria (a relative of today's alphaproteobacteria) that were engulfed by an ancestral host cell and kept, and chloroplasts descend from engulfed cyanobacteria. This is the <strong>endosymbiosis theory</strong>, and it means the eukaryotic branch received major genetic contributions from the bacterial branch. Current genome data also suggest that eukaryotes arose from within the Archaea (from relatives of a group called the Asgard archaea), a refinement still being studied; for BIOL 115, use the three-domain tree."
    },
    {
     "html": "<!--apv:tree-vs-cladogram-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 344\" role=\"img\" aria-label=\"A time-scaled phylogenetic tree and a cladogram of lizard, platypus, kangaroo, mouse and human\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"22\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Same relationships, two styles of tree</tspan></text><text x=\"200\" y=\"52\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"200\" dy=\"0\">Phylogenetic tree with a time scale</tspan></text><line x1=\"24\" y1=\"189.1\" x2=\"40\" y2=\"189.1\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"156.3\" x2=\"40\" y2=\"222\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"222\" x2=\"260\" y2=\"222\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"40\" y1=\"156.3\" x2=\"136.3\" y2=\"156.3\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"136.3\" y1=\"126.5\" x2=\"136.3\" y2=\"186\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"136.3\" y1=\"186\" x2=\"260\" y2=\"186\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"136.3\" y1=\"126.5\" x2=\"150\" y2=\"126.5\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"101\" x2=\"150\" y2=\"152\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"152\" x2=\"260\" y2=\"152\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"150\" y1=\"101\" x2=\"198.1\" y2=\"101\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"198.1\" y1=\"84\" x2=\"198.1\" y2=\"118\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"198.1\" y1=\"84\" x2=\"260\" y2=\"84\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"198.1\" y1=\"118\" x2=\"260\" y2=\"118\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"266\" y=\"88\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"266\" dy=\"0\">human</tspan></text><text x=\"266\" y=\"122\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"266\" dy=\"0\">mouse</tspan></text><text x=\"266\" y=\"156\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"266\" dy=\"0\">kangaroo</tspan></text><text x=\"266\" y=\"190\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"266\" dy=\"0\">platypus</tspan></text><text x=\"266\" y=\"226\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"266\" dy=\"0\">lizard</tspan></text><text x=\"306\" y=\"226\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"306\" dy=\"0\">(outgroup)</tspan></text><rect x=\"85.1\" y=\"147.3\" width=\"6\" height=\"18\" rx=\"1\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"88.1\" y=\"142.3\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#E8734A\"><tspan x=\"88.1\" dy=\"0\">hair, milk</tspan></text><line x1=\"40\" y1=\"250\" x2=\"260\" y2=\"250\" stroke=\"#232323\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"53.8\" y1=\"250\" x2=\"53.8\" y2=\"255\" stroke=\"#232323\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"53.8\" y=\"268\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"53.8\" dy=\"0\">300</tspan></text><line x1=\"122.5\" y1=\"250\" x2=\"122.5\" y2=\"255\" stroke=\"#232323\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"122.5\" y=\"268\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"122.5\" dy=\"0\">200</tspan></text><line x1=\"191.3\" y1=\"250\" x2=\"191.3\" y2=\"255\" stroke=\"#232323\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"191.3\" y=\"268\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"191.3\" dy=\"0\">100</tspan></text><line x1=\"260\" y1=\"250\" x2=\"260\" y2=\"255\" stroke=\"#232323\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"260\" y=\"268\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"260\" dy=\"0\">0</tspan></text><text x=\"150\" y=\"286\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"150\" dy=\"0\">millions of years ago</tspan></text><line x1=\"198.1\" y1=\"101\" x2=\"198.1\" y2=\"250\" stroke=\"#2E6BC6\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><text x=\"202.1\" y=\"242\" text-anchor=\"start\" font-size=\"11\" font-weight=\"normal\" fill=\"#2E6BC6\"><tspan x=\"202.1\" dy=\"0\">split ≈ 90</tspan></text><text x=\"200\" y=\"310\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"200\" dy=\"0\">branch positions are drawn to time,</tspan></text><text x=\"200\" y=\"326\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"200\" dy=\"0\">so you can read WHEN lineages split</tspan></text><line x1=\"392\" y1=\"40\" x2=\"392\" y2=\"330\" stroke=\"#e2dfd6\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><text x=\"586\" y=\"52\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#7B3FB5\"><tspan x=\"586\" dy=\"0\">Cladogram (no time scale)</tspan></text><line x1=\"590\" y1=\"242\" x2=\"590\" y2=\"220\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"590\" y1=\"220\" x2=\"730\" y2=\"84\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"590\" y1=\"220\" x2=\"450\" y2=\"84\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"625\" y1=\"189\" x2=\"520\" y2=\"84\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"660\" y1=\"154\" x2=\"590\" y2=\"84\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"695\" y1=\"119\" x2=\"660\" y2=\"84\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"450\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"450\" dy=\"0\">lizard</tspan></text><text x=\"520\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"520\" dy=\"0\">platypus</tspan></text><text x=\"590\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"590\" dy=\"0\">kangaroo</tspan></text><text x=\"660\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"660\" dy=\"0\">mouse</tspan></text><text x=\"730\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"730\" dy=\"0\">human</tspan></text><text x=\"462\" y=\"124\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"462\" dy=\"0\">outgroup</tspan></text><g transform=\"rotate(-45 608.2 202.3)\"><rect x=\"605.2\" y=\"192.3\" width=\"6\" height=\"20\" rx=\"1\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/></g><text x=\"620.2\" y=\"210.3\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#E8734A\"><tspan x=\"620.2\" dy=\"0\">hair, milk</tspan></text><g transform=\"rotate(-45 643.2 168.3)\"><rect x=\"640.2\" y=\"158.3\" width=\"6\" height=\"20\" rx=\"1\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/></g><text x=\"655.2\" y=\"176.3\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#E8734A\"><tspan x=\"655.2\" dy=\"0\">live birth</tspan></text><text x=\"586\" y=\"268\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"586\" dy=\"0\">orange bars = shared derived characters</tspan></text><text x=\"586\" y=\"310\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"586\" dy=\"0\">only the branching ORDER means anything;</tspan></text><text x=\"586\" y=\"326\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"586\" dy=\"0\">branch lengths tell you nothing about time</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Both trees show the same branching order, with the lizard as the outgroup that roots the tree. Only the left one lets you read divergence times (approximate, in millions of years). Hair and milk, absent in the outgroup, are shared derived characters that define the mammal clade.</p>\n  </div>\n<!--/apv:tree-vs-cladogram-->"
    },
    {
     "p": "<strong>Naming organisms: taxonomy.</strong> <strong>Taxonomy</strong> is the science of naming and classifying organisms. Carl Linnaeus (1700s) introduced <strong>binomial nomenclature</strong>: every species gets a two-part Latin name, the <strong>genus</strong> (capitalized) plus the <strong>species epithet</strong> (lowercase), both italicized: <em>Homo sapiens</em>, <em>Escherichia coli</em> (abbreviated <em>E. coli</em> after first use). Linnaeus also nested species into ever-larger groups. Each named group at any level is a <strong>taxon</strong> (plural taxa). Modern biologists try to make each named taxon a monophyletic group, so that names reflect the tree."
    },
    {
     "table": {
      "headers": [
       "Level (largest to smallest)",
       "Humans",
       "Domestic dog",
       "Brewer's yeast"
      ],
      "rows": [
       [
        "Domain",
        "Eukarya",
        "Eukarya",
        "Eukarya"
       ],
       [
        "Kingdom",
        "Animalia",
        "Animalia",
        "Fungi"
       ],
       [
        "Phylum",
        "Chordata",
        "Chordata",
        "Ascomycota"
       ],
       [
        "Class",
        "Mammalia",
        "Mammalia",
        "Saccharomycetes"
       ],
       [
        "Order",
        "Primates",
        "Carnivora",
        "Saccharomycetales"
       ],
       [
        "Family",
        "Hominidae",
        "Canidae",
        "Saccharomycetaceae"
       ],
       [
        "Genus",
        "<em>Homo</em>",
        "<em>Canis</em>",
        "<em>Saccharomyces</em>"
       ],
       [
        "Species",
        "<em>Homo sapiens</em>",
        "<em>Canis familiaris</em> (often <em>C. lupus familiaris</em>)",
        "<em>Saccharomyces cerevisiae</em>"
       ]
      ]
     }
    },
    {
     "skill": {
      "label": "Skill Builder: Read Relationships From a Tree",
      "text": "<strong>Step 1.</strong> Find the two tips you are comparing. <strong>Step 2.</strong> Trace each back toward the root until their paths meet: that node is their <strong>most recent common ancestor</strong>. <strong>Step 3.</strong> To ask \"Is X more closely related to Y or to Z?\", compare how recent (how far from the root) the X-Y node is versus the X-Z node. The more recent node wins. <strong>Step 4.</strong> Ignore the left-to-right order of tips and the distance between tip labels: branches can rotate around any node without changing the tree. <strong>Step 5.</strong> To check whether a group is monophyletic, find its most recent common ancestor and ask whether <em>every</em> descendant of that node is in the group."
     }
    },
    {
     "worked": {
      "label": "Worked Example 1: Reading the rRNA Tree",
      "q": "Using the three-domain tree, is a methanogen (an archaeon) more closely related to <em>E. coli</em> or to a human? A classmate says \"to <em>E. coli</em>, because both are prokaryotes.\" Respond.",
      "a": "Trace back: the methanogen and the human meet at the node joining Archaea and Eukarya; the methanogen and <em>E. coli</em> meet only at the root. The Archaea-Eukarya node is more recent, so the methanogen is <strong>more closely related to the human</strong>. The classmate is grouping by a shared ancestral trait (lacking a nucleus), which is the condition all cells started with. Lacking a nucleus says nothing about recent shared ancestry. Relationships come from nodes, not from resemblance."
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Sequence Data",
      "q": "A short aligned region of small-subunit rRNA (20 positions) is compared among four organisms. Organism W differs from X at 2 positions, from Y at 9, and from Z at 9. X differs from Y at 9 and from Z at 10. Y differs from Z at 4. Which pairs are sister groups, and sketch the tree.",
      "a": "Smallest differences group first: <strong>W and X</strong> (2 differences) are sisters, and <strong>Y and Z</strong> (4 differences) are sisters. The two pairs differ from each other at about 9 to 10 positions, so they are joined deeper in the tree: ((W, X), (Y, Z)). Reasoning rule: fewer sequence differences mean a more recent common ancestor, assuming the molecule changes at a roughly similar rate in each lineage. Real analyses use thousands of positions and statistical methods, but the logic is this one."
     }
    },
    {
     "worked": {
      "label": "Worked Example 3: Is It a Clade?",
      "q": "On the tree in the figure \"How to read a phylogenetic tree,\" is the group {A, B, C} monophyletic? What about {C, D}? {A, B, C, D}?",
      "a": "{A, B, C}: <strong>no</strong>. Their most recent common ancestor is the node that also gives rise to D, so leaving D out breaks the rule \"ancestor plus all descendants.\" (A group like this is called paraphyletic.) {C, D}: <strong>yes</strong>, sister groups with their own node. {A, B, C, D}: <strong>yes</strong>, the shaded clade. Same rule each time: find the common-ancestor node, then check that every tip descending from it is included."
     }
    },
    {
     "trap": "<strong>Tree-reading traps.</strong> (1) Reading relatedness across the tips (\"B is next to C, so they're close relatives\"). Tip order is arbitrary; only nodes matter. (2) Thinking one living species evolved from another living species at the tips (\"humans evolved from chimpanzees\"). Living tips are cousins sharing an ancestor, not ancestors and descendants. (3) Calling all prokaryotes \"bacteria,\" or treating \"prokaryotes\" as a branch of the tree. Archaea are prokaryotes, but Bacteria and Archaea are separate domains, and Archaea are closer relatives of Eukarya. (4) Writing species names wrong: <em>Homo sapiens</em>, genus capitalized, epithet lowercase, both italic."
    },
    {
     "stick": "A phylogenetic tree is a hanging mobile: spin any arm around its hook (a node) and it looks different but is exactly the same mobile. And for the taxonomic ranks, the classic mnemonic still works: <strong>D</strong>ear <strong>K</strong>ing <strong>P</strong>hilip <strong>C</strong>ame <strong>O</strong>ver <strong>F</strong>or <strong>G</strong>ood <strong>S</strong>oup (Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species)."
    },
    {
     "exam": "Expect a tree figure with questions like \"Which two taxa are most closely related?\", \"Which group is monophyletic?\", or \"Which statement is TRUE?\" (with a distractor that reads relatedness from tip order). Know the three domains and their key features, that Archaea are closer to Eukarya than to Bacteria, why Woese used small-subunit rRNA, the ranks from domain to species in order, and the rules for writing a scientific name. Matching items may pair tree terms (node, root, sister group, clade, outgroup) with definitions."
    },
    {
     "recap": [
      "Define phylogeny, node, root, sister group, clade (monophyletic group), and outgroup.",
      "Explain why Woese used small-subunit rRNA and how sequence similarity reveals relationships.",
      "Name the three domains and explain why Archaea are closer relatives of Eukarya.",
      "List the taxonomic ranks in order and write a scientific name correctly."
     ]
    }
   ]
  },
  {
   "id": "s15",
   "num": "1.5",
   "title": "Doing Biology: Hypotheses, Predictions, and Theories",
   "blocks": [
    {
     "p": "Biology is not a list of facts; it is a method for finding out which ideas are wrong. Every fact in this course started as somebody's guess that survived repeated attempts to kill it. This section teaches the method, and the next two teach the craft (designing the experiment, reading the data). In BIOL 115 these are graded skills, not background: one of the two course objectives is to formulate hypotheses, design experiments, and make predictions."
    },
    {
     "p": "<strong>Science</strong> is a way of learning about the natural world by testing explanations against observations. It works only on questions that can be tested with observations or measurements. \"Do desert ants count their steps?\" is a scientific question. \"Is it wrong to harm ants?\" is a real and important question, but not a scientific one, because no measurement could settle it."
    },
    {
     "p": "The vocabulary is precise, and exams test it. An <strong>observation</strong> is something you notice or measure. A <strong>hypothesis</strong> is a testable explanation for an observation, a proposed answer to a question. A <strong>prediction</strong> is a specific, measurable outcome that should occur <em>if</em> the hypothesis is correct; it is usually written as an <em>if... then...</em> statement. The <strong>null hypothesis</strong> is the explanation you would accept if your hypothesis were wrong, typically \"there is no effect\" or \"there is no difference.\" A <strong>theory</strong> is a broad explanation for a large class of observations that is supported by a wide body of evidence (cell theory, evolution by natural selection). In science, \"theory\" is the highest status an idea can reach, not a polite word for a hunch."
    },
    {
     "table": {
      "headers": [
       "Term",
       "What it is",
       "Desert-ant example"
      ],
      "rows": [
       [
        "Observation",
        "Something noticed or measured",
        "Foraging ants walk a winding path out but return in a straight line to the nest, even in featureless desert"
       ],
       [
        "Question",
        "What you want to explain",
        "How does an ant know how far it is from home?"
       ],
       [
        "Hypothesis",
        "Testable explanation",
        "Ants measure distance by counting steps (the pedometer hypothesis)"
       ],
       [
        "Null hypothesis",
        "What is true if the hypothesis is wrong",
        "Ants do not use step counts; changing stride length will not affect the distance they travel"
       ],
       [
        "Prediction",
        "If the hypothesis is right, then...",
        "If ants count steps, then ants with longer legs should overshoot the nest and ants with shorter legs should stop short"
       ],
       [
        "Theory",
        "Broad, heavily supported explanation",
        "(Not reached by one experiment; theories integrate many tested hypotheses)"
       ]
      ]
     }
    },
    {
     "figId": "b115-u01-sci-method",
     "caption": "The scientific method as a flow chart (OpenStax Biology 2e). Two things to notice: the loop back from \"Hypothesis is INCORRECT\" to \"Try again,\" which is where most real science happens; and the word \"correct\" in the box, which really means \"supported for now.\" A hypothesis that survives a test is not proven; it has simply not yet been rejected."
    },
    {
     "key": "<strong>Hypotheses can be rejected, but never proven.</strong> A good hypothesis must be <strong>testable</strong> (it makes predictions you can check) and <strong>falsifiable</strong> (some possible result would show it is wrong). Data that match a prediction <em>support</em> the hypothesis; data that contradict it lead you to <em>reject</em> it. Because a future test could still fail, scientists say \"the data support\" rather than \"the data prove.\""
    },
    {
     "p": "<strong>A real test: do desert ants count steps?</strong> Desert ants (<em>Cataglyphis</em>) forage across flat, nearly featureless Saharan salt pans, then run straight home. In 2006, Matthias Wittlinger, Rüdiger Wehner, and Harald Wolf tested the pedometer hypothesis. They trained ants to walk 10 m through a channel from the nest to a feeder. At the feeder, they divided the ants into three groups: some were left alone (normal legs), some had tiny stilts made of pig bristles glued to their legs (longer stride), and some had their legs partially trimmed (stumps, shorter stride). Then they let the ants walk home in a parallel test channel and recorded where each ant began searching for the nest entrance."
    },
    {
     "html": "<!--apv:b115u1-ants-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 356\" role=\"img\" aria-label=\"Ant leg-length experiment: bar chart of homing distance for normal, stilt, and stump ants\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Do desert ants count steps? (Wittlinger, Wehner and Wolf, 2006)</tspan></text><text x=\"110\" y=\"60\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"110\" dy=\"0\">Trained: nest → feeder = 10 m</tspan></text><path d=\"M 75 92 L 60 79.7 L 56 105.5\" fill=\"none\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 75 92 L 72 79.7 L 76 105.5\" fill=\"none\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 80 92 L 74 79.7 L 70 105.5\" fill=\"none\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 80 92 L 86 79.7 L 90 105.5\" fill=\"none\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 85 92 L 88 79.7 L 84 105.5\" fill=\"none\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 85 92 L 100 79.7 L 104 105.5\" fill=\"none\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"56\" cy=\"90\" rx=\"8\" ry=\"7\" fill=\"#232323\"/><ellipse cx=\"80\" cy=\"90\" rx=\"11\" ry=\"5.5\" fill=\"#232323\"/><ellipse cx=\"108\" cy=\"90\" rx=\"16\" ry=\"9\" fill=\"#232323\"/><path d=\"M 50 86 Q 40 70 34 78\" fill=\"none\" stroke=\"#232323\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"180\" y=\"98\" text-anchor=\"start\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"180\" dy=\"0\">normal legs</tspan></text><path d=\"M 75 150 L 60 132.8 L 56 174\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 75 150 L 72 132.8 L 76 174\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 80 150 L 74 132.8 L 70 174\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 80 150 L 86 132.8 L 90 174\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 85 150 L 88 132.8 L 84 174\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 85 150 L 100 132.8 L 104 174\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"56\" cy=\"148\" rx=\"8\" ry=\"7\" fill=\"#2E6BC6\"/><ellipse cx=\"80\" cy=\"148\" rx=\"11\" ry=\"5.5\" fill=\"#2E6BC6\"/><ellipse cx=\"108\" cy=\"148\" rx=\"16\" ry=\"9\" fill=\"#2E6BC6\"/><path d=\"M 50 144 Q 40 128 34 136\" fill=\"none\" stroke=\"#2E6BC6\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"180\" y=\"156\" text-anchor=\"start\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#2E6BC6\"><tspan x=\"180\" dy=\"0\">stilts (longer)</tspan></text><path d=\"M 75 218 L 60 208.85 L 56 224.75\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 75 218 L 72 208.85 L 76 224.75\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 80 218 L 74 208.85 L 70 224.75\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 80 218 L 86 208.85 L 90 224.75\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 85 218 L 88 208.85 L 84 224.75\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 85 218 L 100 208.85 L 104 224.75\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"56\" cy=\"216\" rx=\"8\" ry=\"7\" fill=\"#D2451E\"/><ellipse cx=\"80\" cy=\"216\" rx=\"11\" ry=\"5.5\" fill=\"#D2451E\"/><ellipse cx=\"108\" cy=\"216\" rx=\"16\" ry=\"9\" fill=\"#D2451E\"/><path d=\"M 50 212 Q 40 196 34 204\" fill=\"none\" stroke=\"#D2451E\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"180\" y=\"220\" text-anchor=\"start\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#D2451E\"><tspan x=\"180\" dy=\"0\">stumps (shorter)</tspan></text><text x=\"150\" y=\"268\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"150\" dy=\"0\">Legs changed at the feeder,</tspan></text><text x=\"150\" y=\"284\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"150\" dy=\"0\">then the ant walks home.</tspan></text><line x1=\"380\" y1=\"300\" x2=\"740\" y2=\"300\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"380\" y1=\"300\" x2=\"380\" y2=\"64\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"375\" y1=\"300\" x2=\"380\" y2=\"300\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"371\" y=\"304\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"371\" dy=\"0\">0</tspan></text><line x1=\"375\" y1=\"242.5\" x2=\"380\" y2=\"242.5\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"371\" y=\"246.5\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"371\" dy=\"0\">5</tspan></text><line x1=\"375\" y1=\"185\" x2=\"380\" y2=\"185\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"371\" y=\"189\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"371\" dy=\"0\">10</tspan></text><line x1=\"375\" y1=\"127.5\" x2=\"380\" y2=\"127.5\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"371\" y=\"131.5\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"371\" dy=\"0\">15</tspan></text><line x1=\"375\" y1=\"70\" x2=\"380\" y2=\"70\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"371\" y=\"74\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"371\" dy=\"0\">20</tspan></text><text x=\"344\" y=\"185\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\" transform=\"rotate(-90 344 185)\"><tspan x=\"344\" dy=\"0\">Distance walked before searching (m)</tspan></text><line x1=\"380\" y1=\"185\" x2=\"740\" y2=\"185\" stroke=\"#2E7D32\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"7 5\"/><text x=\"738\" y=\"179\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"738\" dy=\"0\">true nest distance</tspan></text><rect x=\"420\" y=\"185\" width=\"70\" height=\"115\" rx=\"3\" fill=\"#232323\" stroke=\"none\" stroke-width=\"1.5\" opacity=\"0.85\"/><text x=\"455\" y=\"177\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"455\" dy=\"0\">≈ 10 m</tspan></text><text x=\"455\" y=\"318\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"455\" dy=\"0\">normal</tspan></text><rect x=\"532\" y=\"127.5\" width=\"70\" height=\"172.5\" rx=\"3\" fill=\"#2E6BC6\" stroke=\"none\" stroke-width=\"1.5\" opacity=\"0.85\"/><text x=\"567\" y=\"119.5\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"567\" dy=\"0\">≈ 15 m</tspan></text><text x=\"567\" y=\"318\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"567\" dy=\"0\">stilts</tspan></text><rect x=\"644\" y=\"231\" width=\"70\" height=\"69\" rx=\"3\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\" opacity=\"0.85\"/><text x=\"679\" y=\"223\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"679\" dy=\"0\">≈ 6 m</tspan></text><text x=\"679\" y=\"318\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"679\" dy=\"0\">stumps</tspan></text><text x=\"400\" y=\"340\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"400\" dy=\"0\">Pedometer prediction: stilts overshoot, stumps undershoot. Observed: exactly that.</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">The pedometer hypothesis made a risky, specific prediction: longer strides should carry an ant past its nest, shorter strides should leave it short. A competing hypothesis (ants judge distance by optic flow or landmarks) predicts all three groups stop near 10 m. The data match the pedometer prediction (values approximate). In a follow-up, ants that walked both ways on altered legs searched at the right distance, showing the error came from the change in stride, not from injury.</p>\n  </div>\n<!--/apv:b115u1-ants-->"
    },
    {
     "html": "<!--apv:b115u1-predict-grid-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 306\" role=\"img\" aria-label=\"Table of predictions from the pedometer hypothesis and the null hypothesis compared with observations\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Testing two hypotheses at once: what each one predicts</tspan></text><rect x=\"40\" y=\"44\" width=\"142\" height=\"46\" rx=\"6\" fill=\"#002855\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"111\" y=\"71\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"111\" dy=\"0\">Group</tspan></text><rect x=\"200\" y=\"44\" width=\"182\" height=\"46\" rx=\"6\" fill=\"#002855\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"291\" y=\"62\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"291\" dy=\"0\">Pedometer hypothesis</tspan><tspan x=\"291\" dy=\"15.6\">predicts</tspan></text><rect x=\"400\" y=\"44\" width=\"182\" height=\"46\" rx=\"6\" fill=\"#002855\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"491\" y=\"62\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"491\" dy=\"0\">Null hypothesis (no step</tspan><tspan x=\"491\" dy=\"15.6\">counting) predicts</tspan></text><rect x=\"600\" y=\"44\" width=\"122\" height=\"46\" rx=\"6\" fill=\"#002855\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"661\" y=\"71\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#fff\"><tspan x=\"661\" dy=\"0\">Observed</tspan></text><rect x=\"40\" y=\"100\" width=\"142\" height=\"40\" rx=\"6\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"111\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">normal legs</tspan></text><rect x=\"200\" y=\"100\" width=\"182\" height=\"40\" rx=\"6\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"291\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"291\" dy=\"0\">≈ 10 m</tspan></text><rect x=\"400\" y=\"100\" width=\"182\" height=\"40\" rx=\"6\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"491\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"491\" dy=\"0\">≈ 10 m</tspan></text><rect x=\"600\" y=\"100\" width=\"122\" height=\"40\" rx=\"6\" fill=\"#fbf3d9\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"661\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"661\" dy=\"0\">≈ 10 m</tspan></text><rect x=\"40\" y=\"148\" width=\"142\" height=\"40\" rx=\"6\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"111\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">stilts</tspan></text><rect x=\"200\" y=\"148\" width=\"182\" height=\"40\" rx=\"6\" fill=\"#e3f2e4\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"291\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"291\" dy=\"0\">MORE than 10 m</tspan></text><rect x=\"400\" y=\"148\" width=\"182\" height=\"40\" rx=\"6\" fill=\"#fbe7e1\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"491\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"491\" dy=\"0\">≈ 10 m</tspan></text><rect x=\"600\" y=\"148\" width=\"122\" height=\"40\" rx=\"6\" fill=\"#fbf3d9\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"661\" y=\"173\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"661\" dy=\"0\">≈ 15 m</tspan></text><rect x=\"40\" y=\"196\" width=\"142\" height=\"40\" rx=\"6\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"111\" y=\"221\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">stumps</tspan></text><rect x=\"200\" y=\"196\" width=\"182\" height=\"40\" rx=\"6\" fill=\"#e3f2e4\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"291\" y=\"221\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"291\" dy=\"0\">LESS than 10 m</tspan></text><rect x=\"400\" y=\"196\" width=\"182\" height=\"40\" rx=\"6\" fill=\"#fbe7e1\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"491\" y=\"221\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"491\" dy=\"0\">≈ 10 m</tspan></text><rect x=\"600\" y=\"196\" width=\"122\" height=\"40\" rx=\"6\" fill=\"#fbf3d9\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"661\" y=\"221\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"661\" dy=\"0\">≈ 6 m</tspan></text><text x=\"380\" y=\"268\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">The normal-leg row cannot tell the hypotheses apart (both predict 10 m): it is the control that shows the method works.</tspan></text><text x=\"380\" y=\"290\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">The stilts and stumps rows are where the hypotheses disagree, so those are the informative treatments.</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Good experiments are designed so that competing hypotheses predict different outcomes. Green cells match the data; red cells do not. The data reject the null hypothesis and support (never prove) the pedometer hypothesis.</p>\n  </div>\n<!--/apv:b115u1-predict-grid-->"
    },
    {
     "p": "The result was exactly what the pedometer hypothesis predicted. Normal ants searched at about 10 m; ants on stilts overshot to about 15 m; ants on stumps stopped short at about 6 m. Notice what makes the experiment beautiful. The normal-leg group is the <strong>control</strong>: it shows the ants can navigate accurately in the test setup, so any error in the other groups comes from the leg change. And the experimenters checked an alternative explanation: perhaps stilts and stumps simply hurt or confused the ants. In a follow-up, ants that had been altered before walking <em>both</em> directions (out and back on the same legs) estimated the distance correctly. The step count was consistent both ways, so they were fine. Injury could not explain the original errors; a mismatched step count could."
    },
    {
     "p": "<strong>Two kinds of science.</strong> <strong>Hypothesis-based science</strong> starts with a question and tests a proposed answer, as above, using <strong>deductive reasoning</strong> (if the general idea is true, then this specific result follows). <strong>Discovery (descriptive) science</strong> observes, measures, and describes, often with <strong>inductive reasoning</strong> (many specific observations lead to a general conclusion), as when the Human Genome Project sequenced DNA without a specific hypothesis. Both are real science; discovery science often generates the hypotheses that experiments test. Similarly, <strong>basic science</strong> seeks knowledge for its own sake, and <strong>applied science</strong> uses it to solve problems such as treating disease; much medicine rests on basic discoveries that had no obvious application at the time."
    },
    {
     "p": "Results become accepted knowledge only after <strong>peer review</strong>: other experts evaluate a study before it is published, and other labs try to <strong>replicate</strong> it. A single surprising result, however exciting, is a hypothesis-generator until it is repeated."
    },
    {
     "skill": {
      "label": "Skill Builder: Write a Testable Hypothesis and Its Predictions",
      "text": "<strong>Step 1.</strong> State the question precisely (\"How do ants judge distance?\"). <strong>Step 2.</strong> Propose a mechanism, not just an outcome (\"by counting steps\"). <strong>Step 3.</strong> Write the null hypothesis (\"step number does not affect distance judged\"). <strong>Step 4.</strong> Find a manipulation for which the two hypotheses predict <em>different</em> results (change stride length). <strong>Step 5.</strong> Write each prediction as <em>If [hypothesis], then [measurable outcome] when [manipulation]</em>. <strong>Step 6.</strong> State in advance which result would reject your hypothesis. If no result could, your hypothesis is not testable; rewrite it."
     }
    },
    {
     "worked": {
      "label": "Worked Example 1: Which Hypothesis Is Testable?",
      "q": "Which of these is a scientifically testable hypothesis? (a) Bees prefer blue flowers because blue is the most beautiful color. (b) Bees visit blue flowers more often than yellow flowers when both offer the same nectar reward. (c) Bees were designed to pollinate flowers. (d) Bees should be protected because pollination is valuable.",
      "a": "<strong>(b)</strong> is testable: offer bees blue and yellow artificial flowers with identical sugar solution, count visits, and the data could reject it. (a) relies on beauty, which cannot be measured as a property of the flower for the bee. (c) cannot be tested by any observation. (d) is a value judgment, worth discussing but not a scientific hypothesis. On the exam, look for a statement that names something measurable and could turn out to be false."
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Hypothesis or Theory?",
      "q": "Classify each statement as an observation, hypothesis, prediction, or theory: (1) \"Ants with stilts will travel farther than 10 m before searching.\" (2) \"All organisms are made of cells, and all cells come from preexisting cells.\" (3) \"The ant walked 15.3 m.\" (4) \"Ants estimate distance by integrating the number of steps they take.\"",
      "a": "(1) <strong>Prediction</strong>: a specific expected outcome of a particular test. (2) <strong>Theory</strong>: the cell theory, a broad explanation supported by an enormous body of evidence. (3) <strong>Observation</strong>: a measurement. (4) <strong>Hypothesis</strong>: a proposed mechanism that can be tested. A common matching-question trap is to swap hypothesis and prediction: the hypothesis explains, the prediction is what you expect to see."
     }
    },
    {
     "worked": {
      "label": "Worked Example 3: Interpreting an Unexpected Result",
      "q": "Suppose the ants on stilts had searched at about 10 m, like normal ants. What would you conclude about the pedometer hypothesis?",
      "a": "The pedometer hypothesis predicted an overshoot; no overshoot would be evidence <strong>against</strong> it, and you would fail to reject the null hypothesis for that group. You would then consider alternatives, such as ants judging distance by optic flow (how fast the ground moves across the eyes) or by energy spent. You would also check the experiment itself: did the stilts actually lengthen the stride? (Measuring stride length is a check on the manipulation.) Unexpected results are not failures; they redirect the next hypothesis."
     }
    },
    {
     "trap": "<strong>Words that lose points.</strong> (1) \"The experiment <em>proved</em> the hypothesis.\" Say <em>supported</em>. (2) \"Evolution is <em>just a theory</em>.\" In science a theory is a broad, well-supported explanation; it is not a guess. (3) Mixing up hypothesis (explanation) and prediction (expected result). (4) Writing a hypothesis that cannot be wrong (\"some ants may or may not count steps\")."
    },
    {
     "stick": "A hypothesis is a suspect, not a convict. Experiments are alibi checks: an alibi that fails (data contradict the prediction) eliminates the suspect, but an alibi that holds (data match) never fully convicts, because new evidence could still turn up tomorrow. A theory is the suspect who has passed every alibi check for a hundred years."
    },
    {
     "exam": "This vocabulary is ideal for matching and true/false: observation, hypothesis, null hypothesis, prediction, theory, testable, falsifiable, deductive vs inductive reasoning, discovery vs hypothesis-based science, basic vs applied science, peer review. Multiple-choice items often describe an experiment like the ant study and ask which result would reject the hypothesis, or which group is the control."
    },
    {
     "recap": [
      "Define observation, hypothesis, null hypothesis, prediction, and theory, and distinguish them in an example.",
      "Explain why hypotheses can be rejected but not proven.",
      "Describe the ant pedometer experiment: hypothesis, treatments, control, predictions, and result.",
      "Distinguish hypothesis-based from discovery science and basic from applied science."
     ]
    }
   ]
  },
  {
   "id": "s16",
   "num": "1.6",
   "title": "Designing Experiments: Variables, Controls, and Replication",
   "blocks": [
    {
     "p": "A badly designed experiment is worse than none, because it produces a confident wrong answer. The good news: almost every design question comes down to a short checklist, and once you know it you will start spotting flawed studies everywhere (including in health headlines). This section is that checklist."
    },
    {
     "p": "An <strong>experiment</strong> is a test in which the researcher deliberately changes one factor and measures the effect. The factor the experimenter changes is the <strong>independent variable</strong> (also called the manipulated or explanatory variable). The outcome measured is the <strong>dependent variable</strong> (the response variable), so called because it depends on the independent variable. Everything else that could affect the result must be kept the same in every group; these are <strong>controlled variables</strong> (also called constants)."
    },
    {
     "html": "<!--apv:b115u1-controlled-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 378\" role=\"img\" aria-label=\"Flow diagram of a controlled experiment: random assignment to treatment and control groups, then measurement\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Anatomy of a controlled experiment</tspan></text><rect x=\"20\" y=\"70\" width=\"150\" height=\"150\" rx=\"10\" fill=\"#fbfaf6\" stroke=\"#D9D6CC\" stroke-width=\"2\"/><circle cx=\"42\" cy=\"94\" r=\"10\" fill=\"#e8d9c4\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"94\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"110\" cy=\"94\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"144\" cy=\"94\" r=\"10\" fill=\"#e8d9c4\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"42\" cy=\"126\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"126\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"110\" cy=\"126\" r=\"10\" fill=\"#e8d9c4\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"144\" cy=\"126\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"42\" cy=\"158\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"158\" r=\"10\" fill=\"#e8d9c4\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"110\" cy=\"158\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"144\" cy=\"158\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"42\" cy=\"190\" r=\"10\" fill=\"#e8d9c4\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"76\" cy=\"190\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"110\" cy=\"190\" r=\"10\" fill=\"#cfdcec\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><circle cx=\"144\" cy=\"190\" r=\"10\" fill=\"#e8d9c4\" stroke=\"#9aa0a6\" stroke-width=\"1.5\"/><text x=\"95\" y=\"240\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"95\" dy=\"0\">subjects (vary in</tspan></text><text x=\"95\" y=\"256\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"95\" dy=\"0\">age, size, history...)</tspan></text><text x=\"262\" y=\"150\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#7A3FB8\"><tspan x=\"262\" dy=\"0\">RANDOM</tspan></text><text x=\"262\" y=\"166\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#7A3FB8\"><tspan x=\"262\" dy=\"0\">assignment</tspan></text><line x1=\"172\" y1=\"120\" x2=\"310\" y2=\"80\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><line x1=\"172\" y1=\"170\" x2=\"310\" y2=\"222\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><rect x=\"314\" y=\"44\" width=\"210\" height=\"90\" rx=\"10\" fill=\"#fbe7e1\" stroke=\"#D2451E\" stroke-width=\"2\"/><text x=\"419\" y=\"66\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"419\" dy=\"0\">TREATMENT GROUP</tspan></text><text x=\"419\" y=\"88\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"419\" dy=\"0\">receives the factor</tspan></text><text x=\"419\" y=\"106\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"419\" dy=\"0\">being tested</tspan></text><text x=\"419\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"419\" dy=\"0\">(independent variable)</tspan></text><rect x=\"314\" y=\"176\" width=\"210\" height=\"90\" rx=\"10\" fill=\"#e8eff9\" stroke=\"#2E6BC6\" stroke-width=\"2\"/><text x=\"419\" y=\"198\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"419\" dy=\"0\">CONTROL GROUP</tspan></text><text x=\"419\" y=\"220\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"419\" dy=\"0\">identical in every way</tspan></text><text x=\"419\" y=\"238\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"419\" dy=\"0\">except that factor</tspan></text><text x=\"419\" y=\"256\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"419\" dy=\"0\">(placebo, sham, untreated)</tspan></text><line x1=\"526\" y1=\"89\" x2=\"580\" y2=\"140\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><line x1=\"526\" y1=\"221\" x2=\"580\" y2=\"170\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ah)\"/><rect x=\"584\" y=\"110\" width=\"160\" height=\"90\" rx=\"10\" fill=\"#fbf3d9\" stroke=\"#C99700\" stroke-width=\"2\"/><text x=\"664\" y=\"134\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#8a6a00\"><tspan x=\"664\" dy=\"0\">MEASURE</tspan></text><text x=\"664\" y=\"154\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"664\" dy=\"0\">the dependent</tspan></text><text x=\"664\" y=\"172\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"664\" dy=\"0\">variable, then</tspan></text><text x=\"664\" y=\"190\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"664\" dy=\"0\">compare groups</tspan></text><rect x=\"30\" y=\"290\" width=\"700\" height=\"74\" rx=\"8\" fill=\"#fff\" stroke=\"#D9D6CC\" stroke-width=\"1.5\"/><text x=\"380\" y=\"312\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Hold constant: every other condition (temperature, food, time of day, handling)</tspan></text><text x=\"380\" y=\"332\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Replicate: many subjects per group, so one odd individual cannot decide the result</tspan></text><text x=\"380\" y=\"350\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"380\" dy=\"0\">Blind when possible: the person measuring does not know who got what</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Random assignment spreads unknown differences (the tan and blue subjects) evenly across both groups, so the only systematic difference left between groups is the independent variable. That is what lets you say the treatment caused the difference you measure.</p>\n  </div>\n<!--/apv:b115u1-controlled-->"
    },
    {
     "p": "<strong>Controls.</strong> A <strong>control group</strong> is treated exactly like the experimental (treatment) group except for the independent variable. It answers the question \"compared to what?\" A <strong>negative control</strong> is a group in which no effect is expected (untreated cells, or a placebo pill), showing what happens without the treatment. A <strong>positive control</strong> is a group in which an effect is known to occur (a drug already proven to work), showing that the experiment is capable of detecting an effect. If your positive control fails, the experiment is broken, not the hypothesis."
    },
    {
     "table": {
      "headers": [
       "Design feature",
       "What it protects against",
       "Example"
      ],
      "rows": [
       [
        "Control group",
        "Attributing to the treatment a change that would have happened anyway",
        "Patients get better over time even without a drug"
       ],
       [
        "Hold other variables constant",
        "Confounding: a second difference between groups",
        "Treatment plants also got more light"
       ],
       [
        "Random assignment",
        "Hidden differences between groups (age, health, genetics)",
        "Healthier volunteers choosing the new drug"
       ],
       [
        "Replication (large sample size)",
        "Chance results driven by a few unusual individuals",
        "One plant that happened to have a fungal infection"
       ],
       [
        "Placebo",
        "Effects of simply receiving a treatment",
        "Patients feel better because they took a pill"
       ],
       [
        "Blinding (single, double)",
        "Expectations of subjects or researchers biasing the result",
        "A researcher measuring tumors more generously in the drug group"
       ]
      ]
     }
    },
    {
     "p": "A <strong>confounding variable</strong> is a factor other than the independent variable that differs between groups and could explain the result. Confounds are the most common reason studies mislead. <strong>Replication</strong> means having many individuals (or plates, or plants) per group, so you can see natural variation and distinguish a real effect from chance; it also means other labs repeating the work. In medical studies, a <strong>placebo</strong> is an inactive treatment that looks like the real one, and a <strong>double-blind</strong> design means neither the subjects nor the researchers who interact with them know who received which treatment."
    },
    {
     "p": "<strong>A classic: why are chili peppers hot?</strong> Chili fruits contain <strong>capsaicin</strong>, the molecule that makes them burn. That is odd: plants usually want animals to eat their fruit, so the animals carry the seeds away. Joshua Tewksbury and Gary Nabhan proposed the <strong>directed deterrence hypothesis</strong>: capsaicin deters mammals, which grind seeds with their teeth and destroy them, but not birds, which swallow seeds whole and pass them intact, often far from the parent plant. (Birds lack the version of the pain receptor that responds to capsaicin.) They offered wild-caught cactus mice, pack rats, and curve-billed thrashers (birds) two kinds of fruit: hot fruit from a pungent chili and mild fruit from a closely related variety without capsaicin."
    },
    {
     "html": "<!--apv:b115u1-chili-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 352\" role=\"img\" aria-label=\"Grouped bar chart: mammals eat mild but avoid hot chili fruit; birds eat both\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Why are chili peppers hot? Feeding trials with mammals and birds</tspan></text><line x1=\"110\" y1=\"300\" x2=\"710\" y2=\"300\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"110\" y1=\"300\" x2=\"110\" y2=\"74\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"105\" y1=\"300\" x2=\"110\" y2=\"300\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"101\" y=\"304\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"101\" dy=\"0\">0</tspan></text><line x1=\"105\" y1=\"245\" x2=\"110\" y2=\"245\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"101\" y=\"249\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"101\" dy=\"0\">25</tspan></text><line x1=\"105\" y1=\"190\" x2=\"110\" y2=\"190\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"101\" y=\"194\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"101\" dy=\"0\">50</tspan></text><line x1=\"105\" y1=\"135\" x2=\"110\" y2=\"135\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"101\" y=\"139\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"101\" dy=\"0\">75</tspan></text><line x1=\"105\" y1=\"80\" x2=\"110\" y2=\"80\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"101\" y=\"84\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"101\" dy=\"0\">100</tspan></text><text x=\"64\" y=\"190\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\" transform=\"rotate(-90 64 190)\"><tspan x=\"64\" dy=\"0\">Fruit eaten (% of offered)</tspan></text><rect x=\"150\" y=\"113\" width=\"56\" height=\"187\" rx=\"3\" fill=\"#9bbbe0\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"178\" y1=\"93.2\" x2=\"178\" y2=\"132.8\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"93.2\" x2=\"186\" y2=\"93.2\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"170\" y1=\"132.8\" x2=\"186\" y2=\"132.8\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"212\" y=\"282.4\" width=\"56\" height=\"17.6\" rx=\"3\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"240\" y1=\"273.6\" x2=\"240\" y2=\"291.2\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"273.6\" x2=\"248\" y2=\"273.6\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"232\" y1=\"291.2\" x2=\"248\" y2=\"291.2\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"209\" y=\"320\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"209\" dy=\"0\">Pack rats</tspan></text><text x=\"209\" y=\"336\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"209\" dy=\"0\">(mammals)</tspan></text><rect x=\"340\" y=\"124\" width=\"56\" height=\"176\" rx=\"3\" fill=\"#9bbbe0\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"368\" y1=\"102\" x2=\"368\" y2=\"146\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"360\" y1=\"102\" x2=\"376\" y2=\"102\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"360\" y1=\"146\" x2=\"376\" y2=\"146\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"402\" y=\"289\" width=\"56\" height=\"11\" rx=\"3\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"430\" y1=\"282.4\" x2=\"430\" y2=\"295.6\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"422\" y1=\"282.4\" x2=\"438\" y2=\"282.4\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"422\" y1=\"295.6\" x2=\"438\" y2=\"295.6\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"399\" y=\"320\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"399\" dy=\"0\">Cactus mice</tspan></text><text x=\"399\" y=\"336\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"399\" dy=\"0\">(mammals)</tspan></text><rect x=\"530\" y=\"146\" width=\"56\" height=\"154\" rx=\"3\" fill=\"#9bbbe0\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"558\" y1=\"128.4\" x2=\"558\" y2=\"163.6\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"128.4\" x2=\"566\" y2=\"128.4\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"550\" y1=\"163.6\" x2=\"566\" y2=\"163.6\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><rect x=\"592\" y=\"141.6\" width=\"56\" height=\"158.4\" rx=\"3\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"620\" y1=\"121.8\" x2=\"620\" y2=\"161.4\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"612\" y1=\"121.8\" x2=\"628\" y2=\"121.8\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"612\" y1=\"161.4\" x2=\"628\" y2=\"161.4\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"589\" y=\"320\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"589\" dy=\"0\">Curve-billed thrashers</tspan></text><text x=\"589\" y=\"336\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"589\" dy=\"0\">(birds)</tspan></text><rect x=\"500\" y=\"50\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#9bbbe0\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"522\" y=\"61\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"522\" dy=\"0\">mild fruit (no capsaicin)</tspan></text><rect x=\"500\" y=\"70\" width=\"16\" height=\"12\" rx=\"2\" fill=\"#D2451E\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"522\" y=\"81\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"522\" dy=\"0\">hot fruit (capsaicin)</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Read the error bars first. For both mammals, the hot and mild bars are far apart and their error bars do not come close, so capsaicin strongly deters them. For the birds, the two bars overlap almost completely: capsaicin makes no difference. That supports the directed-deterrence hypothesis: chili fruit is defended against mammals, whose teeth crush the seeds, but not against birds, which pass the seeds intact and disperse them. Values are illustrative, drawn in the pattern Tewksbury and Nabhan reported in 2001.</p>\n  </div>\n<!--/apv:b115u1-chili-->"
    },
    {
     "p": "The mammals ate the mild fruit and largely refused the hot fruit; the birds ate both kinds at similar rates. In a related test, seeds that passed through the mice did not germinate, while seeds that passed through the birds did. Note the design: the mild fruit is the control, the type of fruit (with or without capsaicin) is the independent variable, the amount eaten is the dependent variable, and each animal species is tested separately with replicate individuals."
    },
    {
     "p": "<strong>Observational studies.</strong> Some questions cannot be tested by experiment for practical or ethical reasons (you cannot assign people to smoke for 30 years). Then scientists use <strong>observational studies</strong>, comparing groups that already differ. These can reveal a <strong>correlation</strong>, a tendency for two variables to change together, but a correlation alone cannot establish <strong>causation</strong>, because confounding variables may drive both."
    },
    {
     "html": "<!--apv:b115u1-correlation-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 330\" role=\"img\" aria-label=\"Scatter plot of ice cream sales against sunburns with a causal diagram showing weather as the confounding variable\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">A correlation is not a cause: look for the lurking variable</tspan></text><line x1=\"70\" y1=\"290\" x2=\"400\" y2=\"290\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"70\" y1=\"290\" x2=\"70\" y2=\"70\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"235\" y=\"320\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"235\" dy=\"0\">Ice cream sold (per week)</tspan></text><text x=\"44\" y=\"180\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\" transform=\"rotate(-90 44 180)\"><tspan x=\"44\" dy=\"0\">Sunburn clinic visits (per week)</tspan></text><circle cx=\"96.4\" cy=\"263.6\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"119.5\" cy=\"268\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"136\" cy=\"235\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"162.4\" cy=\"241.6\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"178.9\" cy=\"210.8\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"202\" cy=\"224\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"218.5\" cy=\"186.6\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"241.6\" cy=\"193.2\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"261.4\" cy=\"158\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"277.9\" cy=\"169\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"301\" cy=\"140.4\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"320.8\" cy=\"136\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"340.6\" cy=\"114\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><circle cx=\"367\" cy=\"100.8\" r=\"5.5\" fill=\"#E8734A\" stroke=\"#9c3f1a\" stroke-width=\"1\"/><line x1=\"83.2\" y1=\"276.8\" x2=\"383.5\" y2=\"92\" stroke=\"#002855\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6 4\"/><text x=\"89.8\" y=\"100.8\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#002855\"><tspan x=\"89.8\" dy=\"0\">strong positive</tspan></text><text x=\"89.8\" y=\"116.8\" text-anchor=\"start\" font-size=\"12\" font-weight=\"normal\" fill=\"#002855\"><tspan x=\"89.8\" dy=\"0\">correlation (r ≈ 0.97)</tspan></text><rect x=\"520\" y=\"60\" width=\"170\" height=\"50\" rx=\"10\" fill=\"#fbf3d9\" stroke=\"#C99700\" stroke-width=\"2\"/><text x=\"605\" y=\"82\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#8a6a00\"><tspan x=\"605\" dy=\"0\">Hot, sunny weather</tspan></text><text x=\"605\" y=\"99\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"605\" dy=\"0\">(confounding variable)</tspan></text><rect x=\"450\" y=\"200\" width=\"130\" height=\"50\" rx=\"10\" fill=\"#fff\" stroke=\"#E8734A\" stroke-width=\"2\"/><text x=\"515\" y=\"230\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"515\" dy=\"0\">Ice cream sales</tspan></text><rect x=\"610\" y=\"200\" width=\"130\" height=\"50\" rx=\"10\" fill=\"#fff\" stroke=\"#E8734A\" stroke-width=\"2\"/><text x=\"675\" y=\"230\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"675\" dy=\"0\">Sunburns</tspan></text><line x1=\"570\" y1=\"112\" x2=\"520\" y2=\"196\" stroke=\"#2E7D32\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ahg)\"/><line x1=\"640\" y1=\"112\" x2=\"675\" y2=\"196\" stroke=\"#2E7D32\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ahg)\"/><text x=\"514\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"514\" dy=\"0\">causes</tspan></text><text x=\"696\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"696\" dy=\"0\">causes</tspan></text><line x1=\"582\" y1=\"225\" x2=\"608\" y2=\"225\" stroke=\"#D2451E\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\"/><text x=\"595\" y=\"274\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"595\" dy=\"0\">no arrow here!</tspan></text><text x=\"595\" y=\"300\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"595\" dy=\"0\">Only an experiment (or ruling out</tspan></text><text x=\"595\" y=\"315\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"595\" dy=\"0\">confounders) can test cause.</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">A tight correlation can arise because a third variable drives both. Banning ice cream would not prevent a single sunburn. In biology the same trap appears constantly: coffee drinkers may show more heart disease because more of them smoke, not because of the coffee. Observational data generate hypotheses; controlled experiments test causes. Data are invented for illustration.</p>\n  </div>\n<!--/apv:b115u1-correlation-->"
    },
    {
     "skill": {
      "label": "Skill Builder: Dissect Any Experiment in Six Questions",
      "text": "<strong>1.</strong> What is the hypothesis? <strong>2.</strong> What is the independent variable (what did they change)? <strong>3.</strong> What is the dependent variable (what did they measure, in what units)? <strong>4.</strong> What is the control group, and is it identical except for the independent variable? <strong>5.</strong> What was held constant, and is there any confounding variable that differs between groups? <strong>6.</strong> How many replicates, and were subjects randomly assigned? Answer these six and you can critique any study the exam describes."
     }
    },
    {
     "worked": {
      "label": "Worked Example 1: Identify the Parts",
      "q": "A student tests whether caffeine increases the heart rate of <em>Daphnia</em> (water fleas). Ten <em>Daphnia</em> are placed in pond water with caffeine and ten in plain pond water, all at 20 °C. After 5 minutes, she counts heartbeats per minute under a microscope. Identify the independent variable, dependent variable, control group, and two controlled variables.",
      "a": "<strong>Independent variable:</strong> caffeine (present or absent). <strong>Dependent variable:</strong> heart rate (beats per minute). <strong>Control group:</strong> the ten <em>Daphnia</em> in plain pond water. <strong>Controlled variables:</strong> temperature (20 °C), water source, exposure time (5 minutes), counting method, and ideally the size and age of the animals. Improvement: assign individuals to groups at random and have the counter not know which group each animal came from (blinding), since counting rapid heartbeats involves judgment."
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Find the Flaw",
      "q": "A company tests a new fertilizer. It grows 30 tomato plants with the fertilizer in its sunny greenhouse and 30 without fertilizer in a shaded greenhouse. Fertilized plants produce 40% more fruit. The company concludes the fertilizer increases yield. Critique the design.",
      "a": "The groups differ in <strong>two</strong> ways: fertilizer and light. Light is a <strong>confounding variable</strong>, so the extra fruit could come from the sun, the fertilizer, or both. Fix: put both groups in the same greenhouse, randomly assign plants to positions (so neither group gets the sunny side), and keep water, soil, and plant variety identical. Then the only systematic difference is fertilizer, and a difference in yield can be attributed to it."
     }
    },
    {
     "worked": {
      "label": "Worked Example 3: Positive and Negative Controls",
      "q": "You test whether an extract from a soil fungus kills <em>Staphylococcus</em> bacteria on agar plates. Plate 1 gets the extract, plate 2 gets sterile water, plate 3 gets penicillin. Nothing grows on plates 1 and 3; plate 2 is covered with bacteria. What is each plate's role, and what would it mean if plate 3 had grown bacteria too?",
      "a": "Plate 1 is the <strong>treatment</strong>. Plate 2 is the <strong>negative control</strong>: it shows the bacteria grow normally without an antibiotic. Plate 3 is the <strong>positive control</strong>: penicillin is known to kill this strain, so it shows the assay can detect killing. Conclusion: the extract has antibacterial activity. If plate 3 had grown bacteria, the positive control would have failed: perhaps the strain is resistant or the plates were prepared wrongly. The experiment would then be uninterpretable, and you could not trust the result on plate 1 either. (This, by the way, is roughly how Fleming's penicillin story began: a fungus, <em>Penicillium</em>, killing staphylococci on a plate.)"
     }
    },
    {
     "trap": "<strong>Design traps.</strong> (1) Calling the control group \"the one where nothing happens\": it is the group that is <em>identical except</em> for the independent variable. (2) Swapping independent and dependent variables: the independent variable is what <em>you</em> set; the dependent variable is what you <em>measure</em>. (3) Concluding cause from correlation in an observational study. (4) Using one subject per group: without replication, one odd individual decides the result."
    },
    {
     "stick": "Remember <strong>\"I change, D depends\"</strong>: the Independent variable is the one I change; the Dependent variable depends on it. And a confounding variable is a stowaway: it sneaks into one group but not the other and quietly takes credit for the result."
    },
    {
     "exam": "BIOL 115 lists experimental design as a course objective, so expect scenario questions every exam: identify the independent and dependent variables, choose the best control, spot the confounding variable, decide whether a conclusion is justified. Matching items may pair terms (placebo, double-blind, positive control, negative control, replication) with definitions. True/false classics: \"A correlation shows that one variable causes the other\" (false)."
    },
    {
     "recap": [
      "Define independent, dependent, and controlled variables and identify them in a scenario.",
      "Explain the roles of negative and positive controls, placebos, and blinding.",
      "Explain why random assignment and replication matter.",
      "Distinguish an experiment from an observational study, and correlation from causation."
     ]
    }
   ]
  },
  {
   "id": "s17",
   "num": "1.7",
   "title": "Reading Graphs and Data: Axes, Error Bars, and Significance",
   "blocks": [
    {
     "p": "Biologists talk to each other in graphs. A good figure compresses months of work into something you can read in thirty seconds, if you know how to read it. BIOL 115 exams regularly hand you a figure and ask what it shows, so reading graphs is not optional. The goal of this section: never again stare at a graph hoping it will explain itself."
    },
    {
     "html": "<!--apv:b115u1-graph-anatomy-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 340\" role=\"img\" aria-label=\"Line graph of enzyme activity against temperature with labeled axes, optimum, and denaturation\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Anatomy of a scientific graph</tspan></text><line x1=\"120\" y1=\"290\" x2=\"480\" y2=\"290\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"290\" x2=\"120\" y2=\"80\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"120\" y1=\"290\" x2=\"120\" y2=\"295\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"120\" y=\"309\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"120\" dy=\"0\">0</tspan></text><line x1=\"192\" y1=\"290\" x2=\"192\" y2=\"295\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"192\" y=\"309\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"192\" dy=\"0\">10</tspan></text><line x1=\"264\" y1=\"290\" x2=\"264\" y2=\"295\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"264\" y=\"309\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"264\" dy=\"0\">20</tspan></text><line x1=\"336\" y1=\"290\" x2=\"336\" y2=\"295\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"336\" y=\"309\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"336\" dy=\"0\">30</tspan></text><line x1=\"408\" y1=\"290\" x2=\"408\" y2=\"295\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"408\" y=\"309\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"408\" dy=\"0\">40</tspan></text><line x1=\"480\" y1=\"290\" x2=\"480\" y2=\"295\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"480\" y=\"309\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"480\" dy=\"0\">50</tspan></text><line x1=\"115\" y1=\"290\" x2=\"120\" y2=\"290\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"111\" y=\"294\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">0</tspan></text><line x1=\"115\" y1=\"237.5\" x2=\"120\" y2=\"237.5\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"111\" y=\"241.5\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">25</tspan></text><line x1=\"115\" y1=\"185\" x2=\"120\" y2=\"185\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"111\" y=\"189\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">50</tspan></text><line x1=\"115\" y1=\"132.5\" x2=\"120\" y2=\"132.5\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"111\" y=\"136.5\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">75</tspan></text><line x1=\"115\" y1=\"80\" x2=\"120\" y2=\"80\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"111\" y=\"84\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"111\" dy=\"0\">100</tspan></text><text x=\"300\" y=\"330\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"300\" dy=\"0\">Temperature (°C)</tspan></text><text x=\"76\" y=\"185\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#D2451E\" transform=\"rotate(-90 76 185)\"><tspan x=\"76\" dy=\"0\">Enzyme activity (% of max)</tspan></text><path d=\"M 156 264.8 L 192 243.8 L 228 214.4 L 264 180.8 L 300 147.2 L 336 113.6 L 372 86.30000000000001 L 408 122 L 444 216.5 L 480 273.2\" fill=\"none\" stroke=\"#0F7C86\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"156\" cy=\"264.8\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"192\" cy=\"243.8\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"228\" cy=\"214.4\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"264\" cy=\"180.8\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"300\" cy=\"147.2\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"336\" cy=\"113.6\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"372\" cy=\"86.3\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"408\" cy=\"122\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"444\" cy=\"216.5\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"480\" cy=\"273.2\" r=\"5\" fill=\"#0F7C86\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"372\" y1=\"86.3\" x2=\"520\" y2=\"70\" stroke=\"#7A3FB8\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><text x=\"524\" y=\"74\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#7A3FB8\"><tspan x=\"524\" dy=\"0\">peak = optimum (about 35 °C)</tspan></text><line x1=\"444\" y1=\"216.5\" x2=\"520\" y2=\"150\" stroke=\"#7A3FB8\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><text x=\"524\" y=\"154\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#7A3FB8\"><tspan x=\"524\" dy=\"0\">steep fall: the protein denatures</tspan></text><text x=\"524\" y=\"214\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#2E6BC6\"><tspan x=\"524\" dy=\"0\">x-axis: INDEPENDENT variable</tspan></text><text x=\"524\" y=\"230\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"524\" dy=\"0\">(what the experimenter set)</tspan></text><text x=\"524\" y=\"256\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"524\" dy=\"0\">y-axis: DEPENDENT variable</tspan></text><text x=\"524\" y=\"272\" text-anchor=\"start\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#666\"><tspan x=\"524\" dy=\"0\">(what was measured)</tspan></text><text x=\"524\" y=\"298\" text-anchor=\"start\" font-size=\"12\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"524\" dy=\"0\">Both axes: a label AND units</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Read every graph in the same order: (1) what is on the x-axis (the independent variable, with units), (2) what is on the y-axis (the dependent variable, with units), (3) the overall trend, (4) the special points: peaks, plateaus, crossings. Here activity rises with temperature, peaks at the optimum, then crashes as heat unfolds the enzyme. Data are illustrative.</p>\n  </div>\n<!--/apv:b115u1-graph-anatomy-->"
    },
    {
     "p": "<strong>The conventions.</strong> The <strong>independent variable</strong> goes on the <strong>x-axis</strong> (horizontal), and the <strong>dependent variable</strong> goes on the <strong>y-axis</strong> (vertical). Each axis has a label <em>and</em> units. The choice of graph type depends on the kind of independent variable. If it is a <strong>category</strong> (fruit type, species, treatment group), use a <strong>bar chart</strong>. If it is a <strong>continuous number</strong> (temperature, time, dose), use a <strong>scatter plot</strong> or a <strong>line graph</strong>. To show how a single variable is distributed in a population (how many finches have each beak depth), use a <strong>histogram</strong>."
    },
    {
     "table": {
      "headers": [
       "Graph type",
       "Use it when",
       "Example in this unit"
      ],
      "rows": [
       [
        "Bar chart",
        "The independent variable is a category; compare means between groups",
        "Fruit eaten: hot vs mild, by animal (chili figure)"
       ],
       [
        "Scatter plot",
        "Both variables are continuous; look for a relationship or correlation",
        "Offspring vs parent beak depth (finch figure)"
       ],
       [
        "Line graph",
        "Continuous independent variable, often time or a dose; show a trend",
        "Enzyme activity vs temperature"
       ],
       [
        "Histogram",
        "Show how many individuals fall in each range of one variable",
        "Number of birds at each beak depth"
       ]
      ]
     }
    },
    {
     "p": "<strong>Variation and uncertainty.</strong> Biological measurements vary: no two finches have identical beaks. So data are usually summarized by a <strong>mean</strong> (average) and a measure of spread. The <strong>standard deviation</strong> describes how spread out individual measurements are. The <strong>standard error</strong> describes how precisely the sample mean estimates the true population mean; it shrinks as the sample size grows. A <strong>95% confidence interval</strong> is a range constructed so that, in 95% of repeated samples, it would contain the true mean. Graphs show these as <strong>error bars</strong>. Always read the figure legend to find out which one the bars represent."
    },
    {
     "html": "<!--apv:b115u1-errorbars-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 366\" role=\"img\" aria-label=\"Two bar charts comparing a control and a treatment, one with overlapping error bars and one with separated error bars\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Error bars: is the difference real?</tspan></text><line x1=\"80\" y1=\"270\" x2=\"360\" y2=\"270\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"80\" y1=\"270\" x2=\"80\" y2=\"76\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"75\" y1=\"270\" x2=\"80\" y2=\"270\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"71\" y=\"274\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"71\" dy=\"0\">0</tspan></text><line x1=\"75\" y1=\"175\" x2=\"80\" y2=\"175\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"71\" y=\"179\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"71\" dy=\"0\">50</tspan></text><line x1=\"75\" y1=\"80\" x2=\"80\" y2=\"80\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"71\" y=\"84\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"71\" dy=\"0\">100</tspan></text><rect x=\"120\" y=\"165.5\" width=\"70\" height=\"104.5\" rx=\"3\" fill=\"#9bbbe0\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"155\" y1=\"138.9\" x2=\"155\" y2=\"192.1\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"138.9\" x2=\"165\" y2=\"138.9\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"145\" y1=\"192.1\" x2=\"165\" y2=\"192.1\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"250\" y=\"146.5\" width=\"70\" height=\"123.5\" rx=\"3\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"285\" y1=\"118\" x2=\"285\" y2=\"175\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"275\" y1=\"118\" x2=\"295\" y2=\"118\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"275\" y1=\"175\" x2=\"295\" y2=\"175\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"155\" y=\"290\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"155\" dy=\"0\">control</tspan></text><text x=\"285\" y=\"290\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"285\" dy=\"0\">treatment</tspan></text><line x1=\"90\" y1=\"138.9\" x2=\"350\" y2=\"138.9\" stroke=\"#666\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><text x=\"220\" y=\"56\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"220\" dy=\"0\">A: bars overlap a lot</tspan></text><text x=\"220\" y=\"318\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#D2451E\"><tspan x=\"220\" dy=\"0\">No evidence of a real difference</tspan></text><line x1=\"430\" y1=\"270\" x2=\"710\" y2=\"270\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"430\" y1=\"270\" x2=\"430\" y2=\"76\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"425\" y1=\"270\" x2=\"430\" y2=\"270\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"421\" y=\"274\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"421\" dy=\"0\">0</tspan></text><line x1=\"425\" y1=\"175\" x2=\"430\" y2=\"175\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"421\" y=\"179\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"421\" dy=\"0\">50</tspan></text><line x1=\"425\" y1=\"80\" x2=\"430\" y2=\"80\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"421\" y=\"84\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"421\" dy=\"0\">100</tspan></text><rect x=\"470\" y=\"194\" width=\"70\" height=\"76\" rx=\"3\" fill=\"#9bbbe0\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"505\" y1=\"182.6\" x2=\"505\" y2=\"205.4\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"495\" y1=\"182.6\" x2=\"515\" y2=\"182.6\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"495\" y1=\"205.4\" x2=\"515\" y2=\"205.4\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><rect x=\"600\" y=\"118\" width=\"70\" height=\"152\" rx=\"3\" fill=\"#E8734A\" stroke=\"none\" stroke-width=\"1.5\"/><line x1=\"635\" y1=\"104.7\" x2=\"635\" y2=\"131.3\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"625\" y1=\"104.7\" x2=\"645\" y2=\"104.7\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"625\" y1=\"131.3\" x2=\"645\" y2=\"131.3\" stroke=\"#232323\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><text x=\"505\" y=\"290\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"505\" dy=\"0\">control</tspan></text><text x=\"635\" y=\"290\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"635\" dy=\"0\">treatment</tspan></text><line x1=\"440\" y1=\"182.6\" x2=\"700\" y2=\"182.6\" stroke=\"#666\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-dasharray=\"3 3\"/><text x=\"570\" y=\"56\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"570\" dy=\"0\">B: bars far apart</tspan></text><text x=\"570\" y=\"318\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#2E7D32\"><tspan x=\"570\" dy=\"0\">Strong evidence of a real difference</tspan></text><text x=\"380\" y=\"350\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">Each bar is a mean; each error bar shows how uncertain that mean is (here, a 95% confidence interval).</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">Means alone can mislead: in panel A the treatment mean is higher, but the uncertainty around each mean is so large that the difference could be chance. In panel B the 95% confidence intervals do not overlap at all, so a real difference is very likely (statistically significant). Rule of thumb: widely separated 95% CI bars mean a significant difference; heavily overlapping bars mean the data cannot tell. Overlap is only a rough guide, so the formal test (a P value) decides close cases.</p>\n  </div>\n<!--/apv:b115u1-errorbars-->"
    },
    {
     "p": "<strong>Statistical significance.</strong> To decide whether a difference between groups is real or could be chance, scientists use a statistical test that produces a <strong>P value</strong>: the probability of getting a difference at least as large as the one observed <em>if the null hypothesis were true</em> (if there were really no effect). By convention, P &lt; 0.05 is called <strong>statistically significant</strong>: a difference that large would arise by chance less than 5% of the time if there were no real effect, so the null hypothesis is rejected. A P value is not the probability that the hypothesis is true, and \"significant\" does not mean \"large\" or \"important\"; a tiny effect can be significant in a huge sample."
    },
    {
     "html": "<!--apv:b115u1-loggrowth-->\n  <div class=\"diagram\">\n    <svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 760 364\" role=\"img\" aria-label=\"Bacterial growth from 1 to 512 cells plotted on a linear and on a logarithmic axis\" style=\"width:100%;max-width:760px;height:auto;display:block;margin:0 auto;background:#fff;border:1px solid #ECEAE3;border-radius:10px;font-family:'Nunito','Helvetica Neue',Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#232323\"/></marker><marker id=\"ahr\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#D2451E\"/></marker><marker id=\"ahb\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E6BC6\"/></marker><marker id=\"ahg\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#2E7D32\"/></marker><marker id=\"aho\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"#E8734A\"/></marker></defs><text x=\"380\" y=\"26\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"380\" dy=\"0\">Same data, two y-axes: E. coli doubling every 20 minutes</tspan></text><line x1=\"90\" y1=\"280\" x2=\"370\" y2=\"280\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"280\" x2=\"90\" y2=\"66\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"90\" y1=\"280\" x2=\"90\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"90\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"90\" dy=\"0\">0</tspan></text><line x1=\"183.3\" y1=\"280\" x2=\"183.3\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"183.3\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"183.3\" dy=\"0\">60</tspan></text><line x1=\"276.7\" y1=\"280\" x2=\"276.7\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"276.7\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"276.7\" dy=\"0\">120</tspan></text><line x1=\"370\" y1=\"280\" x2=\"370\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"370\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"370\" dy=\"0\">180</tspan></text><line x1=\"85\" y1=\"280\" x2=\"90\" y2=\"280\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"81\" y=\"284\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"81\" dy=\"0\">0</tspan></text><line x1=\"85\" y1=\"227.5\" x2=\"90\" y2=\"227.5\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"81\" y=\"231.5\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"81\" dy=\"0\">128</tspan></text><line x1=\"85\" y1=\"175\" x2=\"90\" y2=\"175\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"81\" y=\"179\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"81\" dy=\"0\">256</tspan></text><line x1=\"85\" y1=\"122.5\" x2=\"90\" y2=\"122.5\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"81\" y=\"126.5\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"81\" dy=\"0\">384</tspan></text><line x1=\"85\" y1=\"70\" x2=\"90\" y2=\"70\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"81\" y=\"74\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"81\" dy=\"0\">512</tspan></text><path d=\"M 90.0 279.6 L 121.1 279.2 L 152.2 278.4 L 183.3 276.7 L 214.4 273.4 L 245.6 266.9 L 276.7 253.8 L 307.8 227.5 L 338.9 175.0 L 370.0 70.0\" fill=\"none\" stroke=\"#7A3FB8\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"90\" cy=\"279.6\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"121.1\" cy=\"279.2\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"152.2\" cy=\"278.4\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"183.3\" cy=\"276.7\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"214.4\" cy=\"273.4\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"245.6\" cy=\"266.9\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"276.7\" cy=\"253.8\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"307.8\" cy=\"227.5\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"338.9\" cy=\"175\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"370\" cy=\"70\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"230\" y=\"320\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"230\" dy=\"0\">Time (minutes)</tspan></text><text x=\"230\" y=\"58\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"230\" dy=\"0\">Linear axis: a hockey stick</tspan></text><text x=\"44\" y=\"175\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\" transform=\"rotate(-90 44 175)\"><tspan x=\"44\" dy=\"0\">Number of cells</tspan></text><line x1=\"450\" y1=\"280\" x2=\"730\" y2=\"280\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"450\" y1=\"280\" x2=\"450\" y2=\"66\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"450\" y1=\"280\" x2=\"450\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"450\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"450\" dy=\"0\">0</tspan></text><line x1=\"543.3\" y1=\"280\" x2=\"543.3\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"543.3\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"543.3\" dy=\"0\">60</tspan></text><line x1=\"636.7\" y1=\"280\" x2=\"636.7\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"636.7\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"636.7\" dy=\"0\">120</tspan></text><line x1=\"730\" y1=\"280\" x2=\"730\" y2=\"285\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"730\" y=\"299\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"730\" dy=\"0\">180</tspan></text><line x1=\"445\" y1=\"280\" x2=\"450\" y2=\"280\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"284\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">1</tspan></text><line x1=\"445\" y1=\"233.3\" x2=\"450\" y2=\"233.3\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"237.3\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">4</tspan></text><line x1=\"445\" y1=\"186.7\" x2=\"450\" y2=\"186.7\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"190.7\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">16</tspan></text><line x1=\"445\" y1=\"140\" x2=\"450\" y2=\"140\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"144\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">64</tspan></text><line x1=\"445\" y1=\"93.3\" x2=\"450\" y2=\"93.3\" stroke=\"#232323\" stroke-width=\"2\" stroke-linecap=\"round\"/><text x=\"441\" y=\"97.3\" text-anchor=\"end\" font-size=\"11.5\" font-weight=\"normal\" fill=\"#232323\"><tspan x=\"441\" dy=\"0\">256</tspan></text><path d=\"M 450.0 280.0 L 481.1 256.7 L 512.2 233.3 L 543.3 210.0 L 574.4 186.7 L 605.6 163.3 L 636.7 140.0 L 667.8 116.7 L 698.9 93.3 L 730.0 70.0\" fill=\"none\" stroke=\"#7A3FB8\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"450\" cy=\"280\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"481.1\" cy=\"256.7\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"512.2\" cy=\"233.3\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"543.3\" cy=\"210\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"574.4\" cy=\"186.7\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"605.6\" cy=\"163.3\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"636.7\" cy=\"140\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"667.8\" cy=\"116.7\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"698.9\" cy=\"93.3\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><circle cx=\"730\" cy=\"70\" r=\"4.5\" fill=\"#7A3FB8\" stroke=\"none\" stroke-width=\"1.5\"/><text x=\"590\" y=\"320\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"590\" dy=\"0\">Time (minutes)</tspan></text><text x=\"590\" y=\"58\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"bold\" fill=\"#232323\"><tspan x=\"590\" dy=\"0\">Log axis: a straight line</tspan></text><text x=\"404\" y=\"175\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#232323\" transform=\"rotate(-90 404 175)\"><tspan x=\"404\" dy=\"0\">Number of cells</tspan></text><text x=\"380\" y=\"348\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"normal\" fill=\"#666\" font-style=\"italic\"><tspan x=\"380\" dy=\"0\">On a log scale, equal distances mean equal multiples (×4 per gridline here), so constant doubling plots as a line.</tspan></text></svg>\n    <p class=\"diagram-caption\" style=\"text-align:center; font-size:0.9em; color:#666; margin-top:8px;\">One cell doubling every 20 minutes becomes 512 cells in 3 hours (9 doublings, 2⁹ = 512). On the linear axis, the first hour looks like nothing is happening; on the log axis every doubling gets the same rise, so steady exponential growth is a straight line and a change in growth rate shows up as a bend. Check the axis before you interpret the shape.</p>\n  </div>\n<!--/apv:b115u1-loggrowth-->"
    },
    {
     "p": "<strong>Watch the axes.</strong> A <strong>logarithmic scale</strong> spaces values by multiples (1, 10, 100, 1,000) rather than by equal additions. Biologists use it for things that span many orders of magnitude (cell numbers, sizes, concentrations) and for exponential growth, which becomes a straight line. Also check whether the y-axis starts at zero: a truncated axis can make a 2% difference look enormous."
    },
    {
     "skill": {
      "label": "Skill Builder: Read Any Figure in Five Steps",
      "text": "<strong>Step 1. Title and legend:</strong> what was the experiment, and what do the bars, symbols, and error bars represent? <strong>Step 2. Axes:</strong> what is the independent variable (x) and the dependent variable (y), with units? Is either axis logarithmic or truncated? <strong>Step 3. Controls:</strong> find the control group or baseline. <strong>Step 4. The pattern:</strong> describe the trend or the difference in one sentence, with numbers (\"mammals ate about 80% of mild fruit but under 10% of hot fruit\"). <strong>Step 5. The conclusion:</strong> does the pattern support or reject the hypothesis? Are the error bars small enough to trust the difference? Don't claim more than the data show."
     }
    },
    {
     "worked": {
      "label": "Worked Example 1: Read the Chili Figure",
      "q": "Using the chili feeding figure, write one sentence of results and one sentence of conclusion. Do the data support the directed deterrence hypothesis?",
      "a": "<strong>Results:</strong> pack rats and cactus mice ate roughly 80 to 85% of mild fruit but under 10% of hot fruit, with non-overlapping error bars; curve-billed thrashers ate about 70% of both types. <strong>Conclusion:</strong> capsaicin strongly deters the mammals tested but does not deter the bird, which <strong>supports</strong> the directed deterrence hypothesis (it does not prove it; for example, more species would need testing). Notice the structure: results describe what was measured; conclusions interpret it in terms of the hypothesis."
     }
    },
    {
     "worked": {
      "label": "Worked Example 2: Choose the Graph",
      "q": "You measure (a) the mean height of plants grown under red, blue, and green light; (b) the oxygen produced by a plant at 10 different light intensities; (c) the lengths of 200 tadpoles in one pond. Which graph type for each, and what goes on each axis?",
      "a": "(a) <strong>Bar chart</strong>: light color (categories) on x, mean height (cm) with error bars on y. (b) <strong>Scatter plot or line graph</strong>: light intensity (a continuous independent variable, with units) on x, O₂ produced (for example, µmol per hour) on y. (c) <strong>Histogram</strong>: length ranges (bins) on x, number of tadpoles on y. The deciding question is always: is the independent variable a category or a number?"
     }
    },
    {
     "worked": {
      "label": "Worked Example 3: Interpret a P Value",
      "q": "A drug trial reports that the drug lowered systolic blood pressure by an average of 1 mmHg more than placebo, P = 0.01, in 20,000 patients. A second trial of a different drug reports a 12 mmHg greater drop, P = 0.20, in 30 patients. Interpret each.",
      "a": "Trial 1: the difference is <strong>statistically significant</strong> (P &lt; 0.05), so it is unlikely to be chance, but a 1 mmHg drop is too small to matter clinically. Significant does not mean important. Trial 2: the effect looks large, but with only 30 patients the result is <strong>not significant</strong>; a difference this large could arise by chance 20% of the time if the drug did nothing. The right conclusion is not \"the drug doesn't work\" but \"this study cannot tell; test more patients.\" Sample size drives both outcomes."
     }
    },
    {
     "trap": "<strong>Data traps.</strong> (1) Treating means without error bars as conclusive. (2) Thinking overlapping error bars always mean \"no difference\" and non-overlapping always mean \"significant\": it depends on what the bars show, so it is a rough guide; the statistical test decides. (3) Reading a P value as the probability that the hypothesis is true. (4) Ignoring a log axis or a y-axis that does not start at zero. (5) Writing conclusions that go beyond the data (\"capsaicin evolved to deter all mammals everywhere\")."
    },
    {
     "stick": "Think of error bars as each mean's personal space. If two means stand far apart with lots of room between their bubbles, they are clearly different people. If their bubbles overlap a lot, you can't tell whether they're two people or one person seen twice."
    },
    {
     "exam": "Figure questions are a stated course objective. Expect a bar chart, scatter plot, or line graph with questions like \"Which conclusion is supported by the data?\", \"Which variable is independent?\", or \"What would the graph look like if...?\" Correct answers stay within the data; distractors overreach (\"proves\"), reverse cause and effect, or ignore error bars. Memorize: x = independent, y = dependent; bar for categories, scatter or line for continuous data, histogram for distributions; P &lt; 0.05 means statistically significant."
    },
    {
     "recap": [
      "Place the independent and dependent variables on the correct axes and choose the right graph type.",
      "Explain what means, standard deviation, standard error, and confidence-interval error bars show.",
      "Define a P value and statistical significance, and explain why significant does not mean important.",
      "Read a logarithmic axis and recognize exponential growth."
     ]
    }
   ]
  },
  {
   "id": "s18",
   "num": "1.8",
   "title": "Unit 1 Exam Prep: What WVU Will Ask",
   "blocks": [
    {
     "p": "Unit 1 is the foundation of Exam 1 (estimated to cover Units 1 to 6), and its experimental-design skills come back on every exam after that. Use this section in the pre-test week: recite the Know These Cold list, do the warm-ups with the answers hidden, then do the practice set and the multiple-choice questions."
    },
    {
     "know": [
      "Freeman's five attributes of life: <strong>energy, cells, information, replication, evolution</strong>. Viruses lack cells and their own metabolism, so they sit outside (or at the edge of) life.",
      "Levels of organization: molecule → organelle → cell → tissue → organ → organ system → organism → population (one species) → community (all species) → ecosystem (community + environment) → biosphere. Emergent properties appear at higher levels.",
      "Cell theory: <strong>all organisms are made of cells; all cells come from preexisting cells</strong>. Hooke named cells (1665, cork); Leeuwenhoek saw living microbes; Schleiden and Schwann: plants and animals are made of cells; Virchow: <em>omnis cellula e cellula</em>; Pasteur's swan-necked flasks refuted spontaneous generation.",
      "Prokaryotic cells (Bacteria, Archaea): no nucleus, about 1 to 5 µm. Eukaryotic cells: nucleus and membrane-bound organelles, about 10 to 100 µm. 1 mm = 1,000 µm; 1 µm = 1,000 nm.",
      "A theory has a <strong>pattern</strong> (what is observed) and a <strong>process</strong> (the mechanism).",
      "Evolution: change in heritable traits of a population over time. Natural selection requires <strong>variation, heritability, overproduction, and differential reproductive success</strong>. Darwin and Wallace, 1858; <em>Origin of Species</em>, 1859.",
      "Fitness = reproductive success relative to others. Adaptation = heritable trait that increases fitness in an environment. Populations evolve; individuals do not. Selection acts only on existing variation.",
      "Phylogenetic tree: root, branches, nodes (common ancestors), tips, sister groups, clade (monophyletic: ancestor + all descendants), outgroup. Read relationships from nodes, never from tip order.",
      "Woese: small-subunit rRNA (16S/18S) sequences reveal relationships; more similar sequences mean a more recent common ancestor. Three domains: Bacteria, Archaea, Eukarya; Archaea are closer relatives of Eukarya.",
      "Taxonomic ranks: Domain, Kingdom, Phylum, Class, Order, Family, Genus, Species. Binomial: <em>Homo sapiens</em> (genus capitalized, both italic).",
      "Hypothesis = testable, falsifiable explanation; prediction = expected result if the hypothesis is true; null hypothesis = no effect; theory = broad, well-supported explanation. Hypotheses are supported or rejected, never proven.",
      "Independent variable (changed, x-axis), dependent variable (measured, y-axis), controlled variables (kept constant), control group, positive and negative controls, placebo, blinding, random assignment, replication, confounding variable.",
      "Correlation does not establish causation. Bar chart for categories; scatter or line for continuous data; histogram for distributions. P &lt; 0.05 = statistically significant (not the same as important)."
     ]
    },
    {
     "table": {
      "headers": [
       "Rank",
       "Most-tested question type",
       "One-line strategy"
      ],
      "rows": [
       [
        "1",
        "Identify the parts of a described experiment (independent and dependent variables, control, constants)",
        "Ask: what did they change, what did they measure, which group lacks only the change?"
       ],
       [
        "2",
        "Natural selection scenarios and misconceptions (true/false)",
        "Check the four conditions; reject any answer where individuals change or need drives the trait."
       ],
       [
        "3",
        "Read a phylogenetic tree",
        "Trace both taxa back to their most recent common ancestor; ignore tip order."
       ],
       [
        "4",
        "Interpret a graph or data table",
        "Axes, units, control, pattern, then a conclusion that stays inside the data."
       ],
       [
        "5",
        "Matching vocabulary (hypothesis, prediction, theory; levels of organization; scientists and contributions)",
        "Learn the exact definitions and one example of each."
       ],
       [
        "6",
        "Attributes of life and edge cases (viruses, prions)",
        "Run all five attributes; name the one that is missing."
       ],
       [
        "7",
        "Three domains and taxonomy",
        "Nucleus or not; Archaea are closer to Eukarya; DKPCOFGS."
       ]
      ]
     }
    },
    {
     "worked": {
      "label": "Warm-Up 1 (True/False)",
      "q": "Mark each true or false and correct the false ones. (a) A hypothesis that is supported by an experiment has been proven. (b) Archaea and Bacteria are both prokaryotic. (c) In natural selection, individuals develop the traits they need to survive. (d) The dependent variable is plotted on the y-axis. (e) Viruses are made of cells.",
      "a": "(a) <strong>False</strong>: it is supported, never proven. (b) <strong>True</strong>. (c) <strong>False</strong>: selection acts on traits individuals already have; populations change. (d) <strong>True</strong>. (e) <strong>False</strong>: viruses are not cells (genetic material in a protein coat)."
     }
    },
    {
     "worked": {
      "label": "Warm-Up 2 (Matching)",
      "q": "Match each scientist to a contribution: (1) Robert Hooke, (2) Rudolf Virchow, (3) Louis Pasteur, (4) Carl Woese, (5) Charles Darwin. Contributions: (A) three domains from rRNA sequences; (B) natural selection; (C) named cells after viewing cork; (D) every cell from a cell; (E) swan-necked flask experiment.",
      "a": "(1) Hooke → <strong>C</strong>; (2) Virchow → <strong>D</strong>; (3) Pasteur → <strong>E</strong>; (4) Woese → <strong>A</strong>; (5) Darwin → <strong>B</strong> (with Wallace, independently)."
     }
    },
    {
     "worked": {
      "label": "Warm-Up 3 (Experiment)",
      "q": "Researchers test whether a soil bacterium protects bean plants from a fungal disease. Forty seedlings are randomly assigned: 20 are watered with the bacterium in sterile broth, 20 with sterile broth alone. All are then exposed to the fungus. After 3 weeks, 4 of the treated and 15 of the untreated plants are diseased. Identify the independent variable, dependent variable, and control, and state the conclusion.",
      "a": "Independent variable: <strong>presence of the bacterium</strong>. Dependent variable: <strong>number (or percentage) of diseased plants</strong>. Control: <strong>the 20 seedlings given sterile broth alone</strong> (same broth, same handling, no bacterium). Results: 20% vs 75% diseased. Conclusion: the data <strong>support</strong> the hypothesis that the bacterium protects against the disease; a statistical test would confirm the difference is unlikely to be chance, and a replicate experiment would strengthen it."
     }
    },
    {
     "worked": {
      "label": "Warm-Up 4 (Tree)",
      "q": "On a tree, lizards branch off first; then platypuses; then kangaroos; then mice and humans join at the most recent node. Which is the outgroup, which two are sister taxa, and is a kangaroo more closely related to a mouse or to a platypus?",
      "a": "Outgroup: <strong>lizard</strong>. Sister taxa: <strong>mouse and human</strong>. The kangaroo shares a more recent common ancestor with the mouse (the node uniting kangaroo, mouse, and human) than with the platypus, so the kangaroo is <strong>more closely related to the mouse</strong>."
     }
    },
    {
     "worked": {
      "label": "Warm-Up 5 (Multiple Choice)",
      "q": "Which observation would most directly show that a trait is heritable? (a) Individuals in the population differ in the trait. (b) Offspring resemble their parents in the trait more than they resemble unrelated individuals. (c) Individuals with the trait survive a drought better. (d) The trait is found in many species.",
      "a": "<strong>(b)</strong>. Heritability means the trait passes from parents to offspring, which shows up as parent-offspring resemblance (like the finch scatter plot). (a) is variation, (c) is differential survival, and (d) says nothing about inheritance within a population."
     }
    },
    {
     "worked": {
      "label": "Warm-Up 6 (Data)",
      "q": "Mean fruit eaten (± 95% confidence interval): mice, mild 80 ± 9%, hot 5 ± 3%; thrashers, mild 70 ± 8%, hot 72 ± 9%. Which statement is supported? (a) Capsaicin deters mice but not thrashers. (b) Capsaicin deters both. (c) Thrashers prefer hot fruit. (d) Capsaicin evolved to deter all mammals.",
      "a": "<strong>(a)</strong>. Mouse intervals are far apart; thrasher intervals overlap almost completely. (c) overreaches: 72 vs 70 with overlapping intervals shows no preference. (d) generalizes beyond the species tested."
     }
    },
    {
     "trap": "<strong>The three most common point-losing mistakes in Unit 1.</strong> (1) <strong>Proof language and definitions:</strong> saying a hypothesis was proven, calling a theory a guess, or swapping hypothesis and prediction. (2) <strong>Lamarckian thinking about evolution:</strong> individuals changing because they need to, or a drug creating resistance. (3) <strong>Misreading figures:</strong> relatedness read from tip order on a tree, independent and dependent variables swapped, or a conclusion that ignores error bars and controls."
    },
    {
     "exam": "This unit's facts (attributes of life, cell theory, the three domains, taxonomy) are easy points on Exam 1 if you know the exact words. Its skills (designing experiments, reading trees and graphs) are tested on every exam, because every later unit is built from experiments. Do the warm-ups and the practice set closed-book, then mix this unit's MCQs with Unit 2."
    },
    {
     "recap": [
      "Recite the Know These Cold list from memory.",
      "Do all six warm-ups with the answers hidden, then the practice set and the MCQs."
     ]
    }
   ]
  }
 ],
 "practice": [
  [
   "List Freeman's five attributes of life and explain which ones a virus lacks.",
   "Energy, cells, information, replication, evolution. A virus has information and evolves, but it is not a cell, has no metabolism of its own (no energy attribute), and cannot replicate outside a host cell."
  ],
  [
   "State the two parts of the cell theory and identify which is the pattern and which is the process.",
   "<strong>Pattern:</strong> all organisms are made of cells. <strong>Process:</strong> all cells come from preexisting cells (by division)."
  ],
  [
   "Explain why Pasteur's swan-necked flask was a better test of spontaneous generation than a sealed flask.",
   "A sealed flask blocks air, and supporters of spontaneous generation claimed air was required. The swan neck let air in but trapped dust and microbes in the bend, so the only difference between intact and broken flasks was whether preexisting cells could reach the broth."
  ],
  [
   "Order from smallest to largest: tissue, population, organelle, ecosystem, organ, cell, community, organism.",
   "Organelle, cell, tissue, organ, organism, population, community, ecosystem."
  ],
  [
   "Convert: an E. coli cell is 2 µm long. How many nanometers is that, and how many would fit end to end across 1 mm?",
   "2 µm = <strong>2,000 nm</strong>. 1 mm = 1,000 µm, so 1,000 / 2 = <strong>500 cells</strong>."
  ],
  [
   "List the four conditions for natural selection and apply them to rifampin-resistant tuberculosis.",
   "<strong>Variation:</strong> some bacteria carry rpoB mutations that reduce rifampin binding. <strong>Heritability:</strong> daughter cells inherit the mutation. <strong>Overproduction:</strong> billions of bacteria are produced, more than can survive treatment. <strong>Differential success:</strong> under rifampin, resistant cells survive and divide while susceptible cells die. Result: the population becomes resistant."
  ],
  [
   "Correct this statement: \"Giraffes stretched their necks to reach high leaves, and their offspring inherited longer necks.\"",
   "Traits acquired during life are not inherited. Correct version: giraffes varied in neck length because of genetic differences; in environments where long necks gave a survival or mating advantage, longer-necked giraffes left more offspring, so the population's average neck length increased over generations."
  ],
  [
   "Define fitness and explain why a smaller, weaker animal can have higher fitness than a larger one.",
   "Fitness is the ability to produce surviving, fertile offspring relative to others in the population. If the smaller animal leaves more surviving offspring (for example, because it needs less food in a drought), its fitness is higher regardless of size or strength."
  ],
  [
   "On a tree, Archaea and Eukarya share a node that does not include Bacteria. Is \"prokaryotes\" a monophyletic group? Explain.",
   "<strong>No.</strong> The most recent common ancestor of Bacteria and Archaea is the root, which is also the ancestor of Eukarya. A group containing Bacteria and Archaea but not Eukarya leaves out descendants of that ancestor, so it is paraphyletic."
  ],
  [
   "Why is small-subunit rRNA a good molecule for building the tree of life?",
   "It is present in every cell, its essential function keeps it conserved enough to align across distant organisms, and it changes slowly enough that the number of differences reflects time since two lineages diverged."
  ],
  [
   "Write the full classification of humans from domain to species, and write the species name correctly.",
   "Eukarya, Animalia, Chordata, Mammalia, Primates, Hominidae, <em>Homo</em>, <em>Homo sapiens</em> (genus capitalized, species epithet lowercase, both italic)."
  ],
  [
   "For the ant stilts experiment, give the hypothesis, null hypothesis, independent variable, dependent variable, control, and the prediction for each treatment.",
   "Hypothesis: ants count steps. Null: stride length does not affect distance judged. Independent variable: leg length (normal, stilts, stumps). Dependent variable: distance walked before searching. Control: ants with normal legs. Predictions: stilts overshoot 10 m, stumps fall short, normal about 10 m."
  ],
  [
   "A student tests whether music increases plant growth by playing music to 5 plants on a windowsill and keeping 5 plants without music in a closet. Identify two flaws and fix them.",
   "(1) <strong>Confounding variable:</strong> light differs (windowsill vs closet); keep both groups in identical light, temperature, and water, in separate but matched rooms so sound is the only difference. (2) <strong>Small sample:</strong> 5 per group is weak; use many plants, randomly assigned, and measure growth blind to group."
  ],
  [
   "Distinguish a positive control from a negative control with an example of each.",
   "A <strong>negative control</strong> expects no effect (bacteria plus sterile water: they grow). A <strong>positive control</strong> expects a known effect (bacteria plus penicillin: they die), showing the test can detect killing."
  ],
  [
   "A paper reports P = 0.12 for a difference between treated and control mice. What should you conclude?",
   "The difference is <strong>not statistically significant</strong> (P &gt; 0.05): a difference this large would arise by chance 12% of the time if there were no effect. The study does not support the hypothesis, but it also does not prove there is no effect; a larger sample might detect one."
  ],
  [
   "You plot cell number over time for bacteria growing exponentially. Describe the graph on a linear y-axis and on a log y-axis.",
   "Linear axis: a J-shaped curve that looks flat at first, then rises steeply. Log axis: a straight line with a constant slope, because each doubling adds the same distance on the axis."
  ]
 ],
 "cards": [
  [
   "Biology",
   "The scientific study of life",
   "From the Greek bios (life) and logos (study)"
  ],
  [
   "Five attributes of life (Freeman)",
   "Energy, cells, information, replication, evolution",
   "Mnemonic: Every Cell Is Really Evolving"
  ],
  [
   "Metabolism",
   "All the chemical reactions in an organism, including those that acquire and use energy",
   "The energy attribute of life"
  ],
  [
   "Cell",
   "The basic unit of life: a membrane-bound compartment that separates inside from outside",
   "Every organism has at least one"
  ],
  [
   "Gene",
   "A stretch of DNA that carries the information for a functional product such as a protein or RNA",
   "The information attribute of life"
  ],
  [
   "Replication (attribute of life)",
   "The ability of living things to make copies of themselves",
   "Cell division or reproduction"
  ],
  [
   "Homeostasis",
   "Keeping internal conditions within a stable range despite outside changes",
   "On OpenStax's list of properties of life"
  ],
  [
   "Properties of life (OpenStax list)",
   "Order, sensitivity or response, reproduction, adaptation, growth and development, regulation, homeostasis, energy processing",
   "These unpack Freeman's five attributes"
  ],
  [
   "Virus",
   "Genetic material (DNA or RNA) in a protein coat; replicates only inside a host cell",
   "Not a cell; no metabolism of its own; at the edge of life"
  ],
  [
   "Prion",
   "A misfolded protein that converts normal copies of the protein into the misfolded form",
   "No nucleic acid; causes Creutzfeldt-Jakob disease"
  ],
  [
   "Levels of organization",
   "Molecule, organelle, cell, tissue, organ, organ system, organism, population, community, ecosystem, biosphere",
   "Each level is built from the one below"
  ],
  [
   "Macromolecule",
   "A large molecule built from smaller units, such as a protein, nucleic acid, or polysaccharide",
   "Units 3 to 5"
  ],
  [
   "Organelle",
   "A specialized structure within a cell, such as the nucleus or a mitochondrion",
   "Below the level of the cell"
  ],
  [
   "Tissue",
   "A group of similar cells working together on a function",
   "Example: cardiac muscle"
  ],
  [
   "Organ",
   "A structure made of several tissues that performs a specific function",
   "Example: the heart"
  ],
  [
   "Organ system",
   "A group of organs that work together",
   "Example: the digestive system"
  ],
  [
   "Population",
   "All individuals of one species living in a given area",
   "One species only"
  ],
  [
   "Community",
   "All the populations of different species living in an area",
   "Living things only"
  ],
  [
   "Ecosystem",
   "A community plus its physical (nonliving) environment",
   "Adds soil, water, climate"
  ],
  [
   "Biosphere",
   "All the ecosystems on Earth",
   "The highest level"
  ],
  [
   "Emergent property",
   "A property of a system that its individual parts do not have",
   "Memory in a neural network; pumping by a heart"
  ],
  [
   "Cell theory",
   "All organisms are made of cells, and all cells come from preexisting cells",
   "One of biology's two great unifying theories"
  ],
  [
   "Pattern and process (Freeman)",
   "A theory has a pattern (an observation needing explanation) and a process (the mechanism producing it)",
   "Cell theory process: cells come from cells"
  ],
  [
   "Robert Hooke",
   "Named cells in 1665 after viewing cork in Micrographia",
   "He saw walls of dead plant cells"
  ],
  [
   "Antoni van Leeuwenhoek",
   "Dutch lens maker who first observed living single-celled organisms (1670s)",
   "Called them animalcules"
  ],
  [
   "Schleiden and Schwann",
   "Concluded (1838 to 1839) that all plants and all animals are made of cells",
   "Schleiden plants; Schwann animals"
  ],
  [
   "Rudolf Virchow",
   "Popularized omnis cellula e cellula: every cell from a cell (1855)",
   "Second half of the cell theory"
  ],
  [
   "Spontaneous generation",
   "The rejected idea that living things arise from nonliving matter",
   "Refuted for microbes by Pasteur"
  ],
  [
   "Francesco Redi",
   "Showed (1668) that maggots appear on meat only when flies can reach it",
   "Used gauze-covered jars that let air in"
  ],
  [
   "Louis Pasteur",
   "Used swan-necked flasks (about 1859 to 1862) to show microbes come from preexisting microbes, not broth",
   "Air in, dust out"
  ],
  [
   "Swan-necked flask",
   "A flask whose S-shaped neck lets air in but traps dust and microbes in its bend",
   "Broth stays sterile until the neck is broken"
  ],
  [
   "Prokaryotic cell",
   "A cell without a nucleus; DNA lies in a nucleoid region",
   "Bacteria and Archaea; about 1 to 5 µm"
  ],
  [
   "Eukaryotic cell",
   "A cell with a membrane-bound nucleus and other membrane-bound organelles",
   "Protists, fungi, plants, animals; about 10 to 100 µm"
  ],
  [
   "Nucleus",
   "The membrane-bound organelle that holds a eukaryotic cell's DNA",
   "Greek karyon, kernel"
  ],
  [
   "Micrometer (µm)",
   "One millionth of a meter; 1 mm = 1,000 µm",
   "Cells are measured in µm"
  ],
  [
   "Nanometer (nm)",
   "One billionth of a meter; 1 µm = 1,000 nm",
   "Viruses and molecules are measured in nm"
  ],
  [
   "Resolution limits",
   "Eye about 0.1 mm; light microscope about 0.2 µm; electron microscope about 2 nm for biological samples",
   "Viruses need an electron microscope"
  ],
  [
   "Evolution",
   "A change in the heritable characteristics of a population over time",
   "Populations evolve, individuals do not"
  ],
  [
   "Natural selection",
   "Individuals with certain heritable traits survive and reproduce more than others, so those traits become more common",
   "The process in Darwin's theory"
  ],
  [
   "Descent with modification",
   "Darwin's phrase for the pattern that species are related by common ancestry and change over time",
   "The pattern in Darwin's theory"
  ],
  [
   "Four conditions for natural selection",
   "Variation, heritability, overproduction, and differential reproductive success",
   "If all four hold, the population evolves"
  ],
  [
   "Heritable",
   "Able to be passed from parents to offspring through genes",
   "Shown by parent-offspring resemblance"
  ],
  [
   "Fitness",
   "An individual's ability to produce surviving, fertile offspring relative to others in its population",
   "Not strength or speed"
  ],
  [
   "Adaptation",
   "A heritable trait that increases fitness in a particular environment",
   "Example: a deep beak in a drought"
  ],
  [
   "Artificial selection",
   "Selection in which humans decide which individuals reproduce",
   "Wild mustard into broccoli, cabbage, kale"
  ],
  [
   "Darwin and Wallace",
   "Independently proposed evolution by natural selection; presented together in 1858",
   "Origin of Species, 1859"
  ],
  [
   "Lamarckian inheritance",
   "The incorrect idea that traits acquired during life are passed to offspring",
   "Classic exam distractor"
  ],
  [
   "Peter and Rosemary Grant",
   "Measured natural selection on finch beak depth on Daphne Major, Galápagos",
   "1977 drought: deeper beaks survived"
  ],
  [
   "Medium ground finch",
   "Geospiza fortis, the Grants' study species on Daphne Major",
   "Beak depth is highly heritable"
  ],
  [
   "Antibiotic resistance",
   "Heritable ability of bacteria to survive a drug; spreads by natural selection when the drug is used",
   "The drug selects; it does not cause the mutation"
  ],
  [
   "rpoB",
   "Bacterial gene for part of RNA polymerase; mutations in it can make Mycobacterium tuberculosis resistant to rifampin",
   "Why TB is treated with several drugs"
  ],
  [
   "Tree of life",
   "The family tree of all organisms, showing their evolutionary relationships",
   "Darwin sketched one in 1837"
  ],
  [
   "Phylogeny",
   "The evolutionary history of a group of organisms",
   "Drawn as a phylogenetic tree"
  ],
  [
   "Root (of a tree)",
   "The common ancestor of all the organisms on a phylogenetic tree",
   "Usually set with an outgroup"
  ],
  [
   "Branch",
   "A line on a tree representing a population or lineage through time",
   "Connects nodes and tips"
  ],
  [
   "Node",
   "A branch point on a tree: the most recent common ancestor of the lineages beyond it",
   "Read relationships here"
  ],
  [
   "Tip",
   "The end of a branch, usually a living species or group",
   "Tip order is arbitrary"
  ],
  [
   "Sister groups",
   "Two lineages that share a node with no other lineage; each other's closest relatives",
   "Example: mouse and human"
  ],
  [
   "Monophyletic group (clade)",
   "An ancestor and all of its descendants",
   "Test: no descendant may be left out"
  ],
  [
   "Paraphyletic group",
   "An ancestor and some, but not all, of its descendants",
   "Example: prokaryotes"
  ],
  [
   "Outgroup",
   "A taxon known to have branched off before the group studied, used to root a tree",
   "Example: lizard for mammals"
  ],
  [
   "Rotating branches",
   "Swapping branches around a node changes the drawing but not the relationships",
   "Like spinning a mobile"
  ],
  [
   "Carl Woese",
   "Used small-subunit rRNA sequences to discover Archaea and propose the three domains",
   "Archaea 1977; domains 1990"
  ],
  [
   "Small-subunit rRNA",
   "RNA of the small ribosomal subunit (16S in prokaryotes, 18S in eukaryotes) used to compare all life",
   "In every cell; changes slowly"
  ],
  [
   "Sequence similarity rule",
   "The more similar two organisms' sequences, the more recently they shared a common ancestor",
   "Basis of molecular trees"
  ],
  [
   "Three domains",
   "Bacteria, Archaea, and Eukarya",
   "Replaced the five-kingdom system"
  ],
  [
   "Bacteria (domain)",
   "Prokaryotes such as E. coli and cyanobacteria; includes many pathogens",
   "Branched first on the rRNA tree"
  ],
  [
   "Archaea (domain)",
   "Prokaryotes, including methanogens and extremophiles, more closely related to Eukarya than to Bacteria",
   "No well-established human pathogens known"
  ],
  [
   "Eukarya (domain)",
   "Organisms whose cells have a nucleus: protists, fungi, plants, animals",
   "Sister group to Archaea"
  ],
  [
   "Endosymbiosis theory",
   "Mitochondria and chloroplasts descend from bacteria engulfed by ancestral host cells",
   "Mitochondria from alphaproteobacteria; chloroplasts from cyanobacteria"
  ],
  [
   "Taxonomy",
   "The science of naming and classifying organisms",
   "Founded by Linnaeus"
  ],
  [
   "Taxon",
   "A named group of organisms at any rank (plural: taxa)",
   "Example: the family Canidae"
  ],
  [
   "Binomial nomenclature",
   "Two-part scientific name: genus (capitalized) plus species epithet (lowercase), both italic",
   "Homo sapiens"
  ],
  [
   "Taxonomic ranks",
   "Domain, kingdom, phylum, class, order, family, genus, species",
   "Dear King Philip Came Over For Good Soup"
  ],
  [
   "Science",
   "A way of learning about the natural world by testing explanations against observations",
   "Only testable questions qualify"
  ],
  [
   "Observation",
   "Something noticed or measured",
   "Starting point of most investigations"
  ],
  [
   "Hypothesis",
   "A testable, falsifiable explanation for an observation",
   "Supported or rejected, never proven"
  ],
  [
   "Null hypothesis",
   "The explanation accepted if the hypothesis is wrong; usually no effect or no difference",
   "Statistics tests against it"
  ],
  [
   "Prediction",
   "A specific, measurable outcome expected if a hypothesis is correct",
   "If... then..."
  ],
  [
   "Theory",
   "A broad explanation for many observations, supported by a large body of evidence",
   "Not a guess"
  ],
  [
   "Falsifiable",
   "Capable of being shown false by some possible observation",
   "A requirement for a scientific hypothesis"
  ],
  [
   "Deductive reasoning",
   "Reasoning from a general idea to a specific prediction",
   "Used in hypothesis-based science"
  ],
  [
   "Inductive reasoning",
   "Reasoning from many specific observations to a general conclusion",
   "Common in discovery science"
  ],
  [
   "Discovery (descriptive) science",
   "Science that observes, measures, and describes without testing a specific hypothesis",
   "Example: sequencing genomes"
  ],
  [
   "Hypothesis-based science",
   "Science that tests proposed explanations with predictions and experiments",
   "Example: the ant stilts study"
  ],
  [
   "Basic vs applied science",
   "Basic science seeks knowledge for its own sake; applied science uses it to solve practical problems",
   "Medicine relies on both"
  ],
  [
   "Peer review",
   "Evaluation of a study by other experts before publication",
   "Followed by replication"
  ],
  [
   "Pedometer hypothesis",
   "Desert ants measure distance by counting steps",
   "Supported by Wittlinger, Wehner and Wolf, 2006"
  ],
  [
   "Ant stilts result",
   "Normal ants searched at about 10 m, stilts about 15 m, stumps about 6 m",
   "Overshoot and undershoot as predicted"
  ],
  [
   "Experiment",
   "A test in which the researcher deliberately changes one factor and measures the effect",
   "Can test cause and effect"
  ],
  [
   "Independent variable",
   "The factor the experimenter deliberately changes",
   "Plotted on the x-axis"
  ],
  [
   "Dependent variable",
   "The outcome measured, which may depend on the independent variable",
   "Plotted on the y-axis"
  ],
  [
   "Controlled variables",
   "Factors kept the same in all groups",
   "Also called constants"
  ],
  [
   "Control group",
   "A group treated identically to the experimental group except for the independent variable",
   "Answers: compared to what?"
  ],
  [
   "Negative control",
   "A group in which no effect is expected",
   "Example: sterile water on a plate"
  ],
  [
   "Positive control",
   "A group in which a known effect is expected, showing the assay can detect an effect",
   "Example: penicillin on a plate"
  ],
  [
   "Confounding variable",
   "A factor other than the independent variable that differs between groups and could explain the result",
   "Example: light in the fertilizer study"
  ],
  [
   "Random assignment",
   "Placing subjects into groups by chance",
   "Spreads hidden differences evenly"
  ],
  [
   "Replication (in experiments)",
   "Using many subjects per group and repeating experiments",
   "Distinguishes real effects from chance"
  ],
  [
   "Placebo",
   "An inactive treatment that looks like the real one",
   "Controls for the effect of being treated"
  ],
  [
   "Double-blind",
   "Neither subjects nor researchers interacting with them know who got which treatment",
   "Removes expectation bias"
  ],
  [
   "Observational study",
   "A study comparing groups that already differ, without manipulating a variable",
   "Shows correlation, not causation"
  ],
  [
   "Correlation",
   "A tendency for two variables to change together",
   "Does not establish causation"
  ],
  [
   "Directed deterrence hypothesis",
   "Capsaicin deters seed-destroying mammals but not seed-dispersing birds",
   "Tewksbury and Nabhan, 2001"
  ],
  [
   "Capsaicin",
   "The molecule that makes chili peppers hot",
   "Birds' receptors do not respond to it"
  ],
  [
   "Bar chart",
   "Graph comparing values among categories",
   "Use with categorical independent variables"
  ],
  [
   "Scatter plot",
   "Graph of individual data points for two continuous variables",
   "Shows relationships and correlations"
  ],
  [
   "Histogram",
   "Graph showing how many individuals fall in each range of one variable",
   "Shows a distribution"
  ],
  [
   "Mean",
   "The average: the sum of values divided by their number",
   "Shown as bar height"
  ],
  [
   "Standard deviation",
   "A measure of how spread out individual measurements are around the mean",
   "Describes variation among individuals"
  ],
  [
   "Standard error",
   "A measure of how precisely a sample mean estimates the population mean",
   "Shrinks as sample size grows"
  ],
  [
   "95% confidence interval",
   "A range built so that in 95% of repeated samples it would contain the true mean",
   "Common error bar"
  ],
  [
   "P value",
   "The probability of a result at least as extreme as observed if the null hypothesis were true",
   "Not the probability the hypothesis is true"
  ],
  [
   "Statistically significant",
   "A result with P < 0.05: unlikely to be due to chance alone",
   "Not the same as large or important"
  ],
  [
   "Logarithmic scale",
   "An axis where equal distances represent equal multiples (1, 10, 100)",
   "Exponential growth plots as a straight line"
  ]
 ],
 "questions": [
  [
   "Course",
   "In BIOL 115 (based on the most recent available syllabus), which question formats appear on the exams?",
   [
    "True/false, multiple choice, and matching",
    "Multiple choice and short written essays",
    "Short answer, diagrams, and fill-in-the-blank",
    "Multiple choice only, with a lab practical"
   ],
   "Correct: True/false, multiple choice, and matching. The syllabus lists these three formats for the midterms and the final. Essays are not part of the exams. Short answer and diagram drawing are not listed. The lab practical belongs to BIOL 116, a separate course."
  ],
  [
   "Course",
   "Which statement about BIOL 115 pre-tests (2021 syllabus) is TRUE?",
   [
    "They come the week before each exam, allow two attempts, and count for 12% of the grade",
    "They are optional practice quizzes that do not count toward the course grade in any way",
    "They are given only once, at the start of the semester, to place students",
    "They replace the final exam for students who score above 90%"
   ],
   "Correct: They come the week before each exam, allow two attempts, and count for 12% of the grade. There are four, each designed to cover most of the upcoming exam. They are graded, not optional practice. They are not a one-time placement test. Nothing in the syllabus lets them replace the final."
  ],
  [
   "Attributes of life",
   "Which set lists Freeman's five attributes shared by all living things?",
   [
    "Energy, cells, information, replication, evolution",
    "Movement, growth, respiration, reproduction, excretion",
    "Cells, nucleus, DNA, mitochondria, ribosomes",
    "Metabolism, photosynthesis, homeostasis, motility, sex"
   ],
   "Correct: Energy, cells, information, replication, evolution. Freeman defines life by these five attributes together. Movement and excretion are not universal (plants do not locomote). A nucleus and mitochondria are absent from prokaryotes. Photosynthesis, motility, and sexual reproduction are found in only some organisms."
  ],
  [
   "Attributes of life",
   "Viruses contain genetic information and evolve rapidly. Why do most biologists nonetheless not consider them fully alive?",
   [
    "They are not cells and cannot replicate or carry out metabolism outside a host cell",
    "They contain RNA instead of DNA, and RNA molecules cannot carry or transmit hereditary information",
    "They are too small to be seen with any kind of microscope",
    "They do not evolve, because their genes never mutate"
   ],
   "Correct: They are not cells and cannot replicate or carry out metabolism outside a host cell. Viruses lack the cell and energy attributes and must hijack a host to replicate. Many viruses use DNA, and RNA can carry hereditary information. Electron microscopes image viruses routinely. Viral genes mutate quickly, which is why viruses evolve fast."
  ],
  [
   "Attributes of life",
   "A mule is sterile. Which statement best explains why it is still considered alive?",
   [
    "It is made of cells that use energy, express genes, and divide, and it belongs to evolving lineages",
    "Sterility is irrelevant because reproduction is not one of the attributes used to define life at all",
    "Mules are alive only because humans breed them artificially",
    "It is alive because it can move and respond to stimuli"
   ],
   "Correct: It is made of cells that use energy, express genes, and divide, and it belongs to evolving lineages. Replication applies to its cells, which divide constantly. Replication is one of the five attributes, so sterility is relevant. Human breeding has nothing to do with whether an organism is alive. Movement and response are not sufficient: a robot can do both."
  ],
  [
   "Levels of organization",
   "All the white-tailed deer living in one West Virginia county form a:",
   [
    "population",
    "community",
    "ecosystem",
    "species-level clade"
   ],
   "Correct: population. A population is all the individuals of one species in an area. A community includes many species. An ecosystem adds the nonliving environment. A clade is a group on a phylogenetic tree (an ancestor plus all descendants), not a local group of individuals."
  ],
  [
   "Levels of organization",
   "Which is the correct order from smallest to largest?",
   [
    "Organelle, cell, tissue, organ, organ system, organism",
    "Cell, organelle, tissue, organ, organism, organ system",
    "Tissue, cell, organ, organelle, organism, population",
    "Molecule, cell, organelle, organ, tissue, organism"
   ],
   "Correct: Organelle, cell, tissue, organ, organ system, organism. Organelles are inside cells, similar cells make tissues, and tissues make organs. Putting organelle above cell reverses the inside/outside relationship. Organ systems are parts of organisms, not larger. Tissues are built from cells, not the other way round, and organs are made of tissues."
  ],
  [
   "Levels of organization",
   "Which pairing of level and example is correct?",
   [
    "Ecosystem: a forest's organisms together with its soil, water, and climate",
    "Community: all the oak trees in a forest",
    "Population: the deer, ticks, oak trees, and fungi that live together in one forest",
    "Organ system: cardiac muscle tissue"
   ],
   "Correct: Ecosystem: a forest's organisms together with its soil, water, and climate. An ecosystem is a community plus its physical environment. All the oaks are a population (one species). Deer, ticks, and oaks together are a community. Cardiac muscle is a tissue, not an organ system."
  ],
  [
   "Emergent properties",
   "A single neuron cannot store a memory, but networks of neurons in the brain can. This is an example of:",
   [
    "an emergent property",
    "the cell theory",
    "natural selection",
    "homeostasis"
   ],
   "Correct: an emergent property. An emergent property belongs to a system and is not present in its individual parts. The cell theory concerns what organisms are made of and where cells come from. Natural selection is a mechanism of evolution. Homeostasis is maintaining stable internal conditions."
  ],
  [
   "Attributes of life",
   "Which observation is the best evidence that a newly discovered object is alive rather than a growing crystal?",
   [
    "It takes up a labeled nutrient and releases labeled CO₂, and this stops after heat sterilization",
    "It steadily increases in size and changes shape when it is placed in a warm, concentrated mineral solution",
    "It breaks into two pieces that each keep growing",
    "It forms a regular, repeating geometric shape"
   ],
   "Correct: It takes up a labeled nutrient and releases labeled CO₂, and this stops after heat sterilization. That shows metabolism, and the heat-killed control rules out a simple chemical reaction. Crystals grow in concentrated solutions. Crystals can also fragment and keep growing. A regular geometric shape is typical of crystals, not evidence of life."
  ],
  [
   "Attributes of life",
   "Prions cause diseases such as Creutzfeldt-Jakob disease. Which attribute of life do prions most clearly lack?",
   [
    "Genetic information in nucleic acid",
    "The ability to cause disease",
    "A defined three-dimensional shape",
    "The ability to change other molecules"
   ],
   "Correct: Genetic information in nucleic acid. Prions are misfolded proteins with no DNA or RNA. They clearly cause disease, so that is not lacking. They have a defined (misfolded) shape. They do change other molecules: they convert normal proteins into the misfolded form."
  ],
  [
   "Cell theory",
   "The cell theory states that:",
   [
    "all organisms are made of cells, and all cells come from preexisting cells",
    "all cells contain a nucleus, and all organisms are multicellular",
    "cells arise from nonliving matter when conditions are right",
    "all cells are the same size, and larger organisms simply have more of them"
   ],
   "Correct: all organisms are made of cells, and all cells come from preexisting cells. These are the theory's pattern and process. Prokaryotic cells lack a nucleus and many organisms are single-celled. Arising from nonliving matter is spontaneous generation, which the theory rejects. Cells vary greatly in size."
  ],
  [
   "Cell theory",
   "Which pairing of scientist and contribution is correct?",
   [
    "Virchow: every cell arises from a preexisting cell",
    "Hooke: first to observe living bacteria",
    "Pasteur: concluded that all plants are made of cells",
    "Leeuwenhoek: proposed the three-domain system"
   ],
   "Correct: Virchow: every cell arises from a preexisting cell. Virchow popularized omnis cellula e cellula. Hooke saw dead cork cell walls; Leeuwenhoek first saw living microbes. Schleiden concluded that plants are made of cells. Woese, not Leeuwenhoek, proposed the three domains."
  ],
  [
   "Cell theory",
   "What did Robert Hooke actually see when he named cells in 1665?",
   [
    "The walls of dead plant cells in a thin slice of cork",
    "Living bacteria swimming in pond water",
    "The nucleus inside onion cells",
    "Red blood cells moving single file through a capillary in a frog's foot"
   ],
   "Correct: The walls of dead plant cells in a thin slice of cork. Cork is dead tissue, so Hooke saw empty compartments. Leeuwenhoek was the first to see living microbes in water. The nucleus was described much later. Hooke did not observe blood flowing in capillaries."
  ],
  [
   "Pasteur",
   "In Pasteur's swan-necked flask experiment, why was it important that the neck stayed open to the air?",
   [
    "It answered critics who claimed air was needed for spontaneous generation",
    "It allowed oxygen into the flask so that the microbes in the broth could grow",
    "It let steam escape so that the broth would not boil over",
    "It allowed dust to reach the broth in the intact flask"
   ],
   "Correct: It answered critics who claimed air was needed for spontaneous generation. Both flasks were exposed to air, so air could not explain the difference. The intact flask stayed sterile, so letting microbes grow was not the purpose. Steam escape was incidental, not the logic of the design. The bend kept dust out of the intact flask."
  ],
  [
   "Pasteur",
   "In Pasteur's experiment, what was the independent variable?",
   [
    "Whether airborne particles could reach the broth",
    "Whether microbes grew in the broth",
    "The temperature at which the broth was boiled",
    "The type of nutrient broth used"
   ],
   "Correct: Whether airborne particles could reach the broth. That is what he changed, by keeping or breaking the swan neck. Microbial growth was the dependent variable, the outcome measured. Boiling temperature was held constant. The broth recipe was also held constant."
  ],
  [
   "Pasteur",
   "A swan-necked flask is boiled too briefly, and heat-resistant spores survive. The intact flask turns cloudy. What is the best interpretation?",
   [
    "The sterilization step failed, so the result cannot test spontaneous generation",
    "Spontaneous generation occurred, because no dust entered the flask",
    "The swan neck allowed dust to reach the broth",
    "Cell theory is rejected for bacteria, although it still holds for larger organisms"
   ],
   "Correct: The sterilization step failed, so the result cannot test spontaneous generation. Surviving spores are preexisting cells, so growth is expected. Concluding spontaneous generation ignores the failed treatment. Nothing suggests the neck failed. One flawed trial does not reject a theory supported by many experiments."
  ],
  [
   "Cell types",
   "Which feature distinguishes eukaryotic cells from prokaryotic cells?",
   [
    "A membrane-bound nucleus",
    "A plasma membrane",
    "Ribosomes",
    "DNA as the genetic material"
   ],
   "Correct: A membrane-bound nucleus. Eukaryotic cells have a nucleus and other membrane-bound organelles; prokaryotes have a nucleoid region instead. Every cell has a plasma membrane. Both cell types have ribosomes. Both cell types use DNA."
  ],
  [
   "Scale",
   "An influenza virus is about 100 nm across and an E. coli cell is about 2 µm long. About how many times longer is the bacterium than the virus?",
   [
    "About 20 times",
    "About 2 times",
    "About 200 times",
    "About 2,000 times"
   ],
   "Correct: About 20 times. 2 µm equals 2,000 nm, and 2,000 / 100 = 20. Two times ignores the unit conversion. Two hundred multiplies the conversion error by ten. Two thousand forgets to divide by the virus's 100 nm."
  ],
  [
   "Scale",
   "Which instrument would you need to see the shape of an individual ribosome (about 25 nm)?",
   [
    "An electron microscope",
    "A light microscope",
    "A magnifying glass",
    "The unaided eye with good lighting"
   ],
   "Correct: An electron microscope. It resolves structures down to about 2 nm in biological samples. A light microscope resolves only to about 200 nm. A magnifying glass is far weaker than a light microscope. The eye resolves only about 0.1 mm."
  ],
  [
   "Cell theory",
   "Which statement describes the PROCESS component of the cell theory, in Freeman's pattern-and-process framing?",
   [
    "Cells arise only by the division of preexisting cells",
    "All organisms are made of cells",
    "Cells range from about 1 to 100 µm in size",
    "Every cell contains DNA, ribosomes, cytoplasm, and a plasma membrane"
   ],
   "Correct: Cells arise only by the division of preexisting cells. The process is the mechanism that explains the pattern. That all organisms are made of cells is the pattern, the observation. Cell size and the shared parts of cells are descriptions, not the theory's mechanism."
  ],
  [
   "Natural selection",
   "Which is NOT one of the conditions required for natural selection?",
   [
    "Individuals change their traits during their lifetimes to suit the environment",
    "Individuals in the population vary in their traits",
    "Some of the variation is heritable",
    "Some individuals leave more surviving offspring than others because of their traits"
   ],
   "Correct: Individuals change their traits during their lifetimes to suit the environment. Selection acts on traits individuals already have; changes acquired during life are not passed on. Variation is required. Heritability is required. Differential reproductive success is the selection itself."
  ],
  [
   "Natural selection",
   "Which statement about evolution by natural selection is TRUE?",
   [
    "Populations evolve, but individual organisms do not",
    "Individuals evolve when they are exposed to a new environment",
    "Natural selection produces the mutations a population needs",
    "Natural selection always produces organisms that are perfectly adapted"
   ],
   "Correct: Populations evolve, but individual organisms do not. Selection changes which variants reproduce, so the population's makeup changes across generations. An individual's genes do not change in response to the environment. Mutations arise at random; selection does not produce them. Adaptation is limited by available variation and changing environments."
  ],
  [
   "Fitness",
   "In evolutionary biology, an individual's fitness is best defined as its:",
   [
    "ability to produce surviving, fertile offspring relative to others in its population",
    "physical strength, body size, and running speed compared with other individuals of its species",
    "lifespan compared with the average lifespan of its species",
    "resistance to all diseases that affect its population"
   ],
   "Correct: ability to produce surviving, fertile offspring relative to others in its population. Fitness is reproductive success. Strength and speed matter only if they lead to more offspring. A long life with few offspring means low fitness. Disease resistance is one possible adaptation, not the definition."
  ],
  [
   "Adaptation",
   "Which is the best example of an adaptation?",
   [
    "A heritable enzyme in some bacteria that destroys penicillin",
    "A suntan that a person develops after spending a week at the beach",
    "Muscles a weightlifter builds through training",
    "A scar that forms after a dog is bitten"
   ],
   "Correct: A heritable enzyme in some bacteria that destroys penicillin. An adaptation is a heritable trait that increases fitness. A suntan is an acquired response, not inherited. Trained muscles are acquired, not passed to offspring. A scar is an injury response, not inherited."
  ],
  [
   "Natural selection",
   "A student says a TB patient's bacteria \"became resistant because the drug caused mutations that protect them.\" What is the best correction?",
   [
    "Resistant mutants arose at random before or during treatment; the drug killed susceptible cells, so resistant ones took over",
    "The student is correct: antibiotics cause the specific mutations that give resistance",
    "The bacteria learned to avoid the drug during the course of treatment and then taught this protective behavior to their offspring cells",
    "The patient's immune system converted susceptible bacteria into resistant ones"
   ],
   "Correct: Resistant mutants arose at random before or during treatment; the drug killed susceptible cells, so resistant ones took over. The drug selects; it does not design mutations. Antibiotics do not create the specific protective mutations. Bacteria do not learn or teach. The immune system does not convert bacteria into resistant forms."
  ],
  [
   "Natural selection",
   "Why is tuberculosis treated with several drugs at the same time?",
   [
    "A single cell is very unlikely to carry resistance mutations to all the drugs at once",
    "Each drug alone is too weak to kill any tuberculosis bacteria",
    "Combining several drugs prevents any new mutations from occurring in the bacterial population",
    "Several drugs are needed because tuberculosis is caused by a virus"
   ],
   "Correct: A single cell is very unlikely to carry resistance mutations to all the drugs at once. Each drug kills cells resistant to the others, so selection cannot favor a single resistant lineage. Each drug alone does kill susceptible cells. Drugs do not stop mutation. Tuberculosis is caused by a bacterium, Mycobacterium tuberculosis."
  ],
  [
   "Finch data",
   "During the 1977 drought on Daphne Major, medium ground finches with deeper beaks survived at higher rates. Which additional finding was needed to show that the population EVOLVED?",
   [
    "Offspring born after the drought also had deeper beaks, because beak depth is heritable",
    "Surviving birds gradually grew deeper beaks as they used them to crack the harder seeds",
    "The drought killed more females than males",
    "Large, hard seeds became more common during the drought"
   ],
   "Correct: Offspring born after the drought also had deeper beaks, because beak depth is heritable. Evolution requires a heritable change across generations. Beaks did not grow because of use; survivors already had deep beaks. The sex ratio does not show heritability. Hard seeds explain why selection occurred, not whether the change was inherited."
  ],
  [
   "Finch data",
   "A scatter plot of offspring beak depth against parents' average beak depth shows points scattered randomly with a slope near zero. What does this indicate?",
   [
    "Beak depth is not heritable, so selection on it would not change the next generation",
    "Beak depth is strongly heritable",
    "Natural selection has made all birds identical",
    "Offspring always have deeper beaks than their parents"
   ],
   "Correct: Beak depth is not heritable, so selection on it would not change the next generation. No parent-offspring resemblance means no heritability, which breaks a condition for evolution. Strong heritability would give a steep, tight positive slope. Random scatter shows variation, not identical birds. A flat cloud does not show offspring consistently exceeding parents."
  ],
  [
   "Artificial selection",
   "Broccoli, cabbage, kale, and cauliflower were all produced from one wild mustard species. This illustrates:",
   [
    "artificial selection, in which humans choose which individuals reproduce",
    "spontaneous generation of new plant species",
    "the inheritance of traits that each plant acquired during its own lifetime",
    "natural selection acting without heritable variation"
   ],
   "Correct: artificial selection, in which humans choose which individuals reproduce. Breeders selected different traits (flower clusters, leaves, buds) from the same wild species. Spontaneous generation is the rejected idea that life arises from nonliving matter. Acquired traits are not inherited. Selection always requires heritable variation."
  ],
  [
   "Evolution",
   "The theory of evolution by natural selection was proposed independently by:",
   [
    "Charles Darwin and Alfred Russel Wallace",
    "Charles Darwin and Gregor Mendel",
    "Louis Pasteur and Rudolf Virchow",
    "Carl Linnaeus and Carl Woese"
   ],
   "Correct: Charles Darwin and Alfred Russel Wallace. Their ideas were presented together in 1858. Mendel worked out inheritance, not selection. Pasteur and Virchow contributed to the cell theory. Linnaeus named and classified organisms, and Woese proposed the three domains."
  ],
  [
   "Natural selection",
   "A pesticide kills 99% of the beetles in a field. Two years later, the pesticide kills only 20%. Which explanation is best?",
   [
    "A few beetles carried heritable resistance; they survived and reproduced, so resistance became common",
    "Each surviving beetle developed resistance after its first exposure and then passed that resistance on",
    "The pesticide caused mutations that made the beetles resistant",
    "The beetles learned to avoid sprayed plants and taught their offspring"
   ],
   "Correct: A few beetles carried heritable resistance; they survived and reproduced, so resistance became common. This is natural selection on existing variation. Resistance developed during a beetle's life would not be inherited. Pesticides select resistant variants rather than create them. Learned avoidance is not genetic inheritance."
  ],
  [
   "Natural selection",
   "A hospital stops using an antibiotic. Resistant bacteria grow more slowly than susceptible bacteria when the drug is absent. Predict the change in the proportion of resistant bacteria over time.",
   [
    "It declines, because susceptible bacteria now leave more offspring",
    "It rises, because resistant bacteria are always fitter",
    "It stays exactly the same, because resistance can never be lost",
    "It drops to zero immediately once the drug is removed"
   ],
   "Correct: It declines, because susceptible bacteria now leave more offspring. Fitness depends on the environment; without the drug, resistance is a cost. Resistant bacteria are fitter only when the drug is present. Proportions can change in either direction under selection. Selection works over generations, and the resistance genes do not vanish instantly."
  ],
  [
   "Phylogeny",
   "On a phylogenetic tree, a node represents:",
   [
    "the most recent common ancestor of the lineages that branch from it",
    "a living species at the tip of a branch",
    "the amount of time that has passed since one of the species on the tree went extinct",
    "a species that has not changed since the root"
   ],
   "Correct: the most recent common ancestor of the lineages that branch from it. Nodes are branch points where one lineage split into two. Living species are the tips. Time is shown by branch lengths only on scaled trees. No living group is unchanged since the root."
  ],
  [
   "Phylogeny",
   "A monophyletic group (clade) consists of:",
   [
    "an ancestor and all of its descendants",
    "an ancestor and some, but not all, of its descendants",
    "organisms that look similar regardless of ancestry",
    "all organisms that lack a nucleus"
   ],
   "Correct: an ancestor and all of its descendants. That is the definition of a clade. Leaving out some descendants makes a paraphyletic group. Similar appearance can arise without close ancestry. Organisms lacking a nucleus (Bacteria and Archaea) do not form a clade."
  ],
  [
   "Phylogeny",
   "On a tree, taxa B and C are printed next to each other at the tips, but B shares its most recent node with A, and C shares its most recent node with D. Which statement is TRUE?",
   [
    "B is more closely related to A than to C",
    "B is more closely related to C because they are adjacent",
    "B and C must be sister groups",
    "The tree must be redrawn because adjacent tips must be relatives"
   ],
   "Correct: B is more closely related to A than to C. Relatedness is read from nodes, and B and A share the most recent common ancestor. Tip order is arbitrary, since branches can rotate around nodes. Sister groups share a node with nothing else, which B and C do not. Trees do not need adjacent tips to be close relatives."
  ],
  [
   "Phylogeny",
   "Two phylogenetic trees look different because the branches of one have been rotated around several nodes. What can you conclude?",
   [
    "They show the same relationships if every node joins the same groups",
    "They show different relationships, because the order of the tips has changed",
    "They cannot be compared unless they share the same outgroup",
    "The rotated tree shows species evolving from one another"
   ],
   "Correct: They show the same relationships if every node joins the same groups. Rotating branches around a node changes only the drawing. Tip order carries no information about relatedness. Trees can be compared node by node. Living tips are cousins sharing ancestors, not ancestors of each other."
  ],
  [
   "Phylogeny",
   "Which statement about humans and chimpanzees is consistent with a phylogenetic tree?",
   [
    "They share a common ancestor that lived millions of years ago",
    "Humans evolved directly from modern chimpanzees",
    "Chimpanzees are a less evolved form of humans",
    "Chimpanzees will eventually evolve into humans"
   ],
   "Correct: They share a common ancestor that lived millions of years ago. Both are living tips descended from that ancestor. Modern chimpanzees are cousins, not ancestors. Both lineages have evolved for the same length of time, so neither is less evolved. Evolution has no predetermined goal."
  ],
  [
   "Woese",
   "Why did Carl Woese use small-subunit ribosomal RNA to build the tree of life?",
   [
    "Every cell has it, and its sequence changes slowly enough to compare distant organisms",
    "Only eukaryotes have it, so it separates them from prokaryotes",
    "It is identical in all organisms, so it shows that every form of life has a single origin",
    "It changes so quickly that it reveals only very recent relationships"
   ],
   "Correct: Every cell has it, and its sequence changes slowly enough to compare distant organisms. Its essential role in protein synthesis keeps it conserved, yet it varies enough to measure relatedness. All cells, prokaryotic and eukaryotic, have ribosomal RNA. If it were identical everywhere, it could not reveal relationships. A fast-changing molecule could not align distant groups."
  ],
  [
   "Three domains",
   "Which statement about the three domains is TRUE?",
   [
    "Archaea share a more recent common ancestor with Eukarya than with Bacteria",
    "Archaea are a type of bacteria that lives only in hot springs and other extreme environments",
    "Bacteria and Archaea form a monophyletic group called prokaryotes",
    "Eukarya branched off first, before Bacteria and Archaea separated"
   ],
   "Correct: Archaea share a more recent common ancestor with Eukarya than with Bacteria. Woese's rRNA tree places Archaea and Eukarya as sister groups. Archaea are a separate domain, and many live in ordinary soil and oceans. Prokaryotes are not monophyletic. In the standard rooted tree, Bacteria split off first."
  ],
  [
   "Three domains",
   "A newly discovered single-celled organism has no nucleus. Its rRNA sequence is most similar to methanogens. It should be classified in domain:",
   [
    "Archaea",
    "Bacteria",
    "Eukarya",
    "Protista"
   ],
   "Correct: Archaea. Methanogens are archaea, and rRNA similarity indicates close relationship. Lacking a nucleus means prokaryotic but does not decide the domain. It cannot be in Eukarya without a nucleus. Protista is an old kingdom name, not a domain."
  ],
  [
   "Three domains",
   "Which pairing of domain and feature is correct?",
   [
    "Eukarya: cells with a nucleus and membrane-bound organelles",
    "Bacteria: cells with a nucleus but no mitochondria or chloroplasts",
    "Archaea: multicellular organisms with tissues",
    "Eukarya: always single-celled"
   ],
   "Correct: Eukarya: cells with a nucleus and membrane-bound organelles. That defines the eukaryotic cell. Bacteria have no nucleus. Archaea are single-celled prokaryotes. Eukarya include many multicellular organisms, such as plants, animals, and fungi."
  ],
  [
   "rRNA data",
   "Comparing a 20-position rRNA region: W differs from X at 2 positions; Y differs from Z at 4; each of W and X differs from Y and Z at 9 or 10. Which tree is best supported?",
   [
    "((W, X), (Y, Z))",
    "((W, Y), (X, Z))",
    "((W, Z), (X, Y))",
    "(W, (X, (Y, Z)))"
   ],
   "Correct: ((W, X), (Y, Z)). Fewest differences mean the most recent common ancestor, so W pairs with X and Y pairs with Z. Pairing W with Y joins taxa that differ at 9 positions. Pairing W with Z joins taxa that differ at 9 positions. The last tree breaks up the closely matched W and X pair."
  ],
  [
   "Endosymbiosis",
   "According to the endosymbiosis theory, mitochondria are descended from:",
   [
    "bacteria that were engulfed by an ancestral host cell",
    "archaea that invaded plant cells",
    "viruses that inserted their genes into eukaryotic cells",
    "chloroplasts that lost the ability to photosynthesize"
   ],
   "Correct: bacteria that were engulfed by an ancestral host cell. Mitochondria descend from relatives of alphaproteobacteria. They did not come from archaea. Viruses are not the source of organelles. Chloroplasts came from cyanobacteria in a separate event, and mitochondria are not former chloroplasts."
  ],
  [
   "Taxonomy",
   "Which shows the taxonomic ranks in order from most inclusive to least inclusive?",
   [
    "Domain, kingdom, phylum, class, order, family, genus, species",
    "Kingdom, domain, class, phylum, family, order, species, genus",
    "Species, genus, family, order, class, phylum, kingdom, domain",
    "Domain, phylum, kingdom, order, class, genus, family, species"
   ],
   "Correct: Domain, kingdom, phylum, class, order, family, genus, species. Remember Dear King Philip Came Over For Good Soup. Starting with kingdom before domain swaps several pairs of ranks. Starting with species is the right list but in reverse, from least to most inclusive. Putting phylum before kingdom also swaps order with class and genus with family."
  ],
  [
   "Taxonomy",
   "Which is the correctly written scientific name of the human species?",
   [
    "<em>Homo sapiens</em>",
    "<em>Homo Sapiens</em>",
    "<em>homo sapiens</em>",
    "Homo sapiens (genus Sapiens)"
   ],
   "Correct: Homo sapiens, in italics, with only the genus capitalized. The species epithet is lowercase, so capital S is wrong. The genus must be capitalized. Calling Sapiens the genus is wrong: Homo is the genus."
  ],
  [
   "Taxonomy",
   "Dogs and humans are both in the class Mammalia but in different orders. Which statement must be TRUE?",
   [
    "They are in the same phylum and kingdom",
    "They are in the same family",
    "They are in the same genus",
    "They are in different domains"
   ],
   "Correct: They are in the same phylum and kingdom. Ranks are nested, so sharing a class means sharing every rank above it. Different orders guarantee different families. Different orders also guarantee different genera. Sharing a class means they share a domain."
  ],
  [
   "Phylogeny",
   "An outgroup is used in building a phylogenetic tree because it:",
   [
    "is known to have branched off before the group being studied, so it roots the tree",
    "is the most recently evolved member of the group",
    "has the most derived traits of any organism on the tree, so it anchors the newest tips",
    "is always a bacterium"
   ],
   "Correct: is known to have branched off before the group being studied, so it roots the tree. Comparing with the outgroup shows which traits are ancestral. An outgroup is by definition outside the group, not its newest member. It typically has ancestral, not derived, traits. Outgroups can be any taxon that fits, such as lizards for mammals."
  ],
  [
   "Hypotheses",
   "Which statement is a testable scientific hypothesis?",
   [
    "Bees visit blue flowers more often than yellow flowers offering equal nectar",
    "Blue flowers are more beautiful than yellow flowers",
    "Bees were designed to pollinate flowers",
    "People should plant more flowers to protect bees"
   ],
   "Correct: Bees visit blue flowers more often than yellow flowers offering equal nectar. It names measurable variables and could be shown false. Beauty is not measurable. A design claim cannot be tested by observation. Whether people should plant flowers is a value judgment, not a testable hypothesis."
  ],
  [
   "Hypotheses",
   "Match the statement to its role: \"If ants count steps, then ants given stilts will overshoot the nest.\"",
   [
    "Prediction",
    "Hypothesis",
    "Theory",
    "Observation"
   ],
   "Correct: Prediction. It states the expected outcome of a specific test if the hypothesis is true. The hypothesis is the explanation itself (ants count steps). A theory is a broad, heavily supported explanation. An observation is a measured or noticed fact."
  ],
  [
   "Hypotheses",
   "Why do scientists say data \"support\" a hypothesis rather than \"prove\" it?",
   [
    "A future test could still produce results that contradict it",
    "Hypotheses are guesses that are never tested with data",
    "Only theories can be tested; hypotheses cannot",
    "Proof requires that the experiment have no control group"
   ],
   "Correct: A future test could still produce results that contradict it. Matching data fail to reject a hypothesis but cannot rule out every alternative. Hypotheses are tested with data constantly. Hypotheses are exactly what experiments test. Proof has nothing to do with lacking a control."
  ],
  [
   "Theory",
   "In science, a theory is best described as:",
   [
    "a broad explanation supported by a large body of evidence from many tests",
    "an untested guess about how something might work",
    "a single experiment's result that has not been repeated",
    "a hypothesis that has been proven true beyond any doubt by repeated experiments"
   ],
   "Correct: a broad explanation supported by a large body of evidence from many tests. The cell theory and evolution by natural selection are examples. An untested guess is the everyday meaning, not the scientific one. A single unrepeated result is far weaker than a theory. Even theories are not proven beyond any doubt; they remain open to testing."
  ],
  [
   "Null hypothesis",
   "In the ant stilts experiment, what is the null hypothesis?",
   [
    "Changing stride length does not change the distance ants walk before searching",
    "Ants count steps to measure distance",
    "Ants fitted with stilts will walk farther than normal ants before they begin searching",
    "Ants use landmarks to find the nest"
   ],
   "Correct: Changing stride length does not change the distance ants walk before searching. The null hypothesis states no effect. Counting steps is the hypothesis being tested. Walking farther on stilts is a prediction. Landmark use is an alternative hypothesis, not a no-effect statement."
  ],
  [
   "Ant experiment",
   "In the ant experiment, ants on stilts searched at about 15 m and ants on stumps at about 6 m, while normal ants searched at about 10 m. These results:",
   [
    "support the pedometer hypothesis and reject the null hypothesis",
    "prove that ants count steps and nothing else",
    "support the null hypothesis that stride length has no effect",
    "show that the stilts injured the ants"
   ],
   "Correct: support the pedometer hypothesis and reject the null hypothesis. The overshoot and undershoot match the predictions. Proof language is never appropriate, and ants may use other cues too. A no-effect null would predict about 10 m for all groups. A follow-up with ants walking both ways on altered legs ruled out injury."
  ],
  [
   "Ant experiment",
   "In the ant experiment, what was the role of the ants with unaltered legs?",
   [
    "They were the control, showing that ants navigate accurately in the test setup",
    "They were the treatment group, receiving the independent variable being tested",
    "They were used to measure the dependent variable only",
    "They tested whether stilts injured the ants"
   ],
   "Correct: They were the control, showing that ants navigate accurately in the test setup. Their accurate homing shows any error in other groups came from the leg change. The stilt and stump ants received the manipulation. All groups had the dependent variable measured. Injury was addressed by a separate follow-up."
  ],
  [
   "Ant experiment",
   "Ants that walked BOTH out to the feeder and back home on stilts searched at about the correct distance. What does this follow-up show?",
   [
    "The original overshoot came from a mismatch in step count, not from injury",
    "Stilts have no effect on stride length",
    "Ants do not count steps after all",
    "The original experiment lacked a dependent variable"
   ],
   "Correct: The original overshoot came from a mismatch in step count, not from injury. Walking both ways on the same legs gives matching step counts, so the estimate is right. Stilts do lengthen the stride; the step count simply matched in both directions. Correct homing here is predicted by the pedometer hypothesis, not evidence against it. The original experiment measured search distance, its dependent variable."
  ],
  [
   "Reasoning",
   "Scientists sequence the genomes of hundreds of ocean microbes without a specific hypothesis, then look for patterns. This is an example of:",
   [
    "discovery (descriptive) science",
    "hypothesis-based science using a controlled experiment",
    "applied science aimed at curing a disease",
    "a double-blind clinical trial"
   ],
   "Correct: discovery (descriptive) science. It observes and describes, often generating hypotheses for later testing. No specific hypothesis is being tested with a controlled experiment. No practical application, such as a cure, is the goal. A double-blind trial involves human subjects and treatments."
  ],
  [
   "Reasoning",
   "\"If the cell theory is true, then sterile broth protected from dust should stay free of microbes.\" This reasoning is:",
   [
    "deductive, from a general idea to a specific prediction",
    "inductive, from many specific observations to a general rule",
    "circular, because it assumes the conclusion",
    "not scientific, because it cannot be tested"
   ],
   "Correct: deductive, from a general idea to a specific prediction. Hypothesis-based science deduces testable predictions. Inductive reasoning goes from specific observations to a general rule. The statement makes a risky prediction and does not assume its conclusion. Pasteur tested exactly this prediction."
  ],
  [
   "Peer review",
   "Before a study is published in a scientific journal, other experts evaluate its methods and conclusions. This process is called:",
   [
    "peer review",
    "replication",
    "blinding",
    "randomization"
   ],
   "Correct: peer review. Experts in the field evaluate the work before publication. Replication is other scientists repeating a study. Blinding hides group assignments from subjects or researchers. Randomization assigns subjects to groups by chance."
  ],
  [
   "Variables",
   "A student measures how the concentration of salt in water (0%, 1%, 2%, 3%) affects the germination rate of radish seeds. The independent variable is:",
   [
    "salt concentration",
    "germination rate",
    "the type of seed",
    "the temperature of the room"
   ],
   "Correct: salt concentration. It is the factor the student deliberately changes. Germination rate is the dependent variable that is measured. Seed type is held constant. Room temperature should also be a controlled variable."
  ],
  [
   "Variables",
   "In the radish experiment (salt at 0%, 1%, 2%, 3%), which group is the control?",
   [
    "Seeds watered with 0% salt",
    "Seeds watered with 3% salt",
    "Seeds that were not watered at all",
    "There is no control because every group gets water"
   ],
   "Correct: Seeds watered with 0% salt. It is identical to the other groups except that it lacks the independent variable. The 3% group is a treatment. Unwatered seeds differ in water as well as salt, which adds a second variable. The experiment does have a control: the 0% group."
  ],
  [
   "Confounding",
   "A fertilizer is tested on 30 tomato plants in a sunny greenhouse; 30 unfertilized plants grow in a shaded greenhouse. Fertilized plants yield more fruit. What is the main flaw?",
   [
    "Light is a confounding variable that differs between the groups",
    "The sample size is too small to see any effect",
    "The dependent variable should have been the amount of fertilizer",
    "There is no independent variable in the experiment"
   ],
   "Correct: Light is a confounding variable that differs between the groups. The extra yield could come from sunlight, fertilizer, or both. Thirty plants per group is a reasonable sample. Fertilizer is the independent variable, not the dependent one. Fertilizer presence is the independent variable, so one exists."
  ],
  [
   "Controls",
   "You test a fungal extract for killing Staphylococcus. Which plate is the POSITIVE control?",
   [
    "A plate treated with penicillin, which is known to kill this strain",
    "A plate treated with sterile water",
    "A plate treated with the fungal extract",
    "A plate with no bacteria added"
   ],
   "Correct: A plate treated with penicillin, which is known to kill this strain. A positive control shows the assay can detect killing. Sterile water is the negative control. The fungal extract is the treatment. A plate without bacteria checks contamination, not killing."
  ],
  [
   "Controls",
   "In the fungal extract test, the penicillin plate shows heavy bacterial growth. What should you conclude?",
   [
    "The experiment is not working properly, so the extract result cannot be trusted",
    "The fungal extract must be a stronger antibiotic than penicillin against this strain",
    "Penicillin promotes bacterial growth",
    "The negative control must have been contaminated"
   ],
   "Correct: The experiment is not working properly, so the extract result cannot be trusted. A failed positive control means the assay cannot detect killing, perhaps because the strain is resistant or the plates were faulty. Nothing about the extract's strength follows. Penicillin does not promote growth. The failure concerns the positive control, not the negative one."
  ],
  [
   "Design",
   "Why should subjects be assigned to treatment and control groups at random?",
   [
    "So that unknown differences among subjects are spread evenly between groups",
    "So that the experimenter can choose the healthiest subjects for the treatment",
    "So that the sample size is automatically large enough",
    "So that no control group is needed"
   ],
   "Correct: So that unknown differences among subjects are spread evenly between groups. Randomization prevents hidden factors from lining up with the treatment. Choosing the healthiest subjects introduces bias. Randomization does not set the sample size. A control group is still required."
  ],
  [
   "Design",
   "In a double-blind drug trial:",
   [
    "neither the patients nor the researchers interacting with them know who receives the drug or the placebo",
    "patients know which pill they get, but researchers do not",
    "two separate drugs are compared, and no placebo is used",
    "the same patients receive both the drug and the placebo at the same time, so each patient serves as their own control"
   ],
   "Correct: neither the patients nor the researchers interacting with them know who receives the drug or the placebo. This removes expectation effects on both sides. Patients knowing while researchers do not is not the definition. Double-blind refers to blinding, not to comparing two drugs. Patients cannot receive both treatments at once."
  ],
  [
   "Replication",
   "A researcher tests a new plant hormone on one plant and leaves another untreated. The treated plant grows taller. Why is this result weak?",
   [
    "With one plant per group, normal variation among individuals could explain the difference",
    "Plant height cannot be used as a dependent variable",
    "The untreated plant should have received a different hormone",
    "The researcher should have measured the amount of hormone in each plant, not the plant's height"
   ],
   "Correct: With one plant per group, normal variation among individuals could explain the difference. Replication shows whether a difference is larger than chance variation. Height is a fine dependent variable. A second hormone would add a variable and remove the control. The hormone is the independent variable, and the plant response is what should be measured."
  ],
  [
   "Chili experiment",
   "In the chili pepper experiment, which feature made the mild fruit a good control for the hot fruit?",
   [
    "It came from a closely related plant lacking capsaicin, so capsaicin was the main difference",
    "It was offered only to birds",
    "It contained more capsaicin than the hot fruit",
    "It was offered after the hot fruit had been eaten"
   ],
   "Correct: It came from a closely related plant lacking capsaicin, so capsaicin was the main difference. A good control differs only in the independent variable. Offering mild fruit to birds only would confound animal type with fruit type. It contained no capsaicin, not more. Order of presentation was not what made it a control."
  ],
  [
   "Chili experiment",
   "The directed deterrence hypothesis predicts that capsaicin deters mammals but not birds. Which result would REJECT this hypothesis?",
   [
    "Birds avoid hot fruit as strongly as mammals do",
    "Mammals eat mild fruit but avoid hot fruit",
    "Birds eat hot and mild fruit at similar rates",
    "Seeds passed by birds germinate successfully"
   ],
   "Correct: Birds avoid hot fruit as strongly as mammals do. The hypothesis predicts birds will not be deterred. Mammals avoiding hot fruit matches the prediction. Birds eating both types equally also matches. Germination after passing through birds supports the idea that birds are good seed dispersers."
  ],
  [
   "Correlation",
   "Cities with more ice cream sales have more sunburn cases. What is the best explanation?",
   [
    "Hot, sunny weather increases both, so the correlation does not show that one causes the other",
    "Eating ice cream makes skin more sensitive to sunburn",
    "Sunburns cause people to buy more ice cream",
    "The correlation proves a causal link between the two variables, so it needs no further testing"
   ],
   "Correct: Hot, sunny weather increases both, so the correlation does not show that one causes the other. Weather is a confounding variable driving both. Ice cream causing sunburn confuses correlation with causation. Reversing the direction makes the same error. Correlations never prove causation without further tests."
  ],
  [
   "Correlation",
   "An observational study finds that people who drink more coffee have more heart disease. Many heavy coffee drinkers in the study also smoke. What is the best conclusion?",
   [
    "Smoking may be a confounding variable, so coffee cannot be called the cause from these data",
    "Coffee causes heart disease, and smoking is irrelevant",
    "Heart disease causes people to drink more coffee",
    "Correlations found in observational studies are always meaningless and should simply be ignored"
   ],
   "Correct: Smoking may be a confounding variable, so coffee cannot be called the cause from these data. Researchers would need to account for smoking or run a controlled test. Calling smoking irrelevant ignores the confound. Reverse causation is possible but not supported by these data. Observational correlations are useful for generating hypotheses."
  ],
  [
   "Graphs",
   "By convention, where does the dependent variable go on a graph?",
   [
    "The y-axis (vertical)",
    "The x-axis (horizontal)",
    "In the legend only",
    "Either axis, as long as both have units"
   ],
   "Correct: The y-axis (vertical). The measured variable is plotted vertically. The x-axis holds the independent variable. The legend explains symbols but does not replace an axis. Convention fixes the axes, so they are not interchangeable."
  ],
  [
   "Graphs",
   "You measure the mean height of bean plants grown under red, blue, and green light. Which graph type fits best?",
   [
    "A bar chart with error bars",
    "A scatter plot with a best-fit line",
    "A histogram of heights",
    "A line graph connecting the three colors"
   ],
   "Correct: A bar chart with error bars. Light color is a categorical independent variable, so bars compare group means. A scatter plot is for two continuous variables. A histogram shows the distribution of a single variable. A line implies a continuous scale between colors."
  ],
  [
   "Graphs",
   "An enzyme's activity rises from 10 °C to a peak at 37 °C and falls sharply by 50 °C. Which interpretation is best supported?",
   [
    "The enzyme has an optimum near 37 °C and loses activity at higher temperatures, likely by denaturing",
    "Higher temperature always increases enzyme activity",
    "The enzyme is inactive below 37 °C",
    "Temperature is the dependent variable, because enzyme activity determines the temperature of the solution"
   ],
   "Correct: The enzyme has an optimum near 37 °C and loses activity at higher temperatures, likely by denaturing. The curve rises, peaks, then falls. Activity falls above the peak, so higher is not always better. Activity is lower but not zero below 37 °C. Temperature was set by the experimenter, so it is the independent variable."
  ],
  [
   "Statistics",
   "Two bar graphs show a treatment mean higher than a control mean. In graph 1, the 95% confidence-interval error bars overlap heavily; in graph 2 they are far apart. Which conclusion is best?",
   [
    "Graph 2 gives much stronger evidence of a real difference than graph 1",
    "Both graphs show equally strong evidence of a real difference",
    "Graph 1 gives stronger evidence because its bars are taller",
    "Neither graph can say anything, because error bars show only the sample size"
   ],
   "Correct: Graph 2 gives much stronger evidence of a real difference than graph 1. Widely separated 95% CIs indicate a difference unlikely to be chance. Heavy overlap in graph 1 means chance could explain it. Bar height does not measure certainty. Error bars show uncertainty or spread, not just sample size."
  ],
  [
   "Statistics",
   "A study reports P = 0.03 for a difference between treatment and control. This means:",
   [
    "if there were truly no effect, a difference this large would occur by chance about 3% of the time",
    "there is a 3% chance that the hypothesis is true",
    "the treatment changed the outcome by 3%",
    "97% of the subjects responded to the treatment"
   ],
   "Correct: if there were truly no effect, a difference this large would occur by chance about 3% of the time. That is the meaning of a P value, and since it is below 0.05 the result is statistically significant. A P value is not the probability that the hypothesis is true. It says nothing about effect size. It says nothing about the share of subjects who responded."
  ],
  [
   "Statistics",
   "A drug lowers blood pressure by 1 mmHg more than placebo in 20,000 patients (P = 0.01). Which statement is TRUE?",
   [
    "The effect is statistically significant but probably too small to matter clinically",
    "The effect is large because P is very small",
    "The result is not statistically significant, because an effect of only 1 mmHg is too small to count",
    "The study is flawed because it used a placebo"
   ],
   "Correct: The effect is statistically significant but probably too small to matter clinically. Large samples can detect tiny effects, so significant does not mean important. A small P value does not mean a large effect. P below 0.05 means significant regardless of size. A placebo control is good design."
  ],
  [
   "Statistics",
   "As the sample size in each group increases, the standard error of the mean:",
   [
    "decreases, so the mean is estimated more precisely",
    "increases, because more variation is included",
    "stays the same, because it depends only on the mean",
    "becomes equal to the standard deviation"
   ],
   "Correct: decreases, so the mean is estimated more precisely. Standard error equals standard deviation divided by the square root of the sample size. It does not increase with more data. It depends on spread and sample size, not on the mean. It equals the standard deviation only when the sample size is one."
  ],
  [
   "Log scales",
   "A culture starts with 1 cell that doubles every 20 minutes. How many cells are present after 2 hours, and how does this growth look on a logarithmic y-axis?",
   [
    "64 cells; a straight line",
    "12 cells; a straight line",
    "64 cells; a curve that bends sharply upward",
    "120 cells; a curve that levels off"
   ],
   "Correct: 64 cells; a straight line. Two hours is 6 doublings, and 2⁶ = 64; on a log axis each doubling adds the same height. Twelve cells treats doubling as adding two per step. A sharply bending curve is what the linear axis shows. One hundred twenty cells multiplies time by cells and ignores exponential growth."
  ],
  [
   "Data",
   "Mean fruit eaten (± 95% CI): mice, mild 80 ± 9%, hot 5 ± 3%; thrashers, mild 70 ± 8%, hot 72 ± 9%. Which conclusion is supported?",
   [
    "Capsaicin deters the mice but not the thrashers",
    "Capsaicin deters both species equally",
    "Thrashers prefer hot fruit to mild fruit",
    "Capsaicin evolved to deter every mammal species"
   ],
   "Correct: Capsaicin deters the mice but not the thrashers. Mouse intervals are far apart, while thrasher intervals overlap almost completely. Thrashers were not deterred, so the species were not equally affected. 72 versus 70 with overlapping intervals shows no preference. Generalizing to every mammal goes beyond the species tested."
  ],
  [
   "Graphs",
   "A histogram shows the number of finches at each beak depth before and after a drought. After the drought the peak shifts to the right and the bars are shorter overall. Which statement is supported?",
   [
    "Fewer birds survived, and survivors had deeper beaks on average",
    "Every surviving bird's beak grew deeper during the drought as it cracked harder seeds",
    "More birds were alive after the drought than before",
    "Beak depth became identical in all surviving birds"
   ],
   "Correct: Fewer birds survived, and survivors had deeper beaks on average. Shorter bars mean fewer birds, and a right shift means a larger mean. Individual beaks did not grow; the population's makeup changed. Shorter bars mean fewer birds alive, not more. A spread-out distribution remains, so beaks were not identical."
  ]
 ]
};
