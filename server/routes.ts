import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  registrationStep1Schema, 
  registrationStep2Schema,
  loginSchema,
  emailVerificationSchema,
  otpVerificationSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // ========== Authentication Routes ==========
  
  // Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { emailOrPhone, password } = loginSchema.parse(req.body);
      
      const driver = await storage.getDriverByEmailOrPhone(emailOrPhone);
      
      if (!driver || driver.password !== password) {
        return res.status(401).json({ 
          error: "Invalid credentials" 
        });
      }
      
      // In production, use proper session management
      res.json({
        success: true,
        driver: {
          id: driver.id,
          fullName: driver.fullName,
          email: driver.email,
          isEmailVerified: driver.isEmailVerified
        }
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Register Step 1 & 2 (Combined)
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { step1, step2 } = req.body;
      
      // Validate both steps
      const step1Data = registrationStep1Schema.parse(step1);
      const step2Data = registrationStep2Schema.parse(step2);
      
      // Check if email already exists
      const existingDriver = await storage.getDriverByEmail(step1Data.email);
      if (existingDriver) {
        return res.status(400).json({ 
          error: "Email already registered" 
        });
      }
      
      // Create driver
      const driver = await storage.createDriver({
        fullName: step1Data.fullName,
        email: step1Data.email,
        phoneNumber: step1Data.phoneNumber,
        password: step1Data.password,
        idCardNumber: step2Data.idCardNumber,
        address: step2Data.address,
        workingHours: step2Data.workingHours,
        bankName: step2Data.bankName,
        accountHolderName: step2Data.accountHolderName,
        accountNumber: step2Data.accountNumber,
        preferredPaymentMethod: step2Data.preferredPaymentMethod,
        secondaryContactNumber: step2Data.secondaryContactNumber || null,
      });
      
      res.json({
        success: true,
        driver: {
          id: driver.id,
          email: driver.email
        }
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid registration data" });
    }
  });
  
  // Send verification code
  app.post("/api/auth/send-verification", async (req, res) => {
    try {
      const { email } = emailVerificationSchema.parse(req.body);
      
      // In production, send actual email
      // For now, just return success
      res.json({
        success: true,
        message: "Verification code sent"
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid email" });
    }
  });
  
  // Verify code
  app.post("/api/auth/verify-code", async (req, res) => {
    try {
      const { code, email } = req.body;
      
      // In production, verify actual OTP
      // For now, accept any 4-digit code
      if (code.length === 4) {
        // Update driver verification status
        const driver = await storage.getDriverByEmail(email);
        if (driver) {
          await storage.updateDriver(driver.id, { isEmailVerified: true });
        }
        
        res.json({
          success: true,
          message: "Email verified successfully"
        });
      } else {
        res.status(400).json({ error: "Invalid verification code" });
      }
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // ========== Driver Routes ==========
  
  // Get driver profile
  app.get("/api/driver/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const driver = await storage.getDriver(id);
      
      if (!driver) {
        return res.status(404).json({ error: "Driver not found" });
      }
      
      res.json(driver);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Update driver profile
  app.patch("/api/driver/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const driver = await storage.updateDriver(id, updates);
      
      if (!driver) {
        return res.status(404).json({ error: "Driver not found" });
      }
      
      res.json(driver);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // ========== Order Routes ==========
  
  // Get all orders
  app.get("/api/orders", async (req, res) => {
    try {
      const { status, driverId } = req.query;
      
      let orders;
      if (status) {
        orders = await storage.getOrdersByStatus(status as string);
      } else if (driverId) {
        orders = await storage.getOrdersByDriver(driverId as string);
      } else {
        orders = await storage.getAllOrders();
      }
      
      res.json(orders);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Get single order
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const order = await storage.getOrder(id);
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Create order
  app.post("/api/orders", async (req, res) => {
    try {
      const order = await storage.createOrder(req.body);
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid order data" });
    }
  });
  
  // Update order (accept, cancel, etc.)
  app.patch("/api/orders/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const order = await storage.updateOrder(id, updates);
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Accept order
  app.post("/api/orders/:id/accept", async (req, res) => {
    try {
      const { id } = req.params;
      const { driverId } = req.body;
      
      const order = await storage.updateOrder(id, {
        status: "active",
        driverId
      });
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Cancel order
  app.post("/api/orders/:id/cancel", async (req, res) => {
    try {
      const { id } = req.params;
      
      const order = await storage.updateOrder(id, {
        status: "canceled"
      });
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Complete order
  app.post("/api/orders/:id/complete", async (req, res) => {
    try {
      const { id } = req.params;
      
      const order = await storage.updateOrder(id, {
        status: "completed"
      });
      
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      
      res.json(order);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // ========== Wallet Routes ==========
  
  // Get wallet by driver
  app.get("/api/wallet/driver/:driverId", async (req, res) => {
    try {
      const { driverId } = req.params;
      const wallet = await storage.getWalletByDriver(driverId);
      
      if (!wallet) {
        return res.status(404).json({ error: "Wallet not found" });
      }
      
      res.json(wallet);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Update wallet
  app.patch("/api/wallet/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const wallet = await storage.updateWallet(id, updates);
      
      if (!wallet) {
        return res.status(404).json({ error: "Wallet not found" });
      }
      
      res.json(wallet);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Create withdrawal
  app.post("/api/wallet/withdraw", async (req, res) => {
    try {
      const { driverId, amount, paymentMethod } = req.body;
      
      // Get wallet
      const wallet = await storage.getWalletByDriver(driverId);
      if (!wallet) {
        return res.status(404).json({ error: "Wallet not found" });
      }
      
      const currentBalance = parseFloat(wallet.balance);
      const withdrawAmount = parseFloat(amount);
      
      if (withdrawAmount > currentBalance) {
        return res.status(400).json({ error: "Insufficient balance" });
      }
      
      // Create transaction
      const transaction = await storage.createTransaction({
        driverId,
        type: "withdrawal",
        amount: amount.toString(),
        status: "completed",
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString(),
      });
      
      // Update wallet balance
      const newBalance = (currentBalance - withdrawAmount).toFixed(2);
      await storage.updateWallet(wallet.id, {
        balance: newBalance
      });
      
      res.json({
        success: true,
        transaction,
        newBalance
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // ========== Transaction Routes ==========
  
  // Get transactions by driver
  app.get("/api/transactions/driver/:driverId", async (req, res) => {
    try {
      const { driverId } = req.params;
      const transactions = await storage.getTransactionsByDriver(driverId);
      
      res.json(transactions);
    } catch (error) {
      res.status(400).json({ error: "Invalid request" });
    }
  });
  
  // Create transaction
  app.post("/api/transactions", async (req, res) => {
    try {
      const transaction = await storage.createTransaction(req.body);
      res.json(transaction);
    } catch (error) {
      res.status(400).json({ error: "Invalid transaction data" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
