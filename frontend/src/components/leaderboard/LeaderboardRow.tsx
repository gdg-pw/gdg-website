"use client";

import type React from "react";
import { useState } from "react";
import { ChevronDown } from "pixelarticons/react/ChevronDown";
import { ChevronUp } from "pixelarticons/react/ChevronUp";
import type { UserProfile } from "@/types";
import {
  getInitials,
  SECTION_DOT_CLASSES,
  splitBadges,
} from "@/lib/utils/leaderboardUtils";
import { BadgeRing } from "@/components/ui/BadgeRing";
import { UserDetailsPopup } from "./UserDetailsPopup";

interface LeaderboardRowProps {
  user: UserProfile;
  rank: number;
}

const MAX_DESKTOP_VISIBLE_BADGES = 5;
const MAX_MOBILE_VISIBLE_BADGES = 3;

export function LeaderboardRow({ user, rank }: LeaderboardRowProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);

  const { visibleBadges, hiddenCount } = splitBadges(
    user.badges,
    MAX_DESKTOP_VISIBLE_BADGES,
    isExpanded,
  );

  const mobileHiddenCount = Math.max(
    0,
    user.badges.length - MAX_MOBILE_VISIBLE_BADGES,
  );

  const rankTextClass =
    rank === 1
      ? "text-rank-first-number"
      : rank === 2
        ? "text-rank-second-number"
        : rank === 3
          ? "text-rank-third-number"
          : "text-foreground";

  const handleToggleBadges = (
    event: React.MouseEvent<HTMLButtonElement>,
  ): void => {
    event.stopPropagation();
    setIsExpanded((previous) => !previous);
  };

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setIsPopupOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsPopupOpen(true);
          }
        }}
        className="grid cursor-pointer grid-cols-[44px_1fr_auto] items-center gap-4 border-b border-table-row-divider bg-card px-5 py-3.5 transition-colors last:border-b-0 even:bg-table-row-alternate hover:bg-selected-item/60"
      >
        <div className={`font-pixel text-xl ${rankTextClass}`}>{rank}</div>

        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-border bg-member-avatar font-pixel text-base tracking-wider text-foreground">
            {getInitials(user.name, user.surname)}
          </div>

          <div className="min-w-0">
            <p className="truncate font-pixel text-xl/tight text-foreground">
              {user.name} {user.surname}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <span
                className={`size-2 shrink-0 rounded-[1px] ${SECTION_DOT_CLASSES[user.section]}`}
              />
              <span>{user.section}</span>
              <span aria-hidden="true">-</span>
              <span>{user.role}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          {visibleBadges.map((badge, badgeIndex) => {
            const isHiddenOnMobile =
              !isExpanded && badgeIndex >= MAX_MOBILE_VISIBLE_BADGES;

            return (
              <div
                key={badge.id}
                className={
                  isHiddenOnMobile ? "hidden md:inline-flex" : "inline-flex"
                }
              >
                <BadgeRing
                  name={badge.name}
                  color={badge.color}
                  svgUrl={badge.svgUrl}
                  currentLevel={badge.currentLevel}
                  maxLevel={badge.maxLevel}
                />
              </div>
            );
          })}

          {(hiddenCount > 0 || mobileHiddenCount > 0) && (
            <button
              type="button"
              onClick={handleToggleBadges}
              className={`h-8 items-center gap-1 rounded-sm border border-border bg-badge-overflow-button px-2.5 font-pixel text-sm text-foreground transition-colors hover:bg-selected-item ${
                hiddenCount > 0 ? "inline-flex" : "inline-flex md:hidden"
              }`}
            >
              {isExpanded ? (
                <>
                  <span>Mniej</span>
                  <ChevronUp className="size-3.5" />
                </>
              ) : (
                <>
                  <span className="md:hidden">+{mobileHiddenCount}</span>
                  <span className="hidden md:inline">+{hiddenCount}</span>
                  <ChevronDown className="size-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {isPopupOpen && (
        <UserDetailsPopup
          user={user}
          rank={rank}
          onClose={() => setIsPopupOpen(false)}
        />
      )}
    </>
  );
}
