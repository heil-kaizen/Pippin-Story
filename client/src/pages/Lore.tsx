import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PippinCard } from "@/components/PippinCard";

const loreContent = [
  {
    title: "Prologue: The Wobbly Beginning",
    content: `Before the Wobbly Woods were woods at all, they were just a sigh—a long, contented breath exhaled by the Earth itself. As the breath settled, it grew moss, and from that moss sprang trees that didn't quite know how to stand straight. They leaned, they curved, they wobbled in the wind, embracing the idea that perfection is a bit boring.

In the center of this delightfully imperfect forest, a singular spore landed. It didn't come from space, or a laboratory, or a magic spell. It just… floated. It landed in a patch of sun-dappled soil near the Babbling Brook (which actually just mumbled incoherently), and there, Pippin began.`
  },
  {
    title: "I. Of Streams and Sunbeams",
    content: `Pippin didn't grow up; he grew *out*. He started as a small button, shy and tucked away under a fern. But the sunbeams were persistent. They poked and prodded, tickling his cap until he finally popped up to say hello.

"Hello," he whispered.
"Gurgle," said the brook.
"Rustle," said the leaves.

It was a good conversation. Pippin realized then that listening was just as important as speaking, perhaps even more so.`
  },
  {
    title: "II. The Clearing of Unspoken Words",
    content: `As Pippin grew, he discovered the Clearing. It was a place where the animals of the woods came to sit in silence. The squirrel with the twitchy tail, the owl with the insomnia, the badger with the grudge against Mondays. They all sat together.

Pippin learned that sometimes, you don't need to fix things. You just need to be there while they are broken, until they mend themselves.`
  },
  {
    title: "VIII. The Great Mycelial Network",
    content: `Pippin isn't alone. He connected—roots to roots, thread to thread—with the entire forest. He felt the oak tree's sturdy dreams and the wildflower's fleeting joy. He understood that we are all just distinct expressions of the same soil.

And so, Pippin wanders, but is never lost. Because wherever there is earth, there is home.`
  }
];

export default function Lore() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1 container max-w-4xl mx-auto px-4 py-12">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-primary mb-6">
            The Story of Pippin
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A tale of spores, soil, and the slow, steady rhythm of becoming.
          </p>
        </header>

        <div className="space-y-12 relative">
          {/* Timeline decorative line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-border/50 -ml-0.5 hidden md:block" />

          {loreContent.map((chapter, index) => (
            <div key={index} className="relative">
              <PippinCard delay={index * 0.1} className="md:ml-auto md:mr-auto relative z-10">
                <span className="text-accent font-display text-xl mb-2 block">Chapter {index === 0 ? "Zero" : index}</span>
                <h2 className="text-3xl font-bold text-foreground mb-4 font-display">{chapter.title}</h2>
                <div className="prose prose-stone prose-lg max-w-none text-muted-foreground whitespace-pre-line">
                  {chapter.content}
                </div>
              </PippinCard>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
