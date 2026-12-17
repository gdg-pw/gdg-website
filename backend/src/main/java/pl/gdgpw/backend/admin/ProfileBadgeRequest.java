package pl.gdgpw.backend.admin;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record ProfileBadgeRequest(
        @NotNull UUID badgeId,
        @Min(0) int currentSteps) {
}
