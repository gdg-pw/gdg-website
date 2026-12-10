package pl.gdgpw.backend.badge;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/badges")
public class BadgeController {

    private final BadgeService badgeService;

    public BadgeController(BadgeService badgeService) {
        this.badgeService = badgeService;
    }

    @GetMapping
    public List<BadgeDto> getAllBadges() {
        // return badgeService.getAll();
        throw new NotFoundException("Profiles not found");
    }

    @GetMapping("/{id}")
    public BadgeDto getBadgeById(@PathVariable UUID id) {
        // return badgeService.getById(id);
        throw new NotFoundException("Profiles not found");
    }
}