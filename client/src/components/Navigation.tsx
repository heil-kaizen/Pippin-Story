import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Leaf, BookOpen, Sparkles, MessageCircle, Image as ImageIcon } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home", icon: Leaf },
    { href: "/lore", label: "Lore", icon: BookOpen },
    { href: "/philosophy", label: "Philosophy", icon: Sparkles },
    { href: "/ask", label: "Ask Pippin", icon: MessageCircle },
    { href: "/gallery", label: "Gallery", icon: ImageIcon },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border/40 shadow-sm">
      <div className="container max-w-6xl mx-auto px-4 h-16 sm:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
            <span className="text-2xl pt-1">🍄</span>
          </div>
          <span className="font-display text-2xl font-bold text-primary group-hover:text-primary/80 transition-colors">
            Pippin
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = location === link.href;
            const Icon = link.icon;
            
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 rounded-xl text-base font-medium transition-colors hover:text-primary flex items-center gap-2",
                  isActive ? "text-primary bg-primary/10" : "text-muted-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.label}
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 rounded-xl bg-primary/10 -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Nav Placeholder (Simple for now) */}
        <div className="md:hidden">
          <span className="text-xs text-muted-foreground">Menu</span>
        </div>
      </div>
    </header>
  );
}
