package pl.gdgpw.backend.profile;

import java.util.UUID;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record ProfileDto(UUID id, String name, Section section, String status, String biography,
                         LocalDate createdAt, List<ProfileBadgeDto> badges) {
}
