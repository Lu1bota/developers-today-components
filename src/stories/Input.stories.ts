import type { Meta, StoryObj } from "@storybook/react";
import Input from "../components/Input/Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: "text",
    placeholder: "Enter text",
    value: "",
  },
};

export const WithValue: Story = {
  args: {
    type: "text",
    placeholder: "Enter text",
    value: "Hello World",
  },
};

export const Password: Story = {
  args: {
    type: "password",
    placeholder: "Enter password",
    value: "secret123",
  },
};

export const Number: Story = {
  args: {
    type: "number",
    placeholder: "Enter number",
    value: "42",
  },
};

export const Clearable: Story = {
  args: {
    type: "text",
    placeholder: "Clearable input",
    value: "Can be cleared",
    clearable: true,
  },
};

export const ClearablePassword: Story = {
  args: {
    type: "password",
    placeholder: "Clearable password",
    value: "secret123",
    clearable: true,
  },
};
