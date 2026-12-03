namespace StudentTaskManagement.API.DTOs;

public sealed record DashboardStatsResponse(
    int TotalStudents,
    int TotalTasks,
    int NotStartedTasks,
    int InProgressTasks,
    int CompletedTasks,
    int OverdueTasks);
