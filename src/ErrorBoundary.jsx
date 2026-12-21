import React from "react";

// After an update, a tab that was already open can ask for a page file that no longer exists (the host answers with
// the home page instead, and the browser may keep that wrong copy for hours). Each browser words the error differently.
const MISSING_FILE = /dynamically imported module|importing a module script failed|not a valid javascript mime type|unable to preload/i;
const RETRY_KEY = "petersfhs-page-reload"; // this tab only
const RETRY_GAP = 60 * 1000;

function canReload() {
  try {
    if (Date.now() - Number(sessionStorage.getItem(RETRY_KEY) || 0) < RETRY_GAP) return false;
    sessionStorage.setItem(RETRY_KEY, String(Date.now()));
    return true;
  } catch { return false; } // can't remember the attempt, so don't risk reloading over and over
}

// Replace any wrong copies the browser kept, then load the current version of the same page.
async function reloadFresh(error) {
  const urls = new Set(performance.getEntriesByType("resource").map((e) => e.name));
  const named = /https?:\/\/\S+/.exec(error?.message || "");
  if (named) urls.add(named[0]);
  const files = [...urls].filter((u) => u.startsWith(`${window.location.origin}/assets/`));
  await Promise.race([
    Promise.allSettled(files.map((u) => fetch(u, { cache: "reload" }))),
    new Promise((done) => setTimeout(done, 6000)),
  ]);
  window.location.reload();
}

// Catches render errors so a bug in one page shows a friendly message
// instead of a blank white screen.
export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false, reloading: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error("Page crashed", error, info);
    if (MISSING_FILE.test(error?.message || "") && navigator.onLine && canReload()) {
      this.setState({ reloading: true });
      reloadFresh(error);
    }
  }

  render() {
    if (!this.state.failed) return this.props.children;
    if (this.state.reloading) return <div style={styles.wrap}><p style={styles.text}>Getting the latest version…</p></div>;
    return (
      <div style={styles.wrap}>
        <h1 style={styles.title}>Something went wrong</h1>
        <p style={styles.text}>This page hit an unexpected problem. Your saved progress is safe.</p>
        <button type="button" onClick={() => { this.setState({ reloading: true }); reloadFresh(); }} style={{ ...styles.btn, border: "none", font: "inherit", fontWeight: 700, cursor: "pointer", margin: "0 10px 10px 0" }}>Try again</button>
        <a href="/" style={styles.btn}>Back to Homeschool Hub</a>
      </div>
    );
  }
}

const styles = {
  wrap: { margin: "auto", textAlign: "center", padding: 32, fontFamily: "sans-serif", color: "#2E332E" },
  title: { fontSize: 26, fontWeight: 800 },
  text: { color: "#767F73", margin: "10px 0 20px" },
  btn: { display: "inline-block", background: "#5E7A55", color: "white", textDecoration: "none", padding: "10px 20px", borderRadius: 100, fontWeight: 700 },
};
