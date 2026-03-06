# Styling Guide (Tailwind CSS v4)

This document provides a deep dive into the styling architecture, custom theme configuration, dark/light mode, and RTL support used in this project.

## 1. Tailwind CSS v4 Architecture

In Tailwind v4, we no longer use a `tailwind.config.js` file. The entire configuration is managed via CSS decorators in `app/globals.css`.

### The `@theme` Directive
We use `@theme inline` to define custom design tokens. These are mapped to CSS variables and automatically become available as Tailwind classes.

```css
/* app/globals.css */
@theme inline {
  --color-primary: var(--primary);
  --color-background: var(--background);
  --radius-lg: var(--radius);
}
```

## 2. Using Design Tokens

### Colors
Colors are defined using `oklch` for high-precision color reproduction.
- **Light Mode**: Defined in `:root`.
- **Dark Mode**: Defined in `.dark`.

**Usage in HTML/JSX:**
```tsx
<div className="bg-primary text-primary-foreground border-border">
  Content uses CSS variables via Tailwind classes.
</div>
```

## 3. Dark & Light Mode

Theme switching is handled by **next-themes** via the `ThemeProviderContext` in `contexts/theme-context.ts`.

- The `ThemeToggle` component in `components/shared/theme-toggle.tsx` provides the UI control.
- The `useTheme` hook in `hooks/use-theme.ts` gives access to the current theme and setter.

```tsx
import { useTheme } from "@/hooks/use-theme";

const { theme, setTheme } = useTheme();
setTheme("dark"); // "light" | "dark" | "system"
```

## 4. RTL Support

RTL (Right-to-Left) layout is applied at the HTML root level based on the active language. Languages like Arabic (`ar`) and Hebrew (`he`) automatically switch the document direction.

- Direction is toggled by setting `dir="rtl"` or `dir="ltr"` on the `<html>` element.
- Tailwind v4 handles mirroring of margin, padding, and flex direction automatically when using logical properties (e.g., `ms-4` instead of `ml-4`).

**Best Practice for RTL-safe layouts:**
```tsx
// Use logical properties for RTL compatibility
<div className="ms-4 pe-2 border-s">  {/* RTL-safe */}
// Avoid physical properties when layout should mirror
<div className="ml-4 pr-2 border-l">  {/* Will NOT flip in RTL */}
```

## 5. Custom Styling (The `base` Layer)

Standard styles that apply to all elements are placed in `@layer base`. This is where we define:
- **Global Border Colors**: Ensuring all `border` classes use the theme's border color.
- **Body Defaults**: Standardizing text colors and backgrounds.
- **Custom Scrollbars**: A slim, theme-aware scrollbar implementation for a premium feel.

## 6. Adding New Tokens

To add a new custom color or spacing value:
1. Define the variable in `:root` and `.dark` blocks in `globals.css`.
2. Add it to the `@theme inline` block to generate the Tailwind class.

```css
:root {
  --brand-blue: oklch(0.6 0.1 220);
}

@theme inline {
  --color-brand: var(--brand-blue);
}

/* Now you can use <div className="text-brand"> */
```

## 7. shadcn/ui Components

Components from shadcn/ui are located in `components/ui/`. These are built on **Radix UI** primitives and are fully theme-aware via CSS variables. To add new components:

```bash
pnpm dlx shadcn@latest add <component-name>
```