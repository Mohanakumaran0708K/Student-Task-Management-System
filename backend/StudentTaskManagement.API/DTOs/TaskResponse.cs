using StudentTaskManagement.API.Models;

namespace StudentTaskManagement.API.DTOs;

public sealed record TaskResponse(
    int TaskId,
    string Title,
    string? Description,
    DateOnly DueDate,
    TaskPriority Priority,
    TaskItemStatus Status,
    int StudentId,
    string StudentName,
    DateTime CreatedAt);
