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
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private UUID id;

    @Setter
    @Getter
    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String section;

    public Section getSection() {
        return Section.valueOf(this.section);
    }

    public void setSection(Section section) {
        this.section = section.value;
    }

    @Setter
    @Getter
    @Column(nullable = true)
    private String status;

    @Setter
    @Getter
    @Column(nullable = true)
    private String biography;

    @Column(name = "join_date", nullable = false)
    @Getter
    private LocalDate joinDate;

    @OneToMany(mappedBy = "profile", cascade = CascadeType.ALL, orphanRemoval = true)
    @Getter
    private List<ProfileBadge> badges = new ArrayList<>();

    protected Profile() {}

    public Profile(String name, String surname, Section section, String role, String status, String biography) {
        this.name = name;
        this.section = section.value;
        this.status = status;
        this.biography = biography;
        this.joinDate = LocalDate.now();
    }
}
