package pl.gdgpw.backend.badge;

import org.springframework.stereotype.Component;
import pl.gdgpw.backend.admin.BadgeRequest;

@Component
public class BadgeEntityMapper {
    public Badge toBadgeEntity(BadgeRequest badgeRequest) {
        return new Badge(badgeRequest.name(), badgeRequest.description(), badgeRequest.color(), badgeRequest.svgPath(), badgeRequest.maxLevel());
    }
}
