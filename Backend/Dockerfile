# См. статью по ссылке https://aka.ms/customizecontainer, чтобы узнать как настроить контейнер отладки и как Visual Studio использует этот Dockerfile для создания образов для ускорения отладки.

# Этот этап используется при запуске из VS в быстром режиме (по умолчанию для конфигурации отладки)
FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS base
USER $APP_UID
WORKDIR /app
EXPOSE 8080
EXPOSE 8081


# Этот этап используется для сборки проекта службы
FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
ARG BUILD_CONFIGURATION=Debug
WORKDIR /src
COPY ["Monitor.API/Monitor.API.csproj", "Monitor.API/"]
COPY ["Monitor.Core/Monitor.Core.csproj", "Monitor.Core/"]
COPY ["Monitor.Data/Monitor.Data.csproj", "Monitor.Data/"]
COPY ["Monitor.Domain/Monitor.Domain.csproj", "Monitor.Domain/"]
COPY ["Monitor.Common/Monitor.Common.csproj", "Monitor.Common/"]
RUN dotnet restore "./Monitor.API/Monitor.API.csproj"
COPY . .
WORKDIR "/src/Monitor.API"
RUN dotnet build "./Monitor.API.csproj" -c $BUILD_CONFIGURATION -o /app/build

# Этот этап используется для публикации проекта службы, который будет скопирован на последний этап
FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "./Monitor.API.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

# Этот этап используется в рабочей среде или при запуске из VS в обычном режиме (по умолчанию, когда конфигурация отладки не используется)
FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "Monitor.API.dll"]