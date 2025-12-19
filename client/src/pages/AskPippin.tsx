import { useState, useRef, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useChat } from "@/hooks/use-chat";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, User, Loader2 } from "lucide-react";

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function AskPippin() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hello friend! I'm listening. What's on your mind today?" }
  ]);
  const [input, setInput] = useState("");
  const chatMutation = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || chatMutation.isPending) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput("");

    chatMutation.mutate(
      { message: userMsg },
      {
        onSuccess: (data) => {
          setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
        }
      }
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50">
      <Navigation />
      
      <main className="flex-1 container max-w-4xl mx-auto px-4 py-8 flex flex-col h-[calc(100vh-80px)]">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold text-primary flex items-center justify-center gap-3">
            Ask Pippin <Sparkles className="w-8 h-8 text-accent animate-pulse" />
          </h1>
          <p className="text-muted-foreground mt-2">
            Share your worries, your joys, or just say hello.
          </p>
        </div>

        {/* Chat Container */}
        <div className="flex-1 bg-white rounded-[2rem] border border-border/60 shadow-xl shadow-primary/5 flex flex-col overflow-hidden wobbly-box">
          
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`
                    flex gap-4 max-w-[85%] md:max-w-[75%]
                    ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}
                  `}>
                    {/* Avatar */}
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm
                      ${msg.role === 'assistant' ? 'bg-primary/20' : 'bg-secondary'}
                    `}>
                      {msg.role === 'assistant' ? (
                        <span className="text-xl">🍄</span>
                      ) : (
                        <User className="w-5 h-5 text-secondary-foreground" />
                      )}
                    </div>

                    {/* Bubble */}
                    <div className={`
                      p-5 rounded-2xl text-lg leading-relaxed shadow-sm
                      ${msg.role === 'user' 
                        ? 'bg-primary text-primary-foreground rounded-tr-none' 
                        : 'bg-card border border-border rounded-tl-none text-foreground'}
                    `}>
                      {msg.content}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {chatMutation.isPending && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-xl">🍄</span>
                  </div>
                  <div className="bg-card border border-border p-4 rounded-2xl rounded-tl-none flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm italic">Pippin is thinking...</span>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 md:p-6 bg-slate-50 border-t border-border">
            <form onSubmit={handleSubmit} className="relative flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message here..."
                disabled={chatMutation.isPending}
                className="
                  flex-1 px-6 py-4 rounded-full bg-white border-2 border-border
                  focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10
                  text-lg placeholder:text-muted-foreground/60
                  disabled:opacity-50 disabled:cursor-not-allowed
                  transition-all duration-200
                "
              />
              <button
                type="submit"
                disabled={!input.trim() || chatMutation.isPending}
                className="
                  w-14 h-14 rounded-full bg-primary text-primary-foreground
                  flex items-center justify-center
                  shadow-lg shadow-primary/25
                  hover:scale-105 hover:bg-primary/90 active:scale-95
                  disabled:opacity-50 disabled:scale-100
                  transition-all duration-200
                "
              >
                <Send className="w-6 h-6 ml-0.5" />
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
