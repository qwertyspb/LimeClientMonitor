using Microsoft.EntityFrameworkCore;
using Monitor.Constants;
using Monitor.Data;

namespace Monitor.API;

public class Startup
{
    public IConfiguration Configuration;

    public Startup(IConfiguration configuration)
    {
        Configuration = configuration;
    }

    public void ConfigureServices(IServiceCollection services)
    {
        services.AddDbContext<BorneoContext>(options =>
            options.UseSqlServer(Configuration.GetConnectionString(AppConstants.DatabaseConnectionString)));

        services.AddStackExchangeRedisCache(opt =>
        {
            opt.Configuration = Configuration.GetConnectionString(AppConstants.RedisConnectionString);
            opt.InstanceName = "Monitor";
        });

        //services.AddMediatR(cfg => cfg.RegisterServicesFromAssemblyContaining<exmapleOfRequest>());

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