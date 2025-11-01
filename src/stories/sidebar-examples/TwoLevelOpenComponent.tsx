import React, { useState } from 'react';
import SidebarMenu, { SidebarMenuItem } from '../../components/SidebarMenu/SidebarMenu';

const items2: SidebarMenuItem[] = [
  {
    label: 'Dashboard',
    items: [{ label: 'Analytics' }, { label: 'Reports' }],
  },
  {
    label: 'Users',
    items: [
      { label: 'List' },
      { label: 'Roles' },
      {
        label: 'Groups',
        items: [{ label: 'Admins' }, { label: 'Guests' }],
      },
    ],
  },
  { label: 'Settings' },
];

export default function TwoLevelOpenComponent() {
  const [open, setOpen] = useState(true);
  return (
    <SidebarMenu open={open} onClose={() => setOpen(false)} header="Admin" items={items2} />
  );
}
