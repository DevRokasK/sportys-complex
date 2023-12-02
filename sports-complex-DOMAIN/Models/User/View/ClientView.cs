namespace sports_complex_DOMAIN.Models.User.View;

public class ClientView
{
    public bool Blocked { get; set; }

    public double DamageUnpaid { get; set; }

    public DateTime DateLastLogin { get; set; }

    public DateTime DateRegister { get; set; }

    public int Id { get; set; }

    public UserView? User { get; set; }
}