using Microsoft.AspNetCore.Authentication.JwtBearer;
using JwtBearer117.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication("Bearer")
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = JwtService.GetValidationParameters();
    });
builder.Services.AddAuthorization();
builder.Services.AddSingleton<JwtService>();
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();
if (app.Environment.IsDevelopment()) { app.UseSwagger(); app.UseSwaggerUI(); }
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.MapGet("/public", () => "This is public");
app.MapGet("/protected", () => "This is protected").RequireAuthorization();
app.MapGet("/admin", () => "Admin only").RequireAuthorization("Admin");
app.Run();
