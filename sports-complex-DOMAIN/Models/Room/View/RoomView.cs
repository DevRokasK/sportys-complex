using sports_complex_DOMAIN.Models.Reserv;
using sports_complex_DOMAIN.Models.Review;

namespace sports_complex_DOMAIN.Models.Room.View
{
    public class RoomView
    {
        public virtual ICollection<RoomActivityView> Activities { get; set; }

        public bool AdDisabled { get; set; }

        public string Address { get; set; }

        public bool Availability { get; set; }

        public string Description { get; set; }

        public bool ForAdults { get; set; }

        public int Id { get; set; }

        public int MaxClients { get; set; }

        public string Name { get; set; }

        public double PersonPrice { get; set; }

        public string PictureUrl { get; set; }

        public virtual ICollection<ReservedActivityView> ReservedActivities { get; set; }

        public virtual ICollection<RoomReportView> Reports { get; set; }

        public virtual ICollection<ReviewView> Reviews { get; set; }
    }
}