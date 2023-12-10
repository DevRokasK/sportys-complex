using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities;

public class Review
{
    [Key]
    public int id { get; set; }
    public string name { get; set; }
    public string comment { get; set; }
    public int score { get; set; }
    public DateTime date { get; set; }

    [ForeignKey("UserId")]
    public Client ThisUser { get; set; }
    public int UserId { get; set; }

    [ForeignKey("ReservationId")]
    public Reservation ThisReservation { get; set; }
    public int ReservationId { get; set; }
}