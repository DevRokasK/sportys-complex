using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Reserv;
using sports_complex_DOMAIN.Models.User.View;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace sports_complex_SERVICES.Mappers
{
    public class ReservationMapper : Profile
    {
        public ReservationMapper()
        {
            CreateMap<Reservation, ReservationCreate>()
                .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
                .ForMember(d => d.Start, o => o.MapFrom(s => s.Start))
                .ForMember(d => d.End, o => o.MapFrom(s => s.End))
                .ForMember(d => d.Price, o => o.MapFrom(s => s.Price))
                .ForMember(d => d.PersonCount, o => o.MapFrom(s => s.PersonCount))
                .ForMember(d => d.UserId, o => o.MapFrom(s => s.UserId))
                .ForMember(d => d.StatusId, o => o.MapFrom(s => s.StatusId))
                .ForMember(d => d.Request, o => o.MapFrom(s => s.Request))
                .ForMember(d => d.RoomId, o => o.MapFrom(s => s.RoomId));

            CreateMap<ReservationCreate, Reservation>()
                .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
                .ForMember(d => d.Start, o => o.MapFrom(s => s.Start))
                .ForMember(d => d.End, o => o.MapFrom(s => s.End))
                .ForMember(d => d.Price, o => o.MapFrom(s => s.Price))
                .ForMember(d => d.PersonCount, o => o.MapFrom(s => s.PersonCount))
                .ForMember(d => d.UserId, o => o.MapFrom(s => s.UserId))
                .ForMember(d => d.StatusId, o => o.MapFrom(s => s.StatusId))
                .ForMember(d => d.Request, o => o.MapFrom(s => s.Request))
                .ForMember(d => d.RoomId, o => o.MapFrom(s => s.RoomId));

            CreateMap<Reservation, ReservationClean>()
                .ForMember(d => d.id, o => o.MapFrom(s => s.Id))
                .ForMember(d => d.Name, o => o.MapFrom(s => s.Name))
                .ForMember(d => d.Start, o => o.MapFrom(s => s.Start))
                .ForMember(d => d.End, o => o.MapFrom(s => s.End))
                .ForMember(d => d.Price, o => o.MapFrom(s => s.Price))
                .ForMember(d => d.PersonCount, o => o.MapFrom(s => s.PersonCount))
                .ForMember(d => d.UserId, o => o.MapFrom(s => s.UserId))
                .ForMember(d => d.StatusId, o => o.MapFrom(s => s.StatusId))
                .ForMember(d => d.Request, o => o.MapFrom(s => s.Request))
                .ForMember(d => d.RoomId, o => o.MapFrom(s => s.RoomId));
        }
    }
}
