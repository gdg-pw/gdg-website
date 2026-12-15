package pl.gdgpw.backend.admin;

import java.util.UUID;
import org.springframework.web.bind.annotation.*;
import pl.gdgpw.backend.badge.BadgeDto;
import pl.gdgpw.backend.profile.ProfileBadgeDto;
import pl.gdgpw.backend.profile.ProfileDto;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final AdminDBService adminDBService;

    public AdminController(AdminDBService adminDBService) {
        this.adminDBService = adminDBService;
    }

    // ADD AUTHORIZATION !!!

    @PostMapping("/badges")
    public BadgeDto createBadge(@RequestBody BadgeRequest badgeRequest) {
        return adminDBService.saveBadge(badgeRequest);
    }

    @PostMapping("/profiles")
    public ProfileDto createProfile(@RequestBody ProfileRequest profileRequest) {
        return adminDBService.saveProfile(profileRequest);
    }

    @PostMapping("/profiles/{profileId}/badges")
    public ProfileBadgeDto createProfileBadge(@PathVariable UUID profileId, @RequestBody ProfileBadgeRequest profileBadgeRequest) {
        return adminDBService.assignBadge(profileId, profileBadgeRequest);
    }
}
