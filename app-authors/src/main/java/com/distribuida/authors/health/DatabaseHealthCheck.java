package com.distribuida.authors.health;

import org.eclipse.microprofile.health.HealthCheck;
import org.eclipse.microprofile.health.HealthCheckResponse;
import org.eclipse.microprofile.health.Liveness;
import org.eclipse.microprofile.health.Readiness;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;

@ApplicationScoped
public class DatabaseHealthCheck implements HealthCheck {

    @Inject
    DataSource dataSource;

    @Liveness
    public HealthCheckResponse liveness() {
        return HealthCheckResponse.up("app-authors is alive").build();
    }

    @Readiness
    public HealthCheckResponse readiness() {
        try (Connection conn = dataSource.getConnection()) {
            if (conn.isValid(5)) {
                return HealthCheckResponse.named("app-authors readiness")
                        .up()
                        .withData("database", "up")
                        .build();
            }
        } catch (SQLException e) {
            return HealthCheckResponse.named("app-authors readiness")
                    .down()
                    .withData("database", "down")
                    .withData("error", e.getMessage())
                    .build();
        }
        return HealthCheckResponse.named("app-authors readiness")
                .down()
                .withData("database", "connection invalid")
                .build();
    }
}
