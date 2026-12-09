package pl.gdgpw.backend.leaderboard;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import pl.gdgpw.backend.profile.ProfileBadgeDto;

import java.util.List;
import java.util.UUID;

@Entity
public class LeaderboardProfile {

    @Id
    @GeneratedValue
    private UUID id;
    private String name;
    private String surname;
    private String section;
    private String role;
    private String status;
    private List<ProfileBadgeDto> badges;

    protected LeaderboardProfile() {}
    public LeaderboardProfile(String name) {
        this.name = name;
    }

    public UUID getId() {return id;}
    public String getName() {return name;}
    public String getSurname() {return surname;}
}
