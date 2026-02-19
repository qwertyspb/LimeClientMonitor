import { useSessionStorage } from "@/hooks/useSessionStorage";
import { GridColumn } from "../../_interfaces/gridColumn";
import { CollapsibleSectionState } from "../../_interfaces/collapsibleSectionState";
import { COLLAPSIBLE_SECTION_STORAGE_KEY } from "@/constants/design/storage-constants";
import { useCallback, useEffect } from "react";
import { DateRangePickerState } from "../../_interfaces/dateRangePickerState";
import { httpClient } from "@/httpClients/httpClient";
import {
  ProductsNotAppliedToApprovalsApiResponse,
  ProductsNotAppliedToApprovalsConverter,
  ProductsNotAppliedToApprovalsDto,
} from "../_interfaces/ProductsNotAppliedToApprovalsApiResponse";
import {
  ApiPdnEndpoint,
  GetProductsNotAppliedToApprovalsEndpoint,
} from "@/constants/endpoint-constants";
import { useDataLoader } from "@/hooks/useDataLoader";
import { CollapsibleDataSection } from "../../_components/collapsible-data-section";
import { DataGridHeader } from "../../_components/data-grid-header";
import { DataGridBox } from "../../_components/data-grid-box";
import { Box, Text } from "@chakra-ui/react";

// #region Константы отображения
const SIMPLE_GRID = "180px 180px 180px 180px";
const COLUMN_GAP = "24px";
const PAYMENT_ROW_HEIGHT = 32;

const LONE_HEADERS: GridColumn[] = [
  { key: "productId", title: "ID продукта", width: "180px" },
  { key: "applicationId", title: "ID заявки", width: "180px" },
  { key: "productCreatedOn", title: "Создание продукта", width: "180px" },
  { key: "approvalId", title: "ID одобрения", width: "180px" },
];

// #endregion

export default function ProductsNotAppliedToApprovals() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_ProductsNotAppliedToApprovals`,
      { isOpen: false, dateRangePickerState: null },
    );

  const fetchData = useCallback(
    async (isForced: boolean, dateRange: DateRangePickerState | null) => {
      if (!dateRange?.startDate || !dateRange?.endDate) return [];

      const response = await httpClient.get<
        ProductsNotAppliedToApprovalsApiResponse[]
      >(ApiPdnEndpoint + GetProductsNotAppliedToApprovalsEndpoint, {
        params: {
          StartDate: dateRange.startDate,
          EndDate: dateRange.endDate,
          IsForced: isForced,
        },
      });

      return response.data.map((item) =>
        new ProductsNotAppliedToApprovalsConverter(item).map(),
      );
    },
    [],
  );

  const {
    data: productsWithApprovalsNoRequest,
    dataLoadState,
    refresh,
  } = useDataLoader<
    ProductsNotAppliedToApprovalsDto[],
    [boolean, DateRangePickerState | null]
  >({
    fetcher: fetchData,
  });

  // грузим данные, только если секция открыта
  useEffect(() => {
    if (sectionState.isOpen && productsWithApprovalsNoRequest === null) {
      refresh(false, sectionState.dateRangePickerState);
    }
  }, [sectionState, productsWithApprovalsNoRequest, refresh]);

  const onRefresh = (updateDatePickerState: DateRangePickerState | null) => {
    refresh(true, updateDatePickerState);
  };

  // #region Рендер
  return (
    <CollapsibleDataSection
      title="Продукты без ПДН (Непримененные к одобрениям)"
      dataLoadState={dataLoadState}
      tooltipText="Продукты, которые не были применены к одобрениям, и по которым не был рассчитан ПДН"
      emptyText="Нет непримененных продуктов без ПДН"
      errorText="Не удалось загрузить данные"
      onRefresh={onRefresh}
      sectionState={sectionState}
      setSectionState={(s) => setSectionState(s)}
    >
      <DataGridHeader
        loneHeaders={LONE_HEADERS}
        groupHeaders={[]}
        columnGap={COLUMN_GAP}
      />
      <DataGridBox>
        {productsWithApprovalsNoRequest?.map((item) => (
          <Box
            key={item.productId}
            display="grid"
            gridTemplateColumns={SIMPLE_GRID}
            columnGap={COLUMN_GAP}
            alignItems="center"
            justifyItems="center"
            textAlign="center"
            minH={`${PAYMENT_ROW_HEIGHT}px`}
            mb={2}
            borderBottom="1px solid"
            borderColor="gray.600"
            _last={{ borderBottom: "none" }}
            pb={2}
          >
            <Text>{item.productId}</Text>
            <Text>{item.applicationId}</Text>
            <Text>{new Date(item.productCreatedOn).toLocaleDateString()}</Text>
            <Text>{item.approvalId}</Text>
          </Box>
        ))}
      </DataGridBox>
    </CollapsibleDataSection>
  );
  // #endregion
}
