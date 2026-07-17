package com.distribuida.books.health;

import org.eclipse.microprofile.health.HealthCheck;
import org.eclipse.microprofile.health.HealthCheckResponse;
import org.eclipse.microprofile.health.Liveness;
import org.eclipse.microprofile.health.Readiness;
import org.eclipse.microprofile.config.inject.ConfigProperty;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;

@ApplicationScoped
public class DatabaseHealthCheck implements HealthCheck {

    @Inject
    DataSource dataSource;

    @Inject
    @ConfigProperty(name = "consul.host", defaultValue = "127.0.0.1")
    String consulHost;

    @Inject
    @ConfigProperty(name = "consul.port", defaultValue = "8500")
    Integer consulPort;

    @Liveness
    public HealthCheckResponse liveness() {
        return HealthCheckResponse.up("app-books is alive").build();
    }

    @Readiness
    public HealthCheckResponse readiness() {
        var dbCheck = checkDatabase();
        var consulCheck = checkConsul();

        return HealthCheckResponse.named("app-books readiness")
                .up()
                .withData("database", dbCheck ? "up" : "down")
                .withData("consul", consulCheck ? "up" : "down")
                .build();
    }

    private boolean checkDatabase() {
        try (Connection conn = dataSource.getConnection()) {
            return conn.isValid(5);
        } catch (SQLException e) {
            return false;
        }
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
}
