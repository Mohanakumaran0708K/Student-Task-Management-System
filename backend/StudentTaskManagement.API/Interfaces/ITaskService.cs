using StudentTaskManagement.API.DTOs;
using StudentTaskManagement.API.Models;

namespace StudentTaskManagement.API.Interfaces;

public interface ITaskService
{
    Task<IReadOnlyList<TaskResponse>> GetAllAsync(
        string? search,
        TaskItemStatus? status,
        TaskPriority? priority,
        CancellationToken cancellationToken);

    Task<TaskResponse?> GetByIdAsync(int id, CancellationToken cancellationToken);

    Task<IReadOnlyList<TaskResponse>?> GetByStudentAsync(int studentId, CancellationToken cancellationToken);

    Task<TaskResponse> CreateAsync(CreateTaskRequest request, CancellationToken cancellationToken);

    Task<TaskResponse?> UpdateAsync(int id, UpdateTaskRequest request, CancellationToken cancellationToken);

    Task<TaskResponse?> MarkCompletedAsync(int id, CancellationToken cancellationToken);

    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken);
}
