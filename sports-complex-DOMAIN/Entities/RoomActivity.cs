using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities;

public class RoomActivity
{
    [ForeignKey("ActivityId")]
    public Activity Activity { get; set; }

    public int ActivityId { get; set; }
    
    public bool Active { get; set; }

    public string Description { get; set; }

    [Key]
    public int Id { get; set; }

    public string ProvidedEquipment { get; set; }

    [ForeignKey("RoomId")]
    public Room Room { get; set; }

    public int RoomId { get; set; }

    public bool Trainer { get; set; }
}