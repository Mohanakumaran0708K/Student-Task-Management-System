using Microsoft.AspNetCore.Mvc;
using StudentTaskManagement.API.DTOs;
using StudentTaskManagement.API.Interfaces;
using StudentTaskManagement.API.Services;

namespace StudentTaskManagement.API.Controllers;

[ApiController]
[Route("api/students")]
public sealed class StudentsController(IStudentService studentService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<StudentResponse>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<StudentResponse>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await studentService.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(StudentResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<StudentResponse>> GetById(int id, CancellationToken cancellationToken)
    {
        var student = await studentService.GetByIdAsync(id, cancellationToken);
        return student is null ? NotFound() : Ok(student);
    }

    [HttpPost]
    [ProducesResponseType(typeof(StudentResponse), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<StudentResponse>> Create(
        CreateStudentRequest request,
        CancellationToken cancellationToken)
    {
        try
        {
            var student = await studentService.CreateAsync(request, cancellationToken);
            return CreatedAtAction(nameof(GetById), new { id = student.StudentId }, student);
        }
        catch (DuplicateStudentEmailException)
        {
            return Conflict(new ProblemDetails
            {
                Status = StatusCodes.Status409Conflict,
                Title = "A student with this email address already exists."
            });
        }
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<IActionResult> Update(
        int id,
        UpdateStudentRequest request,
        CancellationToken cancellationToken)
    {
        try
        {
            var student = await studentService.UpdateAsync(id, request, cancellationToken);
            return student is null ? NotFound() : NoContent();
        }
        catch (DuplicateStudentEmailException)
        {
            return Conflict(new ProblemDetails
            {
                Status = StatusCodes.Status409Conflict,
                Title = "A student with this email address already exists."
            });
        }
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        return await studentService.DeleteAsync(id, cancellationToken) ? NoContent() : NotFound();
    }
}
