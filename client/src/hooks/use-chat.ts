import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

type ChatInput = {
  message: string;
};

type ChatResponse = {
  response: string;
};

export function useChat() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: ChatInput) => {
      // Validate input using the shared schema if possible, or manual check
      // Ideally: api.chat.send.input.parse(data); 
      
      const res = await fetch(api.chat.send.path, {
        method: api.chat.send.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to send message");
      }

      // Use the Zod schema to parse the response if strictly following patterns
      // const parsed = api.chat.send.responses[200].parse(await res.json());
      return await res.json() as ChatResponse;
    },
    onError: (error: Error) => {
      toast({
        title: "Oh no!",
        description: error.message || "Pippin couldn't hear you clearly. Try again?",
        variant: "destructive",
      });
    },
  });
}
