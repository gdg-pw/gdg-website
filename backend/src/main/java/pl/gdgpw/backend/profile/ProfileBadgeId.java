package pl.gdgpw.backend.profile;

import java.util.UUID;
import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class ProfileBadgeId implements Serializable {

    private UUID profileId;
    private UUID badgeId;

    protected ProfileBadgeId() {
    }

    public ProfileBadgeId(UUID profileId, UUID badgeId) {
        this.profileId = profileId;
        this.badgeId = badgeId;
    }

    public UUID getProfileId() {
        return profileId;
    }

    public UUID getBadgeId() {
        return badgeId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof ProfileBadgeId that)) return false;
        return Objects.equals(profileId, that.profileId) && Objects.equals(badgeId, that.badgeId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(profileId, badgeId);
    }
}
