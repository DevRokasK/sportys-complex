using System.ComponentModel.DataAnnotations;

namespace sports_complex_DOMAIN.Models.Room.Edit
{
    public class RoomEditRequest
    {
        [Required(ErrorMessage = "RoomName is required")]
        public string RoomName { get; set; }

        public string Picture { get; set; }

        [Required(ErrorMessage = "Address is required")]
        public string Address { get; set; }

        [Required(ErrorMessage = "MaxClients is required")]
        //[Range(1, int.MaxValue, ErrorMessage = "PeopleLimit must be greater than 0")]
        public int MaxClients { get; set; }

        [Required(ErrorMessage = "HourlyRate is required")]
        //[Range(0.01, double.MaxValue, ErrorMessage = "HourlyRate must be greater than 0")]
        public double HourlyRate { get; set; }

        public string Description { get; set; }

        [Required(ErrorMessage = "AdDisabled is required")]
        public bool AdDisabled { get; set; }

        [Required(ErrorMessage = "ForAdults is required")]
        public bool ForAdults { get; set; }

        //[Required(ErrorMessage = "ActivityId is required")]
        public int? ActivityId { get; set; }
    }
}
