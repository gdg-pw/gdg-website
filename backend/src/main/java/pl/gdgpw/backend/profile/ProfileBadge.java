package pl.gdgpw.backend.profile;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import pl.gdgpw.backend.badge.Badge;

import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "user_badges")
public class ProfileBadge {

    @EmbeddedId
    @Getter
    private ProfileBadgeId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("profileId")
    @JoinColumn(name = "profile_id")
    @Getter
    @Setter
    private Profile profile;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("badgeId")
    @JoinColumn(name = "badge_id")
    @Getter
    @Setter
    private Badge badge;

    @Column(name = "cur_steps", nullable = false)
    @Getter
    @Setter
    private int currentSteps;

    @Getter
    private LocalDate createdAt;

    @Getter
    private LocalDate updatedAt;

    protected ProfileBadge() {}

    public ProfileBadge(Profile profile, Badge badge, int currentSteps) {
        this.profile = profile;
        this.badge = badge;
        this.id = new ProfileBadgeId(profile.getId(), badge.getId());
        this.currentSteps = currentSteps;
        this.createdAt = LocalDate.now();
        this.updatedAt = this.createdAt;
    }

}
