package pl.gdgpw.backend.profile;

import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;
import java.util.UUID;

@Embeddable
public class ProfileBadgeId implements Serializable {

    private int profileId;
    private int badgeId;

    protected ProfileBadgeId() {}

    public ProfileBadgeId(int profileId, int badgeId) {
        this.profileId = profileId;
        this.badgeId = badgeId;
    }

    public int getProfileId() {return profileId;}
    public int getBadgeId() {return badgeId;}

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
