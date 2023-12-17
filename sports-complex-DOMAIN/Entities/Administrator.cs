using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities;

public class Administrator
{
    public string Address { get; set; }

    public string IBAN { get; set; }

    [Key]
    public int Id { get; set; }

    public string PersonalCode { get; set; }

    [ForeignKey(nameof(UserId))]
    public virtual User User { get; set; }

    public int UserId { get; set; }
}