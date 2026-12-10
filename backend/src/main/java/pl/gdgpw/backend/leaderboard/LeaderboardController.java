package pl.gdgpw.backend.leaderboard;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pl.gdgpw.backend.common.NotFoundException;
import pl.gdgpw.backend.profile.ProfileService;
import pl.gdgpw.backend.profile.ProfileShortDto;

import java.util.List;

@RestController
@RequestMapping("/leaderboards")
public class LeaderboardController {

    private final ProfileService leaderboardProfileService;

    public LeaderboardController(ProfileService leaderboardProfileService) {this.leaderboardProfileService = leaderboardProfileService;}

    @GetMapping("/list")
    public List<ProfileShortDto> getAllShortProfiles() {
        //return leaderboardProfileService.getShortAll();
        throw new NotFoundException("Profiles not found");
    }
}
