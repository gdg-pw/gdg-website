import type {
  RankedUser,
  SectionFilter,
  SectionType,
  SortMode,
  UserBadge,
  UserProfile,
} from "@/types";

export const SECTION_DOT_CLASSES: Record<SectionType, string> = {
  Management: "bg-section-management",
  Development: "bg-section-development",
  Marketing: "bg-section-marketing",
};

export function getInitials(name: string, surname: string): string {
  const firstInitial = name.trim().charAt(0).toUpperCase();
  const lastInitial = surname.trim().charAt(0).toUpperCase();
  return `${firstInitial}${lastInitial}`.trim();
}

export function calculateUserXp(badges: UserBadge[]): number {
  //temporary algorithm for calculating position: summing levels of badges
  return badges.reduce((totalXp, badge) => totalXp + badge.currentLevel, 0);
}

export function splitBadges(
  badges: UserBadge[],
  maxVisibleCount: number,
  isExpanded: boolean,
): { visibleBadges: UserBadge[]; hiddenCount: number } {
  if (isExpanded || badges.length <= maxVisibleCount) {
    return {
      visibleBadges: badges,
      hiddenCount: Math.max(0, badges.length - maxVisibleCount),
    };
  }

  return {
    visibleBadges: badges.slice(0, maxVisibleCount),
    hiddenCount: badges.length - maxVisibleCount,
  };
}

export function getSectionCounts(
  users: UserProfile[],
): Record<SectionFilter, number> {
  const counts: Record<SectionFilter, number> = {
    Wszystkie: users.length,
    Management: 0,
    Development: 0,
    Marketing: 0,
  };

  for (const user of users) {
    counts[user.section] += 1;
  }

  return counts;
}

export function rankUsers(users: UserProfile[]): RankedUser[] {
  return [...users]
    .map((user) => ({
      user,
      totalXp: calculateUserXp(user.badges),
      rank: 0,
    }))
    .sort((firstEntry, secondEntry) => secondEntry.totalXp - firstEntry.totalXp)
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
    }));
}

export function sortRankedUsers(
  rankedUsers: RankedUser[],
  sortMode: SortMode,
): RankedUser[] {
  return [...rankedUsers].sort((firstEntry, secondEntry) => {
    switch (sortMode) {
      case "rank-desc":
        return secondEntry.rank - firstEntry.rank;
      case "alpha-asc":
        return `${firstEntry.user.name} ${firstEntry.user.surname}`.localeCompare(
          `${secondEntry.user.name} ${secondEntry.user.surname}`,
          "pl",
        );
      case "alpha-desc":
        return `${secondEntry.user.name} ${secondEntry.user.surname}`.localeCompare(
          `${firstEntry.user.name} ${firstEntry.user.surname}`,
          "pl",
        );
      case "rank-asc":
      default:
        return firstEntry.rank - secondEntry.rank;
    }
  });
}
