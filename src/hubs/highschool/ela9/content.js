import { buildCourseContent } from "../../college/builders";
import { TESTS } from "./books/britishTradition1";
import { BEOWULF } from "./books/beowulf";
import { GAWAIN } from "./books/gawain";
import { MIDSUMMER } from "./books/midsummer";
import { HOUND } from "./books/hound";

// Tests for each book, by the book's saved-progress key (see HS_COURSES in ../courses.js).
export const BOOK_TESTS = {
  ela9: TESTS, "ela9-beowulf": BEOWULF, "ela9-gawain": GAWAIN, "ela9-midsummer": MIDSUMMER, "ela9-hound": HOUND,
};

const built = {};
export const bookContent = (book) => built[book.key] || (built[book.key] = buildCourseContent(book.name, BOOK_TESTS[book.key]));

export const bookTotals = (book) => {
  const tests = BOOK_TESTS[book.key];
  // Reference sheets (quick facts, literary devices) are not counted as tests.
  return { tests: tests.filter((t) => /test|quiz|exam/i.test(t.label)).length, cards: tests.reduce((n, t) => n + t.cards.length, 0), questions: tests.reduce((n, t) => n + t.questions.length, 0) };
};
