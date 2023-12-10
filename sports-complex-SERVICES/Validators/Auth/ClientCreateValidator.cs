using FluentValidation;
using sports_complex_DOMAIN.Models.User.Create;

namespace sports_complex_SERVICES.Validators.Auth;

public class ClientCreateValidator : AbstractValidator<ClientCreateRequest>
{
    public ClientCreateValidator()
    {
        RuleFor(c => c.DamageUnpaid)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Damage unpaid cannot be negative");
    }
}