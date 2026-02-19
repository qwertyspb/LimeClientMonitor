import { useSessionStorage } from "@/hooks/useSessionStorage";
import { GridColumn } from "../../_interfaces/gridColumn";
import { CollapsibleSectionState } from "../../_interfaces/collapsibleSectionState";
import { COLLAPSIBLE_SECTION_STORAGE_KEY } from "@/constants/design/storage-constants";
import { useCallback, useEffect } from "react";
import { DateRangePickerState } from "../../_interfaces/dateRangePickerState";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiPdnEndpoint,
  GetProductsWithoutPdnEndpoint,
} from "@/constants/endpoint-constants";
import { useDataLoader } from "@/hooks/useDataLoader";
import { CollapsibleDataSection } from "../../_components/collapsible-data-section";
import { DataGridHeader } from "../../_components/data-grid-header";
import { DataGridBox } from "../../_components/data-grid-box";
import { DataGridRow } from "../../_components/data-grid-row";
import { GroupColumn } from "../../_interfaces/groupColumn";
import { Text } from "@chakra-ui/react";
import {
  ProductsWithoutPdnApiResponse,
  ProductsWithoutPdnConverter,
  ProductsWithoutPdnDto,
} from "../_interfaces/ProductsWithoutPdnApiResponse";
import { PoundSterling } from "lucide-react";

// #region Константы отображения
const OUTER_GRID = "180px 1fr";
const COLUMN_GAP = "24px";
const PAYMENT_ROW_HEIGHT = 32;

const LONE_HEADERS: GridColumn[] = [
  { key: "count", title: "Количество", width: "180px" },
];

const GROUP_HEADERS: GridColumn[] = [
  {
    key: "productId",
    title: "ID продукта",
    width: "160px",
  },
];

const GROUP_COLUMNS: GroupColumn[] = [
  {
    key: "productId",
    title: "ID продукта",
    width: "150px",
    render: (p) => p,
  },
];

// #endregion

export default function ProductsWithoutPdn() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_ProductsWithoutPdn`,
      { isOpen: false, dateRangePickerState: null },
    );

  const fetchData = useCallback(
    async (isForced: boolean, dateRange: DateRangePickerState | null) => {
      if (!dateRange?.startDate || !dateRange?.endDate) return null;

      const response = await httpClient.get<ProductsWithoutPdnApiResponse>(
        ApiPdnEndpoint + GetProductsWithoutPdnEndpoint,
        {
          params: {
            StartDate: dateRange.startDate,
            EndDate: dateRange.endDate,
            IsForced: isForced,
          },
        },
      );

      return new ProductsWithoutPdnConverter(response.data).map();
    },
    [],
  );

  const {
    data: productsWithoutPdn,
    dataLoadState,
    refresh,
  } = useDataLoader<
    ProductsWithoutPdnDto | null,
    [boolean, DateRangePickerState | null]
  >({
    fetcher: fetchData,
    isEmpty: (data: ProductsWithoutPdnDto | null) =>
      data === null || data.count <= 0,
  });

  // грузим данные, только если секция открыта
  useEffect(() => {
    if (sectionState.isOpen && productsWithoutPdn === null) {
      refresh(false, sectionState.dateRangePickerState);
    }
  }, [sectionState, productsWithoutPdn, refresh]);

  const onRefresh = (updateDatePickerState: DateRangePickerState | null) => {
    refresh(true, updateDatePickerState);
  };

  // #region Рендер
  return (
    <CollapsibleDataSection
      title="Продукты без ПДН (Все)"
      dataLoadState={dataLoadState}
      tooltipText="Продукты, по которым не был рассчитан ПДН"
      emptyText="Нет продуктов без ПДН"
      errorText="Не удалось загрузить данные"
      onRefresh={onRefresh}
      sectionState={sectionState}
      setSectionState={(s) => setSectionState(s)}
    >
      <DataGridHeader
        loneHeaders={LONE_HEADERS}
        groupHeaders={GROUP_HEADERS}
        columnGap={COLUMN_GAP}
      />
      <DataGridBox>
        {productsWithoutPdn && (
          <DataGridRow
            key={productsWithoutPdn!.count}
            loneValue={<Text>{productsWithoutPdn.count}</Text>}
            groupItems={productsWithoutPdn.productIds}
            groupColumns={GROUP_COLUMNS}
            outerGrid={OUTER_GRID}
            columnGap={COLUMN_GAP}
            rowHeight={PAYMENT_ROW_HEIGHT}
            visibleRows={2}
          />
        )}
      </DataGridBox>
    </CollapsibleDataSection>
  );
  // #endregion
}
