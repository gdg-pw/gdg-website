package pl.gdgpw.backend.profile;

import org.springframework.stereotype.Component;
import pl.gdgpw.backend.badge.Badge;

import java.time.Clock;
import java.time.LocalDate;

@Component
public class ProfileBadgeEntityMapper {
    private final Clock clock;

    public ProfileBadgeEntityMapper(Clock clock) {
        this.clock = clock;
    }

    public ProfileBadge toProfileBadgeEntity(Profile profile, Badge badge, int currentSteps) {
        return new ProfileBadge(
                profile,
                badge,
                currentSteps,
                LocalDate.now(clock)
        );
    }
}
