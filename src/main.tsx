import { QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { ThemeProvider } from "./components/providers/theme-provider.tsx";
import { TooltipProvider } from "./components/ui/tooltip.tsx";
import { createRoutesFromFiles } from "./libs/react-router/index.ts";
import { queryClient } from "./libs/tanstack-query/query-client.ts";
import { applyAppMiddleware } from "./middleware.ts";
import "./index.css";

const pageFiles = import.meta.glob("./app/**/*(page|layout).tsx");
const errorFiles = import.meta.glob("./app/**/*error.tsx");
const notFoundFiles = import.meta.glob("./app/**/*404.tsx");
const loadingFiles = import.meta.glob("./app/**/*loading.tsx");

const routes = applyAppMiddleware(
  createRoutesFromFiles(pageFiles, errorFiles, notFoundFiles, loadingFiles)
);
const router = createBrowserRouter([routes]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
        <TooltipProvider>
          <RouterProvider router={router} />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>
);
