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
  ProductsNotAppliedToApprovalsDataDto,
} from "../_interfaces/ProductsNotAppliedToApprovalsApiResponse";
import {
  ApiPdnEndpoint,
  GetProductsNotAppliedToApprovalsEndpoint,
} from "@/constants/endpoint-constants";
import { useDataLoader } from "@/hooks/useDataLoader";
import { CollapsibleDataSection } from "../../_components/collapsible-data-section";
import { DataGridHeader } from "../../_components/data-grid-header";
import { DataGridBox } from "../../_components/data-grid-box";
import { Text } from "@chakra-ui/react";
import { DataGridRow } from "../../_components/data-grid-row";
import { GroupColumn } from "../../_interfaces/groupColumn";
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
    key: "approvalId",
    title: "ID одобрения",
    width: "210px",
    render: (p) => p.approvalId ?? "—",
  },
];

// #endregion

export default function ProductsNotAppliedToApprovals() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_ProductsNotAppliedToApprovals`,
      {
        isOpen: false,
        dateRangePickerState: null,
        timeStep: TimeStep.Day,
        viewMode: SectionViewMode.Table,
      },
    );

  const fetchData = useCallback(
    async (isForced: boolean, dateRange: DateRangePickerState | null) => {
      if (!dateRange?.startDate || !dateRange?.endDate) return null;

      const response =
        await httpClient.get<ProductsNotAppliedToApprovalsApiResponse>(
          ApiPdnEndpoint + GetProductsNotAppliedToApprovalsEndpoint,
          {
            params: {
              StartDate: dateRange.startDate,
              EndDate: dateRange.endDate,
              IsForced: isForced,
            },
          },
        );

      return new ProductsNotAppliedToApprovalsConverter(response.data).map();
    },
    [],
  );

  const {
    data: productsNotAppliedToApprovals,
    dataLoadState,
    refresh,
  } = useDataLoader<
    ProductsNotAppliedToApprovalsDataDto | null,
    [boolean, DateRangePickerState | null]
  >({
    fetcher: fetchData,
    isEmpty: (data: ProductsNotAppliedToApprovalsDataDto | null) =>
      data === null || data.count <= 0,
  });

  // грузим данные, только если секция открыта
  useEffect(() => {
    if (sectionState.isOpen && productsNotAppliedToApprovals === null) {
      refresh(false, sectionState.dateRangePickerState);
    }
  }, [sectionState, productsNotAppliedToApprovals, refresh]);

  const onRefresh = (updateDatePickerState: DateRangePickerState | null) => {
    refresh(true, updateDatePickerState);
  };

  const dateRange = sectionState.dateRangePickerState;
  const chartData =
    dateRange?.startDate && dateRange?.endDate
      ? aggregateByTimeStep({
          items: productsNotAppliedToApprovals?.products ?? [],
          getDate: (p) => p.productCreatedOn,
          step: sectionState.timeStep || TimeStep.Day,
          rangeStart: new Date(dateRange.startDate),
          rangeEnd: new Date(dateRange.endDate),
        })
      : [];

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
      chartData={chartData}
    >
      <DataGridHeader
        loneHeaders={LONE_HEADERS}
        groupHeaders={GROUP_HEADERS}
        columnGap={COLUMN_GAP}
      />
      <DataGridBox>
        {productsNotAppliedToApprovals && (
          <DataGridRow
            key={productsNotAppliedToApprovals.count}
            loneValue={<Text>{productsNotAppliedToApprovals.count}</Text>}
            groupItems={productsNotAppliedToApprovals.products}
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
