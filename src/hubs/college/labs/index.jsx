// <college-lab name="titration"></college-lab> in a study guide becomes a working lab.
// It is a custom element because study guides are plain HTML strings: it starts itself wherever that HTML lands.
import React from "react";
import { createRoot } from "react-dom/client";
import { CSS } from "./kit";
import { LABS as CHEM116 } from "./chem116";
import { LABS as BIO115 } from "./bio115";
import { LABS as PHYS101 } from "./phys101";
import { LABS as PHYS102 } from "./phys102";
import { LABS as PSIO241 } from "./psio241";
import { LABS as BIO117 } from "./bio117";
import { LABS as BIO219 } from "./bio219";
import { LABS as KIN } from "./kin";

const LABS = { ...CHEM116, ...BIO115, ...PHYS101, ...PHYS102, ...PSIO241, ...BIO219, ...BIO117, ...KIN };

if (typeof window !== "undefined" && !customElements.get("college-lab")) {
  const style = document.createElement("style"); style.textContent = CSS; document.head.appendChild(style);
  customElements.define("college-lab", class extends HTMLElement {
    connectedCallback() {
      this.style.display = "block";
      const L = LABS[this.getAttribute("name")];
      if (!L || this.root) return;
      this.root = createRoot(this); this.root.render(<L />);
    }
    disconnectedCallback() { const r = this.root; this.root = null; if (r) setTimeout(() => r.unmount(), 0); }
  });
}
