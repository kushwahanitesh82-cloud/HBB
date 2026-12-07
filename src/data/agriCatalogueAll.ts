import type { AgriCatalogueProduct, AgriSectionId } from '../types/agriculture';
import { AGRI_FERTILIZERS } from './agriFertilizers';
import { AGRI_INSECTICIDES } from './agriInsecticides';
import { AGRI_FUNGICIDES } from './agriFungicides';
import { AGRI_HERBICIDES } from './agriHerbicides';
import { AGRI_PGR_AND_MICRO } from './agriPgrAndMicro';
import { AGRI_BIO_SOIL_SEED_ADJ } from './agriBioSoilSeedAdj';
import { AGRI_SECTIONS_MAP, AGRI_SECTIONS_META } from './agriSectionsMeta';

export const AGRI_PRODUCTS_CATALOGUE: AgriCatalogueProduct[] = [
  ...AGRI_FERTILIZERS,
  ...AGRI_INSECTICIDES,
  ...AGRI_FUNGICIDES,
  ...AGRI_HERBICIDES,
  ...AGRI_PGR_AND_MICRO,
  ...AGRI_BIO_SOIL_SEED_ADJ,
];

export { AGRI_SECTIONS_MAP, AGRI_SECTIONS_META };

export function getMergedAgriProducts(customProducts: AgriCatalogueProduct[] = []): AgriCatalogueProduct[] {
  return [...customProducts, ...AGRI_PRODUCTS_CATALOGUE];
}

export function getProductsBySection(
  sectionId: AgriSectionId,
  customProducts: AgriCatalogueProduct[] = []
): AgriCatalogueProduct[] {
  return getMergedAgriProducts(customProducts).filter((item) => item.section === sectionId);
}

export function findAgriProductBySlug(
  slug: string,
  customProducts: AgriCatalogueProduct[] = []
): AgriCatalogueProduct | undefined {
  return getMergedAgriProducts(customProducts).find((item) => item.slug === slug || item.id === slug);
}
