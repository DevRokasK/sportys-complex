using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_SERVICES.Mappers;

public class ClientMapper : Profile
{
    public ClientMapper()
    {
        CreateMap<ClientView, Client>()
            .ForMember(d => d.Blocked, o => o.MapFrom(s => s.Blocked))
            .ForMember(d => d.DamageUnpaid, o => o.MapFrom(s => s.DamageUnpaid))
            .ForMember(d => d.DateLastLogin, o => o.MapFrom(s => s.DateLastLogin))
            .ForMember(d => d.DateRegister, o => o.MapFrom(s => s.DateRegister))
            .ForMember(d => d.User, o => o.MapFrom(s => s.User));

        // User mapping would create circular mappings, so we need to extract Client & Administrator references from it
        CreateMap<Client, ClientView>()
            .ForMember(d => d.Blocked, o => o.MapFrom(s => s.Blocked))
            .ForMember(d => d.DamageUnpaid, o => o.MapFrom(s => s.DamageUnpaid))
            .ForMember(d => d.DateLastLogin, o => o.MapFrom(s => s.DateLastLogin))
            .ForMember(d => d.DateRegister, o => o.MapFrom(s => s.DateRegister))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.User, o => o.MapFrom(s => ResolveUser(s.User)));
    }

    private static User? ResolveUser(User? model)
    {
        return model is null
            ? null
            : new User
            {
                AvatarUrl = model.AvatarUrl,
                DateBirth = model.DateBirth,
                Email = model.Email,
                EmailConfirmed = model.EmailConfirmed,
                FirstName = model.FirstName,
                Id = model.Id,
                LastName = model.LastName,
                PhoneNumber = model.PhoneNumber,
                UserName = model.UserName
            };
    }
}