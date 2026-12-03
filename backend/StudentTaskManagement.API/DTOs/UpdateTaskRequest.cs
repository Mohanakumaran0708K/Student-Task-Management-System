using System.ComponentModel.DataAnnotations;
using StudentTaskManagement.API.Models;

namespace StudentTaskManagement.API.DTOs;

public sealed class UpdateTaskRequest
{
    [Required]
    [StringLength(200)]
    public string Title { get; set; } = string.Empty;

    [StringLength(2000)]
    public string? Description { get; set; }

    [Required]
    public DateOnly? DueDate { get; set; }

    [EnumDataType(typeof(TaskPriority))]
    public TaskPriority Priority { get; set; }

    [EnumDataType(typeof(TaskItemStatus))]
    public TaskItemStatus Status { get; set; }

    [Range(1, int.MaxValue)]
    public int StudentId { get; set; }
}
