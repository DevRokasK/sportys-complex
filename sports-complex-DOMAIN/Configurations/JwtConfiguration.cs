namespace sports_complex_DOMAIN.Configurations;

public class JwtConfiguration
{
    public const string Section = "Jwt";
    
    public string Audience { get; set; }
    
    public string Issuer { get; set; }
    
    public string Key { get; set; }
    
    public string RefreshTokenId { get; set; }
}