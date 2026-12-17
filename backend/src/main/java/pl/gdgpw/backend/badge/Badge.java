package pl.gdgpw.backend.badge;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Entity
@Table(name = "badges")
public class Badge {

    @Id
    @Getter
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    @Setter
    @Getter
    private String name;

    @Setter
    @Getter
    private String description;

    @Setter
    @Getter
    private String color;

    @Setter
    @Getter
    private String svgPath;

    @Column(name = "max_level", nullable = false)
    @Setter
    @Getter
    private int maxLevel;

    protected Badge() {
    }

    public Badge(String name, String description, String color, String svgPath, int maxLevel) {
        this.name = name;
        this.description = description;
        this.color = color;
        this.svgPath = svgPath;
        this.maxLevel = maxLevel;
    }
}
