import { CalendarDays, ChevronDown, Download, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/libs/clsx";
import type { ReactNode } from "react";

import { AppSidebar, type AppSidebarProps, type AppSidebarSection } from "./app-sidebar";

export type AppContainerProps = {
  children: ReactNode;
  navSections?: AppSidebarSection[];
  sidebarProps?: Omit<AppSidebarProps, "navSections">;
  className?: string;
  contentClassName?: string;
};

export function AppContainer({
  children,
  sidebarProps,
  className,
  contentClassName,
}: AppContainerProps) {
  return (
    <SidebarProvider className={cn("bg-muted/20 min-h-svh", className)}>
      <AppSidebar {...sidebarProps} />

      <SidebarInset className="bg-muted/22 min-h-svh">
        <header className="border-border/60 bg-background/90 sticky top-0 z-20 border-b backdrop-blur">
          <div className="flex flex-col gap-4 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <SidebarTrigger className="border-border/70 bg-background rounded-xl border shadow-sm md:hidden" />

              <div className="relative w-full max-w-2xl flex-1">
                <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <Input
                  className="border-border/60 bg-background h-11 rounded-xl pr-16 pl-10 shadow-sm"
                  placeholder="Search"
                />
                <kbd className="border-border/60 bg-muted text-muted-foreground pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded-md border px-1.5 py-0.5 text-[0.68rem] font-medium sm:inline-flex">
                  ⌘ F
                </kbd>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                className="border-border/60 bg-background h-11 rounded-xl px-3 shadow-sm"
                variant="outline"
              >
                <CalendarDays className="text-muted-foreground size-4" />
                <span>18 Oct 2024 - 18 Nov 2024</span>
              </Button>

              <Button
                className="border-border/60 bg-background h-11 rounded-xl px-3 shadow-sm"
                variant="outline"
              >
                <span>Last 30 days</span>
                <ChevronDown className="text-muted-foreground size-4" />
              </Button>

              <Button
                className="border-border/60 bg-background h-11 rounded-xl px-3 shadow-sm"
                variant="outline"
              >
                <Download className="text-muted-foreground size-4" />
                <span>Export</span>
              </Button>
            </div>
          </div>
        </header>

        <ScrollArea className="bg-background/90 h-full max-h-dvh flex-1">
          <main className={cn("flex min-h-full flex-col p-4 md:px-6", contentClassName)}>
            {children}
          </main>
        </ScrollArea>
      </SidebarInset>
    </SidebarProvider>
  );
}
