import React, { useState } from "react";
import styles from "./SidebarMenu.module.css";
import SidebarItems from "./SidebarItems/SidebarItems";

export interface SidebarMenuItem {
  label: string;
  items?: SidebarMenuItem[];
}

export interface SidebarMenuProps {
  open: boolean;
  onClose?: () => void;
  header?: string;
  items: SidebarMenuItem[];
}

export default function SidebarMenu({
  open,
  onClose,
  header,
  items,
}: SidebarMenuProps) {
  const [expanded, setExpanded] = useState<{ [key: string]: boolean }>({});

  const handleToggle = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {open && <div className={styles.overlay} onClick={onClose} />}
      <nav className={`${styles.menu} ${open ? styles.open : ""}`}>
        <button
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close menu"
        >
          ✕
        </button>
        {header && <div className={styles.header}>{header}</div>}
        <SidebarItems
          items={items}
          styles={styles}
          handleToggle={handleToggle}
          expanded={expanded}
        />
      </nav>
    </>
  );
}
