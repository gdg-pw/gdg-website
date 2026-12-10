package pl.gdgpw.backend.profile;

import org.springframework.stereotype.Service;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.List;
import java.util.UUID;

@Service
public class ProfileService {
//    private final ProfileRepository profileRepository;
//
//    public ProfileService(ProfileRepository profileRepository) {
//        this.profileRepository = profileRepository;
//    }
//
//    // Full profile fetching
//    public List<ProfileDto> getAll() {
//        return profileRepository.findAll().stream()
//                .map(this::toDto)
//                .toList();
//    }
//
//    public ProfileDto getById(UUID id) {
//        return profileRepository.findById(id)
//                .map(this::toDto)
//                .orElseThrow(() -> new NotFoundException("Profile not found"));
//    }
//
//    private ProfileDto toDto(Profile profile) {
//        return new ProfileDto(
//                profile.getId(),
//                profile.getName(),
//                profile.getSurname(),
//                profile.getSection(),
//                profile.getRole(),
//                profile.getStatus(),
//                profile.getBiogram(),
//                profile.getCreatedAt(),
//                toProfileBadgeDtos(profile)
//        );
//    }
//
//    private List<ProfileBadgeDto> toProfileBadgeDtos(Profile profile) {
//        return profile.getBadges().stream()
//                .map(this::toProfileBadgeDto)
//                .toList();
//    }
//
//    private ProfileBadgeDto toProfileBadgeDto(ProfileBadge pb) {
//        Badge b = pb.getBadge();
//        return new ProfileBadgeDto(
//                b.getId(),
//                b.getName(),
//                b.getDescription(),
//                b.getColor(),
//                b.getSvgPath(),
//                pb.getCurrentSteps(),
//                b.getMaxSteps(),
//                pb.getCreatedAt(),
//                pb.getUpdatedAt()
//        );
//    }
//
//    // Leaderboard format fetching (less info)
//    public List<ProfileShortDto> getShortAll() {
//        return profileRepository.findAll().stream()
//                .map(this::toShortDto)
//                .toList();
//    }
//
//    public ProfileShortDto getShortById(UUID id) {
//        return profileRepository.findById(id)
//                .map(this::toShortDto)
//                .orElseThrow(() -> new NotFoundException("Profile not found"));
//    }
//
//    private ProfileShortDto toShortDto(Profile profile) {
//        return new ProfileShortDto(
//                profile.getId(),
//                profile.getName(),
//                profile.getSurname(),
//                profile.getSection(),
//                profile.getRole(),
//                profile.getStatus(),
//                toProfileBadgeDtos(profile)
//        );
//    }
}
