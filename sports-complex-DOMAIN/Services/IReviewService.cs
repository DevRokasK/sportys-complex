using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models;
using sports_complex_DOMAIN.Models.Review;

namespace sports_complex_DOMAIN.Services;

public interface IReviewService
{
    Task<Result<Review>> CreateReviewAsync(ReviewCreate review);
    Task<Result> DeleteReviewAsync(int id);
    Task<Result<Review[]>> GetReviewsAsync(int roomId);
}