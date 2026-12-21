/**
 * Ritmo de la grilla de Trabajos: los destacados van a lo ancho y el resto, de a dos.
 * Si antes de un destacado (o al final) queda uno solo, también va a lo ancho para no dejar un hueco.
 */
export function wideFlags(highlighted: boolean[]): boolean[] {
  const wide = [...highlighted];
  let run = 0;
  for (let i = 0; i <= highlighted.length; i++) {
    if (i < highlighted.length && !highlighted[i]) { run++; continue; }
    if (run % 2 === 1) wide[i - 1] = true;
    run = 0;
  }
  return wide;
}
