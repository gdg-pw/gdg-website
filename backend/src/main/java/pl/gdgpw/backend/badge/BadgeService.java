package pl.gdgpw.backend.badge;

import org.springframework.stereotype.Service;
import pl.gdgpw.backend.common.NotFoundException;

import java.util.List;
import java.util.UUID;

@Service
public class BadgeService {
//    private final BadgeRepository badgeRepository;
//
//    public BadgeService(BadgeRepository badgeRepository) {
//        this.badgeRepository = badgeRepository;
//    }
//
//    public List<BadgeDto> getAll() {
//        return badgeRepository.findAll().stream()
//                .map(this::toDto)
//                .toList();
//    }
//
//    public BadgeDto getById(UUID id) {
//        return badgeRepository.findById(id)
//                .map(this::toDto)
//                .orElseThrow(() -> new NotFoundException("Badge not found"));
//    }
//
//    private BadgeDto toDto(Badge badge) {
//        return new BadgeDto(
//                badge.getId(),
//                badge.getName(),
//                badge.getDescription(),
//                badge.getColor(),
//                badge.getSvgPath(),
//                badge.getMaxSteps()
//        );
//    }
}