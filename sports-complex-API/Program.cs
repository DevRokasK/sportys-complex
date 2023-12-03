namespace sports_complex_API;

public static class Program
{
    public static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        builder.Services
            .AddApplicationServices()
            // ^-- New services go into this method
            .AddAuthorizedControllersWithConfigurations(builder.Configuration)
            .AddMappersWithValidators()
            .AddSqliteWithIdentities()
            .AddSwagger();
        
        var application = builder.Build();

        await application.RunMigrations();

        application
            .ConfigureDevelopmentEnvironment()
            .ConfigureRestChain();

        await application.RunAsync();
    }
}