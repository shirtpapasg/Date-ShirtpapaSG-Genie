// ep24/thumb_hide24.js: for the thumbnails only (ep24/thumb24.py adds it to the clean page): hides the used-fuel source card so the title has room.
if (S.povUsed) S.povUsed.card.setAttribute("display", "none");
if (S.worldFR) S.worldFR.y50.setAttribute("display", "none");
// the episode thumbnail (landscape only): the energy bar's "100%" and "0%" labels and its small ⚡ are hidden (the red "90%" dashed line stays), so they never touch the title or banner
if (S.povUsed && window.innerWidth > window.innerHeight) S.povUsed.g.querySelectorAll("text").forEach(e => { if (e.textContent === "100%" || e.textContent === "0%" || e.textContent.trim() === "⚡") e.setAttribute("display", "none"); });
// 18 Dec: the episode thumbnail shows the pool at its brightest glow; the cooling loop beside it is hidden so the title has room
if (S.mwPool && S.mwPool.cool && window.innerWidth > window.innerHeight) S.mwPool.cool.setAttribute("display", "none");
