'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { RankedUser, SectionFilter, SortMode, UserProfile } from '@/types';
import { fetchLeaderboardUsers } from '@/lib/api/usersApi';
import { filterAndSortUsers, getSectionCounts } from '@/lib/utils/leaderboardUtils';

export interface UseLeaderboardResult {
  selectedSection: SectionFilter;
  searchQuery: string;
  sortMode: SortMode;
  isSortMenuOpen: boolean;
  isSingleCharacterQuery: boolean;
  isLoading: boolean;
  sectionCounts: Record<SectionFilter, number>;
  displayedRows: RankedUser[];
  searchInputRef: RefObject<HTMLInputElement | null>;
  sortDropdownRef: RefObject<HTMLDivElement | null>;
  onSectionChange: (section: SectionFilter) => void;
  onSearchQueryChange: (query: string) => void;
  onSortModeChange: (mode: SortMode) => void;
  onSortMenuToggle: () => void;
}

export function useLeaderboard(fallbackUsers: UserProfile[]): UseLeaderboardResult {
  const [users, setUsers] = useState<UserProfile[]>(fallbackUsers);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedSection, setSelectedSection] = useState<SectionFilter>('Wszystkie');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortMode, setSortMode] = useState<SortMode>('rank-asc');
  const [isSortMenuOpen, setIsSortMenuOpen] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const sortDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadUsers(): Promise<void> {
      try {
        const fetchedUsers = await fetchLeaderboardUsers();
        if (!isCancelled && fetchedUsers.length > 0) {
          setUsers(fetchedUsers);
        }
      } catch {
        // keep fallback users when local backend is unavailable
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === '/' && document.activeElement !== searchInputRef.current) {
        event.preventDefault();
        searchInputRef.current?.focus();
      } else if (event.key === 'Escape') {
        setIsSortMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        sortDropdownRef.current &&
        !sortDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSortMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sectionCounts = useMemo(
    () => getSectionCounts(users),
    [users]
  );

  const displayedRows = useMemo(
    () => filterAndSortUsers(users, selectedSection, searchQuery, sortMode),
    [users, selectedSection, searchQuery, sortMode]
  );

  const handleSortModeChange = (mode: SortMode): void => {
    setSortMode(mode);
    setIsSortMenuOpen(false);
  };

  const handleSortMenuToggle = (): void => {
    setIsSortMenuOpen((previous) => !previous);
  };

  return {
    selectedSection,
    searchQuery,
    sortMode,
    isSortMenuOpen,
    isSingleCharacterQuery: searchQuery.trim().length === 1,
    isLoading,
    sectionCounts,
    displayedRows,
    searchInputRef,
    sortDropdownRef,
    onSectionChange: setSelectedSection,
    onSearchQueryChange: setSearchQuery,
    onSortModeChange: handleSortModeChange,
    onSortMenuToggle: handleSortMenuToggle,
  };
}