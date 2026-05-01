# File-Based Routing

This project implements a **Next.js App Router-style** file-based router on top of
[React Router 7](https://reactrouter.com/start/data/routing).  
All routing logic lives in `src/libs/react-router`.

---

## How it works

1. `src/main.tsx` collects every recognised route file via a single Vite
   `import.meta.glob` call.
2. `buildManifest()` parses the flat file map into a normalised tree —
   applying folder conventions (groups, private folders, dynamic segments).
3. `manifestToRootRoute()` converts the tree into a nested React Router
   `RouteObject` tree.
4. `createBrowserRouter([routes])` receives the finished tree.

Every page and layout is **code-split** automatically through React Router's
route-level `lazy()`.

---

## Folder & file conventions

### Special files

| Filename         | Purpose                                               |
|------------------|-------------------------------------------------------|
| `page.tsx`       | Page component — makes the folder URL publicly accessible |
| `layout.tsx`     | Layout wrapper — rendered around the page and all child routes via `<Outlet />` |
| `loading.tsx`    | `HydrateFallback` shown while the route lazy-loads   |
| `error.tsx`      | React error boundary for this segment                |
| `not-found.tsx`  | Rendered for any unmatched path under this segment (`path: "*"`) |
| `404.tsx`        | Compatibility alias for `not-found.tsx`              |

### Folder conventions

| Pattern          | URL effect                                            |
|------------------|-------------------------------------------------------|
| `(group)/`       | **Route group** — omitted from the URL; use to share a layout without affecting paths |
| `_folder/`       | **Private** — excluded from routing; safe for collocating UI helpers, hooks, constants |
| `[param]/`       | **Dynamic segment** → React Router `:param`          |
| `[...slug]/`     | **Catch-all** → React Router splat `*`               |
| `[[...slug]]/`   | **Optional catch-all** → React Router splat `*` (SPA compat) |

---

## Route resolution examples

```
src/app/page.tsx                      →  /
src/app/layout.tsx                    →  root layout (wraps everything)
src/app/error.tsx                     →  root error boundary
src/app/not-found.tsx                 →  404 page (catches all unmatched paths)

src/app/(public)/login/page.tsx       →  /login
src/app/(public)/register/page.tsx    →  /register
src/app/(public)/layout.tsx           →  pathless layout wrapping /login & /register

src/app/app/layout.tsx                →  /app  (layout route)
src/app/app/page.tsx                  →  /app  (index page for the layout)
src/app/app/dashboard/page.tsx        →  /app/dashboard
src/app/app/users/page.tsx            →  /app/users

src/app/blog/[slug]/page.tsx          →  /blog/:slug
src/app/shop/[...slug]/page.tsx       →  /shop/*

src/app/(public)/_components/Foo.tsx  →  not routable (private folder)
src/app/app/_constant/sidebar.ts      →  not routable (private folder)
```

---

## Component hierarchy per route

Matches the Next.js App Router rendering order:

```
layout.tsx      (outermost)
  error.tsx     (error boundary)
    loading.tsx (HydrateFallback / Suspense)
      page.tsx  (innermost — or nested layout.tsx)
```

---

## Adding data to a route

Export `loader` and/or `action` from any `page.tsx` or `layout.tsx`:

```typescript
// src/app/app/users/page.tsx
import { useLoaderData } from "react-router";

export async function loader() {
  const users = await fetchUsers();
  return { users };
}

export default function UsersPage() {
  const { users } = useLoaderData();
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

---

## Route groups in practice

Use `(group)` folders to share a layout without creating a URL segment:

```
src/app/(auth)/layout.tsx       →  pathless layout (not in URL)
src/app/(auth)/login/page.tsx   →  /login  (wrapped by auth layout)
src/app/(auth)/register/page.tsx →  /register  (wrapped by auth layout)
```

---

## Attaching middleware after build

Middleware **cannot** live inside `lazy()`. Use the helpers exported from
`src/libs/react-router` after `createRoutesFromFiles` returns:

```typescript
import {
  createRoutesFromFiles,
  appendMiddlewareForPath,
} from "./libs/react-router";

const routes = createRoutesFromFiles(routeFiles);
appendMiddlewareForPath(routes, ["app"], [authMiddleware]);
```

---

## Intentionally unsupported (Next.js-only features)

The following Next.js features have no SPA equivalent and are out of scope:

| Feature                     | Reason                                         |
|-----------------------------|------------------------------------------------|
| `route.ts` API files        | No server runtime in a Vite SPA               |
| `@slot` parallel routes     | No server-side layout slots                   |
| `(.)` / `(..)` intercepting routes | No server-side rendering context          |
| Server Components (RSC)     | Client-only SPA                               |
| Metadata files (`sitemap`, `robots`, icons) | Static assets, not route modules |
| Multiple root `<html>` layouts | Single HTML shell in a SPA                |
