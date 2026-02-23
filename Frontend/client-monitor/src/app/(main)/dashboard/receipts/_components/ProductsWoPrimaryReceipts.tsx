import { useSessionStorage } from "@/hooks/useSessionStorage";
import { CollapsibleSectionState } from "../../_interfaces/collapsibleSectionState";
import { COLLAPSIBLE_SECTION_STORAGE_KEY } from "@/constants/design/storage-constants";
import { useCallback, useEffect } from "react";
import { DateRangePickerState } from "../../_interfaces/dateRangePickerState";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiReceiptsEndpoint,
  GetPaymentsWoPrimaryReceiptsEndpoint,
  GetProductsWoPrimaryReceiptsEndpoint,
} from "@/constants/endpoint-constants";
import { useDataLoader } from "@/hooks/useDataLoader";
import { CollapsibleDataSection } from "../../_components/collapsible-data-section";
import {
  PaymentsWoPrimaryReceiptsApiResponse,
  PaymentsWoPrimaryReceiptsConverter,
  PaymentsWoPrimaryReceiptsDto,
} from "../_interfaces/PaymentsWoPrimaryReceiptsApiResponse";
import { DataGridHeader } from "../../_components/data-grid-header";
import { DataGridBox } from "../../_components/data-grid-box";
import { Box, Text } from "@chakra-ui/react";
import { GridColumn } from "../../_interfaces/gridColumn";
import {
  ProductsWoPrimaryReceiptsApiResponse,
  ProductsWoPrimaryReceiptsConverter,
  ProductsWoPrimaryReceiptsDto,
} from "../_interfaces/ProductsWoPrimaryReceiptsApiResponse";

const SIMPLE_GRID = "180px 600px";
const COLUMN_GAP = "24px";
const PAYMENT_ROW_HEIGHT = 32;

const LONE_HEADERS: GridColumn[] = [
  { key: "paymentId", title: "ID платежа", width: "180px" },
  { key: "reason", title: "Причина", width: "600px" },
];

export default function ProductsWoPrimaryReceipts() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_ProductsWoPrimaryReceipts`,
      { isOpen: false, dateRangePickerState: null },
    );

  const fetchData = useCallback(
    async (isForced: boolean, dateRange: DateRangePickerState | null) => {
      if (!dateRange?.startDate || !dateRange?.endDate) return null;

      const response = await httpClient.get<
        ProductsWoPrimaryReceiptsApiResponse[]
      >(ApiReceiptsEndpoint + GetProductsWoPrimaryReceiptsEndpoint, {
        params: {
          StartDate: dateRange.startDate,
          EndDate: dateRange.endDate,
          IsForced: isForced,
        },
      });

      return response.data.map((item) =>
        new ProductsWoPrimaryReceiptsConverter(item).map(),
      );
    },
    [],
  );

  const {
    data: productsWoPrimaryReceipts,
    dataLoadState,
    refresh,
  } = useDataLoader<
    ProductsWoPrimaryReceiptsDto[] | null,
    [boolean, DateRangePickerState | null]
  >({
    fetcher: fetchData,
  });

  // грузим данные, только если секция открыта
  useEffect(() => {
    if (sectionState.isOpen && productsWoPrimaryReceipts === null) {
      refresh(false, sectionState.dateRangePickerState);
    }
  }, [sectionState, productsWoPrimaryReceipts, refresh]);

  const onRefresh = (updateDatePickerState: DateRangePickerState | null) => {
    refresh(true, updateDatePickerState);
  };

  // #region Рендер
  return (
    <CollapsibleDataSection
      title="Продукты без первичных чеков"
      dataLoadState={dataLoadState}
      tooltipText="Продукты, по которым не были сформированы первичные чеки или первичные чеки коррекции"
      emptyText="Нет продуктов без первичных чеков"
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
        {productsWoPrimaryReceipts?.map((item) => (
          <Box
            key={item.id}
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
            <Text>{item.id}</Text>
            <Text>{item.reason === null ? "—" : item.reason}</Text>
          </Box>
        ))}
      </DataGridBox>
    </CollapsibleDataSection>
  );
  // #endregion
}
