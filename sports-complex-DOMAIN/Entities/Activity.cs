using System.ComponentModel.DataAnnotations;

namespace sports_complex_DOMAIN.Entities
{
    public class Activity
    {
        public string Description { get; set; }
        
        [Key]
        public int Id { get; set; }

        public string Name { get; set; }
        
        public int RecommendedClients { get; set; }

        public virtual ICollection<RoomActivity> RoomActivities { get; set; }

        public virtual ICollection<RoomReport> RoomReports { get; set; }
    }
}