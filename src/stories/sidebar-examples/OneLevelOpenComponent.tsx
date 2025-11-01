import React, { useState } from 'react';
import SidebarMenu, { SidebarMenuItem } from '../../components/SidebarMenu/SidebarMenu';

const items1: SidebarMenuItem[] = [
  { label: 'Home' },
  { label: 'Profile' },
  { label: 'Settings' },
];

export default function OneLevelOpenComponent() {
  const [open, setOpen] = useState(true);
  return (
    <SidebarMenu open={open} onClose={() => setOpen(false)} header="Menu" items={items1} />
  );
}
