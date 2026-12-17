package pl.gdgpw.backend.profile;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import pl.gdgpw.backend.admin.ProfileRequest;

import java.time.Clock;
import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class ProfileEntityMapper {
    private final Clock clock;

    public Profile toProfileEntity(ProfileRequest profileRequest) {
        return new Profile(profileRequest.name(), profileRequest.surname(), profileRequest.section(), profileRequest.role(), profileRequest.status(), profileRequest.bio(), LocalDate.now(clock));
    }
}
