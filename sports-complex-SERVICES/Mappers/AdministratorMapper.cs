using AutoMapper;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;
using sports_complex_DOMAIN.Models.User.Create;
using sports_complex_DOMAIN.Models.User.Edit;
using sports_complex_DOMAIN.Models.User.View;

namespace sports_complex_SERVICES.Mappers;

public class AdministratorMapper : Profile
{
    public AdministratorMapper()
    {
        CreateMap<AdministratorView, Administrator>()
            .ForMember(d => d.Address, o => o.MapFrom(s => s.Address))
            .ForMember(d => d.IBAN, o => o.MapFrom(s => s.BankNumber))
            .ForMember(d => d.Id, o => o.Ignore())
            .ForMember(d => d.PersonalCode, o => o.MapFrom(s => s.PersonalCode))
            .ForMember(d => d.User, o => o.MapFrom(s => s.User))
            .ForMember(d => d.UserId, o => o.Ignore());

        CreateMap<AdministratorCreateRequest, Administrator>()
            .ForMember(d => d.Address, o => o.MapFrom(s => s.Address))
            .ForMember(d => d.IBAN, o => o.MapFrom(s => s.BankNumber))
            .ForMember(d => d.PersonalCode, o => o.MapFrom(s => s.PersonalCode))
            .ForMember(d => d.User, o => o.MapFrom(s => ResolveUser(s.UserRegisterRequest, s.EmailConfirmed)));

        CreateMap<AdministratorEditRequest, Administrator>().ForAllMembers(o => o.Ignore());

        CreateMap<AdministratorEditRequest, Administrator>()
            .ForMember(d => d.Address, o => o.MapFrom(s => s.Address))
            .ForMember(d => d.IBAN, o => o.MapFrom(s => s.BankNumber))
            .ForMember(d => d.PersonalCode, o => o.MapFrom(s => s.PersonalCode));

        // User mapping would create circular mappings, so we need to extract Client & Administrator references from it
        CreateMap<Administrator, AdministratorView>()
            .ForMember(d => d.Address, o => o.MapFrom(s => s.Address))
            .ForMember(d => d.BankNumber, o => o.MapFrom(s => s.IBAN))
            .ForMember(d => d.Id, o => o.MapFrom(s => s.Id))
            .ForMember(d => d.PersonalCode, o => o.MapFrom(s => s.PersonalCode))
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