import type { MouseEvent } from "react";

// Opens a new Gmail message to `to`:
// - iPhone/iPad: the Gmail app (googlegmail:// link). If the app is not
//   installed the page is still visible a moment later, so Gmail on the web
//   opens instead.
// - Android: the Gmail app through an intent; Chrome opens Gmail on the web
//   by itself when the app is missing (browser_fallback_url).
// - Computers: Gmail on the web in a new tab (the link's own href).
export function gmailWebUrl(to: string) {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}`;
}

export function openGmail(e: MouseEvent<HTMLAnchorElement>, to: string) {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);
  if (!isIOS && !isAndroid) return; // computers: follow the web link

  e.preventDefault();
  const web = gmailWebUrl(to);

  if (isAndroid) {
    window.location.href =
      `intent:${to}#Intent;action=android.intent.action.SENDTO;scheme=mailto;` +
      `package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(web)};end`;
    return;
  }

  // iOS: try the app, fall back to the web if we are still here.
  let left = false;
  const onHide = () => {
    if (document.visibilityState === "hidden") left = true;
  };
  document.addEventListener("visibilitychange", onHide);
  window.setTimeout(() => {
    document.removeEventListener("visibilitychange", onHide);
    if (!left) window.location.href = web;
  }, 1500);
  window.location.href = `googlegmail:///co?to=${encodeURIComponent(to)}`;
}
