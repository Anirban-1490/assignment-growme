import { useEffect, useRef, useState } from "react";
import { Art, IArtsProps } from "../type";
import {
  DataTable,
  DataTableSelectionMultipleChangeEvent,
} from "primereact/datatable";
import { Column, ColumnFilterMetaDataWithConstraint } from "primereact/column";
import {
  Paginator,
  PaginatorPageChangeEvent,
  PaginatorTemplate,
} from "primereact/paginator";

import { CheckboxChangeEvent } from "primereact/checkbox";
import { getMapAllValuesLength } from "../utils/get-values-map";

const ROW = 12 as const;

interface ITableProps {
  arts?: IArtsProps;
  loading: boolean;
  first: number;
  template: PaginatorTemplate;
  onPageChange: (event: PaginatorPageChangeEvent) => void;
  page: number;
}

export function Table({
  arts,
  loading,
  template,
  page,
  onPageChange,
  first,
}: ITableProps) {
  const [selection, setSelection] = useState<Map<number, number[]>>(new Map());
  const [customSelectionCount, setCustomSelectionCount] = useState<number>(0);

  const extra = useRef<number>(0);

  const newSelection = selection
    .get(page)
    ?.map((id) => {
      return arts?.data.find((art) => art.id == id);
    })
    .filter(Boolean) as Art[];
  const allMapValuesLength = getMapAllValuesLength(selection);

  useEffect(() => {
    if (!arts?.data) return;

    if (extra.current) {
      const extraSelection = arts.data
        .slice(0, extra.current)
        .map((art) => art.id);

      setSelection((prev) => new Map(prev.set(page, extraSelection)));
      extra.current = extra.current - extraSelection.length;
      if (extra.current == 0) {
        setCustomSelectionCount(0);
      }
    }
  }, [arts?.data]);

  const onSelectionChange = (
    ev: DataTableSelectionMultipleChangeEvent<Art[]>
  ) => {
    const isChecked = (
      ev.originalEvent.target as unknown as CheckboxChangeEvent
    ).checked;
    const newIds = ev.value.map((art) => art.id);

    if (!isChecked) {
      //* a unchecked event triggered , put the newIds in the seelction state

      setSelection((prev) => {
        return new Map(prev.set(page, newIds));
      });
    }

    setSelection((prev) => {
      const set = new Set(newIds);

      const currentValue = new Map(prev.set(page, Array.from(set)));
      return currentValue;
    });
  };

  return (
    <section
      style={{
        width: "100%",
        height: "auto",
        flexGrow: 1,
      }}
    >
      <p>
        Selected:{" "}
        {customSelectionCount
          ? customSelectionCount - (ROW - allMapValuesLength)
          : allMapValuesLength}{" "}
        rows
      </p>
      {arts?.data && (
        <div>
          <DataTable
            value={arts?.data}
            rows={ROW}
            selection={newSelection}
            showSelectAll
            selectionPageOnly
            onSelectionChange={onSelectionChange}
            metaKeySelection={false}
            selectionMode={"checkbox"}
            tableStyle={{ minWidth: "100%" }}
            size="large"
            dataKey={"id"}
            loading={loading}
            onFilter={() => {
              return;
            }}
            filterIcon={<div>∨</div>}
          >
            <Column
              filter
              selectionMode="multiple"
              headerStyle={{ width: "3rem" }}
              showAddButton={false}
              showClearButton={false}
              showFilterMatchModes={false}
              showFilterMenuOptions={false}
              filterPlaceholder="e.g, 20"
              filterType={"number"}
              filterHeader={
                <div className="filter_custome__header">
                  <h4>Select multiple rows</h4>
                  <p>Enter number of rows to select across all pages</p>
                </div>
              }
              onFilterApplyClick={(ev) => {
                const constraints =
                  ev.constraints as unknown as ColumnFilterMetaDataWithConstraint;

                //* this will give the value from the filter number field
                const selectCount = constraints.constraints[0].value as number;
                setCustomSelectionCount(selectCount);
                const selectRows = arts.data
                  .slice(0, selectCount)
                  .map((art) => art.id);
                setSelection((prev) => {
                  const set = new Set(selectRows);

                  const currentValue = new Map(prev.set(page, Array.from(set)));
                  return currentValue;
                });
                extra.current = selectCount - selectRows.length;
              }}
              filterMenuClassName="custom__filter"
            />
            <Column field="title" header="Title" />
            <Column field="place_of_origin" header="Place Of Origin" />
            <Column field="artist_title" header="Artist" />
            <Column field="inscriptions" header="Inscriptions" />
            <Column field="date_start" header="Start Date" />
            <Column field="date_end" header="End Date" />
          </DataTable>
          <div>
            <Paginator
              first={first}
              rows={ROW}
              totalRecords={arts.pagination.total}
              template={template}
              onPageChange={onPageChange}
            />
          </div>
        </div>
      )}
    </section>
  );
}
