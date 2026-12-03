using System.ComponentModel.DataAnnotations;

namespace StudentTaskManagement.API.DTOs;

public sealed class CreateStudentRequest
{
    [Required]
    [StringLength(150)]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    [StringLength(320)]
    public string Email { get; set; } = string.Empty;
}
