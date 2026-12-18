"""Step-by-step visual walkthroughs for College Hub units (HTML + the .sw-* CSS in CourseHubTemplate.jsx).

The student learns visually: show a solution as Step 1 -> Step 2 -> Step 3, with arrows to the next step,
callouts like "multiply by THIS", every number color-matched from where it is given to where it is plugged
in, and units visibly cancelling. Use these in study sections ({"html": walk(...)}) AND in questions:
put the walkthrough in the unit's `figs` map and reference it with {{html:id}} in a stem or explanation.

    import sys; sys.path.insert(0, "scripts/lib"); from steps import *

    w = walk(
        "Grams to moles",                                   # small caps title
        "How many moles are in 25.0 g of NaCl?",            # the problem as asked
        given=[t("25.0 g NaCl", k=1), t("M = 58.44 g/mol", k=2)],
        steps=[
            step("Start from what you are given", row(t("25.0 ~~g NaCl~~", k=1))),
            nxt("multiply by the molar mass, flipped so grams cancel"),
            step("Multiply by the conversion factor",
                 row(t("25.0 ~~g NaCl~~", k=1), op("×"),
                     call("multiply by THIS", frac("1 mol NaCl", "58.44 ~~g NaCl~~", k=2)),
                     op("="), ans("0.428 mol NaCl")),
                 note="Grams on top meet grams on the bottom and cancel; mol is left."),
        ],
        answer="0.428 mol NaCl (3 significant figures, set by 25.0 g)",
        check="25 g is a bit under half of 58 g, so a bit under half a mole. ✓")

Building blocks (all return HTML strings; text may contain <sub>, <sup>, <b>, <i>):
  t(text, k=None)            a quantity pill. k = 1..5 picks a color; use the SAME k everywhere the same number
                             appears (given list, formula, plug-in) so the eye can follow it.
  frac(num, den, k=None)     a conversion factor / ratio drawn as a real fraction.
  ~~unit~~ inside any text   strikes the unit through in red (cancelled).
  op(s)                      an operator: "×", "÷", "=", "+", "−", "→".
  txt(s)                     plain words inside a row.
  call(label, token, below=False)   a red callout label with an arrow pointing at the token.
  ans(text)                  the green result of a step.
  row(*tokens)               one line of the work (wraps on phones).
  step(head, *rows, note=None, html=None)   a numbered step box (numbers are assigned in order by walk()).
                             `html` lets a step show any picture (an SVG diagram, a Lewis structure stage).
  nxt(text)                  the gold down-arrow between steps ("carry 0.428 mol into Step 3").
  table(headers, rows)       a small table (data, ICE tables).
  walk(title, problem, steps, answer=None, check=None, given=None)   the whole walkthrough.
  annotate(fig_id, marks, caption="", width=None)   an OpenStax/Commons figure from figures.js with callout
                             arrows drawn over it. marks = [(x, y, "label", (tx, ty)), ...] in the image's own
                             pixel coordinates: the label sits at (x, y) and an arrow points to (tx, ty)
                             (omit the target for a plain label). Credit line is added automatically.
"""
import html as _html
import json
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))


_SUP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺", "0123456789−+")


def _fmt(s):
    s = str(s)
    # Unicode superscripts (10⁻⁶) render poorly in the pills; turn each run into <sup>…</sup>.
    s = re.sub(r"[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+", lambda m: "<sup>" + m.group(0).translate(_SUP) + "</sup>", s)
    return re.sub(r"~~(.+?)~~", r'<span class="sw-x">\1</span>', s)


def _k(k):
    return f" sw-k{k}" if k else ""


def t(text, k=None):
    return f'<span class="sw-t{_k(k)}">{_fmt(text)}</span>'


def frac(num, den, k=None):
    return f'<span class="sw-f{_k(k)}"><span>{_fmt(num)}</span><span>{_fmt(den)}</span></span>'


def op(s):
    return f'<span class="sw-op">{s}</span>'


def txt(s):
    return f'<span class="sw-txt">{_fmt(s)}</span>'


def call(label, token, below=False):
    return f'<span class="sw-c{" below" if below else ""}"><span class="sw-tag">{_fmt(label)}</span>{token}</span>'


def ans(text):
    return f'<span class="sw-t sw-ans">{_fmt(text)}</span>'


def row(*tokens):
    # Glue each operator to the token after it, so a line never wraps leaving "×" or "=" dangling.
    out, i, toks = [], 0, list(tokens)
    while i < len(toks):
        if 'class="sw-op"' in toks[i] and i + 1 < len(toks):
            out.append('<span class="sw-g">' + toks[i] + toks[i + 1] + "</span>")
            i += 2
        else:
            out.append(toks[i])
            i += 1
    return '<div class="sw-row">' + "".join(out) + "</div>"


