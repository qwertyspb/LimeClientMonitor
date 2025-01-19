using AutoMapper;
using Monitor.API.Models;
using Monitor.Domain.Requests.Dto;
using Monitor.Domain.Responses;

namespace Monitor.API.Mappers;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<FiscalEntitiesWoPrimaryReceiptsResponse, FiscalEntitiesWoPrimaryReceiptsApiResponse>();
        CreateMap<FiscalEntityWoReceiptDto, FiscalEntityWoReceiptApiDto>();
    }
}