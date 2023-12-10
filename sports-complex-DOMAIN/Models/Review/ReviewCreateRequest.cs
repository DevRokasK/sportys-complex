namespace sports_complex_DOMAIN.Models.Review;

public class ReviewCreate
{
    public int id { get; set; }
    public string name { get; set; }
    public string comment { get; set; }
    public int score { get; set; }
    public DateTime date { get; set; }
}