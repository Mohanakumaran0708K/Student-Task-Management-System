using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using StudentTaskManagement.API.Data;
using StudentTaskManagement.API.DTOs;
using StudentTaskManagement.API.Interfaces;
using StudentTaskManagement.API.Models;

namespace StudentTaskManagement.API.Services;

public sealed class StudentService(AppDbContext dbContext) : IStudentService
{
    public async Task<IReadOnlyList<StudentResponse>> GetAllAsync(CancellationToken cancellationToken)
    {
        return await StudentResponses(dbContext.Students.AsNoTracking().OrderBy(student => student.FullName))
            .ToListAsync(cancellationToken);
    }

    public Task<StudentResponse?> GetByIdAsync(int id, CancellationToken cancellationToken)
    {
        return StudentResponses(dbContext.Students.AsNoTracking().Where(student => student.StudentId == id))
            .SingleOrDefaultAsync(cancellationToken);
    }

    public async Task<StudentResponse> CreateAsync(CreateStudentRequest request, CancellationToken cancellationToken)
    {
        var email = request.Email.Trim();
        if (await dbContext.Students.AnyAsync(student => student.Email == email, cancellationToken))
        {
            throw new DuplicateStudentEmailException();
        }

        var student = new Student
        {
            FullName = request.FullName.Trim(),
            Email = email
        };

        dbContext.Students.Add(student);
        try
        {
            await dbContext.SaveChangesAsync(cancellationToken);
        }
        catch (DbUpdateException exception) when (IsUniqueConstraintViolation(exception))
        {
            throw new DuplicateStudentEmailException();
        }

        return new StudentResponse(student.StudentId, student.FullName, student.Email, student.CreatedAt, 0);
    }

    public async Task<StudentResponse?> UpdateAsync(
        int id,
        UpdateStudentRequest request,
        CancellationToken cancellationToken)
    {
        var student = await dbContext.Students.SingleOrDefaultAsync(entity => entity.StudentId == id, cancellationToken);
        if (student is null)
        {
            return null;
        }

        var email = request.Email.Trim();
        if (await dbContext.Students.AnyAsync(entity => entity.StudentId != id && entity.Email == email, cancellationToken))
        {
            throw new DuplicateStudentEmailException();
        }

        student.FullName = request.FullName.Trim();
        student.Email = email;

        try
        {
            await dbContext.SaveChangesAsync(cancellationToken);
        }
        catch (DbUpdateException exception) when (IsUniqueConstraintViolation(exception))
        {
            throw new DuplicateStudentEmailException();
        }

        return await StudentResponses(dbContext.Students.AsNoTracking().Where(entity => entity.StudentId == id))
            .SingleAsync(cancellationToken);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken)
    {
        var student = await dbContext.Students.SingleOrDefaultAsync(entity => entity.StudentId == id, cancellationToken);
        if (student is null)
        {
            return false;
        }

        dbContext.Students.Remove(student);
        await dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }

    private static IQueryable<StudentResponse> StudentResponses(IQueryable<Student> students)
    {
        return students.Select(student => new StudentResponse(
            student.StudentId,
            student.FullName,
            student.Email,
            student.CreatedAt,
            student.Tasks.Count));
    }

    private static bool IsUniqueConstraintViolation(DbUpdateException exception)
    {
        return exception.GetBaseException() is SqlException { Number: 2601 or 2627 };
    }
}
