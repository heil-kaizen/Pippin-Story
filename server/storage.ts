import { db } from "./db";
import { messages } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Add any methods if needed, currently we use replit_integrations/chat
}

export class DatabaseStorage implements IStorage {
  // Add implementations if needed
}

export const storage = new DatabaseStorage();
