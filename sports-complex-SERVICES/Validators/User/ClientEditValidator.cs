using FluentValidation;
using sports_complex_DOMAIN.Models.User.Edit;

namespace sports_complex_SERVICES.Validators.User;

public class ClientEditValidator : AbstractValidator<ClientEditRequest>
{
    public ClientEditValidator()
    {
        RuleFor(c => c.DamageUnpaid)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Damage unpaid cannot be negative");
    }
}