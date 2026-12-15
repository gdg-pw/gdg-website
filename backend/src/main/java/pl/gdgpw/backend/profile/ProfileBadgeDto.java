package pl.gdgpw.backend.profile;

import java.util.UUID;
import java.time.LocalDate;

public record ProfileBadgeDto(UUID id, String name, String description, String color, String svgPath, int currentLevel, int maxLevel, LocalDate createdAt, LocalDate updatedAt) {
}
