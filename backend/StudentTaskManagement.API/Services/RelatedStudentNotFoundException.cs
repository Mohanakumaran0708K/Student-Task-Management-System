namespace StudentTaskManagement.API.Services;

public sealed class RelatedStudentNotFoundException(int studentId)
    : Exception($"Student with ID {studentId} was not found.");
