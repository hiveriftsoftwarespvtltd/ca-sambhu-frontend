# 03 — Admin Layout Architecture

## Viewport-Height Independent Scroll Shell

```text
div.flex.h-dvh.min-h-0.overflow-hidden
├── aside (hidden lg:flex, stationary, collapsible w-64 / w-20)
│   ├── Brand header (shrink-0)
│   ├── nav (min-h-0 flex-1 overflow-y-auto overscroll-contain)
│   └── Footer / Public site link / Logout (shrink-0)
└── div (flex min-w-0 min-h-0 flex-1 flex-col)
    ├── header (shrink-0, h-[60px] lg:h-[68px], stationary)
    └── main#admin-main-content (min-w-0 min-h-0 flex-1 overflow-y-auto)
        └── <Outlet />
```

## Key Properties
- **Public website** continues using normal document scrolling (`min-h-screen`).
- **Admin console** uses `h-dvh` so the sidebar and admin header remain stationary while `#admin-main-content` scrolls vertically.
- **DataTable** wraps the semantic `<table>` inside its own `overflow-x-auto overscroll-x-contain` region so wide tables scroll horizontally without causing document overflow or shifting the sidebar/header.
- **Mobile drawer** opens over `#admin-main-content` with `Escape` support, backdrop click, `role="dialog"`, and `aria-modal="true"`.
