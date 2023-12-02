using FluentValidation;
using sports_complex_DOMAIN.Models.User.Edit;

namespace sports_complex_SERVICES.Validators.User;

public class AdministratorEditValidator : AbstractValidator<AdministratorEditRequest>
{
    public AdministratorEditValidator()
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