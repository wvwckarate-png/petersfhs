import { useEffect, useMemo, useState } from "react";
import { Navigate } from "react-router-dom";
import CourseHubTemplate from "../../college/CourseHubTemplate";
import { loadOtherProgress } from "../../../lib/progress";
import LanguageArtsIcon from "../LanguageArtsIcon";
import { HS_BRAND, bookPath } from "../courses";
import { bookContent } from "./content";
import BooksPage from "./BooksPage";

// /high-school/ela9          opens the book used last (or the list of books, the first time)
// /high-school/ela9/books    the list of books
// /high-school/ela9/<book>   one book: its own tests, flashcards, questions and saved progress
export default function Ela9Page({ course, bookId }) {
  const book = course.books.find((b) => b.id === bookId);
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    if (book) return undefined;
    let live = true;
    loadOtherProgress().then((p) => { if (live) setProgress(p.highschool[course.id]); });
    return () => { live = false; };
  }, [book, course.id]);

  const brand = useMemo(() => ({
    ...HS_BRAND, tag: course.name, icon: <LanguageArtsIcon size={24} />, back: { to: `/high-school/${course.id}/books`, label: "All books" },
  }), [course]);

  if (book) return <CourseHubTemplate key={book.key} course={{ id: book.key, name: book.name }} content={bookContent(book)} brand={brand} />;
  if (bookId && bookId !== "books") return <Navigate to={`/high-school/${course.id}/books`} replace />;
  if (!bookId && progress?.current) return <Navigate to={bookPath(course, progress.current.book)} replace />;
  if (!bookId && !progress) return null; // a moment while the last book is looked up
  return <BooksPage course={course} progress={progress} />;
}
