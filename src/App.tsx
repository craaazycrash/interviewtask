import { useState } from "react";
import { InputField } from "./Components/Inputfield"; // ✅ lowercase "components"
import { DataTable } from "./Components/DataTable";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

function App() {
  // form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // table data
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "Ashwin", email: "ashwin@example.com", password: "secret123" },
    { id: 2, name: "Priya", email: "priya@example.com", password: "mypassword" },
  ]);

  // column definitions
  const columns = [
    { key: "name", title: "Name", dataIndex: "name" as const, sortable: true },
    { key: "email", title: "Email", dataIndex: "email" as const, sortable: true },
    { key: "password", title: "Password", dataIndex: "password" as const },
  ];

  // add new user
  const addUser = () => {
    if (name && email.includes("@") && password) {
      setUsers([
        ...users,
        {
          id: users.length + 1,
          name,
          email,
          password,
        },
      ]);
      setName("");
      setEmail("");
      setPassword("");
    }
  };

  return (

    
    <div className="p-6 flex flex-col gap-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">User Form</h1>
      {/* <h1 className="text-3xl font-bold text-blue-600">Hello Tailwind!</h1> */}
      {/* <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">
        Tailwind Works 🎉
      </h1>
    </div> */}


      {/* Name */}
      <InputField
        label="Name"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        variant="outlined"
        size="md"
        showClear
      />

      {/* Email */}
      <InputField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        helperText="We will not share your email"
        invalid={!email.includes("@") && email.length > 0}
        errorMessage="Invalid email format"
        variant="outlined"
        size="md"
        showClear
      />

      {/* Password */}
      <InputField
        label="Password"
        placeholder="Enter your password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        variant="outlined"
        size="md"
      />

      {/* Submit button */}
      <button
        onClick={addUser}
        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md"
      >
        Add User
      </button>

      {/* DataTable */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Users List</h2>
        <DataTable<User>
          data={users}
          columns={columns}
          selectable
          loading={false}
          onRowSelect={(rows) => console.log("Selected rows:", rows)}
        />
      </div>
    </div>
  );
}

export default App;
