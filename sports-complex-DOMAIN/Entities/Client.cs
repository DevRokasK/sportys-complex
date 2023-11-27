namespace sports_complex_DOMAIN.Entities;

public class Client
{
    public bool Blocked { get; set; }

    public double DamageUnpaid { get; set; }

    public DateTime DateLastLogin { get; set; }

    public DateTime DateRegister { get; set; }

    public int Id { get; set; }

    public virtual User User { get; set; }
}