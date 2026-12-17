"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import type { RankedUser } from "@/types";

const MIN_SEARCH_QUERY_LENGTH = 2;

export interface UseUserSearchResult {
  searchQuery: string;
  isSingleCharacterQuery: boolean;
  searchInputRef: RefObject<HTMLInputElement | null>;
  filterByQuery: (rows: RankedUser[]) => RankedUser[];
  onSearchQueryChange: (query: string) => void;
}

export function useUserSearch(): UseUserSearchResult {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (
        event.key === "/" &&
        document.activeElement !== searchInputRef.current
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filterByQuery = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return (rows: RankedUser[]): RankedUser[] => {
      if (normalizedQuery.length < MIN_SEARCH_QUERY_LENGTH) {
        return rows;
      }

      return rows.filter(({ user }) => {
        const fullName = `${user.name} ${user.surname}`.toLowerCase();
        return fullName.includes(normalizedQuery);
      });
    };
  }, [searchQuery]);

  return {
    searchQuery,
    isSingleCharacterQuery: searchQuery.trim().length === 1,
    searchInputRef,
    filterByQuery,
    onSearchQueryChange: setSearchQuery,
  };
}
