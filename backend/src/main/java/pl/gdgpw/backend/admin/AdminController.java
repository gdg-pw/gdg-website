package pl.gdgpw.backend.admin;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import pl.gdgpw.backend.badge.BadgeDto;
import pl.gdgpw.backend.profile.ProfileBadgeDto;
import pl.gdgpw.backend.profile.ProfileDto;

import java.util.UUID;

// DO NOT TOUCH ADMIN PANEL! IT WILL BE COMPLETED AFTER MERGING!

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin")
public class AdminController {

    private final AdminDBService adminDBService;

    // ADD AUTHORIZATION !!!

    @PostMapping("/badges")
    public BadgeDto createBadge(@Valid @RequestBody BadgeRequest badgeRequest) {
        return adminDBService.saveBadge(badgeRequest);
    }

    @PutMapping("/badges/{badgeId}")
    public BadgeDto modifyBadge(@PathVariable UUID badgeId, @Valid @RequestBody BadgeRequest badgeRequest) {
        return adminDBService.modifyBadge(badgeId, badgeRequest);
    }

    @DeleteMapping("/badges/{badgeId}")
    public BadgeDto deleteBadge(@PathVariable UUID badgeId) {
        return adminDBService.deleteBadge(badgeId);
    }

    @PostMapping("/profiles")
    public ProfileDto createProfile(@Valid @RequestBody ProfileRequest profileRequest) {
        return adminDBService.saveProfile(profileRequest);
    }

    @PutMapping("/profiles/{profileId}")
    public ProfileDto modifyProfile(@PathVariable UUID profileId, @Valid @RequestBody ProfileRequest profileRequest) {
        return adminDBService.modifyProfile(profileId, profileRequest);
    }

    @DeleteMapping("/profiles/{profileId}")
    public ProfileDto deleteProfile(@PathVariable UUID profileId) {
        return adminDBService.deleteProfile(profileId);
    }

    @PostMapping("/profiles/{profileId}/badges")
    public ProfileBadgeDto assignProfileBadge(@PathVariable UUID profileId, @Valid @RequestBody ProfileBadgeRequest profileBadgeRequest) {
        return adminDBService.assignProfileBadge(profileId, profileBadgeRequest);
    }

    @PatchMapping("/profiles/{profileId}/badges/{badgeId}")
    public ProfileBadgeDto modifyProfileBadge(@PathVariable UUID profileId, @PathVariable UUID badgeId, @Valid @RequestBody ProfileBadgeRequest profileBadgeRequest) {
        return adminDBService.modifyProfileBadge(profileId, badgeId, profileBadgeRequest);
    }

    @DeleteMapping("/profiles/{profileId}/badges/{badgeId}")
    public ProfileBadgeDto unassignProfileBadge(@PathVariable UUID profileId, @PathVariable UUID badgeId) {
        return adminDBService.unassignProfileBadge(profileId, badgeId);
    }
}
