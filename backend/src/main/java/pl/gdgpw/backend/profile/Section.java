package pl.gdgpw.backend.profile;

public enum Section {
    DEVELOPMENT("development"),
    MANAGEMENT("management"),
    MARKETING("marketing");

    public final String value;

    private Section(String value) {
        this.value = value;
    }

}
