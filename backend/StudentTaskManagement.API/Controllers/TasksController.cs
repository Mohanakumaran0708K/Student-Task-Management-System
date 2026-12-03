using Microsoft.AspNetCore.Mvc;
using StudentTaskManagement.API.DTOs;
using StudentTaskManagement.API.Interfaces;
using StudentTaskManagement.API.Models;
using StudentTaskManagement.API.Services;

namespace StudentTaskManagement.API.Controllers;

[ApiController]
[Route("api/tasks")]
public sealed class TasksController(ITaskService taskService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<TaskResponse>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<TaskResponse>>> GetAll(
        [FromQuery] string? search,
        [FromQuery] TaskItemStatus? status,
        [FromQuery] TaskPriority? priority,
        CancellationToken cancellationToken)
    {
        return Ok(await taskService.GetAllAsync(search, status, priority, cancellationToken));
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(TaskResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskResponse>> GetById(int id, CancellationToken cancellationToken)
    {
        var task = await taskService.GetByIdAsync(id, cancellationToken);
        return task is null ? NotFound() : Ok(task);
    }

    [HttpGet("student/{studentId:int}")]
    [ProducesResponseType(typeof(IReadOnlyList<TaskResponse>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<IReadOnlyList<TaskResponse>>> GetByStudent(
        int studentId,
        CancellationToken cancellationToken)
    {
        var tasks = await taskService.GetByStudentAsync(studentId, cancellationToken);
        return tasks is null ? NotFound() : Ok(tasks);
    }

    [HttpPost]
    [ProducesResponseType(typeof(TaskResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<TaskResponse>> Create(
        CreateTaskRequest request,
        CancellationToken cancellationToken)
    {
        try
        {
            var task = await taskService.CreateAsync(request, cancellationToken);
            return CreatedAtAction(nameof(GetById), new { id = task.TaskId }, task);
        }
        catch (RelatedStudentNotFoundException exception)
        {
            return StudentValidationError(exception.Message);
        }
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(
        int id,
        UpdateTaskRequest request,
        CancellationToken cancellationToken)
    {
        try
        {
            var task = await taskService.UpdateAsync(id, request, cancellationToken);
            return task is null ? NotFound() : NoContent();
        }
        catch (RelatedStudentNotFoundException exception)
        {
            return StudentValidationError(exception.Message);
        }
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        return await taskService.DeleteAsync(id, cancellationToken) ? NoContent() : NotFound();
    }

    [HttpPatch("{id:int}/complete")]
    [ProducesResponseType(typeof(TaskResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TaskResponse>> MarkCompleted(int id, CancellationToken cancellationToken)
    {
        var task = await taskService.MarkCompletedAsync(id, cancellationToken);
        return task is null ? NotFound() : Ok(task);
    }

    private ActionResult StudentValidationError(string message)
    {
        return BadRequest(new ValidationProblemDetails(new Dictionary<string, string[]>
        {
            ["studentId"] = [message]
        })
        {
            Status = StatusCodes.Status400BadRequest,
            Title = "The task references an invalid student."
        });
    }
}
