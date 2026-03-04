import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BanknoteIcon,
  Bot,
  CheckSquare,
  DollarSign,
  FileText,
  FlaskConical,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  X,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    to: "/",
    icon: LayoutDashboard,
    ocid: "nav.dashboard_link",
  },
  { label: "Agents", to: "/agents", icon: Bot, ocid: "nav.agents_link" },
  {
    label: "Work Finder",
    to: "/work-finder",
    icon: Search,
    ocid: "nav.workfinder_link",
  },
  {
    label: "Workflow",
    to: "/workflow",
    icon: GitBranch,
    ocid: "nav.workflow_link",
  },
  { label: "Tasks", to: "/tasks", icon: CheckSquare, ocid: "nav.tasks_link" },
  {
    label: "Earnings",
    to: "/earnings",
    icon: DollarSign,
    ocid: "nav.earnings_link",
  },
  {
    label: "Future Research",
    to: "/research",
    icon: FlaskConical,
    ocid: "nav.research_link",
  },
  {
    label: "Withdraw",
    to: "/withdraw",
    icon: BanknoteIcon,
    ocid: "nav.withdraw_link",
  },
  {
    label: "Report",
    to: "/report",
    icon: FileText,
    ocid: "nav.report_link",
  },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { clear, identity } = useInternetIdentity();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const [mobileOpen, setMobileOpen] = useState(false);

  const principal = identity?.getPrincipal().toString();
  const shortPrincipal = principal
    ? `${principal.slice(0, 5)}...${principal.slice(-4)}`
    : "User";

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center glow-primary">
            <Zap className="w-4 h-4 text-sidebar-primary-foreground" />
          </div>
          <div>
            <p className="font-display font-bold text-sidebar-foreground text-sm leading-tight">
              AI Agents
            </p>
            <p className="text-xs text-sidebar-foreground/50">Workspace</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.to === "/"
              ? currentPath === "/"
              : currentPath.startsWith(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              data-ocid={item.ocid}
              onClick={() => setMobileOpen(false)}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                ${
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                }
              `}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-current opacity-60"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User section */}
      <div className="px-3 py-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-2 mb-2 rounded-lg bg-sidebar-accent/50">
          <div className="w-7 h-7 rounded-full bg-sidebar-primary/40 flex items-center justify-center text-xs font-bold text-sidebar-primary-foreground">
            {shortPrincipal.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-sidebar-foreground truncate">
              {shortPrincipal}
            </p>
            <p className="text-xs text-sidebar-foreground/40">
              Internet Identity
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          data-ocid="nav.logout_button"
          onClick={clear}
          className="w-full justify-start gap-2 text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent text-xs"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-56 flex-col sidebar-gradient shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-4 sidebar-gradient border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-sidebar-primary flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-sidebar-primary-foreground" />
          </div>
          <span className="font-display font-bold text-sidebar-foreground text-sm">
            AI Agents Workspace
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-sidebar-foreground/70 hover:text-sidebar-foreground p-1"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/50"
            role="button"
            tabIndex={0}
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setMobileOpen(false);
            }}
          />
          <aside className="relative w-56 sidebar-gradient flex flex-col pt-14">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden md:pt-0 pt-14">
        <div className="flex-1 overflow-y-auto">{children}</div>
      </main>
    </div>
  );
}
