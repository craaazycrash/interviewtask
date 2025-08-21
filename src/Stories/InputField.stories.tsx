import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { InputField } from "../Components/Inputfield";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["filled", "outlined", "ghost"],
    },
    size: {
      control: { type: "radio" },
      options: ["sm", "md", "lg"],
    },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof InputField>;

// Default
export const Default: Story = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    helperText: "This is a helper message",
  },
};

// Invalid state
export const Invalid: Story = {
  args: {
    label: "Email",
    placeholder: "Enter email",
    invalid: true,
    errorMessage: "Invalid email format",
  },
};

// Disabled state
export const Disabled: Story = {
  args: {
    label: "Disabled",
    placeholder: "Can't type here",
    disabled: true,
  },
};

// Loading state
export const Loading: Story = {
  args: {
    label: "Loading Input",
    placeholder: "Please wait...",
    loading: true,
  },
};

// Variants
export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <InputField label="Filled" placeholder="Filled style" variant="filled" />
      <InputField label="Outlined" placeholder="Outlined style" variant="outlined" />
      <InputField label="Ghost" placeholder="Ghost style" variant="ghost" />
    </div>
  ),
};

// Sizes
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <InputField label="Small" placeholder="Small size" size="sm" />
      <InputField label="Medium" placeholder="Medium size" size="md" />
      <InputField label="Large" placeholder="Large size" size="lg" />
    </div>
  ),
};

// Password toggle
export const PasswordToggle: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
  },
};

// Clear button
export const ClearButton: Story = {
  render: () => {
    const [text, setText] = useState("Hello");
    return (
      <InputField
        label="With Clear"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        showClear
      />
    );
  },
};

// Dark mode demo
export const DarkMode: Story = {
  render: () => (
    <div className="bg-gray-900 p-6 min-h-screen text-white">
      <InputField
        label="Dark Mode Input"
        placeholder="Dark mode active"
        helperText="Helper text in dark mode"
        variant="outlined"
      />
    </div>
  ),
};
