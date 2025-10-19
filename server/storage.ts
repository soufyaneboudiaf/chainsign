import { 
  type User, 
  type InsertUser,
  type Document,
  type InsertDocument,
  type Signature,
  type InsertSignature,
  type BlockchainRecord,
  type InsertBlockchainRecord,
  users,
  documents,
  signatures,
  blockchainRecords
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Document methods
  getDocument(id: string): Promise<Document | undefined>;
  getDocumentsByUserId(userId: string): Promise<Document[]>;
  createDocument(document: InsertDocument): Promise<Document>;
  updateDocumentStatus(id: string, status: string): Promise<Document | undefined>;
  
  // Signature methods
  getSignature(id: string): Promise<Signature | undefined>;
  getSignatureByDocumentId(documentId: string): Promise<Signature | undefined>;
  createSignature(signature: InsertSignature): Promise<Signature>;
  
  // Blockchain methods
  getBlockchainRecord(id: string): Promise<BlockchainRecord | undefined>;
  getBlockchainRecordByDocumentId(documentId: string): Promise<BlockchainRecord | undefined>;
  createBlockchainRecord(record: InsertBlockchainRecord): Promise<BlockchainRecord>;
}

export class DbStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  // Document methods
  async getDocument(id: string): Promise<Document | undefined> {
    const result = await db.select().from(documents).where(eq(documents.id, id));
    return result[0];
  }

  async getDocumentsByUserId(userId: string): Promise<Document[]> {
    return await db.select()
      .from(documents)
      .where(eq(documents.userId, userId))
      .orderBy(desc(documents.uploadDate));
  }

  async createDocument(insertDocument: InsertDocument): Promise<Document> {
    const result = await db.insert(documents).values(insertDocument).returning();
    return result[0];
  }

  async updateDocumentStatus(id: string, status: string): Promise<Document | undefined> {
    const result = await db.update(documents)
      .set({ status })
      .where(eq(documents.id, id))
      .returning();
    return result[0];
  }

  // Signature methods
  async getSignature(id: string): Promise<Signature | undefined> {
    const result = await db.select().from(signatures).where(eq(signatures.id, id));
    return result[0];
  }

  async getSignatureByDocumentId(documentId: string): Promise<Signature | undefined> {
    const result = await db.select()
      .from(signatures)
      .where(eq(signatures.documentId, documentId));
    return result[0];
  }

  async createSignature(insertSignature: InsertSignature): Promise<Signature> {
    const result = await db.insert(signatures).values(insertSignature).returning();
    return result[0];
  }

  // Blockchain methods
  async getBlockchainRecord(id: string): Promise<BlockchainRecord | undefined> {
    const result = await db.select()
      .from(blockchainRecords)
      .where(eq(blockchainRecords.id, id));
    return result[0];
  }

  async getBlockchainRecordByDocumentId(documentId: string): Promise<BlockchainRecord | undefined> {
    const result = await db.select()
      .from(blockchainRecords)
      .where(eq(blockchainRecords.documentId, documentId));
    return result[0];
  }

  async createBlockchainRecord(insertRecord: InsertBlockchainRecord): Promise<BlockchainRecord> {
    const result = await db.insert(blockchainRecords).values(insertRecord).returning();
    return result[0];
  }
}

export const storage = new DbStorage();
