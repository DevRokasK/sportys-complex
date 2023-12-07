using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.User.Create;
using sports_complex_DOMAIN.Models.User.Edit;
using sports_complex_DOMAIN.Models.User.View;

namespace sports_complex_SERVICES.Mappers;

public class UserMapper : Profile
{
    public UserMapper()
    {
        CreateMap<UserView, User>()
            .ForMember(d => d.Administrator, o => o.MapFrom(s => ResolveAdministrator(s.Administrator)))
            .ForMember(d => d.AvatarUrl, o => o.MapFrom(s => s.AvatarUrl))
            .ForMember(d => d.Client, o => o.MapFrom(s => ResolveClient(s.Client)))
            .ForMember(d => d.DateBirth, o => o.MapFrom(s => s.DateBirth))
            .ForMember(d => d.Email, o => o.MapFrom(s => s.Email))
            .ForMember(d => d.EmailConfirmed, o => o.MapFrom(s => s.EmailConfirmed))
            .ForMember(d => d.FirstName, o => o.MapFrom(s => s.FirstName))
            .ForMember(d => d.LastName, o => o.MapFrom(s => s.LastName))
            .ForMember(d => d.PhoneNumber, o => o.MapFrom(s => s.Phone))
            .ForMember(d => d.UserName, o => o.MapFrom(s => s.UserName))
            .ForMember(d => d.NormalizedUserName, o => o.MapFrom(s => s.UserName.ToUpper()))
            .ForMember(d => d.NormalizedEmail, o => o.MapFrom(s => s.Email.ToUpper()));
        
        CreateMap<UserCreateRequest, User>().ForAllMembers(o => o.Ignore());
        
        CreateMap<UserCreateRequest, User>()
            .ForMember(d => d.Administrator, o => o.MapFrom(s => s.Administrator))
            .ForMember(d => d.AvatarUrl, o => o.MapFrom(s => s.AvatarUrl))
            .ForMember(d => d.Client, o => o.MapFrom(s => s.Client))
            .ForMember(d => d.DateBirth, o => o.MapFrom(s => s.DateBirth))
            .ForMember(d => d.Email, o => o.MapFrom(s => s.Email))
            .ForMember(d => d.EmailConfirmed, o => o.MapFrom(s => s.EmailConfirmed))
            .ForMember(d => d.FirstName, o => o.MapFrom(s => s.FirstName))
            .ForMember(d => d.LastName, o => o.MapFrom(s => s.LastName))
            .ForMember(d => d.NormalizedUserName, o => o.MapFrom(s => s.UserName.ToUpper()))
            .ForMember(d => d.NormalizedEmail, o => o.MapFrom(s => s.Email.ToUpper()))
            .ForMember(d => d.PhoneNumber, o => o.MapFrom(s => s.Phone))
            .ForMember(d => d.UserName, o => o.MapFrom(s => s.UserName));

        CreateMap<UserEditRequest, User>().ForAllMembers(o => o.Ignore());

        CreateMap<UserEditRequest, User>()
            .ForMember(d => d.Administrator, o => o.MapFrom(s => s.Administrator))
            .ForMember(d => d.AvatarUrl, o => o.MapFrom(s => s.AvatarUrl))
            .ForMember(d => d.Client, o => o.MapFrom(s => s.Client))
            .ForMember(d => d.DateBirth, o => o.MapFrom(s => s.DateBirth))
            .ForMember(d => d.Email, o => o.MapFrom(s => s.Email))
            .ForMember(d => d.EmailConfirmed, o => o.MapFrom(s => s.EmailConfirmed))
            .ForMember(d => d.FirstName, o => o.MapFrom(s => s.FirstName))
            .ForMember(d => d.LastName, o => o.MapFrom(s => s.LastName))
            .ForMember(d => d.PhoneNumber, o => o.MapFrom(s => s.Phone))
            .ForMember(d => d.UserName, o => o.MapFrom(s => s.UserName))
            .ForMember(d => d.NormalizedUserName, o => o.MapFrom(s => s.UserName.ToUpper()))
            .ForMember(d => d.NormalizedEmail, o => o.MapFrom(s => s.Email.ToUpper()));

        // Administrator and Client mappings would create circular mappings, so we need to extract User reference from them
        CreateMap<User, UserView>()
            .ForMember(d => d.Administrator, o => o.MapFrom(s => ResolveAdministrator(s.Administrator)))
            .ForMember(d => d.AvatarUrl, o => o.MapFrom(s => s.AvatarUrl))
            .ForMember(d => d.Client, o => o.MapFrom(s => ResolveClient(s.Client)))
            .ForMember(d => d.DateBirth, o => o.MapFrom(s => s.DateBirth))
            .ForMember(d => d.Email, o => o.MapFrom(s => s.Email))
            .ForMember(d => d.EmailConfirmed, o => o.MapFrom(s => s.EmailConfirmed))
            .ForMember(d => d.FirstName, o => o.MapFrom(s => s.FirstName))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.LastName, o => o.MapFrom(s => s.LastName))
            .ForMember(d => d.Phone, o => o.MapFrom(s => s.PhoneNumber))
            .ForMember(d => d.UserName, o => o.MapFrom(s => s.UserName));
    }

    private static AdministratorView? ResolveAdministrator(AdministratorView? model)
    {
        return model is null
            ? null
            : new AdministratorView
            {
                Address = model.Address,
                BankNumber = model.BankNumber,
                PersonalCode = model.PersonalCode
            };
    }

    private static Administrator? ResolveAdministrator(Administrator? model)
    {
        return model is null
            ? null
            : new Administrator
            {
                Address = model.Address,
                IBAN = model.IBAN,
                Id = model.Id,
                PersonalCode = model.PersonalCode
            };
    }

    private static ClientView? ResolveClient(ClientView? model)
    {
        return model is null
            ? null
            : new ClientView
            {
                Blocked = model.Blocked,
                DamageUnpaid = model.DamageUnpaid
            };
    }

    private static Client? ResolveClient(Client? model)
    {
        return model is null
            ? null
            : new Client
            {
                Blocked = model.Blocked,
                DamageUnpaid = model.DamageUnpaid,
                DateLastLogin = model.DateLastLogin,
                DateRegister = model.DateRegister,
                Id = model.Id
            };
    }
}