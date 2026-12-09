package pl.gdgpw.backend.badge;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

import java.util.UUID;

@Entity
public class Badge {

    @Id
    @GeneratedValue
    private UUID id;
    private String name;

    protected Badge() {}
    public Badge(String name) {
        this.name = name;
    }

    public UUID getId() {return id;}
    public String getName() {return name;}
}
