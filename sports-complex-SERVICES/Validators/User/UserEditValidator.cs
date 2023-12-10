using FluentValidation;
using sports_complex_DOMAIN.Models.User.Edit;

namespace sports_complex_SERVICES.Validators.User;

public class UserEditValidator : AbstractValidator<UserEditRequest>
{
    public UserEditValidator()
    {
        RuleFor(u => u)
            .Custom((u, ctx) =>
            {
                if (u.Administrator is null && u.Client is null)
                {
                    ctx.AddFailure("Administrator or Client is required");
                }
            });

        RuleFor(u => u.Administrator)
            .SetValidator(new AdministratorEditValidator()!)
            .When(u => u.Administrator is not null);

        RuleFor(u => u.Client)
            .SetValidator(new ClientEditValidator()!)
            .When(u => u.Client is not null);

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

        RuleFor(u => u.Password)
            .MinimumLength(6)
            .WithMessage("Password must be at least 6 characters long")
            .When(u => !String.IsNullOrWhiteSpace(u.Password));

        RuleFor(u => u.PasswordConfirm)
            .Equal(u => u.Password)
            .WithMessage("Passwords do not match")
            .When(u => !String.IsNullOrWhiteSpace(u.Password));

        RuleFor(u => u.UserName)
            .NotEmpty()
            .WithMessage("Username is required")
            .MinimumLength(2)
            .WithMessage("Username must be at least 2 characters");
    }
}