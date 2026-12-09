package pl.gdgpw.backend.badge;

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
@RequestMapping("/badges")
public class BadgeController {

    @GetMapping
    public List<BadgeDto> getAllBadges() {
        return List.of();
    }

    @GetMapping("/{id}")
    public BadgeDto getBadge(@PathVariable UUID id) {
        throw new NotFoundException("Badge not found");
    }
}
