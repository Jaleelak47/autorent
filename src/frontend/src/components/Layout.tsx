import { Button } from "@/components/ui/button";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  CalendarDays,
  Car,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { useIsAdmin } from "../hooks/useCars";

export function Layout({ children }: { children: React.ReactNode }) {
  const { login, clear, isAuthenticated, isInitializing, isLoggingIn } =
    useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const queryClient = useQueryClient();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const handleAuth = () => {
    if (isAuthenticated) {
      clear();
      queryClient.clear();
    } else {
      login();
    }
  };

  const navLinks = [
    { to: "/", label: "Browse Cars", icon: Car },
    { to: "/my-bookings", label: "My Bookings", icon: CalendarDays },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group"
              data-ocid="nav.logo.link"
            >
              <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center shadow-xs group-hover:scale-105 transition-smooth">
                <Car className="w-5 h-5 text-accent-foreground" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-semibold text-base text-foreground tracking-tight">
                  AutoRentals
                </span>
                <span className="text-[10px] text-muted-foreground font-body uppercase tracking-widest">
                  Premium Fleet
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav
              className="hidden md:flex items-center gap-1"
              data-ocid="nav.links"
            >
              {navLinks.map(({ to, label, icon: Icon }) => {
                const active = currentPath === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    data-ocid={`nav.${label.toLowerCase().replace(" ", "_")}.link`}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                      active
                        ? "bg-accent/15 text-accent"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </Link>
                );
              })}
              {isAdmin && (
                <Link
                  to="/admin"
                  data-ocid="nav.admin.link"
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                    currentPath === "/admin"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin
                </Link>
              )}
            </nav>

            {/* Auth Button */}
            <div className="flex items-center gap-2">
              <Button
                onClick={handleAuth}
                disabled={isInitializing || isLoggingIn}
                variant="default"
                size="sm"
                data-ocid="nav.auth.button"
                className="hidden md:flex items-center gap-2"
              >
                {isAuthenticated ? (
                  <>
                    <LogOut className="w-4 h-4" />
                    {isLoggingIn ? "Logging out…" : "Logout"}
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />
                    {isInitializing
                      ? "Loading…"
                      : isLoggingIn
                        ? "Logging in…"
                        : "Login"}
                  </>
                )}
              </Button>

              {/* Mobile menu toggle */}
              <button
                type="button"
                className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle menu"
                data-ocid="nav.mobile_menu.toggle"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card px-4 pb-4 pt-2 space-y-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                data-ocid={`nav.mobile.${label.toLowerCase().replace(" ", "_")}.link`}
                className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                data-ocid="nav.mobile.admin.link"
                className="flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-smooth"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin
              </Link>
            )}
            <div className="pt-2 border-t border-border">
              <Button
                onClick={() => {
                  handleAuth();
                  setMobileMenuOpen(false);
                }}
                disabled={isInitializing || isLoggingIn}
                variant="default"
                size="sm"
                data-ocid="nav.mobile.auth.button"
                className="w-full flex items-center justify-center gap-2"
              >
                {isAuthenticated ? (
                  <>
                    <LogOut className="w-4 h-4" /> Logout
                  </>
                ) : (
                  <>
                    <LogIn className="w-4 h-4" />{" "}
                    {isInitializing ? "Loading…" : "Login"}
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 bg-background">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent/20 flex items-center justify-center">
              <Car className="w-3.5 h-3.5 text-accent" />
            </div>
            <span className="font-display font-medium text-foreground">
              AutoRentals
            </span>
            <span>— Premium car rentals</span>
          </div>
          <p>
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
