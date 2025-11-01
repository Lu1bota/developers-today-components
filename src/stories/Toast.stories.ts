import type { Meta, StoryObj } from "@storybook/react";
import Toast from "../components/Toast/Toast";

const meta = {
  title: "Components/Toast",
  component: Toast,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["success", "error", "info", "warning"],
    },
    duration: {
      control: "number",
      description:
        "Duration in milliseconds before auto-dismiss (0 to disable)",
    },
    showCloseButton: {
      control: "boolean",
    },
    message: {
      control: "text",
    },
    _docs: {
      control: false,
      table: { disable: true },
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    type: "info",
    message: "This is a default toast message",
    duration: 0,
    showCloseButton: true,
    _docs: true,
  },
};

export const Success: Story = {
  args: {
    type: "success",
    message: "Operation completed successfully!",
    duration: 3000,
    showCloseButton: true,
  },
};

export const Error: Story = {
  args: {
    type: "error",
    message: "An error occurred. Please try again.",
    duration: 3000,
    showCloseButton: true,
  },
};

export const Info: Story = {
  args: {
    type: "info",
    message: "Here is some useful information.",
    duration: 3000,
    showCloseButton: true,
  },
};

export const Warning: Story = {
  args: {
    type: "warning",
    message: "Please be cautious with this action.",
    duration: 3000,
    showCloseButton: true,
  },
};

export const LongDuration: Story = {
  args: {
    type: "info",
    message: "This toast will stay longer.",
    duration: 6000,
    showCloseButton: true,
  },
};

export const NoAutoDismiss: Story = {
  args: {
    type: "info",
    message: "This toast will not auto-dismiss.",
    duration: 0,
    showCloseButton: true,
  },
};

export const WithoutCloseButton: Story = {
  args: {
    type: "success",
    message: "This toast has no close button.",
    duration: 3000,
    showCloseButton: false,
  },
};

export const LongMessage: Story = {
  args: {
    type: "info",
    message:
      "This is a very long message that will wrap to multiple lines. It demonstrates how the toast component handles longer content while maintaining its design and functionality.",
    duration: 4000,
    showCloseButton: true,
  },
};
