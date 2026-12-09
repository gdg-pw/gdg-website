package pl.gdgpw.backend.profile;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record ProfileDto(UUID id, String name, String surname, String section, String role, String status, String biogram,
                         Instant createdAt, List<ProfileBadgeDto> badges) {
}
