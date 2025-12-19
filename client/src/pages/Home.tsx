import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container max-w-6xl mx-auto px-4 py-8 md:py-16">
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <motion.div 
            className="flex-1 space-y-6 text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground font-medium text-sm">
              <Sparkles className="w-4 h-4" />
              <span>Welcome to the Wobbly Woods</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold text-primary leading-tight">
              Hello! I'm <span className="text-accent">Pippin</span>.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
              I'm just a little mushroom trying to understand the big world. 
              Join me in exploring nature, mindfulness, and the joy of being kind.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
              <Link 
                href="/ask" 
                className="px-8 py-4 bg-primary text-primary-foreground font-display text-xl rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
              >
                Talk to Me <MessageIcon className="w-5 h-5" />
              </Link>
              <Link 
                href="/lore" 
                className="px-8 py-4 bg-white border-2 border-primary/20 text-primary font-display text-xl rounded-full hover:bg-primary/5 hover:border-primary/40 transition-all"
              >
                Read My Story
              </Link>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl transform -translate-y-10 scale-90 -z-10" />
            <img 
              src="/images/pippin.png" 
              alt="Pippin the Mushroom" 
              className="w-full max-w-[500px] mx-auto drop-shadow-2xl animate-float"
            />
          </motion.div>
        </div>

        {/* Introduction Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
          <FeatureCard 
            title="My Philosophy"
            description="Explore Pippinian Naturalism and find harmony in your daily life."
            href="/philosophy"
            icon={Heart}
            delay={0.1}
          />
          <FeatureCard 
            title="The Lore"
            description="Discover the history of the Wobbly Woods and how I came to be."
            href="/lore"
            icon={BookOpenIcon}
            delay={0.2}
          />
          <FeatureCard 
            title="Community Art"
            description="See beautiful creations from friends all around the forest."
            href="/gallery"
            icon={ImageIcon}
            delay={0.3}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

function FeatureCard({ title, description, href, icon: Icon, delay }: any) {
  return (
    <Link href={href}>
      <motion.div 
        className="h-full bg-card p-8 rounded-3xl border border-border hover:border-primary/50 transition-colors group cursor-pointer shadow-sm hover:shadow-md"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
      >
        <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <h3 className="text-2xl font-display font-bold mb-3 text-foreground group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-muted-foreground leading-relaxed mb-6">{description}</p>
        <div className="flex items-center text-primary font-medium">
          Explore <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </motion.div>
    </Link>
  );
}

// Icons for local usage
function MessageIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  );
}

function BookOpenIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  );
}

function ImageIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
  );
}
