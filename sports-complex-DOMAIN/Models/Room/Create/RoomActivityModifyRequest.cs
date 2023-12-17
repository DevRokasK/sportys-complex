using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace sports_complex_DOMAIN.Models.Room.Create
{
    public class RoomActivityModifyRequest
    {
        public int ActivityId { get; set; }

        public bool Active { get; set; }

        public string Description { get; set; }

        public string ProvidedEquipment { get; set; }

        public bool Trainer { get; set; }
    }
}
