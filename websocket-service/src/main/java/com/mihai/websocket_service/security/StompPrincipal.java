package com.mihai.websocket_service.security;

import java.security.Principal;

public record StompPrincipal(String userId, String role) implements Principal {
    @Override
    public String getName() {
        return userId;
    }
}