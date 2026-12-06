import React from 'react';
import {
  photoAutumnWalk,
  photoCountryPark,
  photoPearlyWhites,
  photoCelebrationStars,
  photoCulturalCelebration,
  photoAwardMilestone,
  photoMainCivicEvent,
  photoIndependentLiving,
  photoFestivalButterfly,
  photoValueEventStage,
  photoValueThreeFriendsHome,
  photoValueCafeIndependence,
  photoValueParkBubbles
} from '../assets/photos';
import { CardStack, type CardStackItem } from './ui/card-stack';

const COMMUNITY_CARDS: CardStackItem[] = [
  {
    id: 'photo-1',
    title: 'Living life, our way.',
    imageSrc: photoAutumnWalk,
    fallbackSrc: './assets/aistudio/573054367_1158876773102219_4777383685906432511_n_832a3afe.jpg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-2',
    title: 'Just a casual chat with the locals.',
    imageSrc: photoCountryPark,
    fallbackSrc: './assets/aistudio/574855208_1158878853102011_1537677935934964798_n_afca41c2.jpg',
    focalPoint: '65% 35%'
  },
  {
    id: 'photo-3',
    title: 'pearly whites',
    imageSrc: photoPearlyWhites,
    fallbackSrc: './assets/aistudio/WhatsApp_Image_2026-08-25_at_14.22.13_5f6d7cf3.jpeg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-4',
    title: 'Too glam to give a damn',
    imageSrc: photoCelebrationStars,
    fallbackSrc: './assets/aistudio/IMG-20260905-WA0005_16bb88df.jpg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-5',
    title: 'Main character energy',
    imageSrc: photoCulturalCelebration,
    fallbackSrc: './assets/aistudio/WhatsApp_Image_2025-06-06_at_08.59.30_965bcd3f.jpeg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-6',
    title: 'Bingo boss in the building',
    imageSrc: photoAwardMilestone,
    fallbackSrc: './assets/aistudio/WhatsApp_Image_2025-10-24_at_15.40.12_7996dbd7.jpg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-7',
    title: 'Another day, another VIP encounter',
    imageSrc: photoMainCivicEvent,
    fallbackSrc: './assets/aistudio/jkbn_9f0859fc.jpg',
    focalPoint: '50% 18%'
  },
  {
    id: 'photo-8',
    title: 'Style level: 100',
    imageSrc: photoIndependentLiving,
    fallbackSrc: './assets/aistudio/IMG-20260527-WA0009_0c3ced68.jpg',
    focalPoint: '50% 20%'
  },
  {
    id: 'photo-9',
    title: 'Summer festival magic',
    imageSrc: photoFestivalButterfly,
    fallbackSrc: './assets/aistudio/IMG-20260905-WA0003_2f8a6b49.jpg',
    focalPoint: '50% 22%'
  },
  {
    id: 'photo-10',
    title: 'Proud moments on stage',
    imageSrc: photoValueEventStage,
    fallbackSrc: './assets/aistudio/WhatsApp_Image_2026-11-12_at_14.11.40_52eca499.jpeg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-11',
    title: 'Smiles and friendship at home',
    imageSrc: photoValueThreeFriendsHome,
    fallbackSrc: './assets/aistudio/WhatsApp_Image_2026-10-28_at_11.05.14__1__09a95f2c.jpeg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-12',
    title: 'Coffee catch-ups out in town',
    imageSrc: photoValueCafeIndependence,
    fallbackSrc: './assets/aistudio/WhatsApp_Image_2026-10-28_at_18.04.06_b8d4ab23.jpeg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-13',
    title: 'Sunlit afternoon park joy',
    imageSrc: photoValueParkBubbles,
    fallbackSrc: './assets/aistudio/WhatsApp_Image_2026-10-19_at_13.37.43__1__b3692906.jpeg',
    focalPoint: '50% 25%'
  },
  {
    id: 'photo-14',
    title: 'Double thumbs up for good food and good times',
    imageSrc: './assets/aistudio/WhatsApp_Image_2026-11-12_at_14.07.46_37755dd6.jpeg',
    focalPoint: '50% 28%'
  }
];

interface PhotoGridSectionProps {
  easyRead: boolean;
}

export const PhotoGridSection: React.FC<PhotoGridSectionProps> = ({ easyRead }) => {
  return (
    <section
      id="photo-grid"
      className="py-12 sm:py-18 md:py-22 bg-editorial-linen border-b border-border relative overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-9 relative z-10">
        {/* Editorial Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-foreground tracking-tight text-balance">
            {easyRead ? 'Photos of Fun & Happy Days' : 'Life with Support to Lead'}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground font-normal max-w-lg mx-auto leading-relaxed">
            {easyRead
              ? 'Swipe or click the arrows to look through our happy photos.'
              : 'Drag, swipe, or select any photo card to explore everyday adventures, celebrations, and moments of independence.'}
          </p>
        </div>

        {/* 3D Interactive Fanned CardStack */}
        <div className="mx-auto w-full max-w-5xl pt-2">
          <CardStack
            items={COMMUNITY_CARDS}
            initialIndex={0}
            maxVisible={5}
            cardWidth={380}
            cardHeight={460}
            overlap={0.44}
            spreadDeg={34}
            depthPx={120}
            tiltXDeg={10}
            activeLiftPx={20}
            autoAdvance={true}
            intervalMs={3800}
            pauseOnHover={true}
            showDots={true}
          />
        </div>
      </div>
    </section>
  );
};
