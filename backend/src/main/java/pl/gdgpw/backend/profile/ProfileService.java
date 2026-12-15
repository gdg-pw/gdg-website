package pl.gdgpw.backend.profile;

import java.util.UUID;
import org.springframework.stereotype.Service;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.List;

@Service
public class ProfileService {
    private final ProfileRepository profileRepository;
    private final ProfileDtoMapper profileDtoMapper;

    public ProfileService(ProfileRepository profileRepository, ProfileDtoMapper profileDtoMapper) {
        this.profileRepository = profileRepository;
        this.profileDtoMapper = profileDtoMapper;
    }

    // Full profile fetching
    public List<ProfileDto> getAllProfiles() {
        return profileRepository.findAll().stream().map(profileDtoMapper::toProfileDto).toList();
    }

    public ProfileDto getProfileById(UUID id) {
        return profileRepository.findById(id).map(profileDtoMapper::toProfileDto).orElseThrow(() -> new NotFoundException("Profile not found"));
    }

    // Leaderboard format fetching (less info)
    public List<ProfileShortDto> getAllLeaderboardProfiles() {
        return profileRepository.findAll().stream().map(profileDtoMapper::toLeaderboardProfileDto).toList();
    }

    public ProfileShortDto getLeaderboardProfileById(UUID id) {
        return profileRepository.findById(id).map(profileDtoMapper::toLeaderboardProfileDto).orElseThrow(() -> new NotFoundException("Profile not found"));
    }

}
