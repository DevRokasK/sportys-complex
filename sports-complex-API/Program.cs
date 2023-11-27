using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using sports_complex_DOMAIN.Entities;
using AppContext = sports_complex_DOMAIN.AppContext;

namespace sports_complex_API;

public static class Program
{
    public static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        // Services
        builder.Services
            .AddIdentity<User, IdentityRole<int>>(options =>
            {
                options.User.RequireUniqueEmail = true;
                options.Password.RequireDigit = false;
                options.Password.RequireLowercase = false;
                options.SignIn.RequireConfirmedEmail = true;
            })
            .AddEntityFrameworkStores<AppContext>();

        builder.Services
            .AddDbContext<AppContext>()
            .AddControllers();

        // Swagger/OpenAPI
        builder.Services
            .AddEndpointsApiExplorer()
            .AddSwaggerGen();

        var app = builder.Build();

        // Run migrations
        await using (var context = new AppContext())
        {
            var logger = app.Services.GetService<ILogger<AppContext>>();

            if ((await context.Database.GetPendingMigrationsAsync()).Any())
            {
                logger.LogInformation("Database is about to be migrated to the latest version");

                await context.Database.MigrateAsync();

                logger.LogInformation("Database is now up to date with all the migrations");
            }
            else
            {
                logger.LogInformation("Database is up to date with all the migrations");
            }
        }

        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        app.UseHttpsRedirection();
        app.UseAuthorization();
        app.MapControllers();

        await app.RunAsync();
    }
}