namespace sports_complex_DOMAIN.Models.Room.View;

public class RoomActivityView
{
    public ActivityView Activity { get; set; }

    public string Description { get; set; }
    
    public int Id { get; set; }

    public string ProvidedEquipment { get; set; }

    public int RoomId { get; set; }

    public bool Trainer { get; set; }
}