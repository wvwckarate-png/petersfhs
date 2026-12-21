import { HS_COLOR } from "./courses";

// An open book with a pencil across it.
export default function LanguageArtsIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 8C10 6.4 7 5.8 3 5.8v12c4 0 7 .6 9 2.2 2-1.6 5-2.2 9-2.2v-5" stroke={HS_COLOR} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8v12" stroke={HS_COLOR} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M14.6 12.4l.6-2.6 5.6-5.6 2 2-5.6 5.6-2.6.6z" stroke="#D9822B" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
