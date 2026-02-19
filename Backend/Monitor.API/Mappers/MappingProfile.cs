using AutoMapper;
using Monitor.API.Models;
using Monitor.Domain.Responses;
using Monitor.Domain.Responses.Dto;
using Monitor.Domain.Responses.Payments;
using Monitor.Domain.Responses.Pdn;

namespace Monitor.API.Mappers;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<FiscalEntitiesWoPrimaryReceiptsResponse, FiscalEntitiesWoPrimaryReceiptsApiResponse>();
        CreateMap<FiscalEntityWoReceiptDto, FiscalEntityWoReceiptApiDto>();

        CreateMap<ProductsNotAppliedToApprovalsResponse, ProductsNotAppliedToApprovalsApiResponse>();

        CreateMap<DoubleSendPaymentsResponse, DoubleSendPaymentsApiResponse>();
        CreateMap<DoubleSendPaymentDto, DoubleSendPaymentApiDto>();

        CreateMap<ProductsAppliedToApprovalsWithoutPdnResponse, ProductsAppliedToApprovalsWithoutPdnApiResponse>();

        CreateMap<ProductsWithoutPdnResponse, ProductsWithoutPdnApiResponse>();
    }
}