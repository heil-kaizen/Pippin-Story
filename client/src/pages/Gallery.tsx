import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { ImageOff } from "lucide-react";

export default function Gallery() {
  const images = [
    { src: "/images/pippin.png", title: "Pippin in Thought", author: "The Wobbly Woods" },
    // Placeholders since we only have one real image
    { placeholder: true, title: "Morning Dew", author: "Squirrel" },
    { placeholder: true, title: "Fern Shade", author: "Badger" },
    { placeholder: true, title: "Sunbeam Dance", author: "Owl" },
    { placeholder: true, title: "Quiet Stream", author: "Frog" },
    { placeholder: true, title: "Mossy Rock", author: "Beetle" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container max-w-6xl mx-auto px-4 py-12">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-primary mb-4">
            Gallery of Wonders
          </h1>
          <p className="text-lg text-muted-foreground">
            Snapshots from the Wobbly Woods and creations from our community.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group aspect-square rounded-3xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-all relative"
            >
              {img.placeholder ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-secondary/30 text-muted-foreground group-hover:bg-secondary/40 transition-colors">
                  <ImageOff className="w-12 h-12 opacity-20 mb-2" />
                  <span className="text-sm font-medium opacity-50">Coming Soon</span>
                </div>
              ) : (
                <img 
                  src={img.src} 
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
              
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end">
                <h3 className="text-white font-display text-xl font-bold">{img.title}</h3>
                <p className="text-white/80 text-sm">by {img.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
