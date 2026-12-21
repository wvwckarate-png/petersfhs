import { lazy, useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import CourseHubTemplate from "../../college/CourseHubTemplate";
import { loadOtherProgress } from "../../../lib/progress";
import LanguageArtsIcon from "../LanguageArtsIcon";
import { HS_BRAND, bookPath } from "../courses";
import { bookContent } from "./content";
import BooksPage from "./BooksPage";
const GradebookPage = lazy(() => import("../exams/GradebookPage"));
const ExamPage = lazy(() => import("../exams/ExamPage"));

// /high-school/ela9          opens the book used last (or the list of books, the first time)
// /high-school/ela9/books    the list of books
// /high-school/ela9/gradebook  the real exams and their grades
// /high-school/ela9/<book>/exam/<n>  one exam: take it, or see it graded
// /high-school/ela9/<book>   one book: its own tests, flashcards, questions and saved progress
export default function Ela9Page({ course, bookId, examId }) {
  const book = course.books.find((b) => b.id === bookId);
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    if (book || bookId === "gradebook") return undefined;
    let live = true;
    loadOtherProgress().then((p) => { if (live) setProgress(p.highschool[course.id]); });
    return () => { live = false; };
  }, [book, bookId, course.id]);

  const brand = useMemo(() => ({
    ...HS_BRAND, tag: course.name, icon: <LanguageArtsIcon size={24} />, back: { to: `/high-school/${course.id}/books`, label: "All books" },
    navLinks: book && [{ to: `/high-school/${course.id}/gradebook#${book.id}`, label: "Exams & Grades" }],
  }), [course, book]);

  if (book && examId) return <ExamPage key={`${book.key}-${examId}`} course={course} book={book} exam={Number(examId)} />;
  if (bookId === "gradebook") return <GradebookPage course={course} />;

  if (book) return <CourseHubTemplate key={book.key} course={{ id: book.key, name: book.name }} content={bookContent(book)} brand={brand} />;
  if (bookId && bookId !== "books") return <Navigate to={`/high-school/${course.id}/books`} replace />;
  if (!bookId && progress?.current) return <Navigate to={bookPath(course, progress.current.book)} replace />;
  if (!bookId && !progress) return null; // a moment while the last book is looked up
  return <BooksPage course={course} progress={progress} />;
}
