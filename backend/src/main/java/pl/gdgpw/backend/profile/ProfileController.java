package pl.gdgpw.backend.profile;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping()
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping("/profiles")
    public List<ProfileDto> getAllProfiles() {return profileService.getAll();}

    @GetMapping("/profiles/{id}")
    public ProfileDto getProfileById(@PathVariable UUID id) {return profileService.getById(id);}

    @GetMapping("/list")
    public List<ProfileShortDto> getAllShortProfiles() {return profileService.getShortAll();}
}
