package pl.gdgpw.backend.profile;

import java.time.LocalDate;

public record ProfileBadgeDto(int id, String name, String description, String color, String svgPath, int currentLevel, int maxLevel, LocalDate createdAt, LocalDate updatedAt) {
}
