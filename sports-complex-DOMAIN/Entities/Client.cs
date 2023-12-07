using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities;

public class Client
{
    public bool Blocked { get; set; }

    public double DamageUnpaid { get; set; }

    public DateTime DateLastLogin { get; set; }

    public DateTime DateRegister { get; set; }

    [Key]
    public int Id { get; set; }

    [ForeignKey("UserId")]
    public virtual User User { get; set; }

    public int UserId { get; set; }
    public ICollection<Reservation> Reservations { get; set; }
}