package pl.gdgpw.backend.profile;

import java.util.List;
import java.util.UUID;

public record ProfileShortDto(UUID id, String name, String surname, String section, String role, String status, List<ProfileBadgeDto> badges) {
}
