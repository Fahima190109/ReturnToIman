using MyProject.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();

// Infrastructure লেয়ার (PostgreSQL + EF Core)
builder.Services.AddInfrastructure(builder.Configuration);

// Angular (http://localhost:4200) থেকে API কল করার অনুমতি
builder.Services.AddCors(options =>
{
    options.AddPolicy("AngularClient", policy =>
        policy.WithOrigins("http://localhost:4200")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("AngularClient");

// Angular থেকে কানেকশন টেস্ট করার জন্য
app.MapGet("/api/ping", () => new { message = "API চলছে" });

app.Run();
