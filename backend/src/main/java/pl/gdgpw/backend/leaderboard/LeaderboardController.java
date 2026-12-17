package pl.gdgpw.backend.leaderboard;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pl.gdgpw.backend.profile.ProfileService;
import pl.gdgpw.backend.profile.ProfileShortDto;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/leaderboards")
public class LeaderboardController {
    
    private final ProfileService leaderboardProfileService;

    @GetMapping("/list")
    public List<ProfileShortDto> getAllShortProfiles() {
        return leaderboardProfileService.getAllLeaderboardProfiles();
    }
}
