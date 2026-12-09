package pl.gdgpw.backend.profile;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface ProfileRepository extends JpaRepository<Profile, UUID> {

    @Override
    @EntityGraph(attributePaths = {"badges", "badges.badge"})
    List<Profile> findAll();
}
