import type { SidebarMenuItem } from "@/components/SidebarMenu/SidebarMenu";

export interface RenderSidebarProps {
  items: SidebarMenuItem[];
  expanded: { [key: string]: boolean };
  handleToggle: (key: string) => void;
  parentKey?: string;
  styles: { [key: string]: string };
}

export default function SidebarItems({
  items,
  expanded,
  handleToggle,
  parentKey = "",
  styles,
}: RenderSidebarProps) {
  return (
    <ul className={styles.list}>
      {items.map((item, index) => {
        const key = parentKey + index;
        const hasSubmenu = item.items && item.items.length > 0;

        return (
          <li key={key} className={styles.item}>
            <span>{item.label}</span>
            {hasSubmenu && (
              <button
                className={styles.toggle}
                onClick={() => handleToggle(key)}
                aria-label="Toggle submenu"
              >
                {expanded[key] ? "▼" : "▶"}
              </button>
            )}
            {hasSubmenu && expanded[key] && (
              <div className={styles.submenu}>
                {SidebarItems({
                  items: item.items!,
                  expanded,
                  handleToggle,
                  parentKey: key + "-",
                  styles,
                })}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
