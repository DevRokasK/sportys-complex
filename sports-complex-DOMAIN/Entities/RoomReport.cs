using sports_complex_DOMAIN.Constants;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace sports_complex_DOMAIN.Entities
{
    public class RoomReport
    {
        [Key]
        public int Id { get; set; }
        public int Busyness { get; set; }
        public Selectability Selectability { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public double AverageReview { get; set; }

        [ForeignKey("RoomId")]
        public Room Room { get; set; }
        public int RoomId { get; set; }

        [ForeignKey("ActivityId")]
        public Activity Activity { get; set; }
        public int ActivityId { get; set; }

    }
}
