import type {
  Badge,
  BadgeTone,
  RankedUser,
  SectionFilter,
  SectionType,
  SortMode,
  UserProfile,
} from '@/types';

const MIN_SEARCH_CHARACTERS = 2;

export const SECTION_DOT_CLASSES: Record<SectionType, string> = {
  Management: 'bg-gdg-blue',
  Development: 'bg-gdg-red',
  Marketing: 'bg-gdg-yellow',
};

export const BADGE_TEXT_CLASSES: Record<BadgeTone, string> = {
  blue: 'text-gdg-blue',
  'blue-light': 'text-gdg-blue-light',
  red: 'text-gdg-red',
  pink: 'text-gdg-pink',
  yellow: 'text-gdg-yellow',
  green: 'text-gdg-green',
};

export const BADGE_STROKE_CLASSES: Record<BadgeTone, string> = {
  blue: 'stroke-gdg-blue',
  'blue-light': 'stroke-gdg-blue-light',
  red: 'stroke-gdg-red',
  pink: 'stroke-gdg-pink',
  yellow: 'stroke-gdg-yellow',
  green: 'stroke-gdg-green',
};

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)} ${lastName.charAt(0)}`.toUpperCase();
}

export function getSectionCounts(users: UserProfile[]): Record<SectionFilter, number> {
  return {
    Wszystkie: users.length,
    Management: users.filter((user) => user.section === 'Management').length,
    Development: users.filter((user) => user.section === 'Development').length,
    Marketing: users.filter((user) => user.section === 'Marketing').length,
  };
}

export function filterAndSortUsers(
  users: UserProfile[],
  section: SectionFilter,
  searchQuery: string,
  sortMode: SortMode
): RankedUser[] {
  const sectionUsers =
    section === 'Wszystkie'
      ? users
      : users.filter((user) => user.section === section);

  // backend returns users ordered by calculated ranking position
  const rankedUsers: RankedUser[] = sectionUsers.map((user, index) => ({
    user,
    rank: index + 1,
  }));

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredUsers =
    normalizedQuery.length >= MIN_SEARCH_CHARACTERS
      ? rankedUsers.filter(({ user }) => {
          const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
          return (
            user.firstName.toLowerCase().includes(normalizedQuery) ||
            user.lastName.toLowerCase().includes(normalizedQuery) ||
            fullName.includes(normalizedQuery)
          );
        })
      : rankedUsers;

  return [...filteredUsers].sort((firstEntry, secondEntry) => {
    switch (sortMode) {
      case 'rank-asc':
        return firstEntry.rank - secondEntry.rank;
      case 'rank-desc':
        return secondEntry.rank - firstEntry.rank;
      case 'alpha-asc':
        return `${firstEntry.user.firstName} ${firstEntry.user.lastName}`.localeCompare(
          `${secondEntry.user.firstName} ${secondEntry.user.lastName}`,
          'pl'
        );
      case 'alpha-desc':
        return `${secondEntry.user.firstName} ${secondEntry.user.lastName}`.localeCompare(
          `${firstEntry.user.firstName} ${firstEntry.user.lastName}`,
          'pl'
        );
    }
  });
}

export function splitBadges(
  badges: Badge[],
  maxVisibleCount: number,
  isExpanded: boolean
): { visibleBadges: Badge[]; hiddenCount: number } {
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