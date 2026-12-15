package pl.gdgpw.backend.profile;

import java.time.LocalDate;
import java.util.List;

public record ProfileDto(int id, String name, String surname, String section, String role, String status, String biogram,
                         LocalDate createdAt, List<ProfileBadgeDto> badges) {
}
