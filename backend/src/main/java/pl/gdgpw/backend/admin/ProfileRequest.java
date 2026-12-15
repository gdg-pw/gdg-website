package pl.gdgpw.backend.admin;

public record ProfileRequest(String name, String surname, String section, String role, String status, String bio) {
}
