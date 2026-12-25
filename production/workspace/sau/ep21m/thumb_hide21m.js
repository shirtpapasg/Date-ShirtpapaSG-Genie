// ep21m/thumb_hide21m.js: for the thumbnails only (ep21m/thumb21m.py adds it to the clean page): hides the big "24 cm!" word and the ruler's
// small label in the record scene, so the title and the hook banner carry the words.
if (S.record) { S.record.big.setAttribute("display", "none"); S.record.lRul.setAttribute("display", "none"); }
const _tg = document.getElementById("tag"); if (_tg) _tg.setAttribute("display", "none");
