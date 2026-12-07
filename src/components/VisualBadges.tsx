import React from 'react';
import type { DiseaseItem, SeedCategoryId } from '../types/agriculture';

const CROP_PHOTO_MAP: Record<string, string> = {
  wheat: '/images/real/wheat.jpg',
  rice: '/images/real/rice.jpg',
  maize: '/images/real/maize.jpg',
  chickpea: '/images/real/chickpea.jpg',
  lentils: '/images/real/lentils.jpg',
  'pigeon-pea': '/images/real/pigeon-pea.jpg',
  'green-gram': '/images/real/green-gram.jpg',
  'black-gram': '/images/real/black-gram.jpg',
  peas: '/images/real/peas.jpg',
  mustard: '/images/real/mustard.jpg',
  soybean: '/images/real/soybean.jpg',
  groundnut: '/images/real/groundnut.jpg',
  sesame: '/images/real/sesame.jpg',
  tomato: '/images/real/tomato.jpg',
  chilli: '/images/real/chilli.jpg',
  brinjal: '/images/real/brinjal.jpg',
  okra: '/images/real/okra.jpg',
  potato: '/images/real/potato.jpg',
  onion: '/images/real/onion.jpg',
  cabbage: '/images/real/cabbage.jpg',
  cauliflower: '/images/real/cauliflower.jpg',
  cucumber: '/images/real/cucumber.jpg',
  'bottle-gourd': '/images/real/bottle-gourd.jpg',
  'bitter-gourd': '/images/real/bitter-gourd.jpg',
  watermelon: '/images/real/watermelon.jpg',
  muskmelon: '/images/real/muskmelon.jpg',
};

const DISEASE_PHOTO_MAP: Record<DiseaseItem['visualPattern'], string> = {
  rust: '/images/real/dis-rust.jpg',
  mildew: '/images/real/dis-mildew.jpg',
  smut: '/images/real/dis-smut.jpg',
  bunt: '/images/real/dis-bunt.jpg',
  blast: '/images/real/dis-blast.jpg',
  blight: '/images/real/dis-blight.jpg',
  spot: '/images/real/dis-spot.png',
  curl: '/images/real/dis-curl.jpg',
  rot: '/images/real/dis-rot.jpg',
  armyworm: '/images/real/dis-armyworm.jpg',
  anthracnose: '/images/real/dis-anthracnose.jpg',
  damping: '/images/real/dis-damping.jpg',
};

export const CropVisualIcon: React.FC<{ slug: string; category: SeedCategoryId; accent?: string }> = ({
  slug,
}) => {
  const src = CROP_PHOTO_MAP[slug] || '/images/real/seeds-showcase.jpg';
  return (
    <div className="h-14 w-14 overflow-hidden rounded-2xl border border-[#DCEAD9] bg-[#EAF5E9] shrink-0 shadow-xs">
      <img
        src={src}
        alt={slug}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
};

export const DiseaseSymptomDiagram: React.FC<{ pattern: DiseaseItem['visualPattern']; type: DiseaseItem['type'] }> = ({
  pattern,
  type,
}) => {
  const src = DISEASE_PHOTO_MAP[pattern] || '/images/real/crop-care.jpg';
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-[#DCEAD9] bg-[#EAF5E9]">
      <img
        src={src}
        alt={`${pattern} ${type}`}
        className="h-full w-full object-cover"
        loading="lazy"
      />
      <span className="absolute left-3 top-3 rounded-full bg-[#17251B]/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
        {type}
      </span>
    </div>
  );
};
