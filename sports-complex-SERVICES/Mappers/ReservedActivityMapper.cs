using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Reserv;

namespace sports_complex_SERVICES.Mappers;

public class ReservedActivityMapper : Profile
{
    public ReservedActivityMapper()
    {
        CreateMap<ReservedActivity, ReservedActivityView>()
            .ForMember(d => d.ActivityId, o => o.MapFrom(s => s.ActivityId))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.NeedTrainer, o => o.MapFrom(s => s.NeedTrainer))
            .ForMember(d => d.ReservationId, o => o.MapFrom(s => s.ReservationId));
    }
}