using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities;

public class Client
{
    public bool Blocked { get; set; }

    public double DamageUnpaid { get; set; }

    [Required]
    public DateTime DateLastLogin { get; set; }

    [Required]
    public DateTime DateRegister { get; set; }

    [Key]
    [Required]
    public int Id { get; set; }

    [ForeignKey("UserId")]
    public virtual User User { get; set; }

    [Required]
    public int UserId { get; set; }
}