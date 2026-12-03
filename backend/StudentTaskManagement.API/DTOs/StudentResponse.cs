namespace StudentTaskManagement.API.DTOs;

public sealed record StudentResponse(
    int StudentId,
    string FullName,
    string Email,
    DateTime CreatedAt,
    int TaskCount);
