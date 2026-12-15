package pl.gdgpw.backend.admin;

public record BadgeRequest(String name, String description, String color, String svgPath, int maxLevel) {
}
