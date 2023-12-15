namespace sports_complex_DOMAIN.Models.Review;

public class ReviewCreate
{
    public string Name { get; set; }
    public string Comment { get; set; }
    public int Score { get; set; }
    public int RoomId { get; set; }
    public int UserId { get; set;}
}