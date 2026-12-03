using Microsoft.AspNetCore.Mvc;
using StudentTaskManagement.API.DTOs;
using StudentTaskManagement.API.Interfaces;

namespace StudentTaskManagement.API.Controllers;

[ApiController]
[Route("api/dashboard")]
public sealed class DashboardController(IDashboardService dashboardService) : ControllerBase
{
    [HttpGet("stats")]
    [ProducesResponseType(typeof(DashboardStatsResponse), StatusCodes.Status200OK)]
    public async Task<ActionResult<DashboardStatsResponse>> GetStats(CancellationToken cancellationToken)
    {
        return Ok(await dashboardService.GetStatsAsync(cancellationToken));
    }
}
