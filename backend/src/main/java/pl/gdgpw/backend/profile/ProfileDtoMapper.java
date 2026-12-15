package pl.gdgpw.backend.profile;

import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ProfileDtoMapper {
    private final ProfileBadgeDtoMapper profileBadgeDtoMapper;

    public ProfileDtoMapper(ProfileBadgeDtoMapper profileBadgeDtoMapper) {
        this.profileBadgeDtoMapper = profileBadgeDtoMapper;
    }

    public ProfileDto toProfileDto(Profile profile) {
        return new ProfileDto(
                profile.getId(),
                profile.getName(),
                profile.getSurname(),
                profile.getSection(),
                profile.getRole(),
                profile.getStatus(),
                profile.getBio(),
                profile.getJoinDate(),
                toProfileBadgeDtos(profile)
        );
    }

    public ProfileShortDto toLeaderboardProfileDto(Profile profile) {
        return new ProfileShortDto(
                profile.getId(),
                profile.getName(),
                profile.getSurname(),
                profile.getSection(),
                profile.getRole(),
                profile.getStatus(),
                toProfileBadgeDtos(profile)
        );
    }

    private List<ProfileBadgeDto> toProfileBadgeDtos(Profile profile) {
        return profile.getBadges().stream().map(profileBadgeDtoMapper::toProfileBadgeDto).toList();
    }
}
