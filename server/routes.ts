import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import path from "path";
import { storage } from "./storage";
import { 
  hashPassword, 
  comparePassword, 
  generateToken, 
  authMiddleware,
  type AuthRequest 
} from "./auth";
import { generateSignatureHash, storeOnBlockchain } from "./blockchain";
import { insertUserSchema, insertDocumentSchema, insertSignatureSchema } from "@shared/schema";
import { z } from "zod";

// Configure multer for file uploads
const uploadDir = path.join(process.cwd(), "uploads");
const upload = multer({ 
  dest: uploadDir,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password } = insertUserSchema.parse(req.body);
      
      // Check if user exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }

      // Hash password and create user
      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
      });

      // Generate token
      const token = generateToken(user.id);

      res.json({
        user: { id: user.id, username: user.username },
        token,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = z.object({
        username: z.string(),
        password: z.string(),
      }).parse(req.body);

      // Find user
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Verify password
      const isValid = await comparePassword(password, user.password);
      if (!isValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      // Generate token
      const token = generateToken(user.id);

      res.json({
        user: { id: user.id, username: user.username },
        token,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/auth/me", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({
        user: { id: user.id, username: user.username },
      });
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Document routes
  app.get("/api/documents", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const documents = await storage.getDocumentsByUserId(req.userId!);
      
      // Enrich documents with blockchain data if available
      const enrichedDocuments = await Promise.all(
        documents.map(async (doc) => {
          const blockchainRecord = await storage.getBlockchainRecordByDocumentId(doc.id);
          return {
            ...doc,
            blockchainRecord: blockchainRecord || null,
          };
        })
      );

      res.json(enrichedDocuments);
    } catch (error) {
      console.error("Error fetching documents:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/documents/:id", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const document = await storage.getDocument(req.params.id);
      
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }

      if (document.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const blockchainRecord = await storage.getBlockchainRecordByDocumentId(document.id);

      res.json({
        ...document,
        blockchainRecord: blockchainRecord || null,
      });
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/documents/upload", authMiddleware, upload.single("file"), async (req: AuthRequest, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const document = await storage.createDocument({
        userId: req.userId!,
        name: req.file.originalname,
        fileType: path.extname(req.file.originalname).toUpperCase().substring(1),
        filePath: req.file.path,
        status: "unsigned",
      });

      res.json(document);
    } catch (error) {
      console.error("Error uploading document:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Signature routes
  app.post("/api/signatures", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { documentId, signatureData, signatureType } = z.object({
        documentId: z.string(),
        signatureData: z.string(),
        signatureType: z.string(),
      }).parse(req.body);

      // Verify document belongs to user
      const document = await storage.getDocument(documentId);
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }
      if (document.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      // Generate signature hash
      const signatureHash = generateSignatureHash(signatureData);

      // Create signature
      const signature = await storage.createSignature({
        documentId,
        signatureData,
        signatureType,
        signatureHash,
      });

      // Update document status
      await storage.updateDocumentStatus(documentId, "signed");

      res.json(signature);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/signatures/:documentId", authMiddleware, async (req: AuthRequest, res) => {
    try {
      // Verify document ownership first
      const document = await storage.getDocument(req.params.documentId);
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }
      if (document.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const signature = await storage.getSignatureByDocumentId(req.params.documentId);
      if (!signature) {
        return res.status(404).json({ error: "Signature not found" });
      }

      res.json(signature);
    } catch (error) {
      console.error("Error fetching signature:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Blockchain routes
  app.post("/api/blockchain/store", authMiddleware, async (req: AuthRequest, res) => {
    try {
      const { documentId, walletAddress } = z.object({
        documentId: z.string(),
        walletAddress: z.string(),
      }).parse(req.body);

      // Verify document belongs to user
      const document = await storage.getDocument(documentId);
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }
      if (document.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      // Get signature
      const signature = await storage.getSignatureByDocumentId(documentId);
      if (!signature) {
        return res.status(400).json({ error: "Document must be signed first" });
      }

      // Store on blockchain (simulated)
      const { transactionHash, blockNumber } = await storeOnBlockchain(signature.signatureHash);

      // Create blockchain record
      const blockchainRecord = await storage.createBlockchainRecord({
        documentId,
        transactionHash,
        blockNumber,
        walletAddress,
        signatureHash: signature.signatureHash,
      });

      // Update document status
      await storage.updateDocumentStatus(documentId, "blockchain");

      res.json(blockchainRecord);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/blockchain/:documentId", authMiddleware, async (req: AuthRequest, res) => {
    try {
      // Verify document ownership first
      const document = await storage.getDocument(req.params.documentId);
      if (!document) {
        return res.status(404).json({ error: "Document not found" });
      }
      if (document.userId !== req.userId) {
        return res.status(403).json({ error: "Forbidden" });
      }

      const blockchainRecord = await storage.getBlockchainRecordByDocumentId(req.params.documentId);
      if (!blockchainRecord) {
        return res.status(404).json({ error: "Blockchain record not found" });
      }

      res.json(blockchainRecord);
    } catch (error) {
      console.error("Error fetching blockchain record:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
