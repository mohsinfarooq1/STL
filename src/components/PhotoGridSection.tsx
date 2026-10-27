import React, { useState } from 'react';
import { Sparkles, Maximize2, X, Heart, MapPin, Camera, ChevronLeft, ChevronRight } from 'lucide-react';

interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  tag: string;
  caption: string;
}

const COMMUNITY_PHOTOS: PhotoItem[] = [
  {
    id: 'photo-1',
    src: '/assets/aistudio/573054367_1158876773102219_4777383685906432511_n_832a3afe.jpg',
    alt: 'Smiling individual with support worker having fun outdoors during an autumn lake walk',
    title: 'Autumn Park Walks',
    tag: 'Community & Nature',
    caption: 'Enjoying fresh air, nature, and laughter together in Greater Manchester parks with familiar, matched support staff.'
  },
  {
    id: 'photo-2',
    src: '/assets/aistudio/574855208_1158878853102011_1537677935934964798_n_afca41c2.jpg',
    alt: 'Smiling individual enjoying a sunny day out in the country park by wooden sheep sculptures',
    title: 'Country Park Outings',
    tag: 'Outdoor Pursuits',
    caption: 'Exploring green countryside spaces and outdoor sculpture trails on a bright, sunny afternoon.'
  },
  {
    id: 'photo-3',
    src: '/assets/aistudio/IMG-20260905-WA0003_2f8a6b49.jpg',
    alt: 'Summer festival celebration with stilt walker dressed as a giant butterfly and support worker',
    title: 'Community Festival Fun',
    tag: 'Events & Festivals',
    caption: 'Participating in vibrant local community festivals, meeting street performers, and embracing new cultural experiences.'
  },
  {
    id: 'photo-4',
    src: '/assets/aistudio/IMG-20260905-WA0005_16bb88df.jpg',
    alt: 'Joyful celebration with colorful balloon arch, festive green hat, and star glasses',
    title: 'Celebrations & Laughter',
    tag: 'Joyful Days',
    caption: 'Celebrating special occasions and party events surrounded by friends, vibrant balloons, and endless smiles.'
  },
  {
    id: 'photo-5',
    src: '/assets/aistudio/WhatsApp_Image_2025-06-06_at_08.59.30_965bcd3f.jpeg',
    alt: 'Individual in traditional embroidered formal celebration attire smiling with happiness at home',
    title: 'Cultural Pride & Celebrations',
    tag: 'Cultural Heritage',
    caption: 'Dressing up for family celebrations and personal milestones with dignity, choice, and cultural connection.'
  },
  {
    id: 'photo-6',
    src: '/assets/aistudio/WhatsApp_Image_2025-10-24_at_15.40.12_7996dbd7.jpg',
    alt: 'Holding certificate for Positive Attitude award as Bongo Bingo Superstar',
    title: 'Award Superstar Milestone',
    tag: 'Achievements',
    caption: 'Proudly receiving a community achievement certificate for positive attitude and participation.'
  },
  {
    id: 'photo-7',
    src: '/assets/aistudio/S_2026-10-27_at_14.16.59_60d4fb60.png',
    alt: 'Individual with support worker and civic guest at a community gathering',
    title: 'Civic & Community Engagement',
    tag: 'Community Life',
    caption: 'Attending civic gatherings and representing the people we support in wider community forums.'
  },
  {
    id: 'photo-8',
    src: '/assets/aistudio/IMG-20260527-WA0009_0c3ced68.jpg',
    alt: 'Ikhlaq Hussain in traditional white attire smiling with confidence and independence at home',
    title: 'Independence & Comfort at Home',
    tag: 'Home & Identity',
    caption: 'Thriving with independent living support, comfortable and respected in one’s own home.'
  }
];

interface PhotoGridSectionProps {
  easyRead: boolean;
}

