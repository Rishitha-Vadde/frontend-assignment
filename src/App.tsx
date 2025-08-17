import InputField from "./components/InputField";
import DataTable from "./components/DataTable";

const sampleData = [
  { id: 1, name: "Rishitha", email: "rishi@example.com" },
  { id: 2, name: "Anu", email: "anu@example.com" },
  { id: 3, name: "Teja", email: "teja@example.com" },
];

const columns = [
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
];

function App() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Components Demo</h1>

      {/* InputField Demo */}
      <div className="w-80 space-y-6">
        <InputField
          label="Name"
          placeholder="Enter your name"
          helperText="This is a helper text"
        />
        <InputField
          label="Email"
          placeholder="Enter your email"
          invalid
          errorMessage="Invalid email address"
        />
      </div>

      {/* DataTable Demo */}
      <DataTable data={sampleData} columns={columns} selectable />
    </div>
  );
}

export default App;