using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_SERVICES.Mappers;

public class ActivityMapper : Profile
{
    public ActivityMapper()
    {
        CreateMap<Activity, ActivityView>().ForAllMembers(o => o.Ignore());

        CreateMap<Activity, ActivityView>()
            .ForMember(d => d.Description, o => o.MapFrom(s => s.Description))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
            .ForMember(d => d.RecommendedClients, o => o.MapFrom(s => s.RecommendedClients));
    }
}