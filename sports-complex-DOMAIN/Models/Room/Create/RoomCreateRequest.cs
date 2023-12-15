using System.Collections.ObjectModel;
using System.ComponentModel.DataAnnotations;

namespace sports_complex_DOMAIN.Models.Room.Create
{
    public class RoomCreateRequest
    {
        [Required(ErrorMessage = "RoomName is required")]
        public string Name { get; set; }

        public string PictureUrl { get; set; }

        [Required(ErrorMessage = "Address is required")]
        public string Address { get; set; }

        [Required(ErrorMessage = "Availability is required")]
        public bool Availability { get; set; }

        [Required(ErrorMessage = "MaxClients is required")]
        [Range(1, int.MaxValue, ErrorMessage = "MaxClients must be greater than 0")]
        public int MaxClients { get; set; }

        [Required(ErrorMessage = "PersonPrice is required")]
        [Range(0.01, double.MaxValue, ErrorMessage = "PersonPrice must be greater than 0")]
        public double PersonPrice { get; set; }

        public string Description { get; set; }

        [Required(ErrorMessage = "AdDisabled is required")]
        public bool AdDisabled { get; set; }

        [Required(ErrorMessage = "ForAdults is required")]
        public bool ForAdults { get; set; }

        [Required(ErrorMessage = "Room activities are required")]
        public ICollection<RoomActivityCreateRequest> Activities { get; set; }
    }
}
