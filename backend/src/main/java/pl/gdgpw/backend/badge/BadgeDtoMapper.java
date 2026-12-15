package pl.gdgpw.backend.badge;

import org.springframework.stereotype.Component;

@Component
public class BadgeDtoMapper {
    public BadgeDto toBadgeDto(Badge badge) {
        return new BadgeDto(
                badge.getId(),
                badge.getName(),
                badge.getDescription(),
                badge.getColor(),
                badge.getSvgPath(),
                badge.getMaxLevel()
        );
    }
}
