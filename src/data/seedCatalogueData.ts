import type { SeedCatalogueEntry } from '../types/agriculture';
import { SEED_CATALOGUE_PART1 } from './seedCatalogueFieldAndVeg';
import { SEED_CATALOGUE_SPECIALTY1 } from './seedCatalogueSpecialty1';
import { SEED_CATALOGUE_SPECIALTY2 } from './seedCatalogueSpecialty2';

export const SEED_CATALOGUE: SeedCatalogueEntry[] = [
  ...SEED_CATALOGUE_PART1,
  ...SEED_CATALOGUE_SPECIALTY1,
  ...SEED_CATALOGUE_SPECIALTY2,
];
