using Monitor.Constants;
using Monitor.Core;
using Monitor.Core.Factories;
using Monitor.Core.Interfaces;
using Monitor.Data;
using Monitor.Domain;

namespace Monitor.API;

public class Startup(IConfiguration configuration)
{
    public IConfiguration Configuration = configuration;

    public void ConfigureServices(IServiceCollection services)
    {
        services.AddScoped<HandlerContext>();

        services.AddScoped<IUnitOfWorkFactory>(_ =>
            new UnitOfWorkFactory(new UnitOfWorkFactoryOptionsBuilder()
                .AddDbContext<BorneoContext>()
                .Build()));

        services.AddStackExchangeRedisCache(opt =>
        {
            var redisSettings = Configuration.GetSection("Redis");

            opt.Configuration = redisSettings[AppConstants.RedisConnectionString];
            opt.InstanceName = redisSettings[AppConstants.RedisInstanceName];
        });

        services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<TestRequest>());

        services.AddControllers();
        services.AddOpenApi();

        services.AddSwaggerGen(c =>
        {
            c.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
            {
                Title = "Monitor API",
                Version = "v1"
            });
        });
    }

    public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
    {
        app.UseHttpsRedirection();

        app.UseAuthorization();

        if (env.IsDevelopment())
        {
            app.UseDeveloperExceptionPage();
            app.UseSwagger();
            app.UseSwaggerUI(x =>
            {
                x.SwaggerEndpoint("/swagger/v1/swagger.json", "Monitor API v1");
                x.RoutePrefix = string.Empty;
            });
        }

        app.UseRouting();
        
        app.UseStaticFiles();
        app.UseAuthorization();

        app.UseEndpoints(endpoints =>
        {
            if (env.IsDevelopment())
                endpoints.MapOpenApi();

            endpoints.MapControllers();
        });
    }
}