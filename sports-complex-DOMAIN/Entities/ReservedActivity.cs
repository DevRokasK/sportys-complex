using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace sports_complex_DOMAIN.Entities
{
    public class ReservedActivity
    {
        [Key]
        public int Id { get; set; }
        public bool NeedTrainer { get; set; }
        
        [ForeignKey("ReservationId")]
        public Reservation ThisReservation { get; set; }
        public int ReservationId { get; set; }

        [ForeignKey("ActivityId")]
        public RoomActivity Activity { get; set; }
        public int ActivityId { get; set; }
    }
}
