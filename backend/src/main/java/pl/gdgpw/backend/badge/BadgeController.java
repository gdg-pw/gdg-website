package pl.gdgpw.backend.badge;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/badges")
public class BadgeController {

    private final BadgeService badgeService;

    @GetMapping
    public List<BadgeDto> getAllBadges() {
        return badgeService.getAll();
    }

    @GetMapping("/{id}")
    public BadgeDto getBadgeById(@PathVariable UUID id) {
        return badgeService.getById(id);
    }
}