def step(head, *rows, note=None, html=None):
    return {"head": head, "rows": list(rows), "note": note, "html": html}


def nxt(text):
    return {"next": text}


def table(headers, rows):
    h = "".join(f"<th>{_fmt(x)}</th>" for x in headers)
    b = "".join("<tr>" + "".join(f"<td>{_fmt(c)}</td>" for c in r) + "</tr>" for r in rows)
    return f"<table><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table>"


def walk(title, problem, steps, answer=None, check=None, given=None):
    out = ['<div class="sw">', f'<div class="sw-title">{_fmt(title)}</div>']
    if problem:
        out.append(f'<p class="sw-prob">{_fmt(problem)}</p>')
    if given:
        out.append('<div class="sw-given"><span>Given:</span>' + "".join(given) + "</div>")
    n = 0
    for s in steps:
        if "next" in s:
            out.append(f'<div class="sw-next"><span>{_fmt(s["next"])}</span></div>')
            continue
        n += 1
        body = f'<div class="sw-h">{_fmt(s["head"])}</div>' + "".join(s["rows"])
        if s.get("html"):
            body += f'<div style="margin-top:8px">{s["html"]}</div>'
        if s.get("note"):
            body += f'<div class="sw-note">{_fmt(s["note"])}</div>'
        out.append(f'<div class="sw-step"><div class="sw-n">{n}</div><div>{body}</div></div>')
    if answer:
        out.append(f'<div class="sw-final">Answer: {_fmt(answer)}</div>')
    if check:
        out.append(f'<div class="sw-check"><b>Sense check:</b> {_fmt(check)}</div>')
    out.append("</div>")
    return "".join(out)


_FIGS = None


def _figs():
    global _FIGS
    if _FIGS is None:
        src = open(os.path.join(ROOT, "src/hubs/college/figures.js"), encoding="utf8").read()
        _FIGS = json.loads(src[src.index("{"): src.rindex("}") + 1])
    return _FIGS


def annotate(fig_id, marks, caption="", width=None):
    """OpenStax/Commons figure (already fetched into figures.js) with SVG callouts over it."""
    from PIL import Image
    f = _figs()[fig_id]
    W, H = Image.open(os.path.join(ROOT, "public", f["src"].lstrip("/"))).size
    fs = max(12, round(W / 38))
    svg = [f'<svg viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">',
           f'<defs><marker id="swah-{fig_id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="{fs/3:.1f}" markerHeight="{fs/3:.1f}" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#D2451E"/></marker></defs>']
    for m in marks:
        x, y, label = m[0], m[1], m[2]
        tgt = m[3] if len(m) > 3 else None
        lines = str(label).split("\n")
        w = max(len(l) for l in lines) * fs * 0.56 + fs * 0.9
        h = len(lines) * fs * 1.2 + fs * 0.5
        if tgt:
            svg.append(f'<line x1="{x}" y1="{y}" x2="{tgt[0]}" y2="{tgt[1]}" stroke="#D2451E" stroke-width="{fs/6:.1f}" marker-end="url(#swah-{fig_id})"/>')
        svg.append(f'<rect x="{x - w/2:.0f}" y="{y - h/2:.0f}" width="{w:.0f}" height="{h:.0f}" rx="{fs*0.4:.0f}" fill="#fff" stroke="#D2451E" stroke-width="{fs/8:.1f}"/>')
        for i, l in enumerate(lines):
            ty = y - h / 2 + fs * 0.25 + fs * 1.2 * (i + 0.8)
            svg.append(f'<text x="{x}" y="{ty:.0f}" text-anchor="middle" font-family="Nunito, Arial, sans-serif" font-weight="800" font-size="{fs}" fill="#8C2A0C">{_html.escape(l)}</text>')
    svg.append("</svg>")
    credit = (f'Source: {f.get("author") or "Wikimedia Commons"} ({f["license"]}), via '
              f"<a href='{f['page']}' target='_blank' rel='noopener noreferrer'>Wikimedia Commons</a>; callouts added.")
    style = f' style="max-width:{width}px"' if width else ""
    return (f'<figure class="wp-fig"{style}><div class="sw-ann-box"><img src="{f["src"]}" alt="{_html.escape(f["alt"])}" loading="lazy" />'
            + "".join(svg) + f'</div><figcaption><strong>{caption}</strong> <span class="wp-credit">{credit}</span></figcaption></figure>')
