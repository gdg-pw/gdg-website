package pl.gdgpw.backend.badge;

import java.util.UUID;

public record BadgeDto(UUID id, String name, String description, String color, String svgPath, int maxSteps) {
}
