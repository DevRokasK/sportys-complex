namespace sports_complex_DOMAIN.Entities;

public class Administrator
{
    public string Address { get; set; }

    public string IBAN { get; set; }
    
    public int Id { get; set; }

    public string PersonalCode { get; set; }

    public virtual User User { get; set; }
}