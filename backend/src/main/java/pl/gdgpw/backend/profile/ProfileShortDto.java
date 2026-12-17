package pl.gdgpw.backend.profile;

import java.util.UUID;
import java.util.List;
import java.util.UUID;


public record ProfileShortDto(UUID id, String name, Section section, String status, List<ProfileBadgeDto> badges) {
}
