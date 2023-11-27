using Microsoft.EntityFrameworkCore;
using AppContext = sports_complex_DOMAIN.AppContext;

namespace sports_complex_API;

public static class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        // Services
        builder.Services.AddDbContext<AppContext>();
        builder.Services.AddControllers();

        // Swagger/OpenAPI
        builder.Services
            .AddEndpointsApiExplorer()
            .AddSwaggerGen();

        var app = builder.Build();

        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        app.UseHttpsRedirection();
        app.UseAuthorization();
        app.MapControllers();

        app.Run();
    }
}