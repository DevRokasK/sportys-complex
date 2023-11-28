namespace sports_complex_API;

public static class Program
{
    public static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        builder.Services
            .AddApplicationServices()
            .AddAuth(builder.Configuration)
            .AddControllersEndpoints()
            .AddSqliteWithIdentities()
            .AddSwagger()
            .AddValidators();

        var application = builder.Build();

        await application.RunMigrations();

        application
            .ConfigureDevelopmentEnvironment()
            .ConfigureRestChain();

        await application.RunAsync();
    }
}