package com.mihai.websocket_service.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

import java.util.UUID;

@Component
public class AuthClient {

    public record Identity(UUID userId, String username, String role) {}

    private final RestClient restClient;

    public AuthClient(@Value("${auth-service.url}") String baseUrl) {
        this.restClient = RestClient.create(baseUrl);
    }

    /** Returns the identity in the token, or null if the token is missing or invalid. */
    public Identity validate(String authorizationHeader) {
        if (authorizationHeader == null) return null;
        try {
            return restClient.get()
                    .uri("/api/auth/validate")
                    .header(HttpHeaders.AUTHORIZATION, authorizationHeader)
                    .retrieve()
                    .body(Identity.class);
        } catch (RestClientException e) {
            return null;
        }
    }
}