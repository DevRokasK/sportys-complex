namespace sports_complex_DOMAIN.Models.Review;

public class ReviewCreate
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Comment { get; set; }
    public int Score { get; set; }
    public DateTime Date { get; set; }
    public int RoomId { get; set; }
    public int ReviewId { get; set;}
}