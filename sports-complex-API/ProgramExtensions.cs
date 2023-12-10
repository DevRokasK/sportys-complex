using System.Reflection;
using System.Text;
using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using sports_complex_DOMAIN;
using sports_complex_DOMAIN.Configurations;
using sports_complex_DOMAIN.Entities;
using sports_complex_DOMAIN.Services;
using sports_complex_SERVICES.Mappers;
using sports_complex_SERVICES.Services;
using sports_complex_SERVICES.Validators.User;

namespace sports_complex_API;

public static class ProgramExtensions
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        return services
            .AddScoped<IAuthService, AuthService>()
            .AddScoped<IEmailService, EmailService>()
            .AddScoped<IUserService, UserService>()
            .AddScoped<IReviewService, ReviewService>();
    }

    public static IServiceCollection AddAuthorizedControllersWithConfigurations(this IServiceCollection services,
        IConfiguration configuration)
    {
        services
            .AddCors(o =>
            {
                o.AddDefaultPolicy(
                    b => b
                        .WithOrigins(
                            "http://localhost:3000",
                            "http://127.0.0.1:3000"
                        )
                        .AllowAnyHeader()
                        .AllowAnyMethod()
                        .AllowCredentials()
                );

                o.AddPolicy("AllowAllGet", b => b
                    .AllowAnyOrigin()
                    .AllowAnyHeader()
                    .WithMethods("OPTIONS", "GET"));
            })
            .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(o =>
            {
                o.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = configuration["Jwt:Issuer"],
                    ValidAudience = configuration["Jwt:Audience"],
                    IssuerSigningKey = new SymmetricSecurityKey(
                        Encoding.UTF8.GetBytes(configuration["Jwt:Key"]!)
                    )
                };
            });

        services
            .Configure<EmailConfiguration>(configuration.GetSection(EmailConfiguration.Section))
            .Configure<JwtConfiguration>(configuration.GetSection(JwtConfiguration.Section))
            .Configure<FrontendEndpointsConfiguration>(configuration.GetSection(FrontendEndpointsConfiguration.Section))
            .AddControllers();

        return services;
    }

    public static IServiceCollection AddSqliteWithIdentities(this IServiceCollection services)
    {
        services
            .AddIdentityCore<User>(o =>
            {
                o.User.RequireUniqueEmail = true;
                o.Password.RequireDigit = false;
                o.Password.RequireLowercase = false;
                o.Password.RequireUppercase = false;
                o.Password.RequireNonAlphanumeric = false;
                o.SignIn.RequireConfirmedEmail = true;
            })
            .AddEntityFrameworkStores<SportsContext>()
            .AddDefaultTokenProviders();

        return services.AddDbContext<SportsContext>();
    }

    public static IServiceCollection AddSwagger(this IServiceCollection services)
    {
        return services
            .AddEndpointsApiExplorer()
            .AddSwaggerGen();
    }

    public static IServiceCollection AddMappersWithValidators(this IServiceCollection services)
    {
        return services
            .AddAutoMapper(Assembly.GetAssembly(typeof(UserMapper)))
            .AddValidatorsFromAssemblyContaining<UserViewValidator>();
    }

    public static WebApplication ConfigureDevelopmentEnvironment(this WebApplication app)
    {
        if (!app.Environment.IsDevelopment())
        {
            return app;
        }

        app.UseSwagger();
        app.UseSwaggerUI();

        return app;
    }

    public static WebApplication ConfigureRestChain(this WebApplication app)
    {
        app
            .UseHttpsRedirection()
            .UseCors()
            .UseAuthentication()
            .UseAuthorization();

        app.MapControllers();

        return app;
    }

    public static async Task RunMigrations(this WebApplication app)
    {
        await using var context = new SportsContext();

        var logger = app.Services.GetService<ILogger<SportsContext>>();

        if ((await context.Database.GetPendingMigrationsAsync()).Any())
        {
            logger?.LogInformation("Database is about to be migrated to the latest version");

            await context.Database.MigrateAsync();

            logger?.LogInformation("Database is now up to date with all the migrations");
        }
        else
        {
            logger?.LogInformation("Database is up to date with all the migrations");
        }
    }
}