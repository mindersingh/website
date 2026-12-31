// The 1px stroke letters of the homepage (public/index.html, GL and vtext), as SVG paths, for the bar at the top of a
// page (TopBar.astro) and the copyright line at its foot (Rights.astro).
// A letter is drawn on a grid 4 wide and 6 tall, with 5 from one letter to the next, and stands 7px tall.
const GL: Record<string, string> = {
  A: '06 02 20 42 46;04 44', B: '06 00 30 41 42 33 03;33 44 45 36 06', C: '40 10 01 05 16 46', D: '00 30 41 45 36 06 00',
  E: '40 00 06 46;03 33', F: '40 00 06;03 33', G: '40 10 01 05 16 46 43 23', H: '00 06;40 46;03 43', I: '10 30;20 26;16 36',
  J: '40 45 36 16 05', K: '00 06;40 03 46', L: '00 06 46', M: '06 00 23 40 46', N: '06 00 46 40', O: '10 30 41 45 36 16 05 01 10',
  P: '06 00 30 41 42 33 03', Q: '10 30 41 45 36 16 05 01 10;24 46', R: '06 00 30 41 42 33 03;23 46',
  S: '41 30 10 01 02 13 33 44 45 36 16 05', T: '00 40;20 26', U: '00 05 16 36 45 40', V: '00 26 40', W: '00 16 23 36 40',
  X: '00 46;40 06', Y: '00 23 40;23 26', Z: '00 40 06 46',
  '0': '10 30 41 45 36 16 05 01 10;05 41', '1': '11 20 26;16 36', '2': '01 10 30 41 42 06 46', '3': '00 40 23 33 44 45 36 16 05',
  '4': '36 30 03 43', '5': '40 00 03 33 44 45 36 06', '6': '40 10 01 05 16 36 45 44 33 03', '7': '00 40 26',
  '8': '10 30 41 42 33 13 02 01 10;13 04 05 16 36 45 44 33', '9': '06 36 45 41 30 10 01 02 13 43',
  '.': '25 26', ',': '25 17', ':': '21 22;24 25', '/': '06 40', '-': '03 43', '+': '03 43;21 25', "'": '20 21',
  '(': '20 11 15 26', ')': '20 31 35 26', '!': '20 24;25 26', '?': '01 10 30 41 42 23 24;25 26', '<': '30 03 36',
  '↓': '20 26;04 26 44', '↑': '20 26;02 20 42', // beside MENU and CLOSE
  // two the homepage has none of
  '~': '43 03;21 03 25', // an arrow to the left
  '©': '20 40 62 64 46 26 04 02 20;42 22 24 44', // as tall as the letters, and 6 wide
};
const K = 7 / 6;
const f = (v: number) => String(+v.toFixed(2));

// text: the words, in capitals or not. start: how many letters are typed before these, for the bar's typing.
// line: how many letters at the end have the link line under them, which grows with the letters.
// Gives the width of the words, a path for each letter, and the second line under a link (more).
export const word = (text: string, start = 0, line = 0) => {
  const s = [...text.toUpperCase()];
  const left: number[] = []; // where each letter starts
  let x = 0;
  for (const c of s) {
    if (c !== ' ' && !GL[c]) throw new Error(`letters.ts has no "${c}", in "${text}"`);
    left.push(x);
    x += c === '©' ? 7 : 5;
  }
  const w = f((x - 1) * K);
  const letters = s.flatMap((c, i) => {
    if (c === ' ') return [];
    let d = GL[c]
      .split(';')
      .map((pl) => 'M' + pl.split(' ').map((p) => `${f((left[i] + +p[0]) * K)} ${f(+p[1] * K)}`).join('L'))
      .join('');
    if (i >= s.length - line) d += `M${f((left[i] - (i > s.length - line ? 1 : 0)) * K)} 9.5H${f((left[i] + 4) * K)}`;
    return [{ i: i + start, d }];
  });
  return { w, letters, more: line ? `M${f(left[s.length - line] * K)} 11.5H${w}` : '' };
};
