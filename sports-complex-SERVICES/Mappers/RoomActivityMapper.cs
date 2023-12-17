using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_SERVICES.Mappers;

public class RoomActivityMapper : Profile
{
    public RoomActivityMapper()
    {
        CreateMap<RoomActivity, RoomActivityView>().ForAllMembers(o => o.Ignore());

        CreateMap<RoomActivity, RoomActivityView>()
            .ForMember(d => d.Active, o => o.MapFrom(s => s.Active))
            .ForMember(d => d.Activity, o => o.MapFrom(s => s.Activity))
            .ForMember(d => d.Description, o => o.MapFrom(s => s.Description))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.ProvidedEquipment, o => o.MapFrom(s => s.ProvidedEquipment))
            .ForMember(d => d.Trainer, o => o.MapFrom(s => s.Trainer));
    }
}