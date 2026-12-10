package pl.gdgpw.backend.profile;

import java.time.Instant;
import java.util.UUID;

public record ProfileBadgeDto(UUID id, String name, String description, String color, String svgPath, int currentSteps, int maxSteps, Instant createdAt, Instant updatedAt) {
}
