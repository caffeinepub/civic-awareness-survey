import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Leaf } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur border-b border-border shadow-xs">
      <nav className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          data-ocid="nav.link"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Leaf className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl text-foreground tracking-tight">
            CivicPulse
          </span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="nav.home.link"
          >
            Home
          </Link>
          <a
            href="#about"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="nav.about.link"
          >
            About
          </a>
          <a
            href="#survey"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="nav.feedback.link"
          >
            Community Feedback
          </a>
          <a
            href="#contact"
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="nav.contact.link"
          >
            Contact
          </a>
        </div>

        {/* Admin Login CTA */}
        <Link to="/admin/login" data-ocid="nav.admin_login.button">
          <Button className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-5 text-sm">
            Admin Login
          </Button>
        </Link>
      </nav>
    </header>
  );
}
