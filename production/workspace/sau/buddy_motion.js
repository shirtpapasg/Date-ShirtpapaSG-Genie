/* sau/buddy_motion.js: the buddy motion of "TheOneApp, Explained", for every "TheOneApp, Explored" episode (shared by all of them).
   The teacher, 12 Dec 2026: "the pet buddies no longer stretch and move properly. it's just still pose with animated mouth only ... no longer
   change pose ... use the Explained buddy motion for all Explored episodes."

   Load it right after the episode's lib*.js (each <ep>/build.sh lists it in LIBS). It replaces xShow (same call: xShow(g, x, y, h, pose, t, o))
   and keeps the episode's sprites (SPR17), lip-sync (MOUTH / xTalk), timeline (TL) and scene code exactly as they are. What it adds, all
   ported from explained2 (kit/motion.js and p5ep27ex/lib.js buddy0 / reactAt / blinkAt; MOTION_GUIDE.md rules 2, 3, 4, 6, 7, 9):
     life       breathing from the feet, a slow weight shift (Motion.hold: a moving hold), Explained's blink timing;
     talking    the speaker bounces and squashes on the stressed beats of its own mouth envelope, lifts a little with loudness, takes a new
                head-and-body tilt at every sentence (sprung), and leans towards the others in a group shot; a hop lands on cue words;
     gestures   when the scene asks only for "sit", every buddy line gets gestures picked from its words (question -> thinking,
                surprise / "?!" -> surprised, "look / see / this" -> pointing, "yes / now you know" -> cheer, "hello / bye" -> waving,
                "oops / wrong" -> oops). The painted poses have no moving mouth, so a gesture shows in the line's own pauses (mouth shut
                for 0.3 s or more) and after its last word; a stretch of talk longer than 3.6 s gets one at its quietest half second;
     listeners  lean towards whoever speaks in the same shot (sprung, late, never together), nod-hop at each sentence someone else starts,
                and one of them (taking turns) answers a real question with the thinking pose (Explained's reactAt, unchanged rules);
     swaps      every pose change pops as in Explained: 0.1 s of squash on the old picture, a hard cut to the new one stretched tall, an
                overshoot that settles in about 0.3 s, a small lift, a ring of sparkles and two dust puffs (the approved pose test:
                never a cross-fade). A sit -> sit line start gets a half-size pop. Cheering bounces with a squash on each landing,
                waving rocks the whole body.
   Every value is a pure function of t and the timeline (any frame, any order, any worker). One exception, noted: a pose change that the
   SCENE makes (an explicit pose) is only known by comparing with the frame before, so its pop shows when frames run in order (render.js
   does), and is skipped after a seek. Feet stay planted (all scaling and tilting is about the feet), sizes are unchanged, nothing is ever
   flipped (o.flip is the scene's), and the buddies move up, never down into the caption band. */