export const PhotoGridSection: React.FC<PhotoGridSectionProps> = ({ easyRead }) => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const selectedPhoto = selectedPhotoIndex !== null ? COMMUNITY_PHOTOS[selectedPhotoIndex] : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex(selectedPhotoIndex === 0 ? COMMUNITY_PHOTOS.length - 1 : selectedPhotoIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex(selectedPhotoIndex === COMMUNITY_PHOTOS.length - 1 ? 0 : selectedPhotoIndex + 1);
  };

  return (
    <section id="photo-grid" className="py-10 md:py-14 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Section Header */}
        <div className="max-w-xl mx-auto text-center space-y-1.5">
          <div className="flex items-center justify-center gap-1.5 text-xs font-bold tracking-widest text-[#0A3679] uppercase">
            <Camera className="w-3.5 h-3.5" />
            <span>MOMENTS & ACHIEVEMENTS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Life with Support to Lead
          </h2>
          <div className="w-10 h-1 bg-[#0A3679] mx-auto rounded-full" />
          <p className="text-xs sm:text-sm text-slate-600 font-normal pt-0.5">
            Real moments of joy, community participation, and everyday independence for the people we support.
          </p>
        </div>

        {/* Website-Wide Easy Read Banner & Illustration (When Easy Read is ON) */}
        {easyRead && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-4 sm:p-5 flex items-center gap-4 text-slate-800">
            <Sparkles className="w-6 h-6 text-amber-700 shrink-0" />
            <div className="text-xs sm:text-sm">
              <span className="font-extrabold text-slate-950 block">Easy Read Photo Gallery:</span>
              <span>Look at real pictures of people we support going to the park, having parties, and having fun with our staff!</span>
            </div>
          </div>
        )}

        {/* 8-Photo Grid: Responsive, Clean & Contemporary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {COMMUNITY_PHOTOS.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhotoIndex(index)}
              className="group relative bg-slate-100 rounded-xl overflow-hidden cursor-pointer border border-slate-200/80 hover:border-blue-400 hover:shadow-md transition-all aspect-[3/4] sm:aspect-[4/5] flex flex-col justify-end"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Gradient Overlay for Readable Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              {/* Top Tag Badge */}
              <div className="absolute top-2.5 left-2.5 z-10">
                <span className="text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-md bg-white/90 backdrop-blur-xs text-[#0A3679] shadow-2xs">
                  {photo.tag}
                </span>
              </div>

              {/* Expand Icon on Hover */}
              <div className="absolute top-2.5 right-2.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="w-6 h-6 rounded-full bg-[#0A3679] text-white flex items-center justify-center shadow-xs">
                  <Maximize2 className="w-3 h-3" />
                </span>
              </div>

              {/* Bottom Caption Overlay */}
              <div className="relative z-10 p-3 text-white space-y-0.5">
                <h3 className="text-xs sm:text-sm font-bold leading-snug line-clamp-1 group-hover:text-amber-300 transition-colors">
                  {photo.title}
                </h3>
                <p className="text-[10px] sm:text-[11px] text-slate-200/90 line-clamp-2 leading-tight">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Lightbox for Full View */}
        {selectedPhoto && selectedPhotoIndex !== null && (
          <div 
            onClick={() => setSelectedPhotoIndex(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center animate-in fade-in duration-200"
          >
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedPhotoIndex(null)}
                className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors cursor-pointer"
                aria-label="Close photo view"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Photo View */}
              <div className="md:w-3/5 bg-slate-950 flex items-center justify-center relative min-h-[300px] md:min-h-[460px]">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="max-h-[70vh] md:max-h-[85vh] w-auto max-w-full object-contain"
                />

                {/* Left/Right Navigation */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 p-2 rounded-full bg-black/50 hover:bg-black text-white cursor-pointer transition-colors"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-2 p-2 rounded-full bg-black/50 hover:bg-black text-white cursor-pointer transition-colors"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Details & Story */}
              <div className="md:w-2/5 p-6 flex flex-col justify-between space-y-4 bg-white overflow-y-auto">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0A3679]">
                      {selectedPhoto.tag}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      0{selectedPhotoIndex + 1} / 0{COMMUNITY_PHOTOS.length}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 leading-tight">
                    {selectedPhoto.title}
                  </h3>

                  <div className="w-8 h-1 bg-[#0A3679] rounded-full" />

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {selectedPhoto.caption}
                  </p>

                  <div className="pt-2 border-t border-slate-100 text-xs text-slate-500 space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                      <Heart className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span>Person-centred support & community presence</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#0A3679] shrink-0" />
                      <span>Oldham & Greater Manchester</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400">Support to Lead Community</span>
                  <button
                    onClick={() => setSelectedPhotoIndex(null)}
                    className="px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
