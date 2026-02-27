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
  ProductsAppliedToApprovalsWithoutPdnApiResponse,
  ProductsAppliedToApprovalsWithoutPdnConverter,
  ProductsAppliedToApprovalsWithoutPdnDataDto,
} from "../_interfaces/ProductsAppliedToApprovalsWithoutPdnRequestApiResponse";
import { CollapsibleDataSection } from "../../_components/collapsible-data-section";
import { DataGridHeader } from "../../_components/data-grid-header";
import { DataGridBox } from "../../_components/data-grid-box";
import { Text } from "@chakra-ui/react";
import { GridColumn } from "../../_interfaces/gridColumn";
import { GroupColumn } from "../../_interfaces/groupColumn";
import { DataGridRow } from "../../_components/data-grid-row";
import { aggregateByTimeStep } from "@/helpers/timeSeriesAggregator";
import { SectionViewMode } from "@/enums/SectionViewMode";
import { TimeStep } from "@/enums/TimeStep";

// #region Константы отображения
const OUTER_GRID = "180px 1fr";
const COLUMN_GAP = "24px";
const ROW_HEIGHT = 32;

const LONE_HEADERS: GridColumn[] = [
  { key: "count", title: "Количество", width: "180px" },
];

const GROUP_HEADERS: GridColumn[] = [
  { key: "productId", title: "ID продукта", width: "180px" },
  { key: "applicationId", title: "ID заявки", width: "180px" },
  { key: "productCreatedOn", title: "Создание продукта", width: "180px" },
  { key: "approvalId", title: "ID одобрения", width: "180px" },
];

const GROUP_COLUMNS: GroupColumn[] = [
  {
    key: "productId",
    title: "ID продукта",
    width: "160px",
    render: (p) => p.productId,
  },
  {
    key: "applicationId",
    title: "ID заявки",
    width: "200px",
    render: (p) => p.applicationId,
  },
  {
    key: "productCreatedOn",
    title: "Создание продукта",
    width: "160px",
    render: (p) =>
      p.productCreatedOn ? p.productCreatedOn.toLocaleDateString() : "—",
  },
  {
    key: "pdnRequestId",
    title: "ID запроса ПДН",
    width: "210px",
    render: (p) => p.pdnRequestId ?? "—",
  },
];

// #endregion

export default function ProductsAppliedToApprovalsNoPdn() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_ProductsAppliedToApprovalsNoPdn`,
      {
        isOpen: false,
        dateRangePickerState: null,
        viewMode: SectionViewMode.Table,
        timeStep: TimeStep.Day,
      },
    );

  const fetchData = useCallback(
    async (isForced: boolean, dateRange: DateRangePickerState | null) => {
      if (!dateRange?.startDate || !dateRange?.endDate) return null;

      const response =
        await httpClient.get<ProductsAppliedToApprovalsWithoutPdnApiResponse>(
          ApiPdnEndpoint + GetProductsAppliedToApprovalsWithoutPdnEndpoint,
          {
            params: {
              StartDate: dateRange.startDate,
              EndDate: dateRange.endDate,
              IsForced: isForced,
            },
          },
        );

      return new ProductsAppliedToApprovalsWithoutPdnConverter(
        response.data,
      ).map();
    },
    [],
  );

  const {
    data: productsWithApprovalsNoPdn,
    dataLoadState,
    refresh,
  } = useDataLoader<
    ProductsAppliedToApprovalsWithoutPdnDataDto | null,
    [boolean, DateRangePickerState | null]
  >({
    fetcher: fetchData,
    isEmpty: (data: ProductsAppliedToApprovalsWithoutPdnDataDto | null) =>
      data === null || data.count <= 0,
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

  const dateRange = sectionState.dateRangePickerState;
  const chartData =
    dateRange?.startDate && dateRange?.endDate
      ? aggregateByTimeStep({
          items: productsWithApprovalsNoPdn?.products ?? [],
          getDate: (p) => p.productCreatedOn,
          step: sectionState.timeStep || TimeStep.Day,
          rangeStart: new Date(dateRange.startDate),
          rangeEnd: new Date(dateRange.endDate),
        })
      : [];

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
      chartData={chartData}
    >
      <DataGridHeader
        loneHeaders={LONE_HEADERS}
        groupHeaders={GROUP_HEADERS}
        columnGap={COLUMN_GAP}
      />
      <DataGridBox>
        {productsWithApprovalsNoPdn && (
          <DataGridRow
            key={productsWithApprovalsNoPdn.count}
            loneValue={<Text>{productsWithApprovalsNoPdn.count}</Text>}
            groupItems={productsWithApprovalsNoPdn.products}
            groupColumns={GROUP_COLUMNS}
            outerGrid={OUTER_GRID}
            columnGap={COLUMN_GAP}
            rowHeight={ROW_HEIGHT}
            maxVisibleRows={6}
          />
        )}
      </DataGridBox>
    </CollapsibleDataSection>
  );
  // #endregion
}
