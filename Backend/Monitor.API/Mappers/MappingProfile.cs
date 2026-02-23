using AutoMapper;
using Monitor.API.Models;
using Monitor.Domain.Responses.Payments;
using Monitor.Domain.Responses.Pdn;
using Monitor.Domain.Responses.Pdn.Dto;
using Monitor.Domain.Responses.Receipts;

namespace Monitor.API.Mappers;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<FiscalEntitiesWoPrimaryReceiptsResponse, PaymentsWoPrimaryReceiptsApiResponse>();
        CreateMap<FiscalEntitiesWoPrimaryReceiptsResponse, ProductsWoPrimaryReceiptsApiResponse>();

        CreateMap<ProductsNotAppliedToApprovalsResponse, ProductsNotAppliedToApprovalsApiResponse>();
        CreateMap<ProductNotAppliedToApprovalDto, ProductNotAppliedToApprovalApiDto>();

        CreateMap<DoubleSendPaymentsResponse, DoubleSendPaymentsApiResponse>();
        CreateMap<DoubleSendPaymentDto, DoubleSendPaymentApiDto>();

        CreateMap<ProductsAppliedToApprovalsWithoutPdnResponse, ProductsAppliedToApprovalsWithoutPdnApiResponse>();
        CreateMap<ProductAppliedToApprovalWithoutPdnDto, ProductAppliedToApprovalWithoutPdnApiDto>();

        CreateMap<ProductsWithoutPdnResponse, ProductsWithoutPdnApiResponse>();
    }
}