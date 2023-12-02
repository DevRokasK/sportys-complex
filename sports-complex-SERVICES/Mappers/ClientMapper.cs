using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Models.User.Create;
using sports_complex_DOMAIN.Models.User.Edit;
using sports_complex_DOMAIN.Models.User.View;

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
            .ForMember(d => d.Id, o => o.Ignore())
            .ForMember(d => d.User, o => o.MapFrom(s => s.User))
            .ForMember(d => d.UserId, o => o.Ignore());

        CreateMap<RegisterRequest, Client>()
            .ForMember(d => d.Blocked, o => o.MapFrom(s => false))
            .ForMember(d => d.DamageUnpaid, o => o.MapFrom(s => 0))
            .ForMember(d => d.DateLastLogin, o => o.MapFrom(s => DateTime.UtcNow))
            .ForMember(d => d.DateRegister, o => o.MapFrom(s => DateTime.UtcNow))
            .ForMember(d => d.User, o => o.MapFrom(s => ResolveUser(s, false)));

        CreateMap<ClientCreateRequest, Client>()
            .ForMember(d => d.Blocked, o => o.MapFrom(s => s.Blocked))
            .ForMember(d => d.DamageUnpaid, o => o.MapFrom(s => s.DamageUnpaid))
            .ForMember(d => d.DateLastLogin, o => o.MapFrom(s => s.DateLastLogin))
            .ForMember(d => d.DateRegister, o => o.MapFrom(s => s.DateRegister))
            .ForMember(d => d.User, o => o.MapFrom(s => ResolveUser(s.UserRegisterRequest, s.EmailConfirmed)));

        CreateMap<ClientEditRequest, Client>().ForAllMembers(o => o.Ignore());

        CreateMap<ClientEditRequest, Client>()
            .ForMember(d => d.Blocked, o => o.MapFrom(s => s.Blocked))
            .ForMember(d => d.DamageUnpaid, o => o.MapFrom(s => s.DamageUnpaid));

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
                UserName = model.UserName,
                NormalizedEmail = model.NormalizedEmail,
                NormalizedUserName = model.NormalizedUserName
            };
    }

    private static User? ResolveUser(RegisterRequest? model, bool emailConfirmed)
    {
        return model is null
            ? null
            : new User
            {
                AvatarUrl = model.AvatarUrl,
                DateBirth = model.DateBirth,
                Email = model.Email,
                EmailConfirmed = emailConfirmed,
                FirstName = model.FirstName,
                LastName = model.LastName,
                PhoneNumber = model.Phone,
                UserName = model.UserName,
                NormalizedEmail = model.Email.ToUpper(),
                NormalizedUserName = model.UserName.ToUpper()
            };
    }
}