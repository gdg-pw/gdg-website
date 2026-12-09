package pl.gdgpw.backend.profile;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.UUID;

@RestController
@RequestMapping("/profiles")
public class ProfileController {

    @GetMapping("/{id}")
    public ProfileDto getProfile(@PathVariable UUID id) {
        throw new NotFoundException("Profile not found");
    }
}
