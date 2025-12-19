export function Footer() {
  return (
    <footer className="w-full py-8 mt-auto border-t border-border/40 bg-card/50">
      <div className="container mx-auto px-4 text-center">
        <p className="font-display text-lg text-primary mb-2">
          "Bloom where you are planted."
        </p>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Pippin & The Wobbly Woods.
        </p>
      </div>
    </footer>
  );
}
