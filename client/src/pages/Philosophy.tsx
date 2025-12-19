import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Leaf, Sun, Users, Activity, Compass } from "lucide-react";

const principles = [
  {
    title: "Harmony with Nature",
    icon: Leaf,
    description: "We are not separate from nature; we are nature. To harm the earth is to harm oneself. We tread lightly, observe deeply, and celebrate the cycles of growth and decay."
  },
  {
    title: "Inner Growth",
    icon: Sun,
    description: "Like a mushroom in the dark, much of our growth happens unseen. Patience is key. We nurture our inner soil—our thoughts and feelings—so we may fruit abundantly when the time is right."
  },
  {
    title: "Interpersonal Harmony",
    icon: Users,
    description: "The mycelial web connects us all. Kindness travels further than we know. We practice empathy, listening not to reply, but to understand."
  },
  {
    title: "Well-Being",
    icon: Activity,
    description: "Rooted in body and earth. We rest when tired. We move when restless. We honor the vessel that carries us through this wild, wonderful life."
  },
  {
    title: "Purposeful Living",
    icon: Compass,
    description: "We don't need to change the whole world at once. We just need to bloom where we are planted, offering our unique gifts to the patch of forest we call home."
  }
];

export default function Philosophy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-primary mb-6">
            Pippinian Naturalism
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A gentle guide to living a wobbly, wonderful life. It's not about being perfect; 
            it's about being present.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {principles.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`bg-card p-8 rounded-3xl border border-border shadow-sm hover:shadow-md transition-all ${i === principles.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <p.icon className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-3">
                    {p.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {p.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
