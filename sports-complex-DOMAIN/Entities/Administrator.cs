using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities;

public class Administrator
{
    public string Address { get; set; }

    public string IBAN { get; set; }

    [Key]
    [Required]
    public int Id { get; set; }

    [Required]
    public string PersonalCode { get; set; }

    [ForeignKey("UserId")]
    public virtual User User { get; set; }

    [Required]
    public int UserId { get; set; }
}