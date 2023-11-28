using FluentValidation;
using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_SERVICES.Validators.Auth;

public class ClientRegisterValidator : AbstractValidator<ClientRegister>
{
    public ClientRegisterValidator()
    {
        RuleFor(u => u.Email)
            .NotEmpty()
            .WithMessage("Email is required")
            .EmailAddress()
            .WithMessage("Email is not valid");

        RuleFor(u => u.DateBirth)
            .NotEmpty()
            .WithMessage("Date of birth is required")
            .LessThanOrEqualTo(u => DateTime.Now - TimeSpan.FromDays(365 * 14))
            .WithMessage("You must be at least 14 years old");

        RuleFor(u => u.Password)
            .NotEmpty()
            .WithMessage("Password is required")
            .MinimumLength(6)
            .WithMessage("Password must be at least 6 characters");

        RuleFor(u => u.PasswordConfirm)
            .NotEmpty()
            .WithMessage("Password confirmation is required")
            .Equal(u => u.Password)
            .WithMessage("Passwords do not match");

        RuleFor(u => u.Phone)
            .NotEmpty()
            .WithMessage("Phone is required")
            .Matches(@"^\+?(\d[\d\-. ]+)?(\([\d\-. ]+\))?[\d\-. ]+\d$")
            .WithMessage("Phone is not valid");

        RuleFor(u => u.UserName)
            .NotEmpty()
            .WithMessage("Username is required")
            .MinimumLength(2)
            .WithMessage("Username must be at least 2 characters");
    }
}