import { 
  type Driver, type InsertDriver,
  type Order, type InsertOrder,
  type Transaction, type InsertTransaction,
  type Wallet, type InsertWallet
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Driver methods
  getDriver(id: string): Promise<Driver | undefined>;
  getDriverByEmail(email: string): Promise<Driver | undefined>;
  getDriverByEmailOrPhone(emailOrPhone: string): Promise<Driver | undefined>;
  createDriver(driver: Omit<InsertDriver, 'isEmailVerified' | 'createdAt'>): Promise<Driver>;
  updateDriver(id: string, driver: Partial<Driver>): Promise<Driver | undefined>;
  
  // Order methods
  getOrder(id: string): Promise<Order | undefined>;
  getAllOrders(): Promise<Order[]>;
  getOrdersByStatus(status: string): Promise<Order[]>;
  getOrdersByDriver(driverId: string): Promise<Order[]>;
  createOrder(order: Omit<InsertOrder, 'createdAt'>): Promise<Order>;
  updateOrder(id: string, order: Partial<Order>): Promise<Order | undefined>;
  
  // Transaction methods
  getTransaction(id: string): Promise<Transaction | undefined>;
  getTransactionsByDriver(driverId: string): Promise<Transaction[]>;
  createTransaction(transaction: Omit<InsertTransaction, 'createdAt'>): Promise<Transaction>;
  
  // Wallet methods
  getWallet(id: string): Promise<Wallet | undefined>;
  getWalletByDriver(driverId: string): Promise<Wallet | undefined>;
  createWallet(wallet: InsertWallet): Promise<Wallet>;
  updateWallet(id: string, wallet: Partial<Wallet>): Promise<Wallet | undefined>;
}

export class MemStorage implements IStorage {
  private drivers: Map<string, Driver>;
  private orders: Map<string, Order>;
  private transactions: Map<string, Transaction>;
  private wallets: Map<string, Wallet>;

  constructor() {
    this.drivers = new Map();
    this.orders = new Map();
    this.transactions = new Map();
    this.wallets = new Map();
    
    // Initialize with mock data
    this.initializeMockData();
  }

  private initializeMockData() {
    // Create a test driver
    const testDriver: Driver = {
      id: "driver1",
      fullName: "Shah Hussain",
      email: "shah@fuelfriend.com",
      phoneNumber: "+1234567890",
      password: "password123",
      idCardNumber: "1234567890",
      address: "123 Main St, Tennessee",
      workingHours: "9:00AM-5:00PM",
      bankName: "National Bank",
      accountHolderName: "Shah Hussain",
      accountNumber: "1234567890",
      preferredPaymentMethod: "Paypal",
      secondaryContactNumber: null,
      isEmailVerified: true,
      createdAt: new Date(),
    };
    this.drivers.set(testDriver.id, testDriver);

    // Create test wallet
    const testWallet: Wallet = {
      id: "wallet1",
      driverId: "driver1",
      balance: "7284.00",
      cardNumber: "5000 0000 0000 0000",
      bankName: "BANK NAME",
      expiryDate: "10/28",
      cvv: "123",
    };
    this.wallets.set(testWallet.id, testWallet);
  }

  // Driver methods
  async getDriver(id: string): Promise<Driver | undefined> {
    return this.drivers.get(id);
  }

  async getDriverByEmail(email: string): Promise<Driver | undefined> {
    return Array.from(this.drivers.values()).find(
      (driver) => driver.email === email
    );
  }

  async getDriverByEmailOrPhone(emailOrPhone: string): Promise<Driver | undefined> {
    return Array.from(this.drivers.values()).find(
      (driver) => driver.email === emailOrPhone || driver.phoneNumber === emailOrPhone
    );
  }

  async createDriver(insertDriver: Omit<InsertDriver, 'isEmailVerified' | 'createdAt'>): Promise<Driver> {
    const id = randomUUID();
    const driver: Driver = { 
      ...insertDriver, 
      id,
      isEmailVerified: false,
      createdAt: new Date()
    };
    this.drivers.set(id, driver);
    
    // Create wallet for new driver
    const walletId = randomUUID();
    const wallet: Wallet = {
      id: walletId,
      driverId: id,
      balance: "0.00",
      cardNumber: null,
      bankName: null,
      expiryDate: null,
      cvv: null,
    };
    this.wallets.set(walletId, wallet);
    
    return driver;
  }

  async updateDriver(id: string, updates: Partial<Driver>): Promise<Driver | undefined> {
    const driver = this.drivers.get(id);
    if (!driver) return undefined;
    
    const updatedDriver = { ...driver, ...updates };
    this.drivers.set(id, updatedDriver);
    return updatedDriver;
  }

  // Order methods
  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getOrdersByStatus(status: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.status === status
    );
  }

  async getOrdersByDriver(driverId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      (order) => order.driverId === driverId
    );
  }

  async createOrder(insertOrder: Omit<InsertOrder, 'createdAt'>): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id,
      createdAt: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;
    
    const updatedOrder = { ...order, ...updates };
    this.orders.set(id, updatedOrder);
    return updatedOrder;
  }

  // Transaction methods
  async getTransaction(id: string): Promise<Transaction | undefined> {
    return this.transactions.get(id);
  }

  async getTransactionsByDriver(driverId: string): Promise<Transaction[]> {
    return Array.from(this.transactions.values()).filter(
      (transaction) => transaction.driverId === driverId
    );
  }

  async createTransaction(insertTransaction: Omit<InsertTransaction, 'createdAt'>): Promise<Transaction> {
    const id = randomUUID();
    const transaction: Transaction = { 
      ...insertTransaction, 
      id,
      createdAt: new Date()
    };
    this.transactions.set(id, transaction);
    return transaction;
  }

  // Wallet methods
  async getWallet(id: string): Promise<Wallet | undefined> {
    return this.wallets.get(id);
  }

  async getWalletByDriver(driverId: string): Promise<Wallet | undefined> {
    return Array.from(this.wallets.values()).find(
      (wallet) => wallet.driverId === driverId
    );
  }

  async createWallet(insertWallet: InsertWallet): Promise<Wallet> {
    const id = randomUUID();
    const wallet: Wallet = { ...insertWallet, id };
    this.wallets.set(id, wallet);
    return wallet;
  }

  async updateWallet(id: string, updates: Partial<Wallet>): Promise<Wallet | undefined> {
    const wallet = this.wallets.get(id);
    if (!wallet) return undefined;
    
    const updatedWallet = { ...wallet, ...updates };
    this.wallets.set(id, updatedWallet);
    return updatedWallet;
  }
}

export const storage = new MemStorage();
