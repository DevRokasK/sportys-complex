using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using sports_complex_DOMAIN.Constants;

namespace sports_complex_DOMAIN.Entities;

public class RoomReport
{
    [ForeignKey(nameof(ActivityId))]
    public Activity Activity { get; set; }

    public int ActivityId { get; set; }

    public double AverageReview { get; set; }

    public int Busyness { get; set; }

    public DateTime EndDate { get; set; }
    
    [Key]
    public int Id { get; set; }

    [ForeignKey(nameof(RoomId))]
    public Room Room { get; set; }

    public int RoomId { get; set; }

    public Selectability Selectability { get; set; }

    public DateTime StartDate { get; set; }
}