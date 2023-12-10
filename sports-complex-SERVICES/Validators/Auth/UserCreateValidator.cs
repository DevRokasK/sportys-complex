using FluentValidation;
using sports_complex_DOMAIN.Models.User.Create;

namespace sports_complex_SERVICES.Validators.Auth;

public class UserCreateValidator : AbstractValidator<UserCreateRequest>
{
    public UserCreateValidator()
    {
        RuleFor(u => u)
            .Custom((u, c) =>
            {
                if (u.Administrator is not null && u.Client is not null)
                {
                    c.AddFailure("User must be administrator or client, not both");
                }
                else if (u.Administrator is null && u.Client is null)
                {
                    c.AddFailure("User must be administrator or client");
                }
            });

        RuleFor(u => u.Administrator)
            .SetValidator(new AdminCreateValidator()!)
            .When(u => u.Client is null);

        RuleFor(u => u.Client)
            .SetValidator(new ClientCreateValidator()!)
            .When(u => u.Administrator is null);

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