# Next.js Multi-Lang - Premium Multilingual Admin Dashboard

A high-performance, feature-rich admin dashboard boilerplate built with **Next.js 16**, **Tailwind CSS v4**, and **shadcn/ui**. This theme features a sophisticated **multilingual & RTL-ready layout** with full internationalization support powered by **i18next** and **react-i18next**.

![Dashboard Preview](../images/nextjs-multi-lang-dashboard-1.webp)

## Key Features

- **Multilingual Support**: Built-in internationalization with **i18next** supporting **English, Arabic, Hebrew, Hindi, Georgian, and Russian**.
- **RTL & LTR Layouts**: Seamless right-to-left and left-to-right rendering for all supported languages.
- **Dark & Light Mode**: Full theme switching support via **next-themes**.
- **Framework**: Next.js 16 (App Router) with Turbopack.
- **Api Integration**: Integrated **TanStack Query v5** with unified Axios interceptors.
- **Data Grids**: High-level **GlobalTable** component with integrated searching and filtering.
- **Design Language**: Consistent component design powered by **shadcn/ui** and **Radix UI** primitives.

## 📸 Screenshots

### Dashboard Views
| Dashboard (Light) | Dashboard (Light 2) | Dashboard (Dark Theme) |
| :---: | :---: | :---: |
| ![Dashboard Light](../images/nextjs-multi-lang-dashboard1.webp) | ![Dashboard Light 2](../images/nextjs-multi-lang-dashboard2.webp) | ![Dashboard Dark](../images/nextjs-multi-lang-dashboard-dark-theme.webp) |

### Multilingual & RTL Support
| Language Support |
| :---: |
| ![Language Support](../images/nextjs-multi-lang-dashboard-lang-support.webp) |

### Functional Views
| User Management Table |
| :---: |
| ![User Table](../images/nextjs-multi-lang-user-table.webp) |

## 🌍 Supported Languages

| Language | Code | Direction |
| :--- | :---: | :---: |
| English | `en` | LTR |
| Arabic | `ar` | RTL |
| Hebrew | `he` | RTL |
| Hindi | `hi` | LTR |
| Georgian | `ka` | LTR |
| Russian | `ru` | LTR |

## 🛠 Tech Stack

- **Core**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui, Radix UI, Lucide Icons
- **i18n**: i18next, react-i18next
- **Fetching**: Axios, TanStack React Query v5
- **State**: Zustand
- **Forms**: React Hook Form, Zod
- **Tables**: TanStack React Table v8
- **Utilities**: Date-fns, Sonner (toasts), next-themes

## 📦 Getting Started

### Prerequisites
- **pnpm** (Required)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Environment Build Targets
- `pnpm dev`: Local dev environment.
- `pnpm staging`: Run with staging configuration.
- `pnpm production`: Run with production configuration.

## 🌐 Adding a New Language

1. Create a new translation file in `i18n/lang/` (e.g., `fr.ts` for French).
2. Register the new locale in `i18n/config.ts`.
3. Add RTL direction support in `app/config.ts` if needed.

## 📖 Documentation

For detailed guides, please refer to the `docs/` folder:

- **[Project Overview](./docs/PROJECT_DOCS.md)**: Architecture and tech stack.
- **[CRUD Development Guide](./docs/CRUD.md)**: Step-by-step guide for new modules.
- **[API Architecture](./docs/extras/API_ARCHITECTURE.md)**: Axios and hook abstractions.
- **[Authentication Flow](./docs/extras/AUTHENTICATION.md)**: Security and session logic.
- **[Styling Guide](./docs/extras/STYLING_GUIDE.md)**: Tailwind v4 and dynamic scaling.
- **[Global Table Patterns](./docs/extras/TABLE_PATTERNS.md)**: Advanced data grid usage.
- **[Form Handling](./docs/extras/FORM_HANDLING.md)**: Standardized form shells.
- **[State Management](./docs/extras/STATE_MANAGEMENT.md)**: Zustand and persistence.
- **[Feature Architecture](./docs/extras/FEATURE_ARCHITECTURE.md)**: Scaling with modular folders.
- **[Development Workflow](./docs/extras/DEVELOPMENT_WORKFLOW.md)**: Quality control and local dev.
- **[Deployment Guide](./docs/extras/DEPLOYMENT_GUIDE.md)**: Build targets and PM2.
- **[Troubleshooting](./docs/extras/TROUBLESHOOTING.md)**: Common fixes and tips.

---

Developed with ❤️ by **Devstree IT Services**.