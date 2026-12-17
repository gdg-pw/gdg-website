package pl.gdgpw.backend.admin;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record BadgeRequest(
        @NotBlank String name,
        String description,
        String color,
        String svgPath,
        @Min(0) int maxLevel) {
}
