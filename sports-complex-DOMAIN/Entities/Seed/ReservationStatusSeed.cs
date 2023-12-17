namespace sports_complex_DOMAIN.Entities.Seed;

public class ReservationStatusSeed : SeedBase<ReservationStatus>
{
    public ReservationStatusSeed()
    {
        With(new ReservationStatus
        {
            Id = 1,
            Name = "Nauja"
        });

        With(new ReservationStatus
        {
            Id = 2,
            Name = "Patvirtinta"
        });

        With(new ReservationStatus
        {
            Id = 3,
            Name = "Baigta"
        });

        With(new ReservationStatus
        {
            Id = 4,
            Name = "Atšaukta"
        });

        With(new ReservationStatus
        {
            Id = 5,
            Name = "Neatvykta"
        });
    }
}