using FluentValidation;
using sports_complex_DOMAIN.Models.User.View;

namespace sports_complex_SERVICES.Validators.User;

public class UserViewValidator : AbstractValidator<UserView>
{
    public UserViewValidator()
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
            .WithMessage("Clients must be at least 14 years old");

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