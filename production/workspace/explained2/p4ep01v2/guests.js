// guests.js (P4 EP1 v3, the teacher's rule of 28 Nov 2026: "side characters only for their own moment"; SERIES_FORMAT 6z): Uncle Lim is
// on screen only while he is doing something or saying his line: the cold open while Momo says "Your race with Uncle Lim starts in three
// minutes!" (the base camera's pull-back reveals him at the start line; he leaves on the director's cut), the flashback ride past the
// bicycle bay, the race, the victory lap, and his "Slowly, slowly also can win one, mah." at the finish (he leaves on the cut after it).
// He is no longer parked in the background of the fix cards, the title, the runaway's end or the look-closer at his bike (the bike stays).
window.LIM_WIN = () => [[LT("c103") - .5, LT("c104") - .2], [GSC("bay").t0, GSC("bay").t1], [GSC("race").t0, GSC("race").t1], [GSC("ride").t0, GSC("ride").t1], [LT("e1303") - .8, LE("e1303") + .3]];
const GSC = (n) => TL.scenes.find((s) => s.name === n);
window.limOK = (t) => window.LIM_WIN().some(([a, b]) => t >= a && t < b);
