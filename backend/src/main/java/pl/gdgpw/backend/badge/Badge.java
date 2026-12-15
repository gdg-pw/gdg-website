package pl.gdgpw.backend.badge;

import java.util.UUID;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "badges")
public class Badge {

    @Id
    @Getter
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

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

    @Column(name = "max_level")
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
