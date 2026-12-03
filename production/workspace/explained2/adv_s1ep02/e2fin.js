// e2fin.js: the whole episode's shot list (S1 EP2), then the frame wrapper (advbase.js advFinish)
advFinish([...SH_COLD(), ...SH_TITLE(), ...SH_A1(), ...(typeof SH_A2 === "function" ? SH_A2() : []), ...(typeof SH_A3 === "function" ? SH_A3() : [])]);
