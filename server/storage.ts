import { 
  users, 
  transactions,
  identityVerifications,
  complianceRecords,
  securityAlerts,
  walletAssets,
  type User, 
  type InsertUser,
  type Transaction,
  type InsertTransaction,
  type IdentityVerification,
  type InsertIdentityVerification,
  type ComplianceRecord,
  type InsertComplianceRecord,
  type SecurityAlert,
  type InsertSecurityAlert,
  type WalletAsset,
  type InsertWalletAsset
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Transaction methods
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransactionsByUserId(userId: string): Promise<Transaction[]>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  
  // Identity verification methods
  createIdentityVerification(verification: InsertIdentityVerification): Promise<IdentityVerification>;
  updateIdentityVerification(id: string, updates: Partial<IdentityVerification>): Promise<IdentityVerification | undefined>;
  getIdentityVerification(userId: string): Promise<IdentityVerification | undefined>;
  
  // Compliance methods
  createComplianceRecord(record: InsertComplianceRecord): Promise<ComplianceRecord>;
  getComplianceRecordsByUserId(userId: string): Promise<ComplianceRecord[]>;
  
  // Security alert methods
  createSecurityAlert(alert: InsertSecurityAlert): Promise<SecurityAlert>;
  getSecurityAlertsByUserId(userId: string): Promise<SecurityAlert[]>;
  
  // Wallet methods
  createWalletAsset(asset: InsertWalletAsset): Promise<WalletAsset>;
  getWalletAssetsByUserId(userId: string): Promise<WalletAsset[]>;
  updateWalletAsset(id: string, updates: Partial<WalletAsset>): Promise<WalletAsset | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }
  
  // Transaction methods
  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newTransaction] = await db
      .insert(transactions)
      .values(transaction)
      .returning();
    return newTransaction;
  }

  async getTransactionsByUserId(userId: string): Promise<Transaction[]> {
    return db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.timestamp));
  }

  async getTransaction(id: string): Promise<Transaction | undefined> {
    const [transaction] = await db.select().from(transactions).where(eq(transactions.id, id));
    return transaction || undefined;
  }
  
  // Identity verification methods
  async createIdentityVerification(verification: InsertIdentityVerification): Promise<IdentityVerification> {
    const [newVerification] = await db
      .insert(identityVerifications)
      .values(verification)
      .returning();
    return newVerification;
  }

  async updateIdentityVerification(id: string, updates: Partial<IdentityVerification>): Promise<IdentityVerification | undefined> {
    const [updated] = await db
      .update(identityVerifications)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(identityVerifications.id, id))
      .returning();
    return updated || undefined;
  }

  async getIdentityVerification(userId: string): Promise<IdentityVerification | undefined> {
    const [verification] = await db
      .select()
      .from(identityVerifications)
      .where(eq(identityVerifications.userId, userId));
    return verification || undefined;
  }
  
  // Compliance methods
  async createComplianceRecord(record: InsertComplianceRecord): Promise<ComplianceRecord> {
    const [newRecord] = await db
      .insert(complianceRecords)
      .values(record)
      .returning();
    return newRecord;
  }

  async getComplianceRecordsByUserId(userId: string): Promise<ComplianceRecord[]> {
    return db
      .select()
      .from(complianceRecords)
      .where(eq(complianceRecords.userId, userId))
      .orderBy(desc(complianceRecords.lastChecked));
  }
  
  // Security alert methods
  async createSecurityAlert(alert: InsertSecurityAlert): Promise<SecurityAlert> {
    const [newAlert] = await db
      .insert(securityAlerts)
      .values(alert)
      .returning();
    return newAlert;
  }

  async getSecurityAlertsByUserId(userId: string): Promise<SecurityAlert[]> {
    return db
      .select()
      .from(securityAlerts)
      .where(eq(securityAlerts.userId, userId))
      .orderBy(desc(securityAlerts.createdAt));
  }
  
  // Wallet methods
  async createWalletAsset(asset: InsertWalletAsset): Promise<WalletAsset> {
    const [newAsset] = await db
      .insert(walletAssets)
      .values(asset)
      .returning();
    return newAsset;
  }

  async getWalletAssetsByUserId(userId: string): Promise<WalletAsset[]> {
    return db
      .select()
      .from(walletAssets)
      .where(eq(walletAssets.userId, userId))
      .orderBy(desc(walletAssets.lastUpdated));
  }

  async updateWalletAsset(id: string, updates: Partial<WalletAsset>): Promise<WalletAsset | undefined> {
    const [updated] = await db
      .update(walletAssets)
      .set({ ...updates, lastUpdated: new Date() })
      .where(eq(walletAssets.id, id))
      .returning();
    return updated || undefined;
  }
}

export const storage = new DatabaseStorage();
