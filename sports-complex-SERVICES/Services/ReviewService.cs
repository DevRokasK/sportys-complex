using Microsoft.Extensions.Logging;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Data.Sqlite;
using sports_complex_DOMAIN.Models.Review;

namespace sports_complex_SERVICES.Services;

public class ReviewService : IReviewService
{
    private readonly SportsContext _context;
    private readonly ILogger<ReviewService> _logger;

    public ReviewService(SportsContext context, ILogger<ReviewService> logger)
    {
        _context = context;
        _logger = logger;
    }

    public async Task<Result<Review[]>> GetReviewsAsync(int roomId)
    {
        try
        {
            var reviews = await _context.Reviews
                .Where(r => r.RoomId == roomId)
                .ToArrayAsync();

            return Result<Review[]>.Ok(reviews);
        }
        catch (Exception exception)
        {
            _logger.LogError($"{nameof(Review)} retrieval failed: {{0}}", exception.Message);

            return Result<Review[]>.Failure(exception.Message);
        }
    }

    public async Task<Result<Review>> CreateReviewAsync(ReviewCreate review)
    {
        try
        {
            var newReview = new Review();
            newReview.Name = review.Name;
            newReview.Score = review.Score;
            newReview.Comment = review.Comment;
            newReview.UserId = review.UserId;
            newReview.RoomId = review.RoomId;
            newReview.Date = DateTime.UtcNow;

            await _context.Reviews.AddAsync(newReview);
            await _context.SaveChangesAsync();

            return Result<Review>.Ok(newReview);
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<Review>.Failure(exception.Message);
        }
    }

    public async Task<Result> DeleteReviewAsync(int id)
    {
        try
        {
            var reviewToDelete = await _context.Reviews
                .Where(r => r.Id == id)
                .FirstOrDefaultAsync();

            if (reviewToDelete == null)
            {
                return Result.Failure("Review not found");
            }

            _context.Reviews.Remove(reviewToDelete);
            await _context.SaveChangesAsync();

            return Result.Ok();
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(Review)} creation failed: {{0}}", exception.Message);

            return Result.Failure(exception.Message);
        }
    }

    public async Task<Result<Review[]>> GetReviewsByRoomIdAsync(int roomId)
    {
        try
        {
            var reviews = await _context.Reviews
                .Where(r => r.RoomId == roomId)
                .ToArrayAsync();

            return Result<Review[]>.Ok(reviews);
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<Review[]>.Failure(exception.Message);
        }
    }

    private static Exception ResolveException(Exception exception)
    {
        var exceptionInner = exception;

        while (exceptionInner.InnerException is not null)
        {
            exceptionInner = exceptionInner.InnerException;

            if (exceptionInner is SqliteException sqliteException)
            {
                return sqliteException;
            }
        }

        return exception;
    }
}