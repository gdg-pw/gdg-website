//package pl.gdgpw.backend.profile;
//
//import jakarta.persistence.*;
//import pl.gdgpw.backend.badge.Badge;
//
//import java.time.Instant;
//
//@Entity
//@Table(name = "user_badges")
//public class ProfileBadge {
//
//    @EmbeddedId
//    private ProfileBadgeId id;
//
//    @ManyToOne(fetch = FetchType.LAZY)
//    @MapsId("profileId")
//    @JoinColumn(name = "profile_id")
//    private Profile profile;
//
//    @ManyToOne(fetch = FetchType.LAZY)
//    @MapsId("badgeId")
//    @JoinColumn(name = "badge_id")
//    private Badge badge;
//
//    @Column(name = "cur_steps", nullable = false)
//    private int currentSteps;
//
//    private Instant createdAt;
//    private Instant updatedAt;
//
//    protected ProfileBadge() {}
//
//    public ProfileBadge(Profile profile, Badge badge, int currentSteps) {
//        this.profile = profile;
//        this.badge = badge;
//        this.id = new ProfileBadgeId(profile.getId(), badge.getId());
//        this.currentSteps = currentSteps;
//        this.createdAt = Instant.now();
//        this.updatedAt = this.createdAt;
//    }
//
//    public ProfileBadgeId getId() {return id;}
//    public Profile getProfile() {return profile;}
//    public Badge getBadge() {return badge;}
//    public int getCurrentSteps() {return currentSteps;}
//    public Instant getCreatedAt() {return createdAt;}
//    public Instant getUpdatedAt() {return updatedAt;}
//}
