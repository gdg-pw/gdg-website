package pl.gdgpw.backend.badge;

public record BadgeDto(int id, String name, String description, String color, String svgPath, int maxSteps) {
}
