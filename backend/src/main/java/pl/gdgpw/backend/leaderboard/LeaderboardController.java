package pl.gdgpw.backend.leaderboard;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/list")
public class LeaderboardController {

    @GetMapping
    public List<LeaderboardProfileDto> getAllProfiles() {
        return List.of();
    }
}