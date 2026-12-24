import { Link } from "react-router-dom";
import HubTopBar from "../../../components/HubTopBar";
import LanguageArtsIcon from "../LanguageArtsIcon";
import { timeAgo } from "../../../lib/progress";
import { HS_DEEP, HS_PALE, bookPath } from "../courses";
import { bookTotals } from "./content";

const CSS = `
  .hsb-page{min-height:100vh; box-sizing:border-box; width:100%; background:#FAF9F5; padding:40px 24px 80px; font-family:'Nunito',sans-serif; color:#2E332E; text-align:left;}
  .hsb-main{max-width:980px; margin:0 auto;}
  .hsb-main h2{font-family:'Manrope',sans-serif; font-weight:800; font-size:26px; line-height:1.25; color:${HS_DEEP}; margin:0 0 6px;}
  .hsb-sub{font-size:16.5px; line-height:1.55; margin:0 0 22px; color:#4D564E;}
  .hsb-h3{font-family:'Manrope',sans-serif; font-weight:800; font-size:18px; color:${HS_DEEP}; margin:34px 0 12px;}
  .hsb-grid{display:grid; grid-template-columns:repeat(auto-fill,minmax(290px,1fr)); gap:18px;}
  .hsb-book{display:flex; min-height:176px; background:#fff; border:1px solid #E4E4DC; border-radius:6px 16px 16px 6px; overflow:hidden; text-decoration:none; color:inherit; box-shadow:0 3px 10px rgba(21,70,80,.06); transition:transform .18s ease, box-shadow .18s ease;}
  .hsb-book:hover{transform:translateY(-3px); box-shadow:0 10px 24px rgba(21,70,80,.14);}
  .hsb-book:focus-visible{outline:3px solid #E9A04F; outline-offset:2px;}
  .hsb-spine{width:18px; flex-shrink:0; background:var(--book); border-right:3px double rgba(255,255,255,.55);}
  .hsb-body{flex:1; min-width:0; padding:18px 18px 16px; display:flex; flex-direction:column;}
  @media (max-width:560px){ .hsb-book{min-height:0;} }
  .hsb-name{font-family:'Manrope',sans-serif; font-weight:800; font-size:18.5px; line-height:1.3; color:var(--book);}
  .hsb-about{font-size:14.5px; line-height:1.45; margin-top:4px; color:#4D564E;}
  .hsb-foot{margin-top:auto; padding-top:16px;}
  .hsb-track{height:7px; border-radius:7px; background:#ECEDE7; overflow:hidden;}
  .hsb-fill{height:100%; background:var(--book); border-radius:7px;}
  .hsb-nums{font-size:13.5px; line-height:1.45; margin-top:8px; color:#4D564E;}
  .hsb-tag{align-self:flex-start; font-weight:800; font-size:12.5px; background:${HS_PALE}; color:${HS_DEEP}; border-radius:100px; padding:2px 11px; margin-bottom:9px;}
  .hsb-gb{display:flex; align-items:center; justify-content:space-between; gap:16px; background:${HS_DEEP}; color:#fff; border-radius:16px; padding:16px 22px; margin:0 0 24px; text-decoration:none; font-size:15.5px; line-height:1.5;}
  .hsb-gb b{font-family:'Manrope',sans-serif; font-size:18px;} .hsb-gb:hover{background:#1F6470;} .hsb-gb:focus-visible{outline:3px solid #E9A04F; outline-offset:2px;}
  @media (max-width:560px){ .hub-bar-icon{display:none !important;} .hub-bar-inner h1{font-size:15px !important; line-height:1.3;} }
  @media (prefers-reduced-motion:reduce){ .hsb-book{transition:none;} .hsb-book:hover{transform:none;} }`;

function Book({ course, book, p, current }) {
  const { tests, cards, questions } = bookTotals(book);
  const known = Math.min(p.cardsKnown, cards), done = Math.min(p.done, questions);
  const pct = Math.round(((known + done) / (cards + questions)) * 100);
  return (
    <Link to={bookPath(course, book)} className="hsb-book" style={{ "--book": book.color }}>
      <span className="hsb-spine" aria-hidden="true" />
      <span className="hsb-body">
        {current && <span className="hsb-tag">Last opened {timeAgo(p.lastActive)}</span>}
        <span className="hsb-name">{book.name}</span>
        <span className="hsb-about">{book.about}</span>
        <span className="hsb-foot">
          <span className="hsb-track" style={{ display: "block" }}><span className="hsb-fill" style={{ display: "block", width: `${pct}%` }} /></span>
          <span className="hsb-nums" style={{ display: "block" }}>
            {known || done ? <><b>{known}</b> of {cards} cards known · <b>{done}</b> of {questions} questions</> : <>{tests} tests · {cards} flashcards</>}
          </span>
        </span>
      </span>
    </Link>
  );
}

export default function BooksPage({ course, progress }) {
  const none = { cardsKnown: 0, done: 0, lastActive: 0 };
  const items = course.books.map((book) => {
    const p = progress?.books[book.key] || none, t = bookTotals(book);
    return { book, p, current: progress?.current?.book.key === book.key, finished: p.done >= t.questions };
  });
  const group = (list) => <div className="hsb-grid">{list.map((x) => <Book key={x.book.key} course={course} {...x} />)}</div>;
  // The book in use comes first; finished books (every question answered) move to the bottom.
  const active = items.filter((x) => !x.finished).sort((a, b) => b.current - a.current);
  const finished = items.filter((x) => x.finished);
  return (
    <div className="hsb-page">
      <style>{CSS}</style>
      <HubTopBar title={course.name} tag="High School · Peters Family Homeschool" icon={<LanguageArtsIcon size={24} />}
        titleColor={HS_DEEP} tagColor="#5F6B66" border="#ECEAE3" pillBg={HS_PALE} pillColor={HS_DEEP} />
      <main className="hsb-main">
        <h2>Choose a book</h2>
        <p className="hsb-sub">Each book has its own tests, with a study guide, flashcards and practice questions for every one.</p>
        <Link to={`/high-school/${course.id}/gradebook`} className="hsb-gb">
          <span><b>Exams & Grade Book</b><br />Ready for the real test? Take it here. Every grade is saved.</span><span aria-hidden="true">→</span>
        </Link>
        {active.length > 0 && group(active)}
        {finished.length > 0 && <><h3 className="hsb-h3">Finished</h3>{group(finished)}</>}
      </main>
    </div>
  );
}
