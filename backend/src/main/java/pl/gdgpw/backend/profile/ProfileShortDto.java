package pl.gdgpw.backend.profile;

import java.util.UUID;
import java.util.List;

public record ProfileShortDto(UUID id, String name, String surname, String section, String role, String status, List<ProfileBadgeDto> badges) {
}
