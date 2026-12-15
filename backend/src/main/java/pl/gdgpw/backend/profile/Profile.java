package pl.gdgpw.backend.profile;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @Getter
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Setter
    @Getter
    @Column(nullable = false)
    private String name;

    @Setter
    @Getter
    private String surname;

    @Setter
    @Getter
    @Column(nullable = false)
    private String section;

    @Setter
    @Getter
    @Column(nullable = false)
    private String role;

    @Setter
    @Getter
    @Column(nullable = false)
    private String status;

    @Setter
    @Getter
    private String bio;

    @Column(name = "join_date")
    @Getter
    private LocalDate joinDate;

    @OneToMany(mappedBy = "profile", cascade = CascadeType.ALL, orphanRemoval = true)
    @Getter
    private List<ProfileBadge> badges = new ArrayList<>();

    protected Profile() {
    }

    public Profile(String name, String surname, String section, String role, String status, String bio, LocalDate joinDate) {
        this.name = name;
        this.surname = surname;
        this.section = section;
        this.role = role;
        this.status = status;
        this.bio = bio;
        this.joinDate = joinDate;
    }
}
