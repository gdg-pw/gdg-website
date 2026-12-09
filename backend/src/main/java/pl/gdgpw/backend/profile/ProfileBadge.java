package pl.gdgpw.backend.profile;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import java.time.Instant;
import java.util.UUID;

@Entity
public class ProfileBadge {
    @Id
    @GeneratedValue
    private UUID id;
    private String name;
    private String description;
    private String color;
    private String svgPath;
    private int currentSteps;
    private int maxSteps;
    private Instant createdAt;
    private Instant updatedAt;

    public UUID getId() {return id;}
    public String getName() {return name;}
    public String getDescription() {return description;}
    public String getColor() {return color;}
    public String getSvgPath() {return svgPath;}
    public int getCurrentSteps() {return currentSteps;}
    public int getMaxSteps() {return maxSteps;}
    public Instant getCreatedAt() {return createdAt;}
    public Instant getUpdatedAt() {return updatedAt;}
}
