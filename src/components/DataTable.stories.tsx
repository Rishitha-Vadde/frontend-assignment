import type { Meta, StoryObj } from "@storybook/react";
import DataTable from "./DataTable";

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  args: {
    columns: ["Name", "Email"],
    data: [
      { Name: "Rishitha", Email: "rishi@example.com" },
      { Name: "Anu", Email: "anu@example.com" },
      { Name: "Teja", Email: "teja@example.com" },
    ],
  },
};