(function () {
  "use strict";
  if (typeof xShow !== "function" || typeof SPR17 === "undefined" || typeof TL === "undefined") return;

  /* ---------- explained2/kit/motion.js (the helpers used here, copied unchanged) ---------- */
  const TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const hash = (...xs) => { let h = 2166136261; for (const x of xs) { h ^= Math.round(x * 1000) | 0; h = Math.imul(h, 16777619); h ^= h >>> 13; } return ((h >>> 0) % 100000) / 100000; };
  const noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i, seed), hash(i + 1, seed), u) * 2 - 1; };
  const spring = (t, t0, freq = 3.2, damp = 7) => { const x = t - t0; if (x <= 0) return 0; const w = TAU * freq; return 1 - Math.exp(-damp * x) * (Math.cos(w * x) + (damp / w) * Math.sin(w * x)); };
  const squash = (k) => { const sy = 1 + k; return { sx: 1 / Math.sqrt(Math.max(.2, sy)), sy }; };
  const hop = (t, t0, { height = 120, up = .34, ant = .14, crouch = .16, squashAmt = .2, settle = 5.5 } = {}) => {
    const a = t0 - up, x = t - a;
    if (t < a - ant || height <= 0) return { y: 0, sx: 1, sy: 1, air: 0 };
    if (t < a) { const k = -crouch * Math.sin(Math.PI * .5 * ((t - (a - ant)) / ant)); return { y: 0, ...squash(k), air: 0 }; }
    if (t < t0) { const u = x / up, y = 4 * height * u * (1 - u), v = Math.abs(1 - 2 * u); return { y, ...squash(.14 * v), air: Math.sin(Math.PI * u) }; }
    const k = -squashAmt * Math.exp(-(t - t0) * settle * 1.6) * Math.cos(TAU * settle * .55 * (t - t0));
    return { y: 0, ...squash(k), air: 0 };
  };
  const hold = (t, seed = 0, amp = 1) => ({ x: noise(t * .45, seed) * 3 * amp, y: noise(t * .38, seed + 9) * 2.4 * amp, rot: noise(t * .33, seed + 17) * .5 * amp });

  /* ---------- explained2/p5ep27ex/lib.js (the buddy helpers, copied) ---------- */
  const ss = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
  const ePulse = (t, t0, a = .07, d = .3) => { const u = t - t0; return u < -a ? 0 : u < 0 ? ss(-a, 0, u) : Math.exp(-u / d * 3); };
  const eHop = (t, t0, d = .34, h = 1) => { const u = (t - t0) / d; return u <= 0 || u >= 1 ? 0 : 4 * u * (1 - u) * h; };
  const eHash = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  function blinkAt(who, t) { const per = 3.9, ph = { pip: .9, basil: 2.1, momo: 3.0 }[who] || 0; const k = Math.floor((t + ph) / per), tb = k * per - ph + eHash(k, who.length) * 1.4; return t >= tb && t < tb + .1; }
  const REACT_DLY = { pip: .12, basil: .27, momo: .42 };   // listeners turn and react late, and never together (rule 6)
  const PH = { pip: .9, basil: 0, momo: 1.9 };
  const BUDS = ["pip", "basil", "momo"];
  const n4 = (v) => Math.round(v * 10000) / 10000;

  /* ---------- the timeline, read once: every spoken line with its words, sentences, beats, gestures ---------- */
  let D = null;
  function data() {
    if (D) return D;
    const MO = window.MOUTH || {}, byId = {};
    for (const id in MO) byId[id] = MO[id];
    const words = []; for (const c of TL.caps || []) for (const w of c.w || []) words.push(w);
    words.sort((a, b) => a.a - b.a);
    const lines = [], sents = [];
    for (const s of TL.segs || []) {
      if (s.silent) continue; const M = byId[s.id], who = M ? M.who : "heart";
      const ws = words.filter((w) => w.a >= s.t0 - .06 && w.a < s.t1 + .02);
      const L = { id: s.id, who, t0: s.t0, t1: s.t1, m: M ? M.m : null, words: ws, sents: [], wins: [], stress: [] };
      let cur = null;
      ws.forEach((w) => { if (!cur) { cur = { t: w.a, end: w.b, txt: "", who, L }; L.sents.push(cur); sents.push(cur); }
        cur.txt += (cur.txt ? " " : "") + w.t; cur.end = w.b; if (/[.!?]["')\]]*$/.test(w.t)) cur = null; });
      if (!L.sents.length) { const c = { t: s.t0, end: s.t1, txt: "", who, L }; L.sents.push(c); sents.push(c); }
      lines.push(L);
    }
    sents.sort((a, b) => a.t - b.t); sents.forEach((g, i) => { g.k = i; });
    lines.forEach((L) => { if (L.m) plan(L, lines); });
    return (D = { lines, sents });
  }
  const has = (who, pose) => !!SPR17[`${who}_${pose}`];
  // the gesture a sentence calls for (or "sit": none). One job per pose, chosen from what is said (Explained 22-23 Nov rules).
  function gesture(who, txt, i, prev, id) {
    const s = txt.toLowerCase().trim(); let p;
    if (/\b(oops|uh[- ]?oh|wrong|mistake|my bad|oh no)\b|^no[!.]/.test(s)) p = "oops";
    else if (/\b(hello|hi|bye|goodbye|see you|welcome)\b/.test(s)) p = "waving";
    else if (/\b(yes|yay|hooray|woo-?hoo|now you know|got it|i knew it|we did it|correct|cool|awesome)\b/.test(s)) p = "cheer";
    else if (/\?!|!\?/.test(s) || (/!/.test(s) && /\b(wow|whoa|what|really|no way|ooh|oh|huh|rare)\b/.test(s))) p = "surprised";
    else if (/\?["')]*$/.test(s)) p = "thinking";
    else if (/\b(look|see|this|that|these|those|here|there|like)\b/.test(s)) p = "pointing";
    else if (/!/.test(s)) p = prev === "surprised" ? "pointing" : "surprised";
    else p = ["pointing", "thinking", "sit"][Math.floor(hash(i, id.length, txt.length) * 3)];
    if (p !== "sit" && !has(who, p)) p = has(who, "pointing") ? "pointing" : "sit";
    return p; }
  // the speaker's plan for one line: stressed beats, gesture windows (in its pauses, after its last word, and in any talk over 3.6 s)
  function plan(L, lines) {
    const m = L.m, F = 30, n = m.length; let first = -1, last = -1;
    for (let i = 0; i < n; i++) if (m[i] > 0) { if (first < 0) first = i; last = i; }
    L.hops = []; if (first < 0) { L.sp0 = L.t0; L.sp1 = L.t0; L.end = L.t0; return; }
    L.sp0 = L.t0 + first / F; L.sp1 = L.t0 + (last + 1) / F;
    for (let i = first, ls = -99; i <= last; i++) if (m[i] === 2 && (i === first || m[i - 1] < 2) && i - ls >= 9) { L.stress.push(L.t0 + i / F); ls = i; }
    let prev = null; L.sents.forEach((s, i) => { s.pose = L.who === "all" ? "sit" : gesture(L.who, s.txt, i, prev, L.id); prev = s.pose; });
    const poseAt = (tm) => { let p = null; for (const s of L.sents) if (s.end <= tm + .05) p = s.pose; return p || L.sents[0].pose; };
    const wins = [];
    // hops that land on cue words: an interjection, or the last word of a cheering sentence (MOTION_GUIDE rule 2: land ON the word)
    L.hops = []; L.words.forEach((wd) => { if (/^(yay|hooray|woo|yes|wow|whoa|ooh)\b/i.test(wd.t) && /!/.test(wd.t)) L.hops.push(wd.a + .03); });
    L.sents.forEach((s) => { if (s.pose === "cheer") { const lw = L.words.filter((wd) => wd.a >= s.t - .01 && wd.a <= s.end); if (lw.length) L.hops.push(lw[lw.length - 1].a + .03); } });
    if (L.who === "all") { L.end = L.sp1; return; }
    for (let i = first; i <= last; i++) if (m[i] === 0) { let j = i; while (j <= last && m[j] === 0) j++;   // a pause in the line
      if (j - i >= 9) { const a = L.t0 + (i + 1) / F, b = L.t0 + j / F - 1 / 60, p = poseAt((a + b) / 2); if (p !== "sit") wins.push({ a, b, pose: p }); } i = j; }
    // after the last word: the line's last gesture, held until someone else's sentence (plus this buddy's reaction delay) or 1.5 s
    const own = lines.filter((x) => x.who === L.who && x.t0 > L.t0).map((x) => x.t0), nOwn = own.length ? Math.min(...own) : 1e9;
    let nOther = 1e9; for (const x of lines) if (x.who !== L.who && x.t0 > L.sp1 - .05) nOther = Math.min(nOther, x.t0 + (REACT_DLY[L.who] || .2));
    const tp = L.sents[L.sents.length - 1].pose, te = Math.min(L.sp1 + 1.5, nOwn - .35, nOther);
    if (tp !== "sit" && te - L.sp1 > .25) wins.push({ a: L.sp1 + 1 / F, b: te, pose: tp, tail: true });
    // nobody holds one pose for more than ~4 s while talking: a long run of talk gets a gesture at its quietest half second
    const cuts = [L.sp0].concat(...wins.map((w) => [w.a, w.b])).concat([L.sp1]).sort((a, b) => a - b), add = [];
    for (let k = 0; k + 1 < cuts.length; k += 2) { const a = cuts[k], b = cuts[k + 1]; if (b - a <= 3.6) continue;
      let best = 1e9, bi = -1; const i0 = Math.round((a + (b - a) * .3 - L.t0) * F), i1 = Math.round((a + (b - a) * .7 - L.t0) * F) - 15;
      for (let i = i0; i <= i1; i++) { let s = 0; for (let j = i; j < i + 15; j++) s += m[j] || 0; if (s < best) { best = s; bi = i; } }
      if (bi >= 0) { const ta = L.t0 + bi / F; let p = poseAt(ta); if (p === "sit") p = has(L.who, "pointing") ? "pointing" : "sit"; if (p !== "sit") add.push({ a: ta, b: ta + .5, pose: p }); } }
    L.wins = wins.concat(add).sort((x, y) => x.a - y.a);
    L.end = Math.max(L.sp1, ...L.wins.map((w) => w.b)); }

  /* ---------- who is doing what at t ---------- */
  const talkLines = (who, t, pad0 = .3, pad1 = 0) => data().lines.filter((L) => L.m && (L.who === who || (L.who === "all" && xTalk.all && BUDS.includes(who))) && t >= L.t0 - pad0 && t <= (L.end || L.t1) + pad1);
  // the speaker's state: { pose, tsw, nxt, soft } or null (not in one of its lines)
  function speakerState(who, t) {
    const Ls = talkLines(who, t); if (!Ls.length) return null; const L = Ls[Ls.length - 1];
    if (L.who === "all") return { pose: "sit", tsw: L.sp0, nxt: 1e9, soft: true, L };
    let tsw = L.sp0, soft = true, nxt = 1e9;
    for (const w of L.wins) { if (t >= w.a && t < w.b) return { pose: w.pose, tsw: w.a, nxt: w.b, soft: false, L };
      if (w.b <= t) { tsw = w.b; soft = false; } else { nxt = Math.min(nxt, w.a); } }
    return { pose: "sit", tsw: t >= L.sp0 - .15 || !soft ? tsw : -99, nxt, soft, L }; }
  // Explained's reactAt (p5ep27ex/lib.js), unchanged rules: one listener (taking turns) answers a real question with "thinking", the
  // others nod-hop; no buddy swaps pose more than once in 6 s; nothing from before this scene started.
  const reactPose = (txt) => { const s = txt.trim(); return /\?["')]*$/.test(s) && !/^(are you ready|ready|one finger|two fingers|three fingers|show me)/i.test(s) && s.split(/\s+/).length >= 4 ? "thinking" : null; };
  const reactChosen = (g) => { const L = BUDS.filter((w) => w !== g.who); return L[g.k % L.length]; };
  function reactPoseAt(tr, i, who) { const g = tr[i]; if (g.who === who || reactChosen(g) !== who) return null; const ps = reactPose(g.txt); if (!ps) return null;
    for (let j = i - 1; j >= 0 && g.t - tr[j].t < 6; j--) { const h = tr[j]; if (h.who !== who && reactChosen(h) === who && reactPose(h.txt)) return null; } return ps; }
  function nextOwn(who, t) { let x = 1e9; for (const L of data().lines) if ((L.who === who || L.who === "all") && L.t0 > t) x = Math.min(x, L.t0); return x; }
  function sceneT0(t) { let a = -9; for (const s of TL.scenes || []) if (t >= s.t0 - .05 && t < s.t1 + .7) a = s.t0; return a; }
  function reactAt(who, t) {
    const tr = data().sents, d = REACT_DLY[who] || .2, T0 = sceneT0(t) - .05; let i = -1;
    for (let j = tr.length - 1; j >= 0; j--) if (tr[j].t + d <= t) { i = j; break; }
    for (; i >= 0; i--) { const g = tr[i]; if (g.t < T0) return null; if (g.who === who || g.who === "all") continue; const t0 = g.t + d;
      let nt = 1e9; for (let j = i + 1; j < tr.length; j++) if (tr[j].who !== who) { nt = tr[j].t + d; break; }
      const t1 = Math.min(t0 + 1.45, nt - .08, nextOwn(who, g.t) - .3); if (t1 - t0 < .55) { if (t < t0 + .4) return { t0, t1: t0 + .4, pose: null }; continue; }
      const pose = reactPoseAt(tr, i, who); return { t0, t1, pose: pose && has(who, pose) ? pose : null }; }
    return null; }

  /* ---------- drawing ---------- */
  let fxDef = false;
  function fxLayer(g) { if (!fxDef) { fxDef = true; const d = $("v").querySelector("defs"); const f = el("filter", { id: "bmPuff", x: "-50%", y: "-50%", width: "200%", height: "200%" }, d); el("feGaussianBlur", { stdDeviation: 4 }, f); }
    if (!g.bmFx) g.bmFx = el("g", {}, g); return g.bmFx; }
  // the frame's buddies, per parent group: a listener leans towards whoever speaks in the same shot (filled in as the frame draws)
  const REG = new Map();
  function regFor(p, t) { let r = REG.get(p); if (!r || r.t !== t) { r = { t, list: [] }; REG.set(p, r); } return r; }
  function leanOf(e, r, t) { let a = 0;
    for (const o of r.list) { if (o === e || Math.abs(o.x - e.x) < 1) continue; const dir = o.x > e.x ? 1 : -1;
      for (const L of data().lines) if (L.m && L.who === o.who && t > L.t0 - .6 && t < (L.end || L.t1) + 1.2) {
        const lag = REACT_DLY[e.who] || .2; a += dir * 2.4 * (spring(t, L.t0 - .1 + lag, 1.6, 6) - spring(t, L.sp1 + .25 + lag, 1.6, 6)); }
      // the speaker leans in towards the others
      for (const L of data().lines) if (L.m && L.who === e.who && t > L.t0 - .6 && t < (L.end || L.t1) + 1.2) a += dir * 1.2 * (spring(t, L.t0 - .15, 1.6, 6) - spring(t, L.sp1 + .3, 1.6, 6)) / Math.max(1, r.list.length - 1); }
    return a; }

  xShow = function (g, x, y, h, pose, t, o = {}) {
    const w = g.who, H = h * (w === "basil" ? .88 : 1), u380 = H / 380, ph = PH[w] || 0, fl = o.flip ? -1 : 1;
    const asked = pose || "sit"; let P = asked, tsw = -99, nxt = 1e9, soft = false, nodH = 0;
    // 1. the pose: the scene's own pose wins; "sit" gets the speaker's gestures or the listener's reactions. o.calm (18 Dec 2026): a buddy
    //    whose paws hold a prop keeps "sit" (mouth, breathing, nods and line-start pops; no gestures, and a nod for a reaction pose)
    const SP = speakerState(w, t);
    if (asked === "sit" && SP) { if (o.calm) { tsw = t >= SP.L.sp0 - .15 ? SP.L.sp0 : -99; soft = true; } else { P = SP.pose; tsw = SP.tsw; nxt = SP.nxt; soft = SP.soft; } }
    else if (asked === "sit" || asked === "back") { const R = reactAt(w, t);
      if (R) { if (R.pose && asked === "sit" && !o.calm) { if (t < R.t1) { P = R.pose; tsw = R.t0; nxt = R.t1; } else if (t < R.t1 + .5) tsw = R.t1; }
        else if ((!R.pose || o.calm) && t < R.t0 + .5) nodH = eHop(t, R.t0, .36, 1); } }
    // a pose change made by the scene itself: known from the frame before (render.js draws frames in order). A second call for the same
    // buddy in the same frame (xCUrun, then the scene's own pose) replaces the first.
    const M = g.bmMem || (g.bmMem = { t: -1e9, fam: null, ask: "sit", tsw: -99, exp: false });
    if (M.t !== t) { M.pt = M.t; M.pfam = M.fam; M.pask = M.ask; M.ptsw = M.tsw; M.pexp = M.exp; }
    const adj = M.pfam != null && M.pt < t && t - M.pt < .1, chg = adj && M.pfam !== P;
    M.tsw = chg ? t : adj ? M.ptsw : -99; M.exp = chg ? (asked !== "sit" || M.pask !== "sit") : adj ? M.pexp : false;
    M.t = t; M.fam = P; M.ask = asked;
    if (M.exp && M.tsw > tsw && t - M.tsw < 3) { tsw = M.tsw; soft = false; }
    // 2. the picture
    let name;
    if (P === "sit") { const m = Math.max(0, xTalk(w, t)), bl = blinkAt(w, t);
      name = m === 0 ? (bl ? `${w}_sit_blink` : `${w}_sit_closed`) : `${w}_sit_${m === 1 ? "half" : "wide"}${bl ? "_blink" : ""}`; }
    else name = `${w}_${P}`;
    if (!SPR17[name]) name = `${w}_sit_closed`;
    const S = SPR17[name];
    if (g.cur !== name) { if (g.cur) op(g.imgs[g.cur], 0); op(g.imgs[name], 1); g.cur = name; }
    // 3. the body (Explained buddy0): breathing, a moving hold, the swap pop, cheering / waving, nods, beats, hops
    let sy = 1, sx = 1, rot = 0, lift = 0, dx = 0, fx = "";
    const back = P === "back";
    { const br = Math.sin(TAU * (t + ph) / 3); sy *= 1 + .012 * br; sx *= 1 - .004 * br; rot += .35 * Math.sin(TAU * (t + ph) / 4.6);
      const hd = hold(t, ph * 7 + 3, back ? .5 : 1); dx += hd.x * u380; rot += hd.rot; }
    if (!back) {
      const ant = ss(nxt - .1, nxt, t); sy *= 1 - .10 * ant; sx *= 1 + .08 * ant;
      if (soft && tsw > -90 && t >= tsw - .12) {   // a line start on the same picture: a small squash, then a stretch that rings out (no jump)
        const u = t - tsw, q = u < 0 ? -.05 * Math.sin(Math.PI / 2 * (u + .12) / .12) : u < .12 ? lerp(-.05, .06, ss(0, .12, u)) : .06 * Math.exp(-(u - .12) * 8) * Math.cos((u - .12) * 18);
        sy *= 1 + q; sx *= 1 - .7 * q; lift -= 7 * Math.sin(Math.PI * clamp(u / .3)) * u380; }
      else if (tsw > -90 && t >= tsw) { const u = t - tsw, A = 1, wv = Math.exp(-u * 9) * Math.cos(u * 23); sy *= 1 + .13 * wv * A; sx *= 1 - .09 * wv * A; lift -= 15 * A * Math.sin(Math.PI * clamp(u / .22)) * u380;
        if (!soft && u < .4 && H > 60) { const e = 1 - Math.pow(1 - u / .4, 2), cy = -H * .52;
          if (P !== "sit") for (let i = 0; i < 6; i++) { const an = (-90 + (i - 2.5) * 44 + 8 * (w.length % 3)) * Math.PI / 180, r = H * (.5 + .22 * e), sc = (i % 2 ? .55 : .8) * Math.pow(Math.sin(Math.PI * Math.min(u / .4, 1)), .6) * u380;
            fx += `<g transform="translate(${n4(Math.cos(an) * r * 1.05)} ${n4(cy + Math.sin(an) * r * .92)}) scale(${n4(sc)}) rotate(${n4(40 * u)})"><path d="M0-32 Q4-4 32 0 Q4 4 0 32 Q-4 4 -32 0 Q-4-4 0-32z" fill="#FFF3DC" stroke="#1b1b3a" stroke-width="3" stroke-opacity=".25"/></g>`; }
          for (const sg of [-1, 1]) fx += `<ellipse cx="${n4(sg * H * (.3 + .22 * e))}" cy="${n4(4 - 10 * e)}" rx="${n4((26 + 30 * e) * u380)}" ry="${n4((12 + 12 * e) * u380)}" fill="#DDD3FF" opacity="${n4(.42 * (1 - e))}" filter="url(#bmPuff)"/>`; } }
      // cheering: little hops with a squash on each landing for 2 s after the swap; waving: a side-to-side rock with the whole body
      const us = tsw > -90 ? t - tsw : -1;
      if (P === "cheer" && us >= 0) { const u = us, e = ss(.1, .22, u) * (1 - ss(1.9, 2.3, u)), sA = Math.abs(Math.sin(Math.PI * 2.6 * (u - .1))); lift -= 24 * sA * e * u380; const q2 = (.05 * Math.pow(1 - sA, 3) - .03 * sA) * e; sy *= 1 - q2; sx *= 1 + .8 * q2; rot += 1.6 * Math.sin(Math.PI * 2.6 * (u - .1)) * e; }
      if (P === "waving" && us >= 0) { const u = us, e = ss(.2, .4, u) * (1 - ss(1.9, 2.3, u)), sA = Math.sin(TAU * 2.1 * u); rot += 4.6 * sA * e; sy *= 1 - .02 * Math.abs(sA) * e; }
      if (P === "thinking") rot += 1.2 * Math.sin(TAU * (t + ph) / 2.8) * fl;
    }
    // talking: nods on the stressed beats, a lift with loudness, a new tilt per sentence, hops that land on cue words
    for (const L of talkLines(w, t, .1, .05)) {
      if (t > L.sp1 + .05) continue; let nod = 0; for (const s of L.stress) nod += ePulse(t, s); nod = Math.min(nod, 1.2);
      const q = (P === "sit" ? .016 : .022) * nod; sy *= 1 - q; sx *= 1 + .8 * q; rot += 1.1 * nod * fl; lift -= 6 * nod * u380;
      const i = Math.floor((t - L.t0) * 30); let env = 0; for (let j = -2; j <= 2; j++) env += (L.m[i + j] || 0) / 2; env /= 5;
      sy *= 1 + .014 * env; lift -= 3 * env * u380;
      if (L.who !== "all") { let a0 = 0, a1 = 0, ts = -9; L.sents.forEach((s, k) => { if (s.t - .08 <= t) { a0 = a1; a1 = [1.6, -1.1, 2.2, -.7, 1.2][(k + L.id.length) % 5] * fl; ts = s.t - .08; } });
        rot += lerp(a0, a1, ts > -9 ? spring(t, ts, 2.4, 7) : 1); }
      for (const ta of L.hops) { const hp = hop(t, ta, { height: .06 * H, up: .26, ant: .1, squashAmt: .12 }); lift -= hp.y; sy *= hp.sy; sx *= hp.sx; }
    }
    if (nodH) { lift -= nodH * H * .05; rot += 3 * nodH * fl; sy *= 1 + .03 * nodH; }
    // 4. the transforms: the picture squashes, tilts and lifts about its feet; the shadow stays on the ground
    const k = H / S.bh * (o.k || 1);
    const e = { g, who: w, x, apply: null };
    e.apply = (lean) => tf(g.imgs[name], `translate(${n4(dx)} ${n4(lift)}) rotate(${n4(rot + lean)}) scale(${n4(fl * k * sx)} ${n4(k * sy)}) translate(${-S.ax} ${-S.ay})`);
    const r = regFor(g.parentNode, t); r.list = r.list.filter((z) => z.g !== g); r.list.push(e);
    for (const z of r.list) z.apply(back || !BUDS.includes(z.who) ? 0 : leanOf(z, r, t));
    if (g.sh) { const kk = 1 + lift / (h * 1.2 + 1); set(g.sh, "cx", n4(dx)); set(g.sh, "cy", -h * .01); set(g.sh, "rx", n4(h * .4 * sx * kk)); set(g.sh, "ry", n4(h * .06 * Math.max(.5, kk))); op(g.sh, (o.shadow === undefined ? .16 : o.shadow) * Math.max(.4, kk)); }
    if (fx || g.bmFx) { const L = fxLayer(g); if (L.bmLast !== fx) { L.innerHTML = fx; L.bmLast = fx; } }
    tf(g, `translate(${x} ${y + (o.bob ? Math.sin(t * 2.2 + x) * o.bob : 0)}) rotate(${o.rot || 0})`); op(g, o.op === undefined ? 1 : o.op);
  };
  window.BUDDY_MOTION = { data, speakerState, reactAt, gesture };   // for QA
})();
