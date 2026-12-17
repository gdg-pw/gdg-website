"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { UserProfile } from "@/types";
import {
  calculateUserXp,
  getInitials,
  SECTION_DOT_CLASSES,
} from "@/lib/utils/leaderboardUtils";
import { BadgeRing } from "@/components/ui/BadgeRing";

interface UserDetailsPopupProps {
  user: UserProfile;
  rank: number;
  onClose: () => void;
}

export function UserDetailsPopup({
  user,
  rank,
  onClose,
}: UserDetailsPopupProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const totalXp = calculateUserXp(user.badges);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-popup-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-md border-2 border-popup-outline bg-card shadow-[0_4px_0_0_var(--popup-pixel-shadow)]"
      >
        <div className="flex items-center justify-between border-b border-toolbar-divider bg-popup-header px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-border bg-member-avatar font-pixel text-base text-foreground">
              {getInitials(user.name, user.surname)}
            </div>
            <div>
              <h2
                id="user-popup-title"
                className="font-pixel text-xl/tight text-foreground"
              >
                {user.name} {user.surname}
              </h2>
              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                <span
                  className={`size-2 rounded-[1px] ${SECTION_DOT_CLASSES[user.section]}`}
                />
                <span>{user.section}</span>
                <span>-</span>
                <span>{user.role}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij szczegóły"
            className="rounded-sm border border-border bg-card px-2.5 py-1 font-pixel text-sm text-foreground transition-colors hover:bg-selected-item"
          >
            ESC
          </button>
        </div>

        <div className="space-y-4 p-5">
          <div className="flex items-center justify-between rounded-sm border border-border bg-table-row-alternate px-4 py-2.5 font-pixel text-base">
            <span className="text-muted-foreground">
              Pozycja w rankingu: #{rank}
            </span>
            <span className="text-foreground">Suma poziomów: {totalXp}</span>
          </div>

          {user.biogram && (
            <p className="text-sm text-muted-foreground">{user.biogram}</p>
          )}

          <div>
            <p className="mb-2.5 font-pixel text-base tracking-wider text-muted-foreground uppercase">
              Zdobyte odznaki ({user.badges.length})
            </p>
            {user.badges.length > 0 ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {user.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="flex items-center gap-3 rounded-sm border border-border bg-popup-badge-icon p-2.5"
                  >
                    <BadgeRing
                      name={badge.name}
                      color={badge.color}
                      svgUrl={badge.svgUrl}
                      currentLevel={badge.currentLevel}
                      maxLevel={badge.maxLevel}
                    />
                    <div className="min-w-0">
                      <p className="truncate font-pixel text-base text-foreground">
                        {badge.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Poziom {badge.currentLevel}/{badge.maxLevel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Brak zdobytych odznak.
              </p>
            )}
          </div>

          <div className="flex justify-end gap-2 border-t border-toolbar-divider pt-3">
            <Link
              href={`/profile/${user.id}`}
              className="rounded-sm border border-border-strong bg-action px-3.5 py-1.5 font-pixel text-base text-action-foreground transition-opacity hover:opacity-90"
            >
              Pełny profil
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
