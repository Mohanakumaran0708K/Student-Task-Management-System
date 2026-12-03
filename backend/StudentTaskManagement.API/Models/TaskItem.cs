using System.ComponentModel.DataAnnotations;

namespace StudentTaskManagement.API.Models;

public sealed class TaskItem
{
    public int TaskId { get; set; }

    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;

    [StringLength(2000)]
    public string? Description { get; set; }

    public DateOnly DueDate { get; set; }

    public TaskPriority Priority { get; set; } = TaskPriority.Medium;

    public TaskItemStatus Status { get; set; } = TaskItemStatus.NotStarted;

    public int StudentId { get; set; }

    public DateTime CreatedAt { get; set; }

    public Student Student { get; set; } = null!;
}
