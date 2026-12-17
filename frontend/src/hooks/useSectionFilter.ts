"use client";

import { useMemo, useState } from "react";
import type { RankedUser, SectionFilter, UserProfile } from "@/types";
import { getSectionCounts } from "@/lib/utils/leaderboardUtils";

export interface UseSectionFilterResult {
  selectedSection: SectionFilter;
  sectionCounts: Record<SectionFilter, number>;
  filterBySection: (rows: RankedUser[]) => RankedUser[];
  onSectionChange: (section: SectionFilter) => void;
}

export function useSectionFilter(users: UserProfile[]): UseSectionFilterResult {
  const [selectedSection, setSelectedSection] =
    useState<SectionFilter>("Wszystkie");

  const sectionCounts = useMemo(() => getSectionCounts(users), [users]);

  const filterBySection = useMemo(() => {
    return (rows: RankedUser[]): RankedUser[] => {
      if (selectedSection === "Wszystkie") {
        return rows;
      }
      return rows.filter(({ user }) => user.section === selectedSection);
    };
  }, [selectedSection]);

  return {
    selectedSection,
    sectionCounts,
    filterBySection,
    onSectionChange: setSelectedSection,
  };
}
