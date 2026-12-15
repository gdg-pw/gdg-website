package pl.gdgpw.backend.profile;

import org.springframework.stereotype.Component;
import pl.gdgpw.backend.admin.ProfileRequest;

import java.time.Clock;
import java.time.LocalDate;

@Component
public class ProfileEntityMapper {
    private final Clock clock;

    public ProfileEntityMapper(Clock clock) {
        this.clock = clock;
    }

    public Profile toProfileEntity(ProfileRequest profileRequest) {
        return new Profile(profileRequest.name(), profileRequest.surname(), profileRequest.section(), profileRequest.role(), profileRequest.status(), profileRequest.bio(), LocalDate.now(clock));
    }
}
