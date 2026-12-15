import type { BadgeIconName, BadgeTone, SectionType, UserProfile } from '@/types';

interface ApiUserBadgeDto {
  id: string;
  name: string;
  color: string;
  svgPath: string;
  currentSteps: number;
  maxSteps: number;
}

interface ApiUserSummaryDto {
  id: string;
  name: string;
  surname: string;
  section: string;
  role: string;
  status: string;
  badges: ApiUserBadgeDto[];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080/api';

function mapSection(rawSection: string): SectionType {
  const normalized = rawSection.trim().toLowerCase();
  if (normalized === 'management') return 'Management';
  if (normalized === 'marketing') return 'Marketing';
  return 'Development';
}

function mapBadgeTone(hexColor: string): BadgeTone {
  const normalized = hexColor.trim().toUpperCase();
  if (normalized === '#57CBFF') return 'blue-light';
  if (normalized === '#E74639' || normalized === '#EA4335' || normalized === '#C52A28') return 'red';
  if (normalized === '#FF7DB0') return 'pink';
  if (normalized === '#FBBC04' || normalized === '#FFD527') return 'yellow';
  if (normalized === '#34A853' || normalized === '#5CDE6D' || normalized === '#25824B') return 'green';
  return 'blue';
}

function mapBadgeIcon(svgPath: string): BadgeIconName {
  const normalized = svgPath.toLowerCase();
  if (normalized.includes('star')) return 'star';
  if (normalized.includes('crown')) return 'crown';
  if (normalized.includes('zap') || normalized.includes('bolt')) return 'zap';
  if (normalized.includes('code') || normalized.includes('dev')) return 'code';
  if (normalized.includes('heart')) return 'heart';
  if (normalized.includes('music')) return 'music';
  return 'trophy';
}

function mapApiUserToProfile(dto: ApiUserSummaryDto): UserProfile {
  return {
    id: dto.id,
    firstName: dto.name,
    lastName: dto.surname,
    section: mapSection(dto.section),
    role: dto.role,
    badges: dto.badges.map((badge) => ({
      id: badge.id,
      name: badge.name,
      iconName: mapBadgeIcon(badge.svgPath),
      tone: mapBadgeTone(badge.color),
      currentLevel: badge.currentSteps,
      maxLevel: badge.maxSteps,
    })),
  };
}

export async function fetchLeaderboardUsers(): Promise<UserProfile[]> {
  const response = await fetch(`${API_BASE_URL}/users`, {
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch leaderboard users: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    return [];
  }

  return (data as ApiUserSummaryDto[]).map(mapApiUserToProfile);
}