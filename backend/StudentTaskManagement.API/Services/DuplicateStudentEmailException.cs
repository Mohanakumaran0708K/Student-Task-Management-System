namespace StudentTaskManagement.API.Services;

public sealed class DuplicateStudentEmailException()
    : Exception("A student with this email address already exists.");
