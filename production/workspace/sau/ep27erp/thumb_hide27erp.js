// ep27erp/thumb_hide27erp.js: for the thumbnails only (ep27erp/thumb27erp.py adds it to the clean page).
// the episode thumbnail (landscape only): the gantry's "ERP" sign sits under the title, so it is hidden there
if (S.answer && window.innerWidth > window.innerHeight) S.answer.g.querySelectorAll("text").forEach(e => { if (e.textContent === "ERP") e.parentNode.setAttribute("display", "none"); });
// the Short 1 thumbnail: the "REPLAY · SLOW MOTION" chip would sit under the title
if (S.povPass) S.povPass.rep.setAttribute("display", "none");
