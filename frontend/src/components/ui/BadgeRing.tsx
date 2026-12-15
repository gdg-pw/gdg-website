import type React from 'react';
import { Code } from 'pixelarticons/react/Code';
import { Crown } from 'pixelarticons/react/Crown';
import { Heart } from 'pixelarticons/react/Heart';
import { Music } from 'pixelarticons/react/Music';
import { Star } from 'pixelarticons/react/Star';
import { Trophy } from 'pixelarticons/react/Trophy';
import { Zap } from 'pixelarticons/react/Zap';
import type { BadgeIconName, BadgeTone } from '@/types';
import { BADGE_STROKE_CLASSES, BADGE_TEXT_CLASSES } from '@/lib/utils/leaderboardUtils';

interface BadgeRingProps {
  name: string;
  iconName?: BadgeIconName;
  tone?: BadgeTone;
  currentLevel: number;
  maxLevel: number;
}

const BADGE_ICONS: Record<BadgeIconName, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  trophy: Trophy,
  star: Star,
  crown: Crown,
  zap: Zap,
  code: Code,
  heart: Heart,
  music: Music,
};

const RING_SIZE_PX = 36;
const STROKE_WIDTH_PX = 3;
const SEGMENT_GAP_PX = 3;

export function BadgeRing({
  name,
  iconName = 'trophy',
  tone = 'blue',
  currentLevel,
  maxLevel,
}: BadgeRingProps) {
  const radiusPx = (RING_SIZE_PX - STROKE_WIDTH_PX) / 2;
  const circumferencePx = 2 * Math.PI * radiusPx;
  const gapPx = maxLevel > 1 ? SEGMENT_GAP_PX : 0;
  const segmentLengthPx = Math.max(0, (circumferencePx - gapPx * maxLevel) / maxLevel);

  const IconComponent = BADGE_ICONS[iconName] || Trophy;

  return (
    <div
      title={`${name} - poziom ${currentLevel}/${maxLevel}`}
      className="relative inline-flex size-9 shrink-0 items-center justify-center transition-transform duration-150 hover:scale-110"
    >
      <svg
        viewBox={`0 0 ${RING_SIZE_PX} ${RING_SIZE_PX}`}
        className="size-full -rotate-90"
      >
        {Array.from({ length: maxLevel }).map((_, segmentIndex) => {
          const isCompleted = segmentIndex < currentLevel;
          const offsetPx = segmentIndex * (segmentLengthPx + gapPx);

          return (
            <circle
              key={segmentIndex}
              cx={RING_SIZE_PX / 2}
              cy={RING_SIZE_PX / 2}
              r={radiusPx}
              fill="transparent"
              strokeWidth={STROKE_WIDTH_PX}
              strokeDasharray={`${segmentLengthPx} ${circumferencePx - segmentLengthPx}`}
              strokeDashoffset={-offsetPx}
              strokeLinecap="butt"
              className={isCompleted ? BADGE_STROKE_CLASSES[tone] : 'stroke-gdg-surface'}
            />
          );
        })}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <IconComponent className={`size-4 ${BADGE_TEXT_CLASSES[tone]}`} />
      </div>
    </div>
  );
}