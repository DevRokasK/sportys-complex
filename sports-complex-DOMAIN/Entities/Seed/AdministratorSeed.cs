namespace sports_complex_DOMAIN.Entities.Seed;

public class AdministratorSeed : SeedBase<Administrator>
{
    public AdministratorSeed()
    {
        With(new Administrator
        {
            Id = 1,
            UserId = 1,
            Address = "Kaunas",
            IBAN = "LT25688641516199914",
            PersonalCode = "39307145517"
        });
    }
}