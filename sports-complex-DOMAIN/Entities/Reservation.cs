using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace sports_complex_DOMAIN.Entities
{
    public class Reservation
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public DateTime Start { get; set; }
        public DateTime End { get; set; }
        public int PersonCount { get; set; }
        public double Price { get; set; }
        public string Request { get; set; }


        [ForeignKey("StatusId")]
        public ReservationStatus CurrentStatus { get; set; }
        public int StatusId { get; set; }
        
        [ForeignKey("UserId")]
        public User ThisUser { get; set; }
        public int UserId { get; set; }
        public ICollection<ReservedActivity> Activites { get; set; }

        [ForeignKey("RoomId")]
        public Room SelectedRoom { get; set; }
        public int RoomId {  get; set; }
    }
}
