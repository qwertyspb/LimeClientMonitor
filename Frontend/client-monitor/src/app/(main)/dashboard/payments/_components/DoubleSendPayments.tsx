"use client";

import { Text } from "@chakra-ui/react";
import { useCallback, useEffect } from "react";
import {
  DoubleSendPaymentsApiResponse,
  DoubleSendPaymentsConverter,
  DoubleSendPaymentsDataDto,
} from "../_interfaces/DoubleSendPaymentsApiResponse";
import { httpClient } from "@/httpClients/httpClient";
import {
  ApiPaymentsEndpoint,
  GetDoubleSendPaymentsEndpoint,
} from "@/constants/endpoint-constants";
import { CollapsibleDataSection } from "../../_components/collapsible-data-section";
import { getCounterpartyTypeLabel } from "@/enums/CounterpartyType";
import { getPaymentWayTypeLabel } from "@/enums/PaymentWayType";
import { DataGridHeader } from "../../_components/data-grid-header";
import { GridColumn } from "../../_interfaces/gridColumn";
import { GroupColumn } from "../../_interfaces/groupColumn";
import { DataGridRow } from "../../_components/data-grid-row";
import { DataGridBox } from "../../_components/data-grid-box";
import { useSessionStorage } from "@/hooks/useSessionStorage";
import { COLLAPSIBLE_SECTION_STORAGE_KEY } from "@/constants/design/storage-constants";
import { CollapsibleSectionState } from "../../_interfaces/collapsibleSectionState";
import { useDataLoader } from "@/hooks/useDataLoader";
import { DateRangePickerState } from "../../_interfaces/dateRangePickerState";

// #region Константы отображения
const OUTER_GRID = "180px 1fr";
const COLUMN_GAP = "24px";
const PAYMENT_ROW_HEIGHT = 32;

const LONE_HEADERS: GridColumn[] = [
  { key: "contract", title: "№ договора", width: "180px" },
];

const GROUP_HEADERS: GridColumn[] = [
  {
    key: "paymentId",
    title: "ID платежа",
    width: "160px",
  },
  {
    key: "date",
    title: "Дата",
    width: "150px",
  },
  {
    key: "way",
    title: "Канал",
    width: "150px",
  },
  {
    key: "counterparty",
    title: "Инициатор",
    width: "150px",
  },
];

const GROUP_COLUMNS: GroupColumn[] = [
  {
    key: "paymentId",
    title: "ID платежа",
    width: "150px",
    render: (p) => p.paymentId,
  },
  {
    key: "date",
    title: "Дата",
    width: "150px",
    render: (p) => (p.processedOn ? p.processedOn.toLocaleDateString() : "—"),
  },
  {
    key: "way",
    title: "Канал",
    width: "150px",
    render: (p) => getPaymentWayTypeLabel(p.paymentWayType),
  },
  {
    key: "counterparty",
    title: "Инициатор",
    width: "150px",
    render: (p) => getCounterpartyTypeLabel(p.counterpartyType),
  },
];

// #endregion

export default function DoubleSendPayments() {
  const [sectionState, setSectionState] =
    useSessionStorage<CollapsibleSectionState>(
      `${COLLAPSIBLE_SECTION_STORAGE_KEY}_DoubleSendPayments`,
      { isOpen: false, dateRangePickerState: null },
    );

  const fetchData = useCallback(
    async (isForced: boolean, dateRange: DateRangePickerState | null) => {
      if (!dateRange?.startDate || !dateRange?.endDate) return [];

      const response = await httpClient.get<DoubleSendPaymentsApiResponse[]>(
        ApiPaymentsEndpoint + GetDoubleSendPaymentsEndpoint,
        {
          params: {
            StartDate: dateRange.startDate,
            EndDate: dateRange.endDate,
            IsForced: isForced,
          },
        },
      );

      return response.data.map((item) =>
        new DoubleSendPaymentsConverter(item).map(),
      );
    },
    [],
  );

  const {
    data: doubleSendPayments,
    dataLoadState,
    refresh,
  } = useDataLoader<
    DoubleSendPaymentsDataDto[],
    [boolean, DateRangePickerState | null]
  >({
    fetcher: fetchData,
  });

  // грузим данные, только если секция открыта
  useEffect(() => {
    if (sectionState.isOpen && doubleSendPayments === null) {
      refresh(false, sectionState.dateRangePickerState);
    }
  }, [sectionState, doubleSendPayments, refresh]);

  const onRefresh = (updateDatePickerState: DateRangePickerState | null) => {
    refresh(true, updateDatePickerState);
  };

  // #region Рендер
  return (
    <CollapsibleDataSection
      title="Дубли платежей выдачи"
      dataLoadState={dataLoadState}
      tooltipText="Успешные платежи выдачи средств, проведенные по одному номеру договора более одного раза"
      emptyText="Нет задвоенных платежей выдачи"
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
        {doubleSendPayments?.map((item) => (
          <DataGridRow
            key={item.contractNumber}
            loneValue={<Text>{item.contractNumber}</Text>}
            groupItems={item.payments}
            groupColumns={GROUP_COLUMNS}
            outerGrid={OUTER_GRID}
            columnGap={COLUMN_GAP}
            rowHeight={PAYMENT_ROW_HEIGHT}
            maxVisibleRows={6}
          />
        ))}
      </DataGridBox>
    </CollapsibleDataSection>
  );
  // #endregion
}
