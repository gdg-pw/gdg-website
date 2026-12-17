package pl.gdgpw.backend.admin;

import jakarta.validation.constraints.NotBlank;

public record ProfileRequest(
        @NotBlank String name,
        String surname,
        @NotBlank String section,
        @NotBlank String role,
        @NotBlank String status,
        String bio) {
}
