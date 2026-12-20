import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { useQueryClient } from "@tanstack/react-query";

const nav = [
  { to: "/", label: "Home" },
  { to: "/inventory", label: "Inventory" },
  { to: "/sell", label: "Sell Your Car" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const {user,ready,admin} = useAuth();
  const queryClient=useQueryClient();
  const navigate=useNavigate();
  async function logout(){await queryClient.cancelQueries();queryClient.clear();await supabase.auth.signOut();await navigate({to:"/auth",replace:true});}
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border">
      <div className="container mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-lg bg-primary text-primary-foreground grid place-items-center font-bold text-lg glow-primary group-hover:scale-105 transition-transform">A</span>
          <span className="font-bold text-lg tracking-tight">Abay <span className="text-gradient-gold">Motors</span></span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="px-4 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              activeProps={{ className: "px-4 py-2 rounded-md text-sm font-semibold text-foreground bg-secondary" }}
              activeOptions={{ exact: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          {ready && (user ? <><Link to="/account" className="text-accent font-semibold">My account</Link>{admin && <Link to="/admin" className="text-accent font-semibold">Admin</Link>}<button onClick={()=>void logout()} className="px-2 py-2 text-muted-foreground">Sign out</button></> : <Link to="/auth" className="text-accent font-semibold">Sign in</Link>)}
          <Link to="/inventory" className="hidden lg:inline-flex items-center gap-1.5 bg-primary text-primary-foreground font-semibold px-5 py-2.5 rounded-lg text-sm hover:opacity-90 transition-opacity glow-primary">
            Browse cars
            <span aria-hidden>→</span>
          </Link>
          <button onClick={() => setOpen((v) => !v)} className="md:hidden p-2 rounded-md hover:bg-secondary" aria-label="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border bg-background/95">
          <nav className="container mx-auto px-6 py-3 flex flex-col">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-3 text-sm font-medium text-muted-foreground hover:text-foreground">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
