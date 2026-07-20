package com.distribuida.books.health;

import com.distribuida.books.clients.AuthorRestClient;
import org.eclipse.microprofile.health.HealthCheck;
import org.eclipse.microprofile.health.HealthCheckResponse;
import org.eclipse.microprofile.health.HealthCheckResponseBuilder;
import org.eclipse.microprofile.health.Readiness;
import org.eclipse.microprofile.config.inject.ConfigProperty;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.eclipse.microprofile.rest.client.inject.RestClient;

@Readiness
@ApplicationScoped
public class AuthorsServiceHealthCheck implements HealthCheck {

    @Inject
    @RestClient
    AuthorRestClient authorRestClient;

    @Inject
    @ConfigProperty(name = "consul.host", defaultValue = "127.0.0.1")
    String consulHost;

    @Inject
    @ConfigProperty(name = "consul.port", defaultValue = "8500")
    Integer consulPort;

    @Override
    public HealthCheckResponse call() {
        HealthCheckResponseBuilder builder = HealthCheckResponse.named("app-authors service");

        boolean consulUp = checkConsul();
        builder.withData("consul", consulUp ? "up" : "down");

        if (!consulUp) {
            return builder.down()
                    .withData("authors-api", "consul-unreachable")
                    .build();
        }

        boolean authorsReachable = checkAuthorsService();
        builder.withData("authors-api", authorsReachable ? "up" : "down");

        if (!authorsReachable) {
            return builder.down().build();
        }

        return builder.up().build();
    }

    private boolean checkConsul() {
        try {
            var url = new java.net.URL("http://%s:%d/v1/status/leader".formatted(consulHost, consulPort));
            var conn = (java.net.HttpURLConnection) url.openConnection();
            conn.setConnectTimeout(3000);
            conn.setReadTimeout(3000);
            conn.setRequestMethod("GET");
            return conn.getResponseCode() == 200;
        } catch (Exception e) {
            return false;
        }
    }

    private boolean checkAuthorsService() {
        try {
            authorRestClient.findByBook("healthcheck");
            return true;
        } catch (Exception e) {
            return false;
        }
    }
}
