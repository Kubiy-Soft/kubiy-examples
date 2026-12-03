// Kubiy define ASPNETCORE_URLS con el puerto de la app: no fijes el puerto aquí.
var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => Results.Json(new
{
    mensaje = "Hola desde Kubiy",
    runtime = "dotnet",
    version = System.Runtime.InteropServices.RuntimeInformation.FrameworkDescription,
}));

app.MapGet("/health", () => Results.Json(new { status = "ok" }));

app.Run();
