using sports_complex_DOMAIN.Models.Room.Create;

namespace sports_complex_DOMAIN.Models.Room.Edit;

public class RoomEditRequest
{
    public string Name { get; set; }

    public string PictureUrl { get; set; }

    public string Address { get; set; }

    public bool Availability { get; set; }

    public int MaxClients { get; set; }

    public double PersonPrice { get; set; }

    public string Description { get; set; }

    public bool AdDisabled { get; set; }

    public bool ForAdults { get; set; }

    public ICollection<RoomActivityModifyRequest> Activities { get; set; }
}