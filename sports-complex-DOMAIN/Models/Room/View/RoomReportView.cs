using sports_complex_DOMAIN.Constants;

namespace sports_complex_DOMAIN.Models.Room.View;

public class RoomReportView
{
    public int ActivityId { get; set; }

    public double AverageReview { get; set; }

    public int Busyness { get; set; }

    public DateTime EndDate { get; set; }
    
    public int Id { get; set; }

    public int RoomId { get; set; }

    public Selectability Selectability { get; set; }

    public DateTime StartDate { get; set; }
}