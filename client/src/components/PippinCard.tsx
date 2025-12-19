import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PippinCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function PippinCard({ children, className, delay = 0 }: PippinCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: "easeOut" 
      }}
      className={cn(
        "bg-card text-card-foreground p-6 md:p-8",
        "wobbly-box border border-border/50",
        "shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
