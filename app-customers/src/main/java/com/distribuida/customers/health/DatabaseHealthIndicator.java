package com.distribuida.customers.health;

import org.springframework.boot.health.contributor.Health;
import org.springframework.boot.health.contributor.HealthIndicator;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.Connection;
import java.sql.SQLException;

@Component
public class DatabaseHealthIndicator implements HealthIndicator {

    private final DataSource dataSource;

    public DatabaseHealthIndicator(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @Override
    public Health health() {
        try (Connection conn = dataSource.getConnection()) {
            if (conn.isValid(5)) {
                return Health.up()
                        .withDetail("database", "up")
                        .withDetail("url", conn.getMetaData().getURL())
                        .build();
            }
        } catch (SQLException e) {
            return Health.down()
                    .withDetail("database", "down")
                    .withException(e)
                    .build();
        }
        return Health.down().withDetail("database", "connection invalid").build();
    }
}
