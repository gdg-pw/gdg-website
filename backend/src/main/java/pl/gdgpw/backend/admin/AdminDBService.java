package pl.gdgpw.backend.admin;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pl.gdgpw.backend.badge.*;
import pl.gdgpw.backend.common.BadRequestException;
import pl.gdgpw.backend.common.NotFoundException;
import pl.gdgpw.backend.profile.*;

import java.time.Clock;
import java.time.LocalDate;
import java.util.UUID;

// DO NOT TOUCH ADMIN PANEL! IT WILL BE COMPLETED AFTER MERGING! ALL TODOS AND LEFTOVERS TO BE COMPLETED SHORTLY!
// TODO add sorting before returning Entities from DB in all services!
// TODO change currentSteps to currentLevel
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
    private final Clock clock;

    public AdminDBService(BadgeRepository badgeRepository,
            BadgeDtoMapper badgeDtoMapper,
            BadgeEntityMapper badgeEntityMapper,
            ProfileRepository profileRepository,
            ProfileDtoMapper profileDtoMapper,
            ProfileEntityMapper profileEntityMapper,
            ProfileBadgeRepository profileBadgeRepository,
            ProfileBadgeDtoMapper profileBadgeDtoMapper,
            ProfileBadgeEntityMapper profileBadgeEntityMapper,
            Clock clock) {
        this.badgeRepository = badgeRepository;
        this.badgeDtoMapper = badgeDtoMapper;
        this.badgeEntityMapper = badgeEntityMapper;
        this.profileRepository = profileRepository;
        this.profileDtoMapper = profileDtoMapper;
        this.profileEntityMapper = profileEntityMapper;
        this.profileBadgeRepository = profileBadgeRepository;
        this.profileBadgeDtoMapper = profileBadgeDtoMapper;
        this.profileBadgeEntityMapper = profileBadgeEntityMapper;
        this.clock = clock;
    }

    // Do we allow multiple badges of the same details (name, etc)?
    public BadgeDto saveBadge(BadgeRequest badgeRequest) {
        Badge saved = badgeRepository.save(badgeEntityMapper.toBadgeEntity(badgeRequest));
        return badgeDtoMapper.toBadgeDto(saved);
    }

    // TODO Add validation of current level of all profile badges while changing max level
    @Transactional
    public BadgeDto modifyBadge(UUID badgeId, BadgeRequest badgeRequest) {
        Badge badge = badgeRepository.findById(badgeId)
                .orElseThrow(() -> new NotFoundException("Badge not found"));
        badge.setName(badgeRequest.name());
        badge.setDescription(badgeRequest.description());
        badge.setSvgPath(badgeRequest.svgPath());
        badge.setColor(badgeRequest.color());
        badge.setMaxLevel(badgeRequest.maxLevel());
        return badgeDtoMapper.toBadgeDto(badge);
    }

    // Badge deletion cascades onto ALL PROFILE BADGES!
    @Transactional
    public BadgeDto deleteBadge(UUID badgeId) {
        Badge badge = badgeRepository.findById(badgeId)
                .orElseThrow(() -> new NotFoundException("Badge not found"));
        BadgeDto badgeDto = badgeDtoMapper.toBadgeDto(badge);
        profileBadgeRepository.deleteAllProfileBadgesByBadgeId(badgeId);
        badgeRepository.deleteById(badgeId);
        return badgeDto;
    }

    public ProfileDto saveProfile(ProfileRequest profileRequest) {
        Profile saved = profileRepository.save(profileEntityMapper.toProfileEntity(profileRequest));
        return profileDtoMapper.toProfileDto(saved);
    }

    @Transactional
    public ProfileDto modifyProfile(UUID profileId, ProfileRequest profileRequest) {
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new NotFoundException("Profile not found"));
        profile.setName(profileRequest.name());
        profile.setSurname(profileRequest.surname());
        profile.setSection(profileRequest.section());
        profile.setRole(profileRequest.role());
        profile.setStatus(profileRequest.status());
        profile.setBio(profileRequest.bio());
        return profileDtoMapper.toProfileDto(profile);
    }

    @Transactional
    public ProfileDto deleteProfile(UUID profileId) {
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new NotFoundException("Profile not found"));
        ProfileDto profileDto = profileDtoMapper.toProfileDto(profile);
        profileRepository.deleteById(profileId);
        return profileDto;
    }

    // TODO change profiles so that they can hold multiple the same profile badges (a major changes needed, maybe add Ids to profile badges)
    @Transactional
    public ProfileBadgeDto assignProfileBadge(UUID profileId, ProfileBadgeRequest profileBadgeRequest) {
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new NotFoundException("Profile not found"));
        Badge badge = badgeRepository.findById(profileBadgeRequest.badgeId())
                .orElseThrow(() -> new NotFoundException("Badge not found"));

        if (profileBadgeRequest.currentSteps() < 0 || (profileBadgeRequest.currentSteps() > badge.getMaxLevel() && badge.getMaxLevel() > 0)) {
            throw new BadRequestException("currentSteps invalid");
        }

        ProfileBadge saved = profileBadgeRepository.save(profileBadgeEntityMapper.toProfileBadgeEntity(profile, badge, profileBadgeRequest.currentSteps(), LocalDate.now(clock)));
        return profileBadgeDtoMapper.toProfileBadgeDto((saved));
    }

    @Transactional
    public ProfileBadgeDto modifyProfileBadge(UUID profileId, UUID badgeId, ProfileBadgeRequest profileBadgeRequest) {
        if (!profileRepository.existsById(profileId)) throw new NotFoundException("Profile not found");
        Badge badge = badgeRepository.findById(badgeId)
                .orElseThrow(() -> new NotFoundException("Badge not found"));

        if (profileBadgeRequest.currentSteps() < 0 || (profileBadgeRequest.currentSteps() > badge.getMaxLevel() && badge.getMaxLevel() > 0)) {
            throw new BadRequestException("currentSteps invalid");
        }

        ProfileBadge profileBadge = profileBadgeRepository.findById(new ProfileBadgeId(profileId, badgeId))
                .orElseThrow(() -> new NotFoundException("Profile badge not found"));

        profileBadge.setCurrentSteps(profileBadgeRequest.currentSteps());
        profileBadge.setUpdatedAt(LocalDate.now(clock));
        return profileBadgeDtoMapper.toProfileBadgeDto(profileBadge);
    }

    @Transactional
    public ProfileBadgeDto unassignProfileBadge(UUID profileId, UUID badgeId) {
        if (!profileRepository.existsById(profileId)) throw new NotFoundException("Profile not found");
        if (!badgeRepository.existsById(badgeId)) throw new NotFoundException("Badge not found");

        ProfileBadge profileBadge = profileBadgeRepository.findById(new ProfileBadgeId(profileId, badgeId))
                .orElseThrow(() -> new NotFoundException("Profile badge not found"));

        ProfileBadgeDto profileBadgeDto = profileBadgeDtoMapper.toProfileBadgeDto(profileBadge);
        profileBadgeRepository.delete(profileBadge);
        return profileBadgeDto;
    }
}
