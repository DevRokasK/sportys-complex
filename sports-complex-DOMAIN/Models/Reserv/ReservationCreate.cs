using sports_complex_DOMAIN.Entities;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace sports_complex_DOMAIN.Models.Reserv
{
    public class ReservationCreate
    {
        public string Name { get; set; }
        public DateTime Start { get; set; }
        public DateTime End { get; set; }
        public int PersonCount { get; set; }
        public double Price { get; set; }
        public string Request { get; set; }
        public int StatusId { get; set; }
        public int UserId { get; set; }
        //public int RoomId { get; set; }
    }
}
