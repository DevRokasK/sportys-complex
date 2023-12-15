using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace sports_complex_DOMAIN.Entities
{
    public class Activity
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public int RecommendedClients { get; set; }
        public string Description { get; set; }
        //public virtual ICollection<RoomActivity> RoomActivities { get; set; }
        //public virtual ICollection<RoomReport> RoomReports { get; set; }
    }
}
