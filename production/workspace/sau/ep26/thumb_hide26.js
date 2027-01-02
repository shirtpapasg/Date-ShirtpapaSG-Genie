// ep26/thumb_hide26.js: for the thumbnails only (ep26/thumb26.py adds it to the clean page): hides the small tags and chips under the title,
// so each thumbnail shows one creature, one path and the title.
if (S.povClose) { S.povClose.tag.setAttribute("display", "none"); S.povClose.row.setAttribute("display", "none"); if (S.povClose.mzRow) S.povClose.mzRow.setAttribute("display", "none"); }   // v2: the bubble row too (the title and banner go over it)
if (S.povHunt) S.povHunt.tag.setAttribute("display", "none");
if (S.wolbachia) { S.wolbachia.trick.setAttribute("display", "none"); S.wolbachia.ep9.setAttribute("display", "none"); }
