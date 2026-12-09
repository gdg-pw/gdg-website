package pl.gdgpw.backend.profile;

import jakarta.persistence.*;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "profiles")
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

    @OneToMany(mappedBy = "profile", cascade = CascadeType.ALL)
    private List<ProfileBadge> badges = new ArrayList<>();

    protected Profile() {}

    public Profile(String name, String surname, String section, String role, String status, String biogram) {
        this.name = name;
        this.surname = surname;
        this.section = section;
        this.role = role;
        this.status = status;
        this.biogram = biogram;
        this.createdAt = Instant.now();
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
