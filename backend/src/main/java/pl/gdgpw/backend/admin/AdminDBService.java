package pl.gdgpw.backend.admin;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.gdgpw.backend.badge.*;
import pl.gdgpw.backend.common.BadRequestException;
import pl.gdgpw.backend.common.NotFoundException;
import pl.gdgpw.backend.profile.*;

import java.util.UUID;

@Service
public class AdminDBService {

    private final BadgeRepository badgeRepository;
    private final BadgeDtoMapper badgeDtoMapper;
    private final BadgeEntityMapper badgeEntityMapper;
    private final ProfileRepository profileRepository;
    private final ProfileDtoMapper profileDtoMapper;
    private final ProfileEntityMapper profileEntityMapper;
    private final ProfileBadgeRepository profileBadgeRepository;
    private final ProfileBadgeDtoMapper profileBadgeDtoMapper;
    private final ProfileBadgeEntityMapper profileBadgeEntityMapper;

    public AdminDBService(BadgeRepository badgeRepository,
                          BadgeDtoMapper badgeDtoMapper,
                          BadgeEntityMapper badgeEntityMapper,
                          ProfileRepository profileRepository,
                          ProfileDtoMapper profileDtoMapper,
                          ProfileEntityMapper profileEntityMapper,
                          ProfileBadgeRepository profileBadgeRepository,
                          ProfileBadgeDtoMapper profileBadgeDtoMapper,
                          ProfileBadgeEntityMapper profileBadgeEntityMapper) {
        this.badgeRepository = badgeRepository;
        this.badgeDtoMapper = badgeDtoMapper;
        this.badgeEntityMapper = badgeEntityMapper;
        this.profileRepository = profileRepository;
        this.profileDtoMapper = profileDtoMapper;
        this.profileEntityMapper = profileEntityMapper;
        this.profileBadgeRepository = profileBadgeRepository;
        this.profileBadgeDtoMapper = profileBadgeDtoMapper;
        this.profileBadgeEntityMapper = profileBadgeEntityMapper;
    }

    public BadgeDto saveBadge(BadgeRequest badge) {
        Badge saved = badgeRepository.save(badgeEntityMapper.toBadgeEntity(badge));
        return badgeDtoMapper.toBadgeDto(saved);
    }

    public ProfileDto saveProfile(ProfileRequest profile) {
        Profile saved = profileRepository.save(profileEntityMapper.toProfileEntity(profile));
        return profileDtoMapper.toProfileDto(saved);
    }

    @Transactional
    public ProfileBadgeDto assignBadge(UUID profileId, ProfileBadgeRequest profileBadgeRequest) {
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new NotFoundException("Profile not found"));
        Badge badge = badgeRepository.findById(profileBadgeRequest.badgeId())
                .orElseThrow(() -> new NotFoundException("Badge not found"));

        if (profileBadgeRequest.currentSteps() > badge.getMaxLevel() && badge.getMaxLevel() > 0) {
            throw new BadRequestException("currentSteps exceeds maxLevel");
        }

        ProfileBadge saved = profileBadgeRepository.save(profileBadgeEntityMapper.toProfileBadgeEntity(profile, badge, profileBadgeRequest.currentSteps()));
        return profileBadgeDtoMapper.toProfileBadgeDto((saved));
    }
}
