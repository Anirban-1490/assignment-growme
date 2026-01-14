import "./App.css";
import { useArts } from "./hooks/use-arts";

import {
  PaginatorPageChangeEvent,
  PaginatorTemplate,
} from "primereact/paginator";

import { Table } from "./components/table";
import { classNames } from "primereact/utils";
import { useState } from "react";

function App() {
  const { arts, setPage, loading, page, setLoading } = useArts();
  const [first, setFirst] = useState<number>(0);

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
  const onPageChange = (event: PaginatorPageChangeEvent) => {
    setFirst(event.first);
    setPage(event.page + 1);
    setLoading(true);
  };
  return (
    <Table
      first={first}
      template={template}
      loading={loading}
      arts={arts}
      page={page}
      onPageChange={onPageChange}
    />
  );
}

export default App;
