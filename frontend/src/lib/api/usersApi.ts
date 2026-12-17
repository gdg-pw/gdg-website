import type {
  ApiLeaderboardBadge,
  ApiLeaderboardUser,
  SectionType,
  UserBadge,
  UserProfile,
} from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "/api";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isApiLeaderboardBadge(value: unknown): value is ApiLeaderboardBadge {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.color === "string" &&
    typeof value.assets_url === "string" &&
    typeof value.current_level === "number" &&
    typeof value.max_level === "number"
  );
}

function isApiLeaderboardUser(value: unknown): value is ApiLeaderboardUser {
  if (!isRecord(value)) return false;

  return (
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    typeof value.surname === "string" &&
    typeof value.section === "string" &&
    typeof value.role === "string" &&
    typeof value.status === "string" &&
    Array.isArray(value.badges) &&
    value.badges.every(isApiLeaderboardBadge)
  );
}

function mapSection(rawSection: string): SectionType {
  const normalizedSection = rawSection.trim().toLowerCase();
  if (normalizedSection === "management") return "Management";
  if (normalizedSection === "marketing") return "Marketing";
  return "Development";
}

function buildBadgeSvgUrl(assetsUrl: string, currentLevel: number): string {
  const normalizedBaseUrl = assetsUrl.endsWith("/")
    ? assetsUrl
    : `${assetsUrl}/`;
  return `${normalizedBaseUrl}${currentLevel}.svg`;
}

function mapLeaderboardBadge(badgeDto: ApiLeaderboardBadge): UserBadge {
  return {
    id: badgeDto.id,
    name: badgeDto.name,
    color: badgeDto.color,
    svgUrl: buildBadgeSvgUrl(badgeDto.assets_url, badgeDto.current_level),
    currentLevel: badgeDto.current_level,
    maxLevel: badgeDto.max_level,
  };
}

function mapLeaderboardUser(userDto: ApiLeaderboardUser): UserProfile {
  return {
    id: userDto.id,
    name: userDto.name,
    surname: userDto.surname,
    section: mapSection(userDto.section),
    role: userDto.role,
    status: userDto.status,
    badges: userDto.badges.map(mapLeaderboardBadge),
  };
}

export async function fetchLeaderboardUsers(): Promise<UserProfile[]> {
  const response = await fetch(`${API_BASE_URL}/leaderboards/list`, {
    cache: "no-store", //why caching disabled?
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch leaderboard users: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    return [];
  }

  return data.filter(isApiLeaderboardUser).map(mapLeaderboardUser);
}
