export type SectionType = "Management" | "Development" | "Marketing";
export type SectionFilter = "Wszystkie" | SectionType;
export type SortMode = "rank-asc" | "rank-desc" | "alpha-asc" | "alpha-desc";

export interface ApiLeaderboardBadge {
  id: string;
  name: string;
  color: string;
  assets_url: string;
  current_level: number;
  max_level: number;
  created_at: string;
  updated_at: string;
}

export interface ApiLeaderboardUser {
  id: string;
  name: string;
  surname: string;
  section: string;
  role: string;
  status: string;
  badges: ApiLeaderboardBadge[];
}

export interface UserBadge {
  id: string;
  name: string;
  description?: string;
  color: string;
  svgUrl: string; //check variable name with backend
  currentLevel: number;
  maxLevel: number;
}

export interface UserProfile {
  id: string;
  name: string;
  surname: string;
  section: SectionType;
  role: string;
  status: string;
  biogram?: string;
  createdAt?: string;
  badges: UserBadge[];
}

export interface RankedUser {
  user: UserProfile;
  rank: number;
  totalXp: number;
}
