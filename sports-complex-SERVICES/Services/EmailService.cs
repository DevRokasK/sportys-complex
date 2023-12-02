using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;
using MimeKit.Text;
using sports_complex_DOMAIN.Configurations;
using sports_complex_DOMAIN.Services;

namespace sports_complex_SERVICES.Services;

public class EmailService : IEmailService
{
    private readonly EmailConfiguration _configuration;

    public EmailService(IOptions<EmailConfiguration> configuration)
    {
        _configuration = configuration.Value;
    }

    public async Task SendEmailAsync(string email, string subject, string message)
    {
        var mail = new MimeMessage
        {
            From = { MailboxAddress.Parse(_configuration.Email) },
            To = { MailboxAddress.Parse(email) },
            Subject = subject,
            Body = new TextPart(TextFormat.Html) { Text = message }
        };

        var client = new SmtpClient();

        await client.ConnectAsync(_configuration.Host, _configuration.Port, SecureSocketOptions.StartTls);
        await client.AuthenticateAsync(_configuration.Username, _configuration.Password);
        await client.SendAsync(mail);
        await client.DisconnectAsync(true);

        client.Dispose();
    }
}