package pl.gdgpw.backend.badge;

import org.springframework.stereotype.Service;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.List;
import java.util.UUID;

@Service
public class BadgeService {
    private final BadgeRepository badgeRepository;
    private final BadgeDtoMapper badgeDtoMapper;

    public BadgeService(BadgeRepository badgeRepository, BadgeDtoMapper badgeDtoMapper) {
        this.badgeRepository = badgeRepository;
        this.badgeDtoMapper = badgeDtoMapper;
    }

    public List<BadgeDto> getAll() {
        return badgeRepository.findAll().stream().map(badgeDtoMapper::toBadgeDto).toList();
    }

    public BadgeDto getById(UUID id) {
        return badgeRepository.findById(id).map(badgeDtoMapper::toBadgeDto).orElseThrow(() -> new NotFoundException("Badge not found"));
    }
}