package pl.gdgpw.backend.badge;

import jakarta.persistence.*;

import java.util.UUID;

@Entity
@Table(name = "badges")
public class Badge {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true)
    private String name;

    //@Column(nullable = false)
    private String description;

    //@Column(nullable = false, length = 7) // Length depending on the format
    private String color;

    //@Column(nullable = false)
    private String svgPath;

    //@Column(nullable = false)
    private int maxSteps;

    protected Badge() {}

    public Badge(String name, String description, String color, String svgPath, int maxSteps) {
        this.name = name;
        this.description = description;
        this.color = color;
        this.svgPath = svgPath;
        this.maxSteps = maxSteps;
    }

    public UUID getId() {return id;}
    public String getName() {return name;}
    public String getDescription() {return description;}
    public String getColor() {return color;}
    public String getSvgPath() {return svgPath;}
    public int getMaxSteps() {return maxSteps;}
}
