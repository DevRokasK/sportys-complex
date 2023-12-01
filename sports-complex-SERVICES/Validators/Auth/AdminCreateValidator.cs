using FluentValidation;
using sports_complex_DOMAIN.Models.Auth;
using sports_complex_DOMAIN.Models.User;

namespace sports_complex_SERVICES.Validators.Auth;

public class AdminCreateValidator : AbstractValidator<AdministratorCreateRequest>
{
    public AdminCreateValidator()
    {
        RuleFor(a => a.Address)
            .NotEmpty()
            .WithMessage("Address is required")
            .MinimumLength(3)
            .WithMessage("Address must be at least 3 characters");

        RuleFor(a => a.BankNumber)
            .NotEmpty()
            .WithMessage("IBAN is required")
            .MinimumLength(15)
            .WithMessage("IBAN must be at least 15 characters")
            .MaximumLength(34)
            .WithMessage("IBAN must be not longer than 34 characters");

        RuleFor(a => a.PersonalCode)
            .NotEmpty()
            .WithMessage("Personal code is required");
    }
}