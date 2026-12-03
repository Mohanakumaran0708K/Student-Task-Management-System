using Microsoft.EntityFrameworkCore;
using StudentTaskManagement.API.Data;
using StudentTaskManagement.API.DTOs;
using StudentTaskManagement.API.Interfaces;
using StudentTaskManagement.API.Models;

namespace StudentTaskManagement.API.Services;

public sealed class DashboardService(AppDbContext dbContext) : IDashboardService
{
    public async Task<DashboardStatsResponse> GetStatsAsync(CancellationToken cancellationToken)
    {
        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        var tasks = dbContext.TaskItems.AsNoTracking();

        return new DashboardStatsResponse(
            await dbContext.Students.CountAsync(cancellationToken),
            await tasks.CountAsync(cancellationToken),
            await tasks.CountAsync(task => task.Status == TaskItemStatus.NotStarted, cancellationToken),
            await tasks.CountAsync(task => task.Status == TaskItemStatus.InProgress, cancellationToken),
            await tasks.CountAsync(task => task.Status == TaskItemStatus.Completed, cancellationToken),
            await tasks.CountAsync(task => task.DueDate < today && task.Status != TaskItemStatus.Completed, cancellationToken));
    }
}
