using System.ComponentModel.DataAnnotations;

namespace sports_complex_DOMAIN.Entities;

public class Room
{
    public virtual ICollection<RoomActivity> Activities { get; set; }

    public bool AdDisabled { get; set; }

    public string Address { get; set; }

    public bool Availability { get; set; }

    public string Description { get; set; }

    public bool ForAdults { get; set; }
    
    [Key]
    public int Id { get; set; }

    public int MaxClients { get; set; }

    public string Name { get; set; }

    public double PersonPrice { get; set; }

    public string PictureUrl { get; set; }

    public virtual ICollection<ReservedActivity> ReservedActivities { get; set; }

    public virtual ICollection<RoomReport> Reports { get; set; }

    public virtual ICollection<Review> Reviews { get; set; }
}