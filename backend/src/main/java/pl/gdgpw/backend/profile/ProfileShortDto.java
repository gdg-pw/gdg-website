package pl.gdgpw.backend.profile;

import java.util.List;

public record ProfileShortDto(int id, String name, String surname, String section, String role, String status, List<ProfileBadgeDto> badges) {
}
