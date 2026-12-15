'use client';

import { Leaderboard } from '@/components/leaderboard/Leaderboard';
import { useLeaderboard } from '@/hooks/useLeaderboard';
import type { UserProfile } from '@/types';

const MOCK_USERS: UserProfile[] = [
  {
    id: '1',
    name: 'Anna',
    surname: 'Kowalska',
    section: 'Development',
    role: 'Lead',
    badges: [
      { id: 'b1', name: 'Hackathon Hero', iconName: 'trophy', tone: 'yellow', currentSteps: 5, maxSteps: 5 },
      { id: 'b2', name: 'Frontend Star', iconName: 'star', tone: 'blue', currentSteps: 3, maxSteps: 5 },
      { id: 'b3', name: 'Team Leader', iconName: 'crown', tone: 'red', currentSteps: 4, maxSteps: 5 },
      { id: 'b4', name: 'Fast Learner', iconName: 'zap', tone: 'green', currentSteps: 3, maxSteps: 5 },
      { id: 'b5', name: 'Code Reviewer', iconName: 'code', tone: 'blue-light', currentSteps: 4, maxSteps: 5 },
      { id: 'b6', name: 'Community Love', iconName: 'heart', tone: 'pink', currentSteps: 2, maxSteps: 5 },
      { id: 'b7', name: 'Event DJ', iconName: 'music', tone: 'pink', currentSteps: 3, maxSteps: 5 },
    ],
  },
  {
    id: '2',
    name: 'Jan',
    surname: 'Nowak',
    section: 'Management',
    role: 'Przewodniczący',
    badges: [
      { id: 'b1', name: 'Organizer', iconName: 'trophy', tone: 'yellow', currentSteps: 4, maxSteps: 5 },
      { id: 'b2', name: 'Strategist', iconName: 'star', tone: 'blue', currentSteps: 2, maxSteps: 5 },
      { id: 'b3', name: 'Crown', iconName: 'crown', tone: 'red', currentSteps: 5, maxSteps: 5 },
      { id: 'b4', name: 'Community', iconName: 'heart', tone: 'pink', currentSteps: 3, maxSteps: 5 },
      { id: 'b5', name: 'Energy', iconName: 'zap', tone: 'green', currentSteps: 2, maxSteps: 5 },
      { id: 'b6', name: 'Speaker', iconName: 'code', tone: 'blue-light', currentSteps: 1, maxSteps: 5 },
    ],
  },
  {
    id: '3',
    name: 'Zofia',
    surname: 'Wiśniewska',
    section: 'Marketing',
    role: 'Członek',
    badges: [
      { id: 'b1', name: 'Campaign Pro', iconName: 'trophy', tone: 'yellow', currentSteps: 3, maxSteps: 5 },
      { id: 'b2', name: 'Social Star', iconName: 'star', tone: 'blue', currentSteps: 3, maxSteps: 5 },
      { id: 'b3', name: 'Brand Love', iconName: 'heart', tone: 'pink', currentSteps: 3, maxSteps: 5 },
      { id: 'b4', name: 'Viral', iconName: 'zap', tone: 'green', currentSteps: 4, maxSteps: 5 },
      { id: 'b5', name: 'Web Content', iconName: 'code', tone: 'blue-light', currentSteps: 2, maxSteps: 5 },
      { id: 'b6', name: 'Audio', iconName: 'music', tone: 'pink', currentSteps: 3, maxSteps: 5 },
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