"use client";

import { useEffect, useMemo, useState } from "react";
import type { RankedUser, SortMode, UserProfile } from "@/types";
import { fetchLeaderboardUsers } from "@/lib/api/usersApi";
import { rankUsers, sortRankedUsers } from "@/lib/utils/leaderboardUtils";

export interface UseLeaderboardUsersResult {
  users: UserProfile[];
  rankedUsers: RankedUser[];
  sortMode: SortMode;
  isLoading: boolean;
  onSortModeChange: (mode: SortMode) => void;
}

export function useLeaderboardUsers(
  fallbackUsers: UserProfile[],
): UseLeaderboardUsersResult {
  const [users, setUsers] = useState<UserProfile[]>(fallbackUsers);
  const [sortMode, setSortMode] = useState<SortMode>("rank-asc");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let isCancelled = false;

    async function loadUsers(): Promise<void> {
      try {
        const fetchedUsers = await fetchLeaderboardUsers();
        if (!isCancelled && fetchedUsers.length > 0) {
          setUsers(fetchedUsers);
        }
      } catch {
        // keep fallback users when backend is unreachable
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadUsers();

    return () => {
      isCancelled = true;
    };
  }, []);

  const rankedUsers = useMemo(() => {
    const baseRankedUsers = rankUsers(users);
    return sortRankedUsers(baseRankedUsers, sortMode);
  }, [users, sortMode]);

  return {
    users,
    rankedUsers,
    sortMode,
    isLoading,
    onSortModeChange: setSortMode,
  };
}
