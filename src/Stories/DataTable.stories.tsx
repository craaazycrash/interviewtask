// import type { Meta, StoryObj } from "@storybook/react";
// import { DataTable } from "../Components/DataTable"; // ✅ fixed path

// // Define a user type for the demo
// interface User {
//   id: number;
//   name: string;
//   email: string;
//   password: string;
// }

// // Sample data
// const users: User[] = [
//   { id: 1, name: "Ashwin", email: "ashwin@example.com", password: "secret123" },
//   { id: 2, name: "Priya", email: "priya@example.com", password: "mypassword" },
//   { id: 3, name: "Rahul", email: "rahul@example.com", password: "12345678" },
// ];

// // Table column definitions (with `as const`)
// const columns = [
//   { key: "name", title: "Name", dataIndex: "name" as const, sortable: true },
//   { key: "email", title: "Email", dataIndex: "email" as const, sortable: true },
//   { key: "password", title: "Password", dataIndex: "password" as const },
// ];

// const meta: Meta<typeof DataTable<User>> = {
//   title: "Components/DataTable",
//   component: DataTable<User>,
// };
// export default meta;

// type Story = StoryObj<typeof DataTable<User>>;

// // Default table
// export const Default: Story = {
//   render: () => <DataTable<User> data={users} columns={columns} />,
// };

// // With row selection
// export const Selectable: Story = {
//   render: () => (
//     <DataTable<User>
//       data={users}
//       columns={columns}
//       selectable
//       onRowSelect={(rows) => console.log("Selected rows:", rows)}
//     />
//   ),
// };

// // With sorting enabled
// export const Sortable: Story = {
//   render: () => <DataTable<User> data={users} columns={columns} />,
// };

// // Loading state
// export const Loading: Story = {
//   render: () => <DataTable<User> data={[]} columns={columns} loading />,
// };

// // Empty state
// export const Empty: Story = {
//   render: () => <DataTable<User> data={[]} columns={columns} />,
// };




import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "../Components/DataTable";

// Define a user type
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

// Sample data
const users: User[] = [
  { id: 1, name: "Ashwin", email: "ashwin@example.com", password: "secret123" },
  { id: 2, name: "Priya", email: "priya@example.com", password: "mypassword" },
  { id: 3, name: "Rahul", email: "rahul@example.com", password: "12345678" },
];

// Column definitions
const columns = [
  { key: "name", title: "Name", dataIndex: "name" as const, sortable: true },
  { key: "email", title: "Email", dataIndex: "email" as const, sortable: true },
  { key: "password", title: "Password", dataIndex: "password" as const },
];

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
};
export default meta;

type Story = StoryObj<typeof DataTable>;

// Default table
export const Default: Story = {
  render: () => <DataTable<User> data={users} columns={columns} />,
};

// With row selection
export const Selectable: Story = {
  render: () => (
    <DataTable<User>
      data={users}
      columns={columns}
      selectable
      onRowSelect={(rows) => console.log("Selected rows:", rows)}
    />
  ),
};

// With sorting enabled
export const Sortable: Story = {
  render: () => <DataTable<User> data={users} columns={columns} />,
};

// Loading state
export const Loading: Story = {
  render: () => <DataTable<User> data={[]} columns={columns} loading />,
};

// Empty state
export const Empty: Story = {
  render: () => <DataTable<User> data={[]} columns={columns} />,
};
