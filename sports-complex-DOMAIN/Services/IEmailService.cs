namespace sports_complex_DOMAIN.Services;

public interface IEmailService
{
    Task SendEmailAsync(string email, string subject, string message);
}