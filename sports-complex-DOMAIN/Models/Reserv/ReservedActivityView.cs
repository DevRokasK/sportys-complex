namespace sports_complex_DOMAIN.Models.Reserv;

public class ReservedActivityView
{
    public int Id { get; set; }
    
    public bool NeedTrainer { get; set; }

    public int ReservationId { get; set; }

    public int ActivityId { get; set; }
}