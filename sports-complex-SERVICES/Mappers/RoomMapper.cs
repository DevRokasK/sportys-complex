using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Room.Create;
using sports_complex_DOMAIN.Models.Room.Edit;
using sports_complex_DOMAIN.Models.Room.View;

namespace sports_complex_SERVICES.Mappers;

public class RoomMapper : Profile
{
    public RoomMapper()
    {
        CreateMap<RoomCreateRequest, Room>().ForAllMembers(o => o.Ignore());

        CreateMap<RoomCreateRequest, Room>()
            .ForMember(d => d.Activities, o => o.MapFrom(s => s.Activities
                .Select(a => new RoomActivity
                {
                    Active = a.Active,
                    ActivityId = a.ActivityId,
                    Description = a.Description,
                    ProvidedEquipment = a.ProvidedEquipment,
                    Trainer = a.Trainer
                })
                .ToList()))
            .ForMember(d => d.AdDisabled, o => o.MapFrom(s => s.AdDisabled))
            .ForMember(d => d.Address, o => o.MapFrom(s => s.Address))
            .ForMember(d => d.Availability, o => o.MapFrom(s => s.Availability))
            .ForMember(d => d.Description, o => o.MapFrom(s => s.Description))
            .ForMember(d => d.ForAdults, o => o.MapFrom(s => s.ForAdults))
            .ForMember(d => d.MaxClients, o => o.MapFrom(s => s.MaxClients))
            .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
            .ForMember(d => d.PersonPrice, o => o.MapFrom(s => s.PersonPrice))
            .ForMember(d => d.PictureUrl, o => o.MapFrom(s => s.PictureUrl));

        CreateMap<RoomEditRequest, Room>().ForAllMembers(o => o.Ignore());

        CreateMap<RoomEditRequest, Room>()
            .ForMember(d => d.Activities, o => o.MapFrom(s => s.Activities
                .Select(a => new RoomActivity
                {
                    Active = a.Active,
                    ActivityId = a.ActivityId,
                    Description = a.Description,
                    ProvidedEquipment = a.ProvidedEquipment,
                    Trainer = a.Trainer
                })
                .ToList()))
            .ForMember(d => d.AdDisabled, o => o.MapFrom(s => s.AdDisabled))
            .ForMember(d => d.Address, o => o.MapFrom(s => s.Address))
            .ForMember(d => d.Availability, o => o.MapFrom(s => s.Availability))
            .ForMember(d => d.Description, o => o.MapFrom(s => s.Description))
            .ForMember(d => d.ForAdults, o => o.MapFrom(s => s.ForAdults))
            .ForMember(d => d.MaxClients, o => o.MapFrom(s => s.MaxClients))
            .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
            .ForMember(d => d.PersonPrice, o => o.MapFrom(s => s.PersonPrice))
            .ForMember(d => d.PictureUrl, o => o.MapFrom(s => s.PictureUrl));

        CreateMap<Room, RoomView>().ForAllMembers(o => o.Ignore());

        CreateMap<Room, RoomView>()
            .ForMember(d => d.AdDisabled, o => o.MapFrom(s => s.AdDisabled))
            .ForMember(d => d.Address, o => o.MapFrom(s => s.Address))
            .ForMember(d => d.Availability, o => o.MapFrom(s => s.Availability))
            .ForMember(d => d.Description, o => o.MapFrom(s => s.Description))
            .ForMember(d => d.ForAdults, o => o.MapFrom(s => s.ForAdults))
            .ForMember(d => d.MaxClients, o => o.MapFrom(s => s.MaxClients))
            .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
            .ForMember(d => d.PersonPrice, o => o.MapFrom(s => s.PersonPrice))
            .ForMember(d => d.PictureUrl, o => o.MapFrom(s => s.PictureUrl))
            .ForMember(d => d.ReservedActivities, o => o.MapFrom(s => s.ReservedActivities))
            .ForMember(d => d.Reports, o => o.MapFrom(s => s.Reports))
            .ForMember(d => d.Reviews, o => o.MapFrom(s => s.Reviews));
    }
}