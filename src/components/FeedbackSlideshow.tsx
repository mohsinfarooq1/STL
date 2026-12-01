import React, { useMemo, useState } from 'react';
import { TESTIMONIALS } from '../data/careData';
import { Pause, Play, ArrowRight } from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import {
  InfiniteMovingCards,
  type InfiniteMovingCardItem,
} from '@/src/components/ui/infinite-moving-cards';

interface FeedbackSlideshowProps {
  easyRead: boolean;
  onViewAll?: () => void;
  className?: string;
}

export const FeedbackSlideshow: React.FC<FeedbackSlideshowProps> = ({
  easyRead,
  onViewAll,
  className = '',
}) => {
  const [isPaused, setIsPaused] = useState(false);

  const items: InfiniteMovingCardItem[] = useMemo(
    () =>
      TESTIMONIALS.map((t) => ({
        id: t.id,
        quote: t.quote,
        name: t.author,
        title: t.role,
        rating: t.rating,
        category: t.category,
        verifiedSource: t.verifiedSource,
      })),
    []
  );

  return (
    <section
      id="feedback"
      aria-label="Client and family feedback"
      className={`py-5 sm:py-7 bg-white border-b border-border relative overflow-hidden ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2 relative z-10">
        {/* Compact Action Controls */}
        <div className="flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setIsPaused((prev) => !prev)}
            className="h-7 px-2.5 text-muted-foreground"
            aria-pressed={isPaused}
            title={
              isPaused
                ? 'Resume scrolling feedback'
                : 'Pause scrolling feedback'
            }
          >
            {isPaused ? (
              <Play className="w-3 h-3 text-primary" />
            ) : (
              <Pause className="w-3 h-3" />
            )}
            <span className="text-[11px] font-semibold">
              {isPaused ? 'Resume' : 'Pause'}
            </span>
          </Button>

          {onViewAll && (
            <Button
              type="button"
              variant="link"
              size="sm"
              onClick={onViewAll}
              className="px-0 h-auto text-xs font-bold ml-1"
            >
              <span>View All Feedback</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          )}
        </div>

        {/* Full-width Compact Infinite Moving Cards Marquee */}
        <InfiniteMovingCards
          items={items}
          direction="left"
          speed="normal"
          pauseOnHover={true}
          paused={isPaused}
          easyRead={easyRead}
        />
      </div>
    </section>
  );
};
