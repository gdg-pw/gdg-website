package pl.gdgpw.backend.profile;

import org.springframework.stereotype.Component;
import pl.gdgpw.backend.badge.Badge;

import java.time.LocalDate;

@Component
public class ProfileBadgeEntityMapper {
    public ProfileBadge toProfileBadgeEntity(Profile profile, Badge badge, int currentSteps, LocalDate createdAt) {
        return new ProfileBadge(
                profile,
                badge,
                currentSteps,
                createdAt
        );
    }
}
