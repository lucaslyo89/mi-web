/**
 * Datos de contacto y redes. Un valor `null` se muestra como [FALTA: ...]
 * hasta que Lucas pase el dato real.
 */
export const site = {
  email: 'lucaslyo89@gmail.com',
  timeZone: 'America/Argentina/Buenos_Aires',
  timeZoneLabel: 'ART',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lucasbenitez/' },
    { label: 'Behance', href: 'https://www.behance.net/lucaslyo' },
    { label: 'Vimeo', href: 'https://vimeo.com/lucaslyo' },
    { label: 'Instagram', href: 'https://www.instagram.com/lucaslyodg/' },
  ],
} as const;
