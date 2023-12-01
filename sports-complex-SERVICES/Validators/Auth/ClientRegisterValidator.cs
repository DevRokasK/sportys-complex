using FluentValidation;
using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_SERVICES.Validators.Auth;

public class ClientRegisterValidator : AbstractValidator<RegisterRequest>
{
    public ClientRegisterValidator()
    {
        RuleFor(c => c.Email)
            .NotEmpty()
            .WithMessage("Email is required")
            .EmailAddress()
            .WithMessage("Email is not valid");

        RuleFor(c => c.DateBirth)
            .NotEmpty()
            .WithMessage("Date of birth is required")
            .LessThanOrEqualTo(u => DateTime.Now - TimeSpan.FromDays(365 * 14))
            .WithMessage("You must be at least 14 years old");

        RuleFor(c => c.Password)
            .NotEmpty()
            .WithMessage("Password is required")
            .MinimumLength(6)
            .WithMessage("Password must be at least 6 characters");

        RuleFor(c => c.PasswordConfirm)
            .NotEmpty()
            .WithMessage("Password confirmation is required")
            .Equal(c => c.Password)
            .WithMessage("Passwords do not match");

        RuleFor(c => c.Phone)
            .NotEmpty()
            .WithMessage("Phone is required")
            .Matches(@"^\+?(\d[\d\-. ]+)?(\([\d\-. ]+\))?[\d\-. ]+\d$")
            .WithMessage("Phone is not valid");

        RuleFor(c => c.UserName)
            .NotEmpty()
            .WithMessage("Username is required")
            .MinimumLength(2)
            .WithMessage("Username must be at least 2 characters");
    }
}