using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_SERVICES.Mappers;

public class RoomReportMapper : Profile
{
    public RoomReportMapper()
    {
        CreateMap<RoomReport, RoomReportView>().ForAllMembers(o => o.Ignore());

        CreateMap<RoomReport, RoomReportView>()
            .ForMember(d => d.ActivityId, o => o.MapFrom(s => s.ActivityId))
            .ForMember(d => d.AverageReview, o => o.MapFrom(s => s.AverageReview))
            .ForMember(d => d.Busyness, o => o.MapFrom(s => s.Busyness))
            .ForMember(d => d.EndDate, o => o.MapFrom(s => s.EndDate))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.RoomId, o => o.MapFrom(s => s.RoomId))
            .ForMember(d => d.Selectability, o => o.MapFrom(s => s.Selectability))
            .ForMember(d => d.StartDate, o => o.MapFrom(s => s.StartDate));
    }
}