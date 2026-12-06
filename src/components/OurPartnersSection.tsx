import React from 'react';
import { LogoCloud, type Logo } from './ui/logo-cloud-3';

const PARTNER_LOGOS: Logo[] = [
  {
    src: './assets/aistudio/S_2026-11-17_at_14.17.31_527416ee.png',
    alt: 'Manchester People First',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.18.24_8cc07e8d.png',
    alt: 'Greater Manchester Autism Consortium',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.19.36_9183ee21.png',
    alt: 'Skills for Care',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.20.49_70fbbd7f.png',
    alt: 'Greater Manchester Integrated Care Partnership',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.21.06_a082633a.png',
    alt: 'Dementia Toolkit - Living your life with hope',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.22.54_b858e381.png',
    alt: 'ADASS - Directors of Adult Social Services',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.24.41_a1df76d0.png',
    alt: 'Pathways Associates',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.24.45_aaa0e88e.png',
    alt: 'North West Training and Development Team (NWTDT)',
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.25.42_f572218a.png',
    alt: "Oliver's Campaign",
  },
  {
    src: './assets/aistudio/S_2026-11-17_at_14.27.49_e3c549cb.png',
    alt: "Fatima Women's Association",
  },
];

interface OurPartnersSectionProps {
  easyRead?: boolean;
  variant?: 'cream' | 'white';
}

export const OurPartnersSection: React.FC<OurPartnersSectionProps> = ({
  easyRead = false,
}) => {
  return (
    <section
      aria-label="Our Partners"
      className="relative w-full py-12 sm:py-16 bg-[var(--surface)] border-t border-[var(--hairline)] overflow-x-clip"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-1.5">
          <h2 className="font-display font-semibold text-[var(--ink)] text-2xl sm:text-3xl tracking-tight">
            Our Partners
          </h2>
          <p className="text-xs sm:text-sm text-[var(--ink-muted)] max-w-xl mx-auto">
            {easyRead
              ? 'Organisations, charities, and health teams we work with to support you.'
              : 'Working alongside trusted Greater Manchester health partnerships, advocacy organisations, and community training networks.'}
          </p>
        </div>

        <div className="mx-auto my-6 h-px max-w-sm bg-stone-300 [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />

        <LogoCloud logos={PARTNER_LOGOS} />

        <div className="mt-6 h-px bg-stone-300 [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />
      </div>
    </section>
  );
};
