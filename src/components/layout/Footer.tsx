import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const footerLinks = [
  { name: "About", href: "/about" },
  { name: "Privacy", href: "/privacy" },
  { name: "Contact", href: "/contact" },
  { name: "Hackathon Team", href: "/team" },
];

export function Footer() {
  return (
    <footer className="glass-card border-t border-border/30 mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo and tagline */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <div>
              <span className="font-heading font-bold gradient-text">NOVA</span>
              <p className="text-xs text-muted-foreground">Your confidential ally for mental wellness</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border/30 text-center">
          <p className="text-xs text-muted-foreground">
            Built with ❤️ for mental wellness • Your data is private and secure
          </p>
        </div>
      </div>
    </footer>
  );
}