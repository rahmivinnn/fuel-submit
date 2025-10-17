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

  // Country Options methods
  listCountries(): Promise<string[]>;
  getOptions(country: string): Promise<{ banks: string[]; workingHours: string[] } | undefined>;
  addBank(country: string, bank: string): Promise<{ banks: string[]; workingHours: string[] }>;
  removeBank(country: string, bank: string): Promise<{ banks: string[]; workingHours: string[] }>;
  addWorkingHour(country: string, hour: string): Promise<{ banks: string[]; workingHours: string[] }>;
  removeWorkingHour(country: string, hour: string): Promise<{ banks: string[]; workingHours: string[] }>;
}

export class MemStorage implements IStorage {
  private drivers: Map<string, Driver>;
  private orders: Map<string, Order>;
  private transactions: Map<string, Transaction>;
  private wallets: Map<string, Wallet>;
  private countryOptions: Map<string, { banks: string[]; workingHours: string[] }>;

  constructor() {
    this.drivers = new Map();
    this.orders = new Map();
    this.transactions = new Map();
    this.wallets = new Map();
    this.countryOptions = new Map();
    
    // Initialize with mock data
    this.initializeMockData();
  }

  private initializeMockData() {
    // Initialize country options
    this.countryOptions.set("Indonesia", {
      banks: ["BCA", "BNI", "BRI", "Mandiri", "CIMB Niaga", "Permata"],
      workingHours: ["08:00-17:00", "09:00-18:00", "07:00-15:00", "13:00-21:00"],
    });
    this.countryOptions.set("Malaysia", {
      banks: ["Maybank", "CIMB", "Public Bank", "Hong Leong Bank", "RHB"],
      workingHours: ["08:30-17:30", "09:00-18:00"],
    });
    this.countryOptions.set("Singapore", {
      banks: ["DBS", "OCBC", "UOB", "Standard Chartered"],
      workingHours: ["09:00-18:00", "10:00-19:00"],
    });
    this.countryOptions.set("Thailand", {
      banks: ["Bangkok Bank", "Kasikorn Bank", "Krungsri", "SCB"],
      workingHours: ["09:00-17:00", "10:00-18:00"],
    });
    this.countryOptions.set("Philippines", {
      banks: ["BDO", "BPI", "Metrobank", "Landbank", "PNB"],
      workingHours: ["08:00-17:00", "09:00-18:00"],
    });
    // Create a test driver
    const testDriver: Driver = {
      id: "driver1",
      fullName: "Shah Hussain",
      email: "shah@fuelfriend.com",
      phoneNumber: "+1234567890",
      password: "password123",
      country: "Indonesia",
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

    // Create test orders
    const testOrders: Order[] = [
      {
        id: "order1",
        orderNumber: "Order #1",
        driverId: null,
        customerName: "John Doe",
        customerLocation: "Tennessee",
        pickupLocation: "Shell Station- Abc Town",
        dropoffLocation: "Shell Station- Abc Town",
        orderType: "Fuel delivery",
        status: "pending",
        orderDate: "25/03/2025",
        deliveryTime: null,
        createdAt: new Date(),
      },
      {
        id: "order2",
        orderNumber: "Order #123",
        driverId: null,
        customerName: "Jane Smith",
        customerLocation: "Tennessee",
        pickupLocation: "Shell Station- Tennessee",
        dropoffLocation: "Shell Station-Tennessee",
        orderType: "Fuel, Groceries delivery",
        status: "pending",
        orderDate: "25/03/2025",
        deliveryTime: null,
        createdAt: new Date(),
      },
      {
        id: "order3",
        orderNumber: "Order #124",
        driverId: "driver1",
        customerName: "Mike Johnson",
        customerLocation: "Tennessee",
        pickupLocation: "Shell Station- Tennessee",
        dropoffLocation: "Shell Station-Tennessee",
        orderType: "Fuel",
        status: "active",
        orderDate: "25/03/2025",
        deliveryTime: "Before 8:30 PM",
        createdAt: new Date(),
      },
      {
        id: "order4",
        orderNumber: "Order #125",
        driverId: "driver1",
        customerName: "Sarah Williams",
        customerLocation: "Tennessee",
        pickupLocation: "Shell Station- Tennessee",
        dropoffLocation: "Shell Station-Tennessee",
        orderType: "Fuel, Groceries delivery",
        status: "active",
        orderDate: "25/03/2025",
        deliveryTime: "Before 9:00 PM",
        createdAt: new Date(),
      },
      {
        id: "order5",
        orderNumber: "Order #126",
        driverId: "driver1",
        customerName: "Alice Brown",
        customerLocation: "Tennessee",
        pickupLocation: "Shell Station- Tennessee",
        dropoffLocation: "Shell Station-Tennessee",
        orderType: "Fuel, Groceries delivery",
        status: "completed",
        orderDate: "25/03/2025",
        deliveryTime: null,
        createdAt: new Date(),
      },
    ];
    testOrders.forEach(order => this.orders.set(order.id, order));

    // Create test transactions
    const testTransactions: Transaction[] = [
      {
        id: "txn1",
        driverId: "driver1",
        type: "withdrawal",
        amount: "100.00",
        status: "completed",
        date: "25 Feb 2023",
        time: "11:30 AM",
        createdAt: new Date(),
      },
      {
        id: "txn2",
        driverId: "driver1",
        type: "cash_received",
        amount: "100.00",
        status: "confirmed",
        date: "25 Feb 2023",
        time: "11:30 AM",
        createdAt: new Date(),
      },
    ];
    testTransactions.forEach(txn => this.transactions.set(txn.id, txn));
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

  // Country Options methods
  async listCountries(): Promise<string[]> {
    return Array.from(this.countryOptions.keys());
  }

  async getOptions(country: string): Promise<{ banks: string[]; workingHours: string[] } | undefined> {
    const entry = this.countryOptions.get(country);
    if (!entry) return undefined;
    // return copies to avoid external mutation
    return { banks: [...entry.banks], workingHours: [...entry.workingHours] };
  }

  async addBank(country: string, bank: string): Promise<{ banks: string[]; workingHours: string[] }> {
    const entry = this.countryOptions.get(country);
    if (!entry) {
      const newEntry = { banks: [bank], workingHours: [] };
      this.countryOptions.set(country, newEntry);
      return { banks: [...newEntry.banks], workingHours: [...newEntry.workingHours] };
    }
    if (!entry.banks.includes(bank)) entry.banks.push(bank);
    return { banks: [...entry.banks], workingHours: [...entry.workingHours] };
  }

  async removeBank(country: string, bank: string): Promise<{ banks: string[]; workingHours: string[] }> {
    const entry = this.countryOptions.get(country) || { banks: [], workingHours: [] };
    entry.banks = entry.banks.filter((b) => b !== bank);
    this.countryOptions.set(country, entry);
    return { banks: [...entry.banks], workingHours: [...entry.workingHours] };
  }

  async addWorkingHour(country: string, hour: string): Promise<{ banks: string[]; workingHours: string[] }> {
    const entry = this.countryOptions.get(country);
    if (!entry) {
      const newEntry = { banks: [], workingHours: [hour] };
      this.countryOptions.set(country, newEntry);
      return { banks: [...newEntry.banks], workingHours: [...newEntry.workingHours] };
    }
    if (!entry.workingHours.includes(hour)) entry.workingHours.push(hour);
    return { banks: [...entry.banks], workingHours: [...entry.workingHours] };
  }

  async removeWorkingHour(country: string, hour: string): Promise<{ banks: string[]; workingHours: string[] }> {
    const entry = this.countryOptions.get(country) || { banks: [], workingHours: [] };
    entry.workingHours = entry.workingHours.filter((h) => h !== hour);
    this.countryOptions.set(country, entry);
    return { banks: [...entry.banks], workingHours: [...entry.workingHours] };
  }
}

export const storage = new MemStorage();
