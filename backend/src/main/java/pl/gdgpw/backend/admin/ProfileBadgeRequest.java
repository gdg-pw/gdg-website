package pl.gdgpw.backend.admin;

import java.util.UUID;

public record ProfileBadgeRequest(UUID badgeId, int currentSteps) {
}
