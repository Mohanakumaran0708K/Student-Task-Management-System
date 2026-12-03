using Microsoft.EntityFrameworkCore;
using StudentTaskManagement.API.Data;
using StudentTaskManagement.API.DTOs;
using StudentTaskManagement.API.Interfaces;
using StudentTaskManagement.API.Models;

namespace StudentTaskManagement.API.Services;

public sealed class TaskService(AppDbContext dbContext) : ITaskService
{
    public async Task<IReadOnlyList<TaskResponse>> GetAllAsync(
        string? search,
        TaskItemStatus? status,
        TaskPriority? priority,
        CancellationToken cancellationToken)
    {
        var query = dbContext.TaskItems.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var titleSearch = search.Trim();
            query = query.Where(task => task.Title.Contains(titleSearch));
        }

        if (status.HasValue)
        {
            query = query.Where(task => task.Status == status.Value);
        }

        if (priority.HasValue)
        {
            query = query.Where(task => task.Priority == priority.Value);
        }

        return await TaskResponses(query
                .OrderBy(task => task.DueDate)
                .ThenBy(task => task.TaskId))
            .ToListAsync(cancellationToken);
    }

    public Task<TaskResponse?> GetByIdAsync(int id, CancellationToken cancellationToken)
    {
        return TaskResponses(dbContext.TaskItems.AsNoTracking().Where(task => task.TaskId == id))
            .SingleOrDefaultAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<TaskResponse>?> GetByStudentAsync(int studentId, CancellationToken cancellationToken)
    {
        var studentExists = await dbContext.Students
            .AnyAsync(student => student.StudentId == studentId, cancellationToken);
        if (!studentExists)
        {
            return null;
        }

        return await TaskResponses(dbContext.TaskItems.AsNoTracking()
                .Where(task => task.StudentId == studentId)
                .OrderBy(task => task.DueDate)
                .ThenBy(task => task.TaskId))
            .ToListAsync(cancellationToken);
    }

    public async Task<TaskResponse> CreateAsync(CreateTaskRequest request, CancellationToken cancellationToken)
    {
        await EnsureStudentExistsAsync(request.StudentId, cancellationToken);

        var task = new TaskItem
        {
            Title = request.Title.Trim(),
            Description = NormalizeDescription(request.Description),
            DueDate = request.DueDate!.Value,
            Priority = request.Priority,
            Status = request.Status,
            StudentId = request.StudentId
        };

        dbContext.TaskItems.Add(task);
        await dbContext.SaveChangesAsync(cancellationToken);
        return await TaskResponses(dbContext.TaskItems.AsNoTracking().Where(entity => entity.TaskId == task.TaskId))
            .SingleAsync(cancellationToken);
    }

    public async Task<TaskResponse?> UpdateAsync(int id, UpdateTaskRequest request, CancellationToken cancellationToken)
    {
        var task = await dbContext.TaskItems.SingleOrDefaultAsync(entity => entity.TaskId == id, cancellationToken);
        if (task is null)
        {
            return null;
        }

        await EnsureStudentExistsAsync(request.StudentId, cancellationToken);

        task.Title = request.Title.Trim();
        task.Description = NormalizeDescription(request.Description);
        task.DueDate = request.DueDate!.Value;
        task.Priority = request.Priority;
        task.Status = request.Status;
        task.StudentId = request.StudentId;

        await dbContext.SaveChangesAsync(cancellationToken);
        return await TaskResponses(dbContext.TaskItems.AsNoTracking().Where(entity => entity.TaskId == id))
            .SingleAsync(cancellationToken);
    }

    public async Task<TaskResponse?> MarkCompletedAsync(int id, CancellationToken cancellationToken)
    {
        var task = await dbContext.TaskItems.SingleOrDefaultAsync(entity => entity.TaskId == id, cancellationToken);
        if (task is null)
        {
            return null;
        }

        task.Status = TaskItemStatus.Completed;
        await dbContext.SaveChangesAsync(cancellationToken);
        return await TaskResponses(dbContext.TaskItems.AsNoTracking().Where(entity => entity.TaskId == id))
            .SingleAsync(cancellationToken);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken)
    {
        var task = await dbContext.TaskItems.SingleOrDefaultAsync(entity => entity.TaskId == id, cancellationToken);
        if (task is null)
        {
            return false;
        }

        dbContext.TaskItems.Remove(task);
        await dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }

    private async Task EnsureStudentExistsAsync(int studentId, CancellationToken cancellationToken)
    {
        if (!await dbContext.Students.AnyAsync(student => student.StudentId == studentId, cancellationToken))
        {
            throw new RelatedStudentNotFoundException(studentId);
        }
    }

    private static string? NormalizeDescription(string? description)
    {
        return string.IsNullOrWhiteSpace(description) ? null : description.Trim();
    }

    private static IQueryable<TaskResponse> TaskResponses(IQueryable<TaskItem> tasks)
    {
        return tasks.Select(task => new TaskResponse(
            task.TaskId,
            task.Title,
            task.Description,
            task.DueDate,
            task.Priority,
            task.Status,
            task.StudentId,
            task.Student.FullName,
            task.CreatedAt));
    }
}
