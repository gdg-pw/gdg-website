package pl.gdgpw.backend.leaderboard;

import pl.gdgpw.backend.badge.BadgeDto;

import java.util.List;
import java.util.UUID;

public record LeaderboardProfileDto(UUID id, String name, String surname, String section, String role, String status, List<BadgeDto> badges) {
}
