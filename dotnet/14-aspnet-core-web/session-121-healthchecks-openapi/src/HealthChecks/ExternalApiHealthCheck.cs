using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace HealthOpenAPI121.HealthChecks;

public class ExternalApiHealthCheck : IHealthCheck
{
    public async Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            // In real app: ping external service
            await Task.Delay(10, cancellationToken);
            return HealthCheckResult.Healthy("External API is reachable");
        }
        catch (Exception ex)
        {
            return HealthCheckResult.Unhealthy("External API unreachable", ex);
        }
    }
}
