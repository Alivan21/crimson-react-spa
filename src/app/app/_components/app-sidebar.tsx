import { ChevronDown, ChevronsUpDown, type LucideIcon } from "lucide-react";
import * as React from "react";
import { Link, useLocation } from "react-router";

import { ROUTES } from "@/common/constant/routes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { cn } from "@/libs/clsx";
import { APP_NAV_SECTIONS } from "../_constant/sidebar-items";

const DEFAULT_BRAND_NAME = "Crimson";

type AppSidebarLeafRoute = {
  title: string;
  path: string;
  icon: LucideIcon;
  badge?: string;
};

type AppSidebarParentRoute = {
  title: string;
  icon: LucideIcon;
  badge?: string;
  path?: string;
  children: AppSidebarLeafRoute[];
};

type AppSidebarRoute = AppSidebarLeafRoute | AppSidebarParentRoute;

export type AppSidebarSection = {
  label: string;
  items: AppSidebarRoute[];
};

export type AppSidebarFooterLink = AppSidebarLeafRoute;

type AppSidebarUser = {
  name?: string;
  email?: string;
  avatarSrc?: string;
};

export type AppSidebarProps = {
  navSections?: AppSidebarSection[];
  footerLinks?: AppSidebarFooterLink[];
  brandName?: string;
  user?: AppSidebarUser;
};

function hasChildren(route: AppSidebarRoute): route is AppSidebarParentRoute {
  return "children" in route && Array.isArray(route.children) && route.children.length > 0;
}

function getInitials(name?: string) {
  if (!name) return "CR";

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return initials || "CR";
}

function NavBadge({ badge }: { badge?: string }) {
  if (!badge) return null;

  return (
    <span className="bg-primary/10 text-primary ml-auto rounded-full px-2 py-0.5 text-[0.68rem] font-semibold group-data-[collapsible=icon]:hidden">
      {badge}
    </span>
  );
}

