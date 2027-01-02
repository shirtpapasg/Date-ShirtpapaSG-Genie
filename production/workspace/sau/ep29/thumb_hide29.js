// ep29/thumb_hide29.js: for the thumbnails only (ep29/thumb29.py adds it to the clean page): hides the cards and words over the povGlow star
// (the warm and red sky tints, the STRONTIUM card, "very, very hot!", "RED!", the thermometer and the "You" tag) so the title and Momo have room.
if (S.povGlow) ["card", "hot", "red", "th", "tag", "tH", "tR"].forEach(k => S.povGlow[k] && S.povGlow[k].setAttribute("display", "none"));
// Short 2: the "ride the sound!" tag is hidden so the counter and BOOM stand alone
if (S.povRace) ["ride", "tag"].forEach(k => S.povRace[k] && S.povRace[k].setAttribute("display", "none"));
