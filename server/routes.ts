import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeFraudRisk, analyzeCompliance, type TransactionData } from "./openai";
import { 
  insertUserSchema,
  insertTransactionSchema,
  insertIdentityVerificationSchema,
  insertComplianceRecordSchema,
  insertSecurityAlertSchema,
  insertWalletAssetSchema,
  type Transaction
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // User Management API
  app.post("/api/users", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(userData);
      res.json({ id: user.id, username: user.username, email: user.email });
    } catch (error) {
      console.error('Create user error:', error);
      res.status(500).json({ error: 'Failed to create user' });
    }
  });

  // Fraud Detection API
  app.post("/api/transactions/analyze", async (req, res) => {
    try {
      const transactionData: TransactionData = req.body;
      
      // Get user history for better analysis
      const userTransactions = await storage.getTransactionsByUserId(transactionData.userId || 'demo-user');
      const userHistory = userTransactions.length > 0 ? {
        avgTransactionAmount: userTransactions.reduce((sum, t) => sum + Number(t.amount), 0) / userTransactions.length,
        frequentMerchants: [...new Set(userTransactions.slice(0, 10).map(t => t.merchant))],
        usualLocations: [...new Set(userTransactions.slice(0, 10).map(t => t.location).filter(Boolean))],
        accountAge: 30 // Mock account age
      } : undefined;

      // Analyze fraud risk with AI
      const fraudAnalysis = await analyzeFraudRisk({
        ...transactionData,
        userHistory
      });

      // Create transaction record
      const transaction = await storage.createTransaction({
        userId: transactionData.userId || 'demo-user',
        amount: transactionData.amount.toString(),
        merchant: transactionData.merchant,
        location: transactionData.location,
        paymentMethod: transactionData.paymentMethod,
        status: fraudAnalysis.riskScore > 75 ? 'blocked' : fraudAnalysis.riskScore > 50 ? 'flagged' : 'approved',
        riskScore: fraudAnalysis.riskScore,
        fraudAnalysis: fraudAnalysis
      });

      // Create security alert if high risk
      if (fraudAnalysis.riskScore > 50) {
        await storage.createSecurityAlert({
          userId: transactionData.userId || 'demo-user',
          transactionId: transaction.id,
          type: fraudAnalysis.riskScore > 75 ? 'fraud_detected' : 'suspicious_activity',
          severity: fraudAnalysis.riskLevel,
          title: `${fraudAnalysis.riskLevel.toUpperCase()} Risk Transaction Detected`,
          description: `Transaction to ${transactionData.merchant} flagged: ${fraudAnalysis.factors.join(', ')}`,
          resolved: false
        });
      }

      res.json({ 
        transaction,
        fraudAnalysis,
        status: 'success'
      });
    } catch (error) {
      console.error('Fraud analysis error:', error);
      res.status(500).json({ error: 'Failed to analyze transaction' });
    }
  });

  // Get user transactions
  app.get("/api/transactions/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const transactions = await storage.getTransactionsByUserId(userId);
      res.json(transactions);
    } catch (error) {
      console.error('Get transactions error:', error);
      res.status(500).json({ error: 'Failed to fetch transactions' });
    }
  });

  // Identity Verification API
  app.post("/api/identity/verify", async (req, res) => {
    try {
      const verificationData = insertIdentityVerificationSchema.parse(req.body);
      const verification = await storage.createIdentityVerification(verificationData);
      res.json(verification);
    } catch (error) {
      console.error('Identity verification error:', error);
      res.status(500).json({ error: 'Failed to create identity verification' });
    }
  });

  app.put("/api/identity/verify/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const verification = await storage.updateIdentityVerification(id, updates);
      res.json(verification);
    } catch (error) {
      console.error('Update identity verification error:', error);
      res.status(500).json({ error: 'Failed to update identity verification' });
    }
  });

  app.get("/api/identity/verify/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const verification = await storage.getIdentityVerification(userId);
      res.json(verification);
    } catch (error) {
      console.error('Get identity verification error:', error);
      res.status(500).json({ error: 'Failed to fetch identity verification' });
    }
  });

  // Compliance API
  app.post("/api/compliance/analyze/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      
      // Get user data
      const user = await storage.getUser(userId);
      const transactions = await storage.getTransactionsByUserId(userId);
      const identity = await storage.getIdentityVerification(userId);
      
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Analyze compliance with AI
      const complianceAnalysis = await analyzeCompliance(
        { user, identity },
        transactions,
        ['KYC', 'AML', 'GDPR', 'PSD2']
      );

      // Create compliance records
      const complianceTypes = ['kyc', 'aml', 'gdpr', 'psd2'];
      const records = await Promise.all(
        complianceTypes.map(type => 
          storage.createComplianceRecord({
            userId,
            type,
            status: complianceAnalysis.overallScore > 90 ? 'compliant' : 
                   complianceAnalysis.overallScore > 70 ? 'warning' : 'non-compliant',
            score: Math.floor(Math.max(60, complianceAnalysis.overallScore + Math.random() * 20 - 10)),
            description: `${type.toUpperCase()} compliance assessment based on AI analysis`
          })
        )
      );

      res.json({ 
        analysis: complianceAnalysis,
        records,
        status: 'success'
      });
    } catch (error) {
      console.error('Compliance analysis error:', error);
      res.status(500).json({ error: 'Failed to analyze compliance' });
    }
  });

  app.get("/api/compliance/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const records = await storage.getComplianceRecordsByUserId(userId);
      res.json(records);
    } catch (error) {
      console.error('Get compliance records error:', error);
      res.status(500).json({ error: 'Failed to fetch compliance records' });
    }
  });

  // Security Alerts API
  app.get("/api/alerts/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const alerts = await storage.getSecurityAlertsByUserId(userId);
      res.json(alerts);
    } catch (error) {
      console.error('Get security alerts error:', error);
      res.status(500).json({ error: 'Failed to fetch security alerts' });
    }
  });

  // Wallet API
  app.post("/api/wallet/:userId/assets", async (req, res) => {
    try {
      const { userId } = req.params;
      const assetData = insertWalletAssetSchema.parse({
        ...req.body,
        userId
      });
      const asset = await storage.createWalletAsset(assetData);
      res.json(asset);
    } catch (error) {
      console.error('Create wallet asset error:', error);
      res.status(500).json({ error: 'Failed to create wallet asset' });
    }
  });

  app.get("/api/wallet/:userId/assets", async (req, res) => {
    try {
      const { userId } = req.params;
      const assets = await storage.getWalletAssetsByUserId(userId);
      res.json(assets);
    } catch (error) {
      console.error('Get wallet assets error:', error);
      res.status(500).json({ error: 'Failed to fetch wallet assets' });
    }
  });

  // Dashboard analytics API
  app.get("/api/dashboard/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      
      // Get all user data
      const [transactions, alerts, compliance, assets] = await Promise.all([
        storage.getTransactionsByUserId(userId),
        storage.getSecurityAlertsByUserId(userId),
        storage.getComplianceRecordsByUserId(userId),
        storage.getWalletAssetsByUserId(userId)
      ]);

      // Calculate metrics
      const totalAssets = assets.reduce((sum, asset) => sum + Number(asset.usdValue), 0);
      const activeAlerts = alerts.filter(alert => !alert.resolved).length;
      const avgCompliance = compliance.length > 0 
        ? compliance.reduce((sum, record) => sum + record.score, 0) / compliance.length 
        : 85;
      
      // Generate fraud detection data for charts
      const fraudData = Array.from({ length: 24 }, (_, i) => {
        const now = new Date();
        const timestamp = new Date(now.getTime() - (23 - i) * 60 * 60 * 1000);
        return {
          timestamp: timestamp.toISOString(),
          threats: Math.floor(Math.random() * 50) + 10,
          blocked: Math.floor(Math.random() * 30) + 5,
          flagged: Math.floor(Math.random() * 20) + 2,
        };
      });

      res.json({
        metrics: {
          totalAssets,
          activeAlerts,
          avgCompliance: Math.round(avgCompliance),
          dailyTransactions: transactions.filter(t => 
            new Date(t.timestamp!).toDateString() === new Date().toDateString()
          ).length
        },
        fraudData,
        recentTransactions: transactions.slice(0, 5),
        complianceRecords: compliance.slice(0, 4),
        securityAlerts: alerts.slice(0, 10)
      });
    } catch (error) {
      console.error('Dashboard data error:', error);
      res.status(500).json({ error: 'Failed to fetch dashboard data' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
