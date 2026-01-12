import "./App.css";
import { useArts } from "./hooks/use-arts";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { classNames } from "primereact/utils";
import {
  Paginator,
  PaginatorPageChangeEvent,
  PaginatorTemplate,
} from "primereact/paginator";
import { useState } from "react";
import { IArtsProps } from "./type";

function App() {
  const { arts, setPage } = useArts();
  const [selection, setSelection] = useState<IArtsProps["data"] | null>(null);
  const [first, setFirst] = useState<number>(0);
  // const [rows, setRows] = useState<number>(12);

  const onPageChange = (event: PaginatorPageChangeEvent) => {
    setFirst(event.first);
    // setRows(event.rows);

    setPage(event.page + 1);
  };

  const template: PaginatorTemplate = {
    layout: "PrevPageLink PageLinks NextPageLink ",
    PrevPageLink: (options) => {
      return (
        <button
          type="button"
          className={classNames(options.className)}
          onClick={options.onClick}
          disabled={options.disabled}
        >
          <span className="p-3">Previous</span>
        </button>
      );
    },
    NextPageLink: (options) => {
      return (
        <button
          type="button"
          className={classNames(options.className, "border-round")}
          onClick={options.onClick}
          disabled={options.disabled}
        >
          <span className="p-3">Next</span>
        </button>
      );
    },
    PageLinks: (options) => {
      return (
        <button
          type="button"
          className={options.className}
          onClick={options.onClick}
        >
          {options.page + 1}
        </button>
      );
    },
  };

  return (
    <section
      style={{
        width: "100%",
        height: "auto",
        flexGrow: 1,
      }}
    >
      {arts?.data && (
        <div>
          <DataTable
            value={arts?.data}
            rows={12}
            selection={selection!}
            // showGridlines
            showSelectAll
            selectionPageOnly
            onSelectionChange={(ev) => {
              setSelection(ev.value as IArtsProps["data"]);
            }}
            metaKeySelection={false}
            selectionMode={"checkbox"}
            tableStyle={{ minWidth: "100%" }}
            size="large"
            dataKey={"id"}
          >
            <Column
              selectionMode="multiple"
              headerStyle={{ width: "3rem" }}
            ></Column>
            <Column field="title" header="Title"></Column>
            <Column field="place_of_origin" header="Place Of Origin"></Column>
            <Column field="artist_title" header="Artist"></Column>
            <Column field="inscriptions" header="Inscriptions"></Column>
            <Column field="date_start" header="Start Date"></Column>
            <Column field="date_end" header="End Date"></Column>
          </DataTable>
          <div>
            {/* <span>Showing </span>
            <Paginator /> */}
            <Paginator
              first={first}
              rows={12}
              totalRecords={arts.pagination.total}
              // rowsPerPageOptions={[10, 20, 30]}
              template={template}
              // currentPageReportTemplate="{currentPage}"
              onPageChange={onPageChange}
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default App;
