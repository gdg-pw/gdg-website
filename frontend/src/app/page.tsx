'use client';

import { Leaderboard } from '@/components/leaderboard/Leaderboard';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import type { UserProfile } from '@/types';

const MOCK_USERS: UserProfile[] = [
  {
    id: '1',
    firstName: 'Anna',
    lastName: 'Kowalska',
    section: 'Development',
    role: 'Lead',
    badges: [
      { id: 'b1', name: 'Hackathon Hero', iconName: 'trophy', tone: 'yellow', currentLevel: 5, maxLevel: 5 },
      { id: 'b2', name: 'Frontend Star', iconName: 'star', tone: 'blue', currentLevel: 3, maxLevel: 5 },
      { id: 'b3', name: 'Team Leader', iconName: 'crown', tone: 'red', currentLevel: 4, maxLevel: 5 },
      { id: 'b4', name: 'Fast Learner', iconName: 'zap', tone: 'green', currentLevel: 3, maxLevel: 5 },
      { id: 'b5', name: 'Code Reviewer', iconName: 'code', tone: 'blue-light', currentLevel: 4, maxLevel: 5 },
      { id: 'b6', name: 'Community Love', iconName: 'heart', tone: 'pink', currentLevel: 2, maxLevel: 5 },
      { id: 'b7', name: 'Event DJ', iconName: 'music', tone: 'pink', currentLevel: 3, maxLevel: 5 },
    ],
  },
  {
    id: '2',
    firstName: 'Jan',
    lastName: 'Nowak',
    section: 'Management',
    role: 'Przewodniczący',
    badges: [
      { id: 'b1', name: 'Organizer', iconName: 'trophy', tone: 'yellow', currentLevel: 4, maxLevel: 5 },
      { id: 'b2', name: 'Strategist', iconName: 'star', tone: 'blue', currentLevel: 2, maxLevel: 5 },
      { id: 'b3', name: 'Crown', iconName: 'crown', tone: 'red', currentLevel: 5, maxLevel: 5 },
      { id: 'b4', name: 'Community', iconName: 'heart', tone: 'pink', currentLevel: 3, maxLevel: 5 },
      { id: 'b5', name: 'Energy', iconName: 'zap', tone: 'green', currentLevel: 2, maxLevel: 5 },
      { id: 'b6', name: 'Speaker', iconName: 'code', tone: 'blue-light', currentLevel: 1, maxLevel: 5 },
    ],
  },
  {
    id: '3',
    firstName: 'Zofia',
    lastName: 'Wiśniewska',
    section: 'Marketing',
    role: 'Członek',
    badges: [
      { id: 'b1', name: 'Campaign Pro', iconName: 'trophy', tone: 'yellow', currentLevel: 3, maxLevel: 5 },
      { id: 'b2', name: 'Social Star', iconName: 'star', tone: 'blue', currentLevel: 3, maxLevel: 5 },
      { id: 'b3', name: 'Brand Love', iconName: 'heart', tone: 'pink', currentLevel: 3, maxLevel: 5 },
      { id: 'b4', name: 'Viral', iconName: 'zap', tone: 'green', currentLevel: 4, maxLevel: 5 },
      { id: 'b5', name: 'Web Content', iconName: 'code', tone: 'blue-light', currentLevel: 2, maxLevel: 5 },
      { id: 'b6', name: 'Audio', iconName: 'music', tone: 'pink', currentLevel: 3, maxLevel: 5 },
    ],
  },
];

export default function HomePage() {
  const leaderboardState = useLeaderboard(MOCK_USERS);

  return (
    <main className="px-4 py-10">
      <Leaderboard {...leaderboardState} />
    </main>
  );
}