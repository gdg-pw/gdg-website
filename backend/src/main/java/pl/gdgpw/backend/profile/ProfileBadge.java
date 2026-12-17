package pl.gdgpw.backend.profile;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import pl.gdgpw.backend.badge.Badge;

import java.time.LocalDate;

@Entity
@Table(name = "user_badges")
public class ProfileBadge {

    @EmbeddedId
    @Getter
    @Column(nullable = false)
    private ProfileBadgeId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("profileId")
    @JoinColumn(name = "profile_id")
    @Setter
    @Getter
    private Profile profile;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("badgeId")
    @JoinColumn(name = "badge_id")
    @Setter
    @Getter
    private Badge badge;

    @Column(name = "cur_steps", nullable = false)
    @Setter
    @Getter
    private int currentSteps;

    @Getter
    @Column(nullable = false)
    private LocalDate createdAt;

    @Setter
    @Getter
    @Column(nullable = false)
    private LocalDate updatedAt;

    protected ProfileBadge() {
    }

    public ProfileBadge(Profile profile, Badge badge, int currentSteps, LocalDate createdAt) {
        this.profile = profile;
        this.badge = badge;
        this.id = new ProfileBadgeId(profile.getId(), badge.getId());
        this.currentSteps = currentSteps;
        this.createdAt = createdAt;
        this.updatedAt = createdAt;
    }
}
