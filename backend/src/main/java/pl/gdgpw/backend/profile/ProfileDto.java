package pl.gdgpw.backend.profile;

import java.util.UUID;
import java.time.LocalDate;
import java.util.List;

public record ProfileDto(UUID id, String name, String surname, String section, String role, String status, String biogram,
                         LocalDate createdAt, List<ProfileBadgeDto> badges) {
}
