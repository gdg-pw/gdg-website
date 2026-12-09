package pl.gdgpw.backend.profile;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Entity
public class Profile {

    @Id
    @GeneratedValue
    private UUID id;

    @Column(nullable = false)
    private String name;

    // @Column(nullable = false)
    private String surname;

    //@Column(nullable = false)
    private String section;

    //@Column(nullable = false)
    private String role;

    //@Column(nullable = false)
    private String status;

    //@Column(nullable = false)
    private String biogram;

    private Instant createdAt;

    private List<ProfileBadge> badges;

    protected Profile() {}

    public Profile(String name, String surname, String section, String role, String status, String biogram, ProfileBadge badges) {
        this.name = name;
        this.surname = surname;
        this.section = section;
        this.role = role;
        this.status = status;
        this.biogram = biogram;
        this.createdAt = Instant.now();
        this.badges = List.of(badges);
    }

    public UUID getId() {return id;}
    public String getName() {return name;}
    public String getSurname() {return surname;}
    public String getSection() {return section;}
    public String getRole() {return role;}
    public String getStatus() {return status;}
    public String getBiogram() {return biogram;}
    public Instant getCreatedAt() {return createdAt;}
    public List<ProfileBadge> getBadges() {return badges;}
}
