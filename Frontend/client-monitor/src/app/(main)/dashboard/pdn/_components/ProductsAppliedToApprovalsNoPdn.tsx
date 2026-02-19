"use client";

import { useSessionStorage } from "@/hooks/useSessionStorage";
import { CollapsibleSectionState } from "../../_interfaces/collapsibleSectionState";
import { COLLAPSIBLE_SECTION_STORAGE_KEY } from "@/constants/design/storage-constants";
import { useDataLoader } from "@/hooks/useDataLoader";
import { DateRangePickerState } from "../../_interfaces/dateRangePickerState";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiPdnEndpoint,
  GetProductsAppliedToApprovalsWithoutPdnEndpoint,
} from "@/constants/endpoint-constants";
import { useCallback, useEffect } from "react";
import {
  ProductsAppliedToApprovalsWithoutPdnDto,
  ProductsAppliedToApprovalsWithoutPdnApiResponse,
  ProductsAppliedToApprovalsWithoutPdnConverter,
} from "../_interfaces/ProductsAppliedToApprovalsWithoutPdnRequestApiResponse";
import { CollapsibleDataSection } from "../../_components/collapsible-data-section";
import { DataGridHeader } from "../../_components/data-grid-header";
import { DataGridBox } from "../../_components/data-grid-box";
import { Box, Text } from "@chakra-ui/react";
import { GridColumn } from "../../_interfaces/gridColumn";
import { borderColor } from "@/constants/design/common-design-constants";

// #region Константы отображения
const SIMPLE_GRID = "180px 180px 180px 180px";
const COLUMN_GAP = "24px";
const PAYMENT_ROW_HEIGHT = 32;

const LONE_HEADERS: GridColumn[] = [
  { key: "productId", title: "ID продукта", width: "180px" },
  { key: "applicationId", title: "ID заявки", width: "180px" },
  { key: "productCreatedOn", title: "Создание продукта", width: "180px" },
  { key: "pdnRequestId", title: "ID запроса ПДН", width: "180px" },
];

// #endregion

export default function ProductsAppliedToApprovalsNoPdn() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_ProductsAppliedToApprovalsNoPdn`,
      { isOpen: false, dateRangePickerState: null },
    );

  const fetchData = useCallback(
    async (isForced: boolean, dateRange: DateRangePickerState | null) => {
      if (!dateRange?.startDate || !dateRange?.endDate) return [];

      const response = await httpClient.get<
        ProductsAppliedToApprovalsWithoutPdnApiResponse[]
      >(
        ApiPdnEndpoint + GetProductsAppliedToApprovalsWithoutPdnEndpoint,
        {
          params: {
            StartDate: dateRange.startDate,
            EndDate: dateRange.endDate,
            IsForced: isForced,
          },
        },
      );

      return response.data.map((item) =>
        new ProductsAppliedToApprovalsWithoutPdnConverter(item).map(),
      );
    },
    [],
  );

  const {
    data: productsWithApprovalsNoPdn,
    dataLoadState,
    refresh,
  } = useDataLoader<
    ProductsAppliedToApprovalsWithoutPdnDto[],
    [boolean, DateRangePickerState | null]
  >({
    fetcher: fetchData,
  });

  // грузим данные, только если секция открыта
  useEffect(() => {
    if (sectionState.isOpen && productsWithApprovalsNoPdn === null) {
      refresh(false, sectionState.dateRangePickerState);
    }
  }, [sectionState, productsWithApprovalsNoPdn, refresh]);

  const onRefresh = (updateDatePickerState: DateRangePickerState | null) => {
    refresh(true, updateDatePickerState);
  };

  // #region Рендер
  return (
    <CollapsibleDataSection
      title="Продукты без ПДН (Примененные к одобрениям)"
      dataLoadState={dataLoadState}
      tooltipText="Продукты, которые были применены к одобрениям, но по которым не был рассчитан ПДН"
      emptyText="Нет примененных продуктов без ПДН"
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
        {productsWithApprovalsNoPdn?.map((item) => (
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
            <Text>{item.pdnRequestId}</Text>
          </Box>
        ))}
      </DataGridBox>
    </CollapsibleDataSection>
  );
  // #endregion
}
