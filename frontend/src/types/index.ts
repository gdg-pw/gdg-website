export type SectionType = 'Management' | 'Development' | 'Marketing';
export type SectionFilter = 'Wszystkie' | SectionType;
export type SortMode = 'rank-asc' | 'rank-desc' | 'alpha-asc' | 'alpha-desc';

export type BadgeIconName =
  | 'trophy'
  | 'star'
  | 'crown'
  | 'zap'
  | 'code'
  | 'heart'
  | 'music';

export type BadgeTone =
  | 'blue'
  | 'blue-light'
  | 'red'
  | 'pink'
  | 'yellow'
  | 'green';

export interface Badge {
  id: string;
  name: string;
  iconName: BadgeIconName;
  tone: BadgeTone;
  currentSteps: number;
  maxSteps: number;    
}

export interface UserProfile {
  id: string;
  name: string;     
  surname: string;    
  avatarUrl?: string;
  section: SectionType;
  role: string;
  badges: Badge[];
}

export interface RankedUser {
  user: UserProfile;
  rank: number;
}