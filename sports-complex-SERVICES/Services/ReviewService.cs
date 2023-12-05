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

    public async Task<Review[]> GetReviewsAsync()
    {
        try
        {
            var reviews = await _context.Reviews.Where();
            return reviews;
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<Review>.Failure(exception.Message);
        }
    }

    public async Task<Result<Review>> CreateReviewAsync(Review review)
    {
        try
        {
            await _context.Reviews.AddAsync(review);
            await _context.SaveChangesAsync();

            return Result<Review>.Ok(
                _context.Reviews
                .Where(r => r.id == review.id)
                .First()
                );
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
            await _context.Reviews.RemoveAsync(id);
            await _context.SaveChangesAsync();
        }
        catch (Exception exception)
        {
            exception = ResolveException(exception);

            _logger.LogError($"{nameof(User)} creation failed: {{0}}", exception.Message);

            return Result<Review>.Failure(exception.Message);
        }
    }

    public async Task<Result>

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