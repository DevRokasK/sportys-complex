using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace sports_complex_DOMAIN.Models.Room.View
{
    public class RoomViewRequest
    {
        public int Id { get; set; }
        public string RoomName { get; set; }
        public string Picture { get; set; }
        public string Address { get; set; }
        public int MaxClients { get; set; }
        public double HourlyRate { get; set; }
        public string Description { get; set; }
        public bool AdDisabled { get; set; }
        public bool ForAdults { get; set; }
        public int? ActivityId { get; set; }
    }
}
