import type { RefObject } from 'react';
import { ChevronDown } from 'pixelarticons/react/ChevronDown';
import { ChevronUp } from 'pixelarticons/react/ChevronUp';
import { Search } from 'pixelarticons/react/Search';
import type { RankedUser, SectionFilter, SortMode } from '@/types';
import { SECTION_DOT_CLASSES } from '@/lib/utils/leaderboardUtils';
import { LeaderboardRow } from './LeaderboardRow';

interface LeaderboardProps {
  selectedSection: SectionFilter;
  searchQuery: string;
  sortMode: SortMode;
  isSortMenuOpen: boolean;
  isSingleCharacterQuery: boolean;
  sectionCounts: Record<SectionFilter, number>;
  displayedRows: RankedUser[];
  searchInputRef: RefObject<HTMLInputElement | null>;
  sortDropdownRef: RefObject<HTMLDivElement | null>;
  onSectionChange: (section: SectionFilter) => void;
  onSearchQueryChange: (query: string) => void;
  onSortModeChange: (mode: SortMode) => void;
  onSortMenuToggle: () => void;
}

const SECTION_TABS: SectionFilter[] = [
  'Wszystkie',
  'Management',
  'Development',
  'Marketing',
];

const SORT_OPTIONS: { value: SortMode; label: string }[] = [
  { value: 'rank-asc', label: 'Ranking: od najwyzszego' },
  { value: 'rank-desc', label: 'Ranking: od najnizszego' },
  { value: 'alpha-asc', label: 'Alfabetycznie: A-Z' },
  { value: 'alpha-desc', label: 'Alfabetycznie: Z-A' },
];

export function Leaderboard({
  selectedSection,
  searchQuery,
  sortMode,
  isSortMenuOpen,
  isSingleCharacterQuery,
  sectionCounts,
  displayedRows,
  searchInputRef,
  sortDropdownRef,
  onSectionChange,
  onSearchQueryChange,
  onSortModeChange,
  onSortMenuToggle,
}: LeaderboardProps) {
  const currentSortLabel =
    SORT_OPTIONS.find((option) => option.value === sortMode)?.label ?? 'Sortuj';

  return (
    <section className="mx-auto w-full max-w-5xl space-y-5">
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-gdg-surface bg-gdg-panel p-1">
          {SECTION_TABS.map((tab) => {
            const isActive = selectedSection === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSectionChange(tab)}
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-gdg-border bg-gdg-surface text-gdg-white'
                    : 'border-transparent bg-transparent text-gdg-muted hover:text-gdg-light'
                }`}
              >
                {tab !== 'Wszystkie' && (
                  <span className={`size-2 rounded-[1px] ${SECTION_DOT_CLASSES[tab]}`} />
                )}
                <span>{tab}</span>
                <span className="text-gdg-muted">{sectionCounts[tab]}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div ref={sortDropdownRef} className="relative">
            <button
              type="button"
              onClick={onSortMenuToggle}
              aria-expanded={isSortMenuOpen}
              className={`inline-flex w-full items-center justify-between gap-2 rounded-lg border bg-gdg-panel px-3 py-2 text-xs font-medium text-gdg-white transition-colors hover:brightness-110 sm:w-52 ${
                isSortMenuOpen ? 'border-gdg-border' : 'border-gdg-surface'
              }`}
            >
              <span className="truncate">{currentSortLabel}</span>
              {isSortMenuOpen ? (
                <ChevronUp className="size-4 shrink-0 text-gdg-muted" />
              ) : (
                <ChevronDown className="size-4 shrink-0 text-gdg-muted" />
              )}
            </button>

            {isSortMenuOpen && (
              <div className="absolute right-0 z-20 mt-1.5 w-full overflow-hidden rounded-lg border border-gdg-border bg-gdg-panel py-1 shadow-2xl sm:w-56">
                {SORT_OPTIONS.map((option) => {
                  const isSelected = option.value === sortMode;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onSortModeChange(option.value)}
                      className={`flex w-full items-center justify-between px-3.5 py-2 text-left text-xs transition-colors hover:bg-gdg-hover ${
                        isSelected
                          ? 'bg-gdg-surface text-gdg-white'
                          : 'bg-transparent text-gdg-light'
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && (
                        <span className="size-1.5 rounded-full bg-gdg-blue" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gdg-muted" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(event) => onSearchQueryChange(event.target.value)}
              placeholder="Szukaj osoby (min. 2 znaki)"
              className={`w-full rounded-lg border bg-gdg-panel py-2 pl-9 pr-8 text-xs text-gdg-white focus:outline-none ${
                isSingleCharacterQuery ? 'border-gdg-yellow' : 'border-gdg-surface'
              }`}
            />
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-gdg-surface px-1.5 py-0.5 text-[10px] text-gdg-muted">
              /
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gdg-surface bg-gdg-row shadow-xl">
        <div className="grid grid-cols-[44px_1fr_auto] items-center gap-4 border-b border-gdg-surface bg-gdg-header px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-gdg-muted">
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
          <div className="py-12 text-center text-sm text-gdg-muted">
            Brak członków spełniających kryteria wyszukiwania.
          </div>
        )}
      </div>
    </section>
  );
}