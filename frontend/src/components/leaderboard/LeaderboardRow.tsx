'use client';

import type React from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'pixelarticons/react/ChevronDown';
import { ChevronUp } from 'pixelarticons/react/ChevronUp';
import type { UserProfile } from '@/types';
import {
  getInitials,
  SECTION_DOT_CLASSES,
  splitBadges,
} from '@/lib/utils/leaderboardUtils';
import { BadgeRing } from '@/components/ui/BadgeRing';

interface LeaderboardRowProps {
  user: UserProfile;
  rank: number;
}

const MAX_VISIBLE_BADGES = 5;

export function LeaderboardRow({ user, rank }: LeaderboardRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { visibleBadges, hiddenCount } = splitBadges(
    user.badges,
    MAX_VISIBLE_BADGES,
    isExpanded
  );

  const isTopThree = rank <= 3;
  const rankTextClass =
    rank === 1 || rank === 3
      ? 'text-gdg-yellow'
      : rank === 2
      ? 'text-gdg-white'
      : 'text-gdg-muted';

  const handleToggleBadges = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsExpanded((previous) => !previous);
  };

  return (
    <Link
      href={`/profile/${user.id}`}
      className={`grid grid-cols-[44px_1fr_auto] items-center gap-4 border-b border-gdg-surface/80 px-5 py-3.5 transition-colors hover:bg-gdg-surface/50 ${
        isTopThree ? 'bg-gdg-row-top/95' : 'bg-gdg-row/90'
      }`}
    >
      <div className={`text-sm font-bold ${rankTextClass}`}>{rank}</div>

      <div className="flex min-w-0 items-center gap-3.5">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-gdg-border bg-gdg-panel text-xs font-semibold tracking-wider text-gdg-light">
          {getInitials(user.firstName, user.lastName)}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gdg-white">
            {user.firstName} {user.lastName}
          </p>
          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-gdg-muted">
            <span
              className={`size-2 shrink-0 rounded-[1px] ${SECTION_DOT_CLASSES[user.section]}`}
            />
            <span>{user.section}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2">
        {visibleBadges.map((badge) => (
          <BadgeRing
            key={badge.id}
            name={badge.name}
            iconName={badge.iconName}
            tone={badge.tone}
            currentLevel={badge.currentLevel}
            maxLevel={badge.maxLevel}
          />
        ))}

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={handleToggleBadges}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-gdg-border bg-gdg-surface px-2 text-xs font-medium text-gdg-light transition-colors hover:brightness-125"
          >
            <span>{isExpanded ? 'Mniej' : `+${hiddenCount}`}</span>
            {isExpanded ? (
              <ChevronUp className="size-3.5" />
            ) : (
              <ChevronDown className="size-3.5" />
            )}
          </button>
        )}
      </div>
    </Link>
  );
}