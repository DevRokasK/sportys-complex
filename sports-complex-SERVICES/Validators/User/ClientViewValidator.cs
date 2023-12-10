using FluentValidation;
using sports_complex_DOMAIN.Models.User.View;

namespace sports_complex_SERVICES.Validators.User;

public class ClientViewValidator : AbstractValidator<ClientView>
{
    public ClientViewValidator()
    {
        RuleFor(c => c.DamageUnpaid)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Damage unpaid cannot be negative");

        RuleFor(c => c.DateLastLogin)
            .GreaterThan(DateTime.Now)
            .WithMessage("Last login date cannot be in the future");

        RuleFor(c => c.DateRegister)
            .GreaterThan(DateTime.Now)
            .WithMessage("Registration date cannot be in the future");

        RuleFor(c => c.User).SetValidator(new UserViewValidator()!);
    }
}