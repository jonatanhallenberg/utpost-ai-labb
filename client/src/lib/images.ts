// M10: guidernas bilder finns i två bredder, 400 px (kort och listor) och 1200 px (guidesidan), i WebP.
// Databasen säger fortfarande hero-3.jpg – namnet på originalet. Här blir det adressen till rätt storlek.
export const heroSrc = (heroImage: string, width: 400 | 1200): string =>
  `/bilder/${heroImage.replace(/\.jpg$/, '')}-${width}.webp`
