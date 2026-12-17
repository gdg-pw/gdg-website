package pl.gdgpw.backend.profile;

import java.time.LocalDate;
import java.util.UUID;

public record ProfileBadgeDto(UUID id, String name, String description, String color, String svgPath, int currentSteps,
                              int maxLevel, LocalDate createdAt, LocalDate updatedAt) {
}
