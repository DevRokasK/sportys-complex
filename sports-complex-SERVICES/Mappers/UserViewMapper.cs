using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_SERVICES.Mappers;

public class UserViewMapper : Profile
{
    public UserViewMapper()
    {
        CreateMap<User, UserView>()
            .ForMember(d => d.AvatarUrl, o => o.MapFrom(s => s.AvatarUrl))
            .ForMember(d => d.DateBirth, o => o.MapFrom(s => s.DateBirth))
            .ForMember(d => d.Email, o => o.MapFrom(s => s.Email))
            .ForMember(d => d.EmailVerified, o => o.MapFrom(s => s.EmailConfirmed))
            .ForMember(d => d.FirstName, o => o.MapFrom(s => s.FirstName))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.LastName, o => o.MapFrom(s => s.LastName))
            .ForMember(d => d.Phone, o => o.MapFrom(s => s.PhoneNumber))
            .ForMember(d => d.Role, o => o.Ignore()) // Resolve outside
            .ForMember(d => d.UserName, o => o.MapFrom(s => s.UserName));
    }
}