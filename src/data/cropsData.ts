import type { CropGuide } from '../types/agriculture';
import { FIELD_CROPS } from './cropsFieldCrops';
import { VEGETABLE_CROPS } from './cropsVegetables';

export const DEFAULT_CROPS: CropGuide[] = [...FIELD_CROPS, ...VEGETABLE_CROPS];
