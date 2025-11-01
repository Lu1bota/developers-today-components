import React, { useState } from 'react';
import SidebarMenu, { SidebarMenuItem } from '../../components/SidebarMenu/SidebarMenu';

const items1: SidebarMenuItem[] = [
  { label: 'Home' },
  { label: 'Profile' },
  { label: 'Settings' },
];

export default function ClosedComponent() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Sidebar</button>
      <SidebarMenu open={open} onClose={() => setOpen(false)} header="Menu" items={items1} />
    </>
  );
}
