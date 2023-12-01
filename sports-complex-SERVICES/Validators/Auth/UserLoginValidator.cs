using FluentValidation;
using sports_complex_DOMAIN.Models.Auth;

namespace sports_complex_SERVICES.Validators.Auth;

public class UserLoginValidator : AbstractValidator<LoginRequest>
{
    public UserLoginValidator()
    {
        RuleFor(u => u)
            .Custom((u, c) =>
            {
                if (String.IsNullOrWhiteSpace(u.Email) && String.IsNullOrWhiteSpace(u.UserName))
                {
                    c.AddFailure("Email or username must be provided");
                }
            });

        RuleFor(u => u.Password)
            .NotEmpty()
            .WithMessage("Password is required");
    }
}