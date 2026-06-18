package com.apple.tpo.e_commerce.dto.auth;

import lombok.Data;

@Data
public class AuthResponse {
    private String token;
    private String email;
    private String role;
    private Long usuarioId;

    public AuthResponse(String token, String email, String role) {
        this(token, email, role, null);
    }

    public AuthResponse(String token, String email, String role, Long usuarioId) {
        this.token = token;
        this.email = email;
        this.role = role;
        this.usuarioId = usuarioId;
    }
}
