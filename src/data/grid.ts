/**
 * Ritmo de la grilla de Trabajos: grupos de cinco, uno a lo ancho y cuatro de a dos.
 * Si el último grupo termina con uno solo, también va a lo ancho para no dejar un hueco.
 */
export const GROUP = 5;

export function wideFlags(count: number): boolean[] {
  return Array.from({ length: count }, (_, i) => {
    const place = i % GROUP;
    return place === 0 || (i === count - 1 && place % 2 === 1);
  });
}
