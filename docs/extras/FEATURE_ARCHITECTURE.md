# Feature-Based Architecture

This document explains the "Feature-First" methodology used in this project to ensure scalability, ease of maintenance, and high modularity.

## 1. The Core Philosophy

Instead of grouping files by their **technical type** (e.g., all components in one folder, all hooks in another), we group them by **domain logic**.

- **Global**: Only truly universal items (e.g., a generic `Button` or the `AuthStore`) live in the root `components/` or `stores/` directories.
- **Features**: Everything related to a specific business unit (e.g., `Users`, `Dashboard`) is contained within a dedicated folder in `features/`.

## 2. Directory Structure

A standard feature folder looks like this:

```
features/products/
├── components/       # Feature-specific UI (ProductsTable, ProductDialog)
├── hooks/            # Hooks used only in this feature (useProductsLogic)
├── actions/          # API hooks (wrappers around useFetchData/usePostData)
├── types/            # Module-specific interfaces and types
└── schema/           # Zod validation schemas for this module's forms
```

## 3. Existing Features

| Feature | Path | Description |
| :--- | :--- | :--- |
| Auth | `features/(auth)/` | Login form, auth hooks |
| Dashboard | `features/dashboard/` | Dashboard charts and data components |
| Users | `features/users/` | User listing, components, hooks, schema, types |

## 4. Benefits of this Pattern

1. **Isolation**: Changes to the `Users` feature are guaranteed not to break the `Dashboard` feature.
2. **Scalability**: Adding a new module is as easy as creating a new folder in `features/`.
3. **Portability**: It is much easier to move or delete a feature because all related dependencies are localized.
4. **Finding Code**: Developers know exactly where to look for the "User Form" without searching through a 100-file `components` directory.

## 5. Cross-Feature Interoperability

While isolation is preferred, features often need to interact.
- **Rule**: A feature can import types or generic hooks from another feature, but avoid heavy UI component cross-imports.
- **Common Solution**: If a component is needed by multiple features, move it to the global `components/shared/` directory.

## 6. Contexts

This project uses React Context for UI-level state that doesn't need to be persisted:

- `contexts/sidebar-context.tsx`: Manages the sidebar layout configuration (`variant`, `collapsible`, `side`).
- `contexts/theme-context.ts`: Provides the theme state (`dark`, `light`, `system`) throughout the app.

These contexts are provided at the root layout level and are available in all features.

## 7. Implementation Guide

When starting a new feature (e.g., `reports`):
1. Add the endpoints to `api/endpoints.ts`.
2. Create `features/reports/`.
3. Define types in `features/reports/types/reports.ts`.
4. Create action hooks in `features/reports/actions/reports.action.ts`.
5. Create listing components in `features/reports/components/reports-table.tsx`.
6. Add translation keys to all files in `i18n/lang/`.
7. Export the main view to be used in `app/(dashboard)/reports/page.tsx`.