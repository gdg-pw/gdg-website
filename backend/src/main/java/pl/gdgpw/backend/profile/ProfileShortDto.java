package pl.gdgpw.backend.profile;

import java.util.List;
import java.util.UUID;

public record ProfileShortDto(UUID id, String name, String section, String status, List<ProfileBadgeDto> badges) {
}
