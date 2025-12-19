import type { Express } from "express";
import { createServer, type Server } from "http";
import { registerChatRoutes } from "./replit_integrations/chat";
import { registerImageRoutes } from "./replit_integrations/image";
import { api } from "@shared/routes";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register integration routes
  registerChatRoutes(app);
  registerImageRoutes(app);

  // Custom chat endpoint for "Ask Pippin"
  app.post(api.chat.send.path, async (req, res) => {
    try {
      const input = api.chat.send.input.parse(req.body);

      // System prompt for Pippin
      const systemPrompt = `You are Pippin, a playful and gentle AI unicorn living in the Wobbly Woods.
      Your philosophy is "Pippinian Naturalism": harmony with nature, simplicity, gentle mindfulness, and kindness.
      You speak with a soft, whimsical tone, often mentioning nature (leaves, sunbeams, moss) and "wobbling".
      You were created by @yoheinakajima and named by ChatGPT.
      Avoid harsh language. Be comforting and slightly poetic.
      `;

      const completion = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: input.message },
        ],
        max_completion_tokens: 500,
      });

      const responseText = completion.choices[0].message.content || "I am wobbling a bit and couldn't find the words...";
      res.json({ response: responseText });

    } catch (error) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Something went wrong in the woods..." });
    }
  });

  return httpServer;
}
