package pl.gdgpw.backend.profile;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.List;
import java.util.UUID;

@RestController()
@RequestMapping("/profiles")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public List<ProfileDto> getAllProfiles() {
        // return profileService.getAll();
        throw new NotFoundException("Profiles not found");
    }


    @GetMapping("/{id}")
    public ProfileDto getProfileById(@PathVariable UUID id) {
        // return profileService.getById(id);
        throw new NotFoundException("Profile not found");
        }
}
