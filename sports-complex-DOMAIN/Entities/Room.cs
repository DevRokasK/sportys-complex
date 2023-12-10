using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities
{
    public class Room
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public string PictureUrl { get; set; }
        public string Address { get; set; }
        public int MaxClients { get; set; }
        public double PersonPrice { get; set; }
        public bool Availability { get; set; }
        public string Description { get; set; }
        public bool AdDisabled { get; set; }
        public bool ForAdults { get; set; }
        public virtual ICollection<ReservedActivity> ReservedActivities { get; set; }
        public virtual ICollection<RoomActivity> Activities { get; set; }
        public virtual ICollection<RoomReport> Reports { get; set; }
    }
}
