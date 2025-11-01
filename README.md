# Developers Today — UI Components

A small collection of reusable React components with Storybook documentation. This repository contains components implemented with CSS modules and Storybook stories for each component.

This README covers:

- Project setup and local development
- How to open Storybook
- Overview of the main components (Input, Toast, SidebarMenu)
- Where stories and demo helpers live
- How to add screenshots to the documentation (with Storycap guidance)

---

## Quick start

Requirements:

- Node.js 18+ (or compatible with the project's package.json)
- npm (or yarn/pnpm — adjust commands)

Install dependencies:

```bash
npm install
```

Run the Next.js dev server (if you want to run the app):

```bash
npm run dev
```

Run Storybook (recommended for component development and visual review):

```bash
npm run storybook
```

Build Storybook for publishing:

```bash
npm run build-storybook
```

Run tests (Vitest):

```bash
npm run test
```

Linting:

```bash
npm run lint
```

---

## Project Structure (key files)

- `src/components/` — component implementations
  - `Input/` — Input component and CSS module
  - `Toast/` — Toast component and CSS module
  - `SidebarMenu/` — Sidebar menu component, SidebarItems helper, CSS module
- `src/stories/` — Storybook stories and story helper components
  - `SidebarMenu.stories.ts` — stories for the SidebarMenu (kept as `.ts` by project preference)
  - `sidebar-examples/` — helper `.tsx` components used by `.stories.ts`
  - `Toast.stories.ts` — stories for the Toast component
  - `Input.stories.ts` — stories for the Input component
- `vitest.config.ts` — Vitest configuration (if present)

---

## Components Overview

### Input

Props:

- `type?: 'text' | 'password' | 'number'` — input type
- `value?: string` — controlled value
- `onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void` — change handler
- `placeholder?: string`
- `clearable?: boolean` — whether clear button is available
- `className?: string`

Behavior highlights:

- Internally manages a local value so it works both controlled/uncontrolled
- When `type === 'password'` a visibility toggle is shown if value length >= 1
- When `clearable` is true and value length >= 1, a clear button appears

Stories: `src/stories/Input.stories.ts`

Suggested screenshots for Input:

- ![empty text input](screenshots/input/Screenshot_3.png) — empty text input
- ![input with text value](screenshots/input/Screenshot_4.png) — input with text value
- ![Password input with visibility toggled](screenshots/input/Screenshot_5.png) — Password input with visibility toggled

### Toast

Props:

- `message: string` — content
- `type?: 'success' | 'error' | 'info' | 'warning'` — visual variant
- `duration?: number` — ms before auto-dismiss (0 to disable)
- `showCloseButton?: boolean` — show an explicit close button
- `onClose?: () => void`
- `_docs?: boolean` (internal) — used in Storybook to center the demo in docs view

Behavior highlights:

- Appears in bottom-right by default
- Auto-dismisses after `duration` ms (if > 0)
- Slide/fade transition in/out

Stories: `src/stories/Toast.stories.ts`

Suggested screenshots for Toast:

- ![Toast success](screenshots/toast/Screenshot_6.png) — Toast success
- ![Toast manual dismiss](screenshots/toast/Screenshot_7.png) — Toast manual dismiss

### SidebarMenu

Props:

- `open: boolean` — whether menu is visible
- `onClose?: () => void` — close callback
- `header?: string` — header text
- `items: SidebarMenuItem[]` — menu items; `SidebarMenuItem` supports nested `items`

Behavior highlights:

- Slides in from the right
- Renders nested submenus (accordion-like)
- Closes when overlay/background is clicked
- Stories are modular: `src/stories/sidebar-examples/*` contain demo components

Stories: `src/stories/SidebarMenu.stories.ts` (kept as `.ts` per project preference)

Suggested screenshots for SidebarMenu:

- ![one-level menu open](screenshots/sidebar/Screenshot_8.png) — one-level menu open
- ![nested menus expanded](screenshots/sidebar/Screenshot_9.png) — nested menus expanded
