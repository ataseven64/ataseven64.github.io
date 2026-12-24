import type { MouseEvent } from "react";

// Smooth-scrolls to a section of the current page without going through the
// Next.js router. A router navigation fetches the page's data file first, and
// when the CDN still holds the previous build's copy of it the router falls
// back to a full reload, which lands at the top of the page. Native scrolling
// avoids that. A link with no #section scrolls to the very top. Keeps Next's history state so
// Back/Forward still work.
const trim = (path: string) => path.replace(/\/+$/, "") || "/";

export function scrollInPage(e: MouseEvent<HTMLAnchorElement>, href: string) {
  const [path, id = ""] = href.split("#");
  if (trim(window.location.pathname) !== trim(path)) return; // other pages: normal navigation
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  const target = id ? document.getElementById(id) : null;
  if (id && !target) return;
  e.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  if (target) target.scrollIntoView({ behavior, block: "start" });
  else window.scrollTo({ top: 0, behavior });
  history.replaceState(history.state, "", href);
}
