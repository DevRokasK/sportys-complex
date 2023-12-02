using FluentValidation;
using sports_complex_DOMAIN.Models.User.Create;

namespace sports_complex_SERVICES.Validators.Auth;

public class ClientCreateValidator : AbstractValidator<ClientCreateRequest>
{
    public ClientCreateValidator()
    {
        RuleFor(c => c.UserRegisterRequest)
            .SetValidator(new ClientRegisterValidator());

        RuleFor(c => c.DamageUnpaid)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Damage unpaid cannot be negative");

        RuleFor(c => c.DateLastLogin)
            .GreaterThan(DateTime.Now)
            .WithMessage("Last login date cannot be in the future");

        RuleFor(c => c.DateRegister)
            .GreaterThan(DateTime.Now)
            .WithMessage("Registration date cannot be in the future");
    }
}