namespace sports_complex_DOMAIN.Configurations;

public class EmailConfiguration
{
    public const string Section = "Email";
    
    public string Email { get; set; }
    
    public string Host { get; set; }
    
    public int Port { get; set; }
    
    public string Username { get; set; }
    
    public string Password { get; set; }
}