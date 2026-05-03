import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="container mx-auto px-6 lg:px-10 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-primary text-primary-foreground grid place-items-center font-bold">A</span>
            <span className="font-bold text-lg">Abay <span className="text-gradient-gold">Motors</span></span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-md leading-relaxed">
            Ethiopia's trusted destination for quality new and pre-owned vehicles. Based in Addis Ababa, serving drivers nationwide.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/inventory" className="hover:text-foreground">Inventory</Link></li>
            <li><Link to="/sell" className="hover:text-foreground">Sell Your Car</Link></li>
            <li><Link to="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm">Visit Us</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Bole Road, Addis Ababa</li>
            <li>+251 911 234 567</li>
            <li>info@abaymotors.et</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Abay Motors. All rights reserved.
      </div>
    </footer>
  );
}
