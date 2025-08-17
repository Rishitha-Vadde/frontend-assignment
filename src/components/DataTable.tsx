import React, { useState } from "react";

interface Column<T> {
  key: keyof T;
  header: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

function DataTable<T extends { id: number | string }>({
  data,
  columns,
  loading,
  selectable,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortAsc, setSortAsc] = useState(true);

  const handleSort = (key: keyof T) => {
    setSortKey(key);
    setSortAsc(sortKey === key ? !sortAsc : true);
  };

  const sortedData = sortKey
    ? [...data].sort((a, b) =>
        a[sortKey]! > b[sortKey]!
          ? sortAsc
            ? 1
            : -1
          : sortAsc
          ? -1
          : 1
      )
    : data;

  const toggleRow = (row: T) => {
    let newSelected: T[];
    if (selectedRows.includes(row)) {
      newSelected = selectedRows.filter((r) => r !== row);
    } else {
      newSelected = [...selectedRows, row];
    }
    setSelectedRows(newSelected);
    onRowSelect?.(newSelected);
  };

  if (loading) {
    return <p className="p-4 text-gray-500">Loading...</p>;
  }

  if (data.length === 0) {
    return <p className="p-4 text-gray-500">No data available</p>;
  }

  return (
    <table className="min-w-full border border-gray-300">
      <thead>
        <tr className="bg-gray-100">
          {selectable && <th className="p-2">Select</th>}
          {columns.map((col) => (
            <th
              key={String(col.key)}
              className="p-2 cursor-pointer"
              onClick={() => handleSort(col.key)}
            >
              {col.header}
              {sortKey === col.key ? (sortAsc ? " 🔼" : " 🔽") : ""}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row) => (
          <tr key={String(row.id)} className="border-t">
            {selectable && (
              <td className="p-2 text-center">
                <input
                  type="checkbox"
                  checked={selectedRows.includes(row)}
                  onChange={() => toggleRow(row)}
                />
              </td>
            )}
            {columns.map((col) => (
              <td key={String(col.key)} className="p-2">
                {String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;
