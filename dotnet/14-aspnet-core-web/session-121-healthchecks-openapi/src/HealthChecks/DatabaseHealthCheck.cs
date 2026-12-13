using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace HealthOpenAPI121.HealthChecks;

public class DatabaseHealthCheck : IHealthCheck
{
    public Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context, CancellationToken cancellationToken = default)
    {
        // In real app: check database connection
        // var canConnect = await _dbContext.Database.CanConnectAsync(cancellationToken);
        // if (!canConnect) return HealthCheckResult.Unhealthy("Database unreachable");

        return Task.FromResult(HealthCheckResult.Healthy("Database is accessible"));
    }
}