function SidebarLeafItem({ item, pathname }: { item: AppSidebarLeafRoute; pathname: string }) {
  const isActive = pathname === item.path;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        className={cn(
          "text-sidebar-foreground/85 hover:text-sidebar-foreground h-11 rounded-xl px-3 text-sm font-medium transition-all",
          isActive &&
            "bg-background text-primary ring-border/70 shadow-[0_16px_34px_-24px_rgba(15,23,42,0.9)] ring-1"
        )}
        isActive={isActive}
        tooltip={item.title}
      >
        <Link to={item.path}>
          <item.icon
            className={cn("size-4", isActive ? "text-primary" : "text-muted-foreground")}
          />
          <span className={cn(isActive ? "text-primary" : "text-sidebar-foreground")}>
            {item.title}
          </span>
          <NavBadge badge={item.badge} />
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

function SidebarCollapsibleItem({
  item,
  pathname,
}: {
  item: AppSidebarParentRoute;
  pathname: string;
}) {
  const hasActiveChild = item.children.some((child) => pathname === child.path);
  const [open, setOpen] = React.useState(hasActiveChild);

  React.useEffect(() => {
    if (hasActiveChild) {
      setOpen(true);
    }
  }, [hasActiveChild]);

  return (
    <SidebarMenuItem>
      <Collapsible onOpenChange={setOpen} open={open}>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            className="text-sidebar-foreground/85 hover:text-sidebar-foreground h-11 rounded-xl px-3 text-sm font-medium transition-all"
            tooltip={item.title}
          >
            <item.icon className="text-muted-foreground size-4" />
            <span>{item.title}</span>
            <NavBadge badge={item.badge} />
            <ChevronDown
              className={cn(
                "text-muted-foreground ml-auto size-4 transition-transform group-data-[collapsible=icon]:hidden",
                open && "rotate-180"
              )}
            />
          </SidebarMenuButton>
        </CollapsibleTrigger>

        <CollapsibleContent>
          <SidebarMenuSub className="border-sidebar-border/80 mt-1 space-y-1 border-l pl-3">
            {item.children.map((child) => {
              const isActive = pathname === child.path;

              return (
                <SidebarMenuSubItem key={child.path}>
                  <SidebarMenuSubButton
                    asChild
                    className={cn(
                      "text-sidebar-foreground/80 hover:text-sidebar-foreground h-9 rounded-xl px-3 text-sm transition-all",
                      isActive &&
                        "bg-background text-primary ring-border/70 shadow-[0_16px_34px_-24px_rgba(15,23,42,0.9)] ring-1"
                    )}
                    isActive={isActive}
                  >
                    <Link to={child.path}>
                      <child.icon
                        className={cn(
                          "size-4",
                          isActive ? "text-primary" : "text-muted-foreground"
                        )}
                      />
                      <span>{child.title}</span>
                    </Link>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              );
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </Collapsible>
    </SidebarMenuItem>
  );
}

export function AppSidebar({
  navSections = APP_NAV_SECTIONS,
  footerLinks = [],
  brandName = DEFAULT_BRAND_NAME,
  user,
}: AppSidebarProps) {
  const { pathname } = useLocation();

  const displayName = user?.name || "Profile";
  const displayEmail = user?.email || "Add account details";

  return (
    <Sidebar className="border-sidebar-border/80 bg-sidebar/95 border-r" collapsible="icon">
      <SidebarHeader className="border-sidebar-border/80 border-b px-4 py-4">
        <div className="flex items-center justify-between gap-3">
          <Link className="flex min-w-0 items-center gap-3" to={ROUTES.PROTECTED.DASHBOARD}>
            <div className="bg-primary/10 text-primary grid size-9 shrink-0 grid-cols-2 gap-1 rounded-2xl p-1.5">
              <span className="rounded-full bg-current opacity-90" />
              <span className="rounded-full bg-current opacity-70" />
              <span className="rounded-full bg-current opacity-70" />
              <span className="rounded-full bg-current opacity-90" />
            </div>
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-[1.05rem] font-semibold tracking-tight">{brandName}</p>
            </div>
          </Link>

          <SidebarTrigger className="border-border/70 bg-background/90 text-muted-foreground hover:bg-background hover:text-foreground rounded-xl border shadow-sm" />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-3 py-2">
        {navSections.map((section) => (
          <SidebarGroup className="px-0" key={section.label}>
            <SidebarGroupLabel className="text-muted-foreground px-3 pb-2 text-[0.68rem] font-semibold tracking-[0.22em] uppercase">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {section.items.map((item) =>
                  hasChildren(item) ? (
                    <SidebarCollapsibleItem item={item} key={item.title} pathname={pathname} />
                  ) : (
                    <SidebarLeafItem item={item} key={item.path} pathname={pathname} />
                  )
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-sidebar-border/80 border-t px-3 pb-4">
        <SidebarMenu className="gap-1">
          {footerLinks.map((item) => {
            const isActive = pathname === item.path;

            return (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton
                  asChild
                  className={cn(
                    "text-sidebar-foreground/85 hover:text-sidebar-foreground h-10 rounded-xl px-3 text-sm font-medium transition-all",
                    isActive &&
                      "bg-background text-primary ring-border/70 shadow-[0_16px_34px_-24px_rgba(15,23,42,0.9)] ring-1"
                  )}
                  isActive={isActive}
                  tooltip={item.title}
                >
                  <Link to={item.path}>
                    <item.icon
                      className={cn("size-4", isActive ? "text-primary" : "text-muted-foreground")}
                    />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>

        <div className="space-y-3 group-data-[collapsible=icon]:hidden">
          <div className="border-border/70 bg-background rounded-2xl border p-2 shadow-sm">
            <div className="flex items-center gap-3">
              <Avatar className="bg-primary/10 text-primary" size="lg">
                {user?.avatarSrc ? <AvatarImage alt={displayName} src={user.avatarSrc} /> : null}
                <AvatarFallback delayMs={0}>{getInitials(displayName)}</AvatarFallback>
              </Avatar>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{displayName}</p>
                <p className="text-muted-foreground truncate text-xs">{displayEmail}</p>
              </div>

              <ChevronsUpDown className="text-muted-foreground size-4" />
            </div>
          </div>

          <p className="text-muted-foreground px-1 text-center text-[0.68rem]">
            © {new Date().getFullYear()} {brandName}. Inc
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
