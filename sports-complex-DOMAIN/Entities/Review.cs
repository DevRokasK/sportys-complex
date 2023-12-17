using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities;

public class Review
{
    [Key]
    public int Id { get; set; }

    public string Name { get; set; }
    
    public string Comment { get; set; }
    
    public int Score { get; set; }
    
    public DateTime Date { get; set; }
    
    public int UserId { get; set; }
    
    public int RoomId { get; set; }

    [ForeignKey(nameof(RoomId))]
    public Room Room { get; set; }
}