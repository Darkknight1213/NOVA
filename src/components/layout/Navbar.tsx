import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Home, BookOpen, Heart, Brain, Sparkles, LineChart, Shield, Settings, User } from "lucide-react";

const navigation = [
  { name: "Journaling", href: "/journaling", icon: BookOpen },
  { name: "Mood", href: "/mood-tracker", icon: Heart },
  { name: "Therapy", href: "/therapy-exercises", icon: Brain },
  { name: "AEU Galaxy", href: "/aeu-galaxy", icon: Sparkles },
  { name: "Crisis", href: "/crisis-guardian", icon: Shield },
];

export function Navbar() {
  const location = useLocation();

  return (
    <nav className="glass-card border-b border-border/30 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-heading font-bold text-white">NOVA</span>
          </Link>

          {/* Right-aligned Navigation */}
          <div className="flex items-center gap-4">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navigation.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link key={item.name} to={item.href}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cn(
                        "gap-2 transition-smooth",
                        isActive 
                          ? "bg-secondary/30 text-secondary border border-secondary/50 glow-secondary" 
                          : "hover:bg-muted/50 hover:text-foreground text-muted-foreground"
                      )}
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="hidden lg:inline">{item.name}</span>
                    </Button>
                  </Link>
                );
              })}
            </div>

            {/* Profile */}
            <Link to="/settings">
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex flex-wrap gap-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link key={item.name} to={item.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    "gap-1 text-xs transition-smooth",
                    isActive 
                      ? "bg-secondary/30 text-secondary border border-secondary/50 glow-secondary" 
                      : "hover:bg-muted/50 text-muted-foreground"
                  )}
                >
                  <item.icon className="w-3 h-3" />
                  {item.name}
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}