"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown } from "pixelarticons/react/ChevronDown";
import { ChevronUp } from "pixelarticons/react/ChevronUp";
import { Search } from "pixelarticons/react/Search";
import type { SectionFilter, SortMode, UserProfile } from "@/types";
import { useLeaderboardUsers } from "@/hooks/useLeaderboardUsers";
import { useSectionFilter } from "@/hooks/useSectionFilter";
import { useUserSearch } from "@/hooks/useUserSearch";
import { SECTION_DOT_CLASSES } from "@/lib/utils/leaderboardUtils";
import { LeaderboardRow } from "./LeaderboardRow";

interface LeaderboardProps {
  initialUsers: UserProfile[];
}

const SECTION_TABS: SectionFilter[] = [
  "Wszystkie",
  "Management",
  "Development",
  "Marketing",
];

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: "rank-asc", label: "Ranking: od najwyższego" },
  { value: "rank-desc", label: "Ranking: od najniższego" },
  { value: "alpha-asc", label: "Alfabetycznie: A-Z" },
  { value: "alpha-desc", label: "Alfabetycznie: Z-A" },
];

export function Leaderboard({ initialUsers }: LeaderboardProps) {
  const { users, rankedUsers, sortMode, onSortModeChange } =
    useLeaderboardUsers(initialUsers);
  const { selectedSection, sectionCounts, filterBySection, onSectionChange } =
    useSectionFilter(users);
  const {
    searchQuery,
    isSingleCharacterQuery,
    searchInputRef,
    filterByQuery,
    onSearchQueryChange,
  } = useUserSearch();

  const [isSortMenuOpen, setIsSortMenuOpen] = useState<boolean>(false);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSortMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setIsSortMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const displayedRows = useMemo(() => {
    const sectionFilteredRows = filterBySection(rankedUsers);
    return filterByQuery(sectionFilteredRows);
  }, [rankedUsers, filterBySection, filterByQuery]);

  const currentSortLabel =
    SORT_OPTIONS.find((option) => option.value === sortMode)?.label ?? "Sortuj";

  const handleSortOptionSelect = (mode: SortMode): void => {
    onSortModeChange(mode);
    setIsSortMenuOpen(false);
  };

  return (
    <section className="mx-auto w-full max-w-5xl space-y-5">
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="inline-flex flex-wrap items-center gap-1.5 rounded-md border-2 border-component-outline bg-card p-1.5 shadow-[0_3px_0_0_var(--component-pixel-shadow)]">
          {SECTION_TABS.map((tab) => {
            const isActive = selectedSection === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSectionChange(tab)}
                className={`inline-flex items-center gap-2 rounded-sm border px-3 py-1 font-pixel text-base transition-colors ${
                  isActive
                    ? "border-border-strong bg-selected-item text-foreground"
                    : "border-transparent bg-transparent text-foreground hover:bg-muted/60"
                }`}
              >
                {tab !== "Wszystkie" && (
                  <span
                    className={`size-2 rounded-[1px] ${SECTION_DOT_CLASSES[tab]}`}
                  />
                )}
                <span>{tab}</span>
                <span className="text-toolbar-subtitle">
                  {sectionCounts[tab]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div ref={sortDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setIsSortMenuOpen((previous) => !previous)}
              aria-expanded={isSortMenuOpen}
              className={`inline-flex w-full items-center justify-between gap-2 rounded-md border-2 bg-card px-3.5 py-2 font-pixel text-base text-foreground shadow-[0_3px_0_0_var(--component-pixel-shadow)] transition-colors hover:bg-muted/40 sm:w-56 ${
                isSortMenuOpen
                  ? "border-border-strong"
                  : "border-component-outline"
              }`}
            >
              <span className="truncate">{currentSortLabel}</span>
              {isSortMenuOpen ? (
                <ChevronUp className="size-4 shrink-0 text-muted-foreground" />
              ) : (
                <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
              )}
            </button>

            {isSortMenuOpen && (
              <div className="absolute right-0 z-20 mt-2 w-full overflow-hidden rounded-md border-2 border-popup-outline bg-card py-1 shadow-[0_4px_0_0_var(--popup-pixel-shadow)] sm:w-60">
                {SORT_OPTIONS.map((option) => {
                  const isSelected = option.value === sortMode;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleSortOptionSelect(option.value)}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left font-pixel text-base text-foreground transition-colors hover:bg-selected-item ${
                        isSelected ? "bg-selected-item" : "bg-transparent"
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && (
                        <span className="size-1.5 rounded-full bg-action" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              placeholder="Szukaj osoby"
              className={`w-full rounded-md border-2 bg-card px-9 py-2 font-pixel text-base text-foreground shadow-[0_3px_0_0_var(--component-pixel-shadow)] placeholder:text-muted-foreground focus:outline-none ${
                isSingleCharacterQuery
                  ? "border-logo-yellow"
                  : "border-component-outline focus:border-search-focus"
              }`}
            />
            <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-sm border border-border bg-search-shortcut-key px-1.5 py-0.5 font-mono text-xs text-muted-foreground">
              /
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-md border-2 border-component-outline bg-card shadow-[0_4px_0_0_var(--component-pixel-shadow)]">
        <div className="grid grid-cols-[44px_1fr_auto] items-center gap-4 border-b border-toolbar-divider bg-table-header px-5 py-3 font-pixel text-base tracking-wider text-muted-foreground uppercase">
          <div>#</div>
          <div>Członek</div>
          <div className="text-right">Odznaki</div>
        </div>

        {displayedRows.length > 0 ? (
          <div>
            {displayedRows.map(({ user, rank }) => (
              <LeaderboardRow key={user.id} user={user} rank={rank} />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Brak członków spełniających kryteria wyszukiwania.
          </div>
        )}
      </div>
    </section>
  );
}
