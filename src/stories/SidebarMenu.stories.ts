import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import SidebarMenu from "../components/SidebarMenu/SidebarMenu";
import OneLevelOpenComponent from "./sidebar-examples/OneLevelOpenComponent";
import TwoLevelOpenComponent from "./sidebar-examples/TwoLevelOpenComponent";
import ClosedComponent from "./sidebar-examples/ClosedComponent";

const meta: Meta<typeof SidebarMenu> = {
  title: "Components/SidebarMenu",
  component: SidebarMenu,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof SidebarMenu>;

export const Default: Story = {
  render: () => React.createElement(OneLevelOpenComponent),
};

export const TwoLevelOpen: Story = {
  render: () => React.createElement(TwoLevelOpenComponent),
};

export const Closed: Story = {
  render: () => React.createElement(ClosedComponent),
};
