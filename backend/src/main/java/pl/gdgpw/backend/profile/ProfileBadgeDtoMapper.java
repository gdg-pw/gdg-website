package pl.gdgpw.backend.profile;

import org.springframework.stereotype.Component;
import pl.gdgpw.backend.badge.Badge;

@Component
public class ProfileBadgeDtoMapper {
    public ProfileBadgeDto toProfileBadgeDto(ProfileBadge profileBadge) {
        Badge badge = profileBadge.getBadge();
        return new ProfileBadgeDto(
                badge.getId(),
                badge.getName(),
                badge.getDescription(),
                badge.getColor(),
                badge.getSvgPath(),
                profileBadge.getCurrentSteps(),
                badge.getMaxLevel(),
                profileBadge.getCreatedAt(),
                profileBadge.getUpdatedAt()
        );
    }
}
