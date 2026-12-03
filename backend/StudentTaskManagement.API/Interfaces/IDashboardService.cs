using StudentTaskManagement.API.DTOs;

namespace StudentTaskManagement.API.Interfaces;

public interface IDashboardService
{
    Task<DashboardStatsResponse> GetStatsAsync(CancellationToken cancellationToken);
}
