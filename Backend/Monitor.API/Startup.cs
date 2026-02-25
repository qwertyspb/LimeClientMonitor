using FluentValidation;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Monitor.API.Mappers;
using Monitor.API.Middlewares;
using Monitor.API.Services;
using Monitor.Common.Constants;
using Monitor.Core;
using Monitor.Core.Factories;
using Monitor.Core.Interfaces;
using Monitor.Data;
using Monitor.Domain.Requests.Receipts;
using Monitor.Domain.Validators.Receipts;

namespace Monitor.API;

public class Startup(IConfiguration configuration)
{
    public IConfiguration Configuration = configuration;

    public void ConfigureServices(IServiceCollection services)
    {
        services.AddCors(opt => opt.AddPolicy("AllowFrontend",
            policy =>
            {
                var frontendHost = Configuration.GetConnectionString(AppConstants.FrontendConnectionString)
                                   ?? throw new InvalidOperationException("Не указан хост для frontend.");

                policy
                    .WithOrigins(frontendHost)
                    .AllowAnyHeader()
                    .AllowAnyMethod();
            }));

        services
            .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                const string keycloakSection = "Keycloak";
                var section = Configuration.GetSection(keycloakSection);

                options.RequireHttpsMetadata = Convert.ToBoolean(section["RequireHttpsMetadata"]);
                options.Authority = section["Authority"];
                options.Audience = section["Audience"];

                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateAudience = true,
                    ValidateIssuer = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = section["ValidIssuer"]
                };
            });

        services.AddAuthorization();

        services.AddScoped<HandlerContext>();

        services.AddScoped<IUnitOfWorkFactory>(_ =>
            new UnitOfWorkFactory(new UnitOfWorkFactoryOptionsBuilder()
                .AddDbContext<BorneoContext>()
                .Build()));

        services.AddStackExchangeRedisCache(opt =>
        {
            opt.Configuration = Configuration.GetConnectionString(AppConstants.RedisConnectionString);
            opt.InstanceName = "Monitor.API_";
        });

        services.AddValidatorsFromAssemblyContaining<FiscalEntitiesWoPrimaryReceiptsRequestValidator>();

        services.AddMediatR(cfg =>
        {
            cfg.RegisterServicesFromAssemblyContaining<FiscalEntitiesWoPrimaryReceiptsRequest>();
            cfg.AddOpenBehavior(typeof(ValidationPipelineBehavior<,>));
        });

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

        services.AddAutoMapper(x => x.AddProfile<MappingProfile>());

        services.AddSingleton<ResponseCacher>();
    }

    public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
    {
        app.UseHttpsRedirection();


        if (env.IsDevelopment())
        {
            app.UseDeveloperExceptionPage();
            app.UseSwagger();
            app.UseSwaggerUI(x =>
            {
                x.SwaggerEndpoint("/swagger/v1/swagger.json", "Monitor API v1");
                x.RoutePrefix = string.Empty;
            });

            // автодобавление заголовка подключения, чтобы упростить отладку из swagger
            app.UseMiddleware<ConnectionHeaderCheckMiddleware>();
        }

        app.UseRouting();

        app.UseCors("AllowFrontend");

        app.UseStaticFiles();

        app.UseAuthentication();
        app.UseAuthorization();

        app.UseEndpoints(endpoints =>
        {
            if (env.IsDevelopment())
                endpoints.MapOpenApi();

            endpoints.MapControllers();
        });
    }